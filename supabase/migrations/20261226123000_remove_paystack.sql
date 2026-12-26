delete from public.subscriptions
where provider is distinct from 'paddle';

delete from public.payment_events
where provider is distinct from 'paddle';

alter table public.subscriptions
  add constraint subscriptions_provider_paddle_only
  check (provider is not null and provider = 'paddle');

alter table public.payment_events
  add constraint payment_events_provider_paddle_only
  check (provider is not null and provider = 'paddle');

alter table public.profiles
  drop column if exists paystack_customer_code,
  drop column if exists paystack_subscription_code,
  drop column if exists paystack_reference;

drop function if exists public.claim_payment_event(text, text);
