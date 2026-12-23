// app/(app)/analytics/page.tsx
import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import AnalyticsClient from './AnalyticsClient';
import { getEntitlements } from '@/lib/entitlements';

export default async function AnalyticsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect('/auth/login');
  }

  // Get all surveys owned by the user
  const { data: surveys } = await supabase
    .from('surveys')
    .select('id, title, status, created_at')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false });

  const entitlements = await getEntitlements(supabase, user.id)

  return (
    <AnalyticsClient
      surveys={surveys || []}
      aiInsightsAvailable={entitlements.aiInsights}
    />
  );
}