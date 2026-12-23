import { createHmac, timingSafeEqual } from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

type PaddlePlan = "pro" | "pro-yearly" | "team" | "team-yearly";
type PaddleEvent = {
  event_id?: string;
  event_type?: string;
  data?: {
    id?: string;
    status?: string;
    custom_data?: {
      user_id?: unknown;
      plan?: unknown;
    };
    items?: Array<{
      price_id?: string;
      price?: { id?: string };
    }>;
  };
};

const PRICE_IDS: Record<PaddlePlan, string | undefined> = {
  pro: process.env.NEXT_PUBLIC_PADDLE_PRO_MONTHLY_PRICE_ID,
  "pro-yearly": process.env.NEXT_PUBLIC_PADDLE_PRO_YEARLY_PRICE_ID,
  team: process.env.NEXT_PUBLIC_PADDLE_TEAM_PRICE_MONTHLY_ID,
  "team-yearly": process.env.NEXT_PUBLIC_PADDLE_TEAM_PRICE_YEARLY_ID,
};

function isPaddlePlan(value: unknown): value is PaddlePlan {
  return value === "pro" || value === "pro-yearly" || value === "team" || value === "team-yearly";
}

function verifySignature(rawBody: string, signature: string, secret: string) {
  const fields = signature.split(";").map((field) => field.split("=", 2));
  const timestamp = fields.find(([key]) => key === "ts")?.[1];
  const signatures = fields
    .filter(([key]) => key === "h1")
    .map(([, value]) => value)
    .filter((value): value is string => !!value);
  const timestampSeconds = Number(timestamp);

  if (
    !Number.isInteger(timestampSeconds) ||
    Math.abs(Date.now() / 1000 - timestampSeconds) > 5 * 60 ||
    signatures.length === 0
  ) {
    return false;
  }

  const expected = createHmac("sha256", secret)
    .update(`${timestamp}:${rawBody}`)
    .digest();

  return signatures.some((signatureValue) => {
    if (!/^[\da-f]{64}$/i.test(signatureValue)) return false;
    const received = Buffer.from(signatureValue, "hex");
    return received.length === expected.length && timingSafeEqual(received, expected);
  });
}

export async function POST(request: NextRequest) {
  const secret = process.env.PADDLE_NOTIFICATION_SECRET;
  if (!secret) {
    console.error("[Paddle webhook] PADDLE_NOTIFICATION_SECRET is not configured");
    return NextResponse.json({ error: "Webhook is not configured" }, { status: 500 });
  }

  const rawBody = await request.text();
  const signature = request.headers.get("paddle-signature") || "";
  if (!verifySignature(rawBody, signature, secret)) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
  }

  let event: PaddleEvent;
  try {
    event = JSON.parse(rawBody) as PaddleEvent;
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const statusByEvent: Record<string, string> = {
    "transaction.completed": "active",
    "subscription.canceled": "canceled",
    "subscription.paused": "paused",
    "subscription.past_due": "past_due",
    "subscription.resumed": "active",
  };
  const subscriptionStatus = event.event_type
    ? statusByEvent[event.event_type]
    : undefined;

  if (!subscriptionStatus || !event.data) {
    return NextResponse.json({ received: true });
  }

  const userId = event.data.custom_data?.user_id;
  const planValue = event.data.custom_data?.plan;
  if (typeof userId !== "string" || !isPaddlePlan(planValue)) {
    console.error("[Paddle webhook] event is missing app user or plan metadata");
    return NextResponse.json({ received: true, matched: false });
  }

  if (event.event_type === "transaction.completed") {
    const expectedPriceId = PRICE_IDS[planValue];
    if (!expectedPriceId) {
      console.error("[Paddle webhook] price ID is not configured for plan", planValue);
      return NextResponse.json({ error: "Paddle price is not configured" }, { status: 500 });
    }

    const hasExpectedPrice = event.data.items?.some(
      (item) => item.price_id === expectedPriceId || item.price?.id === expectedPriceId
    );
    if (event.data.status !== "completed" || !hasExpectedPrice) {
      console.error("[Paddle webhook] completed transaction did not match its plan");
      return NextResponse.json({ error: "Transaction does not match plan" }, { status: 400 });
    }
  }

  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!serviceKey || !supabaseUrl) {
    console.error("[Paddle webhook] Supabase admin credentials are not configured");
    return NextResponse.json({ error: "Supabase admin is not configured" }, { status: 500 });
  }

  const admin = createClient(supabaseUrl, serviceKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
  const eventId =
    event.event_id ||
    (event.data.id ? `${event.event_type || 'paddle'}:${event.data.id}` : '')

  if (eventId) {
    const { data: claimed, error: claimError } = await admin.rpc(
      'claim_payment_event',
      { p_provider: 'paddle', p_event_id: eventId }
    )
    if (claimError) {
      console.error('[Paddle webhook] event claim failed', claimError.message)
      return NextResponse.json({ error: 'Could not record webhook event' }, { status: 500 })
    }
    if (claimed === false) {
      return NextResponse.json({ received: true, duplicate: true })
    }
  }

  const update: {
    subscription_status: string;
    updated_at: string;
    subscription_plan?: PaddlePlan;
  } = {
    subscription_status: subscriptionStatus,
    updated_at: new Date().toISOString(),
  };

  if (event.event_type === "transaction.completed") {
    update.subscription_plan = planValue;
  }

  const { error } = await admin.from("profiles").update(update).eq("id", userId);
  if (error) {
    console.error("[Paddle webhook] profile update failed", error.message);
    return NextResponse.json({ error: "Profile update failed" }, { status: 500 });
  }

  return NextResponse.json({ received: true, plan: update.subscription_plan });
}
