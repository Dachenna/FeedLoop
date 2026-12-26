alter table public.profiles enable row level security;
alter table public.subscriptions enable row level security;
alter table public.payment_events enable row level security;

drop policy if exists profiles_select_own on public.profiles;
create policy profiles_select_own
  on public.profiles
  for select
  to authenticated
  using (id = (select auth.uid()));

drop policy if exists profiles_select_own_guard on public.profiles;
create policy profiles_select_own_guard
  on public.profiles
  as restrictive
  for select
  to authenticated
  using (id = (select auth.uid()));

drop policy if exists profiles_update_own on public.profiles;
create policy profiles_update_own
  on public.profiles
  for update
  to authenticated
  using (id = (select auth.uid()))
  with check (id = (select auth.uid()));

drop policy if exists profiles_update_own_guard on public.profiles;
create policy profiles_update_own_guard
  on public.profiles
  as restrictive
  for update
  to authenticated
  using (id = (select auth.uid()))
  with check (id = (select auth.uid()));

revoke all privileges on table public.profiles
  from public, anon, authenticated;
revoke all privileges on table public.subscriptions
  from public, anon, authenticated;
revoke all privileges on table public.payment_events
  from public, anon, authenticated;

grant select on table public.profiles to authenticated;
grant update (full_name) on table public.profiles to authenticated;

grant all privileges on table public.profiles to service_role;
grant all privileges on table public.subscriptions to service_role;
grant all privileges on table public.payment_events to service_role;

create or replace function public.activate_free_plan()
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user_id uuid := auth.uid();
begin
  if v_user_id is null then
    raise exception 'Authentication is required';
  end if;

  update public.profiles
  set subscription_plan = 'free',
      subscription_status = 'active',
      updated_at = now()
  where id = v_user_id;

  if not found then
    raise exception 'Profile not found';
  end if;
end;
$$;

revoke all on function public.activate_free_plan()
  from public, anon, authenticated;
grant execute on function public.activate_free_plan()
  to authenticated;
