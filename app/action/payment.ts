'use server';

import { createClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';

export type CheckoutPlan = 'free' | 'pro-monthly' | 'pro-yearly' | 'pro' | 'team';

const PADDLE_API_URL =
  process.env.NEXT_PUBLIC_PADDLE_ENVIRONMENT === 'production'
    ? 'https://api.paddle.com'
    : 'https://sandbox-api.paddle.com';

const PADDLE_PRICE_IDS: Partial<Record<CheckoutPlan, string>> = {
  pro: process.env.NEXT_PUBLIC_PADDLE_PRO_MONTHLY_PRICE_ID,
  'pro-monthly': process.env.NEXT_PUBLIC_PADDLE_PRO_MONTHLY_PRICE_ID,
  'pro-yearly': process.env.NEXT_PUBLIC_PADDLE_PRO_YEARLY_PRICE_ID,
  team: process.env.NEXT_PUBLIC_PADDLE_TEAM_PRICE_ID,
};

function storedPlan(plan: CheckoutPlan) {
  return plan === 'pro-monthly' ? 'pro' : plan;
}

export async function createCheckout(plan: CheckoutPlan): Promise<{
  error?: string;
  success?: boolean;
  message?: string;
  transactionId?: string;
}> {
  if (!['free', 'pro-monthly', 'pro-yearly', 'pro', 'team'].includes(plan)) {
    return { error: 'Invalid plan selected' };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: 'You must be logged in to continue' };
  }

  if (plan === 'free') {
    const { error } = await supabase
      .from('profiles')
      .update({
        subscription_plan: 'free',
        subscription_status: 'active',
        updated_at: new Date().toISOString(),
      })
      .eq('id', user.id);

    if (error) {
      console.error('[Billing] free plan update', error.message);
      return { error: 'Failed to activate free plan' };
    }

    revalidatePath('/dashboard');
    revalidatePath('/settings');
    return {
      success: true,
      message: 'Free plan activated successfully!',
    };
  }

  const priceId = PADDLE_PRICE_IDS[plan];
  if (!priceId) {
    return { error: `Paddle price ID is not configured for the ${plan} plan` };
  }

  const secret = process.env.NEXT_PUBLIC_PADDLE_SECRET_TOKEN;
  if (!secret) {
    return { error: 'Paddle is not configured. Add PADDLE_SECRET_TOKEN to the server environment.' };
  }

  try {
    const response = await fetch(`${PADDLE_API_URL}/transactions`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${secret}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        items: [{ price_id: priceId, quantity: 1 }],
        collection_mode: 'automatic',
        custom_data: {
          user_id: user.id,
          plan: storedPlan(plan),
        },
      }),
    });

    const data = (await response.json()) as {
      data?: { id?: string };
      error?: { detail?: string; message?: string };
    };

    if (!response.ok || !data.data?.id) {
      console.error('[Paddle] transaction creation failed', data);
      return {
        error: data.error?.detail || data.error?.message || 'Failed to start Paddle checkout',
      };
    }

    return {
      success: true,
      transactionId: data.data.id,
    };
  } catch (error) {
    console.error('[Paddle] transaction creation error', error);
    return { error: 'Something went wrong starting checkout. Try again.' };
  }
}
