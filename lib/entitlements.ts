import type { SupabaseClient } from '@supabase/supabase-js'

import { PLANS, type PlanId } from '@/lib/plans'

export type Entitlements = {
  plan: PlanId
  surveyLimit: number
  responseLimit: number
  aiInsights: boolean
  team: boolean
  seats: number
  surveysUsed: number
  responsesUsed: number
}

function normalizePaidPlan(plan: unknown): PlanId {
  if (plan === 'team' || plan === 'team-yearly' || plan === 'team-monthly') return 'team'
  if (plan === 'pro' || plan === 'pro-yearly' || plan === 'pro-monthly') return 'pro'
  return 'free'
}

export async function getEntitlements(
  supabase: SupabaseClient,
  userId: string
): Promise<Entitlements> {
  const { data: profile } = await supabase
    .from('profiles')
    .select('subscription_plan, subscription_status')
    .eq('id', userId)
    .maybeSingle()

  const status = profile?.subscription_status
  const paidStatus = status === 'active' || status === 'trialing'
  const plan = paidStatus ? normalizePaidPlan(profile?.subscription_plan) : 'free'
  const limits = PLANS[plan]

  const { count: surveysUsed } = await supabase
    .from('surveys')
    .select('id', { count: 'exact', head: true })
    .eq('user_id', userId)

  const { data: surveyRows } = await supabase
    .from('surveys')
    .select('id')
    .eq('user_id', userId)

  const surveyIds = (surveyRows ?? []).map((row) => row.id)
  let responsesUsed = 0

  if (surveyIds.length > 0) {
    const monthStart = new Date()
    monthStart.setUTCDate(1)
    monthStart.setUTCHours(0, 0, 0, 0)

    const { count } = await supabase
      .from('responses')
      .select('id', { count: 'exact', head: true })
      .in('survey_id', surveyIds)
      .gte('submitted_at', monthStart.toISOString())

    responsesUsed = count ?? 0
  }

  return {
    plan,
    surveyLimit: limits.surveys,
    responseLimit: limits.responsesPerMonth,
    aiInsights: limits.aiInsights,
    team: limits.team,
    seats: limits.seats,
    surveysUsed: surveysUsed ?? 0,
    responsesUsed,
  }
}
