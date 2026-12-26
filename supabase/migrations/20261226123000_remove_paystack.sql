delete from public.subscriptions
where lower(provider) = 'paystack';

delete from public.payment_events
where lower(provider) = 'paystack';

alter table public.profiles
  drop column if exists paystack_customer_code,
  drop column if exists paystack_subscription_code,
  drop column if exists paystack_reference;

drop function if exists public.claim_payment_event(text, text);
