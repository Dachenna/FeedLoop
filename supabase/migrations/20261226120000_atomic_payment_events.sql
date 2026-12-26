alter table public.payment_events
  drop constraint if exists payment_events_pkey;

alter table public.payment_events
  add constraint payment_events_pkey primary key (provider, event_id);

create or replace function public.apply_payment_event(
  p_provider text,
  p_event_id text,
  p_user_id uuid,
  p_subscription_status text,
  p_subscription_plan text default null
)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
begin
  if p_provider is distinct from 'paddle'
     or p_event_id is null or length(p_event_id) = 0
     or p_user_id is null
     or p_subscription_status is null
     or p_subscription_status not in ('active', 'canceled', 'paused', 'past_due') then
    raise exception 'Invalid payment event';
  end if;

  if p_subscription_plan is not null
     and p_subscription_plan not in ('pro', 'pro-yearly', 'team', 'team-yearly') then
    raise exception 'Invalid subscription plan';
  end if;

  insert into public.payment_events (event_id, provider)
  values (p_event_id, p_provider)
  on conflict (provider, event_id) do nothing;

  if not found then
    return false;
  end if;

  update public.profiles
  set subscription_status = p_subscription_status,
      subscription_plan = coalesce(p_subscription_plan, subscription_plan),
      updated_at = now()
  where id = p_user_id;

  if not found then
    raise exception 'Profile not found for payment event';
  end if;

  return true;
end;
$$;

revoke all on function public.apply_payment_event(text, text, uuid, text, text)
  from public, anon, authenticated;
grant execute on function public.apply_payment_event(text, text, uuid, text, text)
  to service_role;
