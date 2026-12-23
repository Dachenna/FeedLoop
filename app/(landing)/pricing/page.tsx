import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Check } from 'lucide-react'
import { PlanCheckoutButton } from '@/components/payments/plan-checkout-button'

const plans = [
  {
    name: 'Free',
    price: '$0',
    note: 'For the first survey',
    items: ['3 surveys', '50 responses / month', 'Public links', 'Response inbox'],
    href: '/auth/signup',
    cta: 'Start free',
    plan: undefined,
    featured: false,
  },
  {
    name: 'Pro',
    price: '$9',
    note: 'per month, or $90 billed yearly',
    items: ['50 surveys', '2,000 responses / month', 'AI insights', 'Card checkout'],
    plan: 'pro-monthly' as const,
    cta: 'Start Pro',
    featured: true,
  },
  {
    name: 'Team',
    price: '$29',
    note: 'per month, or $240 billed yearly',
    items: ['Unlimited surveys', '10,000 responses / month', 'AI insights', '5 seats'],
    plan: 'team-monthly' as const,
    cta: 'Start Team',
    featured: false,
  },
]

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-zinc-950 text-white">
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-20 pb-12">
        <p className="text-xs uppercase tracking-widest text-emerald-400">Pricing</p>
        <h1 className="mt-3 text-4xl sm:text-5xl font-medium tracking-tight text-white">USD, listed in public.</h1>
        <p className="mt-5 max-w-2xl text-white/70 leading-relaxed">
          Built for teams in the United States, Canada, and Germany. Secure checkout and subscription billing are handled by Paddle.
        </p>
      </section>
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-24 grid md:grid-cols-3 gap-5">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`rounded-2xl border p-6 flex flex-col ${
              plan.featured ? 'border-emerald-400/40 bg-emerald-500/5 ring-1 ring-emerald-400/30' : 'border-white/10 bg-white/3'
            }`}
          >
            <p className={plan.featured ? 'text-sm text-white' : 'text-sm text-white/80'}>{plan.name}</p>
            <p className="mt-2 text-3xl font-medium text-white">{plan.price}</p>
            <p className="text-sm text-white/90">{plan.note}</p>
            <ul className="mt-6 space-y-2 text-sm text-white/80 flex-1">
              {plan.items.map((item) => (
                <li key={item} className="flex gap-2">
                  <Check className="h-4 w-4 text-emerald-400 mt-0.5" />
                  {item}
                </li>
              ))}
            </ul>
            {plan.plan ? (
              <div className="mt-6 grid gap-2">
                <PlanCheckoutButton
                  plan={plan.plan}
                  className={plan.featured ? 'bg-white text-black hover:bg-zinc-200' : ''}
                  variant={plan.featured ? 'default' : 'outline'}
                  pendingLabel="Opening checkout…"
                >
                  {plan.name === 'Pro' ? 'Start Pro monthly' : plan.cta}
                </PlanCheckoutButton>
                {plan.plan === 'pro-monthly' && (
                  <PlanCheckoutButton
                    plan="pro-yearly"
                    variant="outline"
                    pendingLabel="Opening checkout…"
                  >
                    Choose Pro yearly — $90/year
                  </PlanCheckoutButton>
                )}
                {plan.plan === 'team-monthly' && (
                  <PlanCheckoutButton
                    plan="team-yearly"
                    variant="outline"
                    pendingLabel="Opening checkout…"
                  >
                    Choose Team yearly — $240/year
                  </PlanCheckoutButton>
                )}
              </div>
            ) : (
              <Button asChild className="mt-6" variant="outline">
                <Link href={plan.href}>{plan.cta}</Link>
              </Button>
            )}
          </div>
        ))}
      </section>
      <p className="mx-auto max-w-6xl px-4 pb-12 text-center text-sm text-white/60 sm:px-6">
        Paid subscriptions are processed by Paddle. Review the{" "}
        <Link href="/refund-policy" className="underline underline-offset-4 hover:text-white">
          refund and cancellation policy
        </Link>
        .
      </p>
    </main>
  )
}
