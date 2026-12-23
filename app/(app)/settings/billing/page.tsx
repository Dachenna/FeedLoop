import Link from "next/link"
import { redirect } from "next/navigation"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { createClient } from "@/lib/supabase/server"
import { getEntitlements } from "@/lib/entitlements"

const planNames: Record<string, string> = {
  free: "Free",
  pro: "Pro monthly",
  "pro-yearly": "Pro yearly",
  team: "Team",
  "team-yearly": "Team yearly",
}

const statusNames: Record<string, string> = {
  active: "Active",
  canceled: "Canceled",
  paused: "Paused",
  past_due: "Payment past due",
}

export default async function BillingSettingsPage({
  searchParams,
}: {
  searchParams: Promise<{ billing?: string }>
}) {
  const { billing } = await searchParams
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) redirect("/auth/login")

  const { data: profile, error } = await supabase
    .from("profiles")
    .select("subscription_plan, subscription_status")
    .eq("id", user.id)
    .maybeSingle()

  if (error) {
    console.error("[Settings] Could not load billing details:", error.message)
    throw new Error("Unable to load billing settings")
  }

  const plan =
    typeof profile?.subscription_plan === "string"
      ? planNames[profile.subscription_plan] || "Unknown plan"
      : "Plan details unavailable"
  const status =
    typeof profile?.subscription_status === "string"
      ? statusNames[profile.subscription_status] || profile.subscription_status
      : null

  const entitlements = await getEntitlements(supabase, user.id)

  return (
    <Card>
      <CardHeader>
        <CardTitle>Billing</CardTitle>
        <CardDescription>
          Review your current plan and find available plans.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {billing === "success" && (
          <p role="status" className="text-sm text-emerald-600">
            Payment completed. Your plan details may take a moment to refresh.
          </p>
        )}
        {billing && billing !== "success" && (
          <p role="alert" className="text-sm text-destructive">
            We couldn’t confirm the billing update. Please try again or contact
            support if the issue continues.
          </p>
        )}
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1">
            <p className="text-sm font-medium">Current plan</p>
            <p className="text-sm text-muted-foreground">{plan}</p>
          </div>
          {status && (
            <div className="space-y-1">
              <p className="text-sm font-medium">Subscription status</p>
              <p className="text-sm text-muted-foreground">{status}</p>
            </div>
          )}
        </div>
        <div className="grid gap-4 rounded-lg border p-4 sm:grid-cols-3">
          <div className="space-y-1">
            <p className="text-sm font-medium">Surveys</p>
            <p className="text-sm text-muted-foreground">
              {entitlements.surveysUsed} / {Number.isFinite(entitlements.surveyLimit) ? entitlements.surveyLimit : "Unlimited"}
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-sm font-medium">Responses this month</p>
            <p className="text-sm text-muted-foreground">
              {entitlements.responsesUsed} / {entitlements.responseLimit}
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-sm font-medium">AI insights</p>
            <p className="text-sm text-muted-foreground">
              {entitlements.aiInsights ? "Included" : "Upgrade required"}
            </p>
          </div>
        </div>
        <Button asChild>
          <Link href="/pricing">View plans</Link>
        </Button>
        <p className="text-sm text-muted-foreground">
          Paid plans use Paddle checkout. Self-service subscription and payment
          method management isn’t available here yet.
        </p>
      </CardContent>
    </Card>
  )
}
