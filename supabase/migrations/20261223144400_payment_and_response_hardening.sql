create table if not exists public.payment_events (
  event_id text primary key,
  provider text not null,
  received_at timestamptz not null default timezone('utc', now())
);

alter table public.payment_events enable row level security;

create or replace function public.claim_payment_event(
  p_provider text,
  p_event_id text
)
returns boolean
language sql
security definer
set search_path = public
as $$
  insert into public.payment_events (event_id, provider)
  values (p_event_id, p_provider)
  on conflict (event_id) do nothing
  returning true;
$$;

revoke all on function public.claim_payment_event(text, text) from public;
grant execute on function public.claim_payment_event(text, text) to service_role;

create or replace function public.submit_survey_response(
  p_survey_id uuid,
  p_answers jsonb,
  p_respondent_email text default null
)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  v_owner_id uuid;
  v_status text;
  v_anonymous boolean;
  v_plan text;
  v_subscription_status text;
  v_limit integer;
  v_usage integer;
  v_response_id uuid;
begin
  select s.user_id, s.status, s.anonymous
  into v_owner_id, v_status, v_anonymous
  from public.surveys s
  where s.id = p_survey_id
  for update;

  if v_owner_id is null or v_status <> 'active' then
    raise exception 'Survey not available';
  end if;

  select p.subscription_plan, p.subscription_status
  into v_plan, v_subscription_status
  from public.profiles p
  where p.id = v_owner_id
  for update;

  if v_subscription_status not in ('active', 'trialing') then
    v_plan := 'free';
  end if;

  v_limit := case v_plan
    when 'team' then 10000
    when 'pro' then 2000
    when 'pro-yearly' then 2000
    else 50
  end;

  select count(*)
  into v_usage
  from public.responses r
  where r.survey_id in (
    select s.id from public.surveys s where s.user_id = v_owner_id
  )
  and r.submitted_at >= date_trunc('month', timezone('utc', now()));

  if v_usage >= v_limit then
    raise exception 'Monthly response limit reached';
  end if;

  insert into public.responses (
    survey_id,
    answers,
    respondent_email
  )
  values (
    p_survey_id,
    p_answers,
    case when v_anonymous then null else nullif(trim(p_respondent_email), '') end
  )
  returning id into v_response_id;

  return v_response_id;
end;
$$;

revoke all on function public.submit_survey_response(uuid, jsonb, text) from public;
grant execute on function public.submit_survey_response(uuid, jsonb, text) to anon, authenticated;
