import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Refund & Cancellation Policy | FeedLoop",
  description:
    "Learn how to cancel a FeedLoop subscription and request a refund for purchases made through Paddle.",
}

export default function RefundPolicyPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <article className="mx-auto max-w-3xl px-6 py-16 sm:px-8">
        <header className="mb-10 border-b pb-8">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Refund &amp; Cancellation Policy
          </h1>
          <p className="mt-3 text-sm text-muted-foreground">
            Last updated: December 21, 2026
          </p>
          <p className="mt-5 leading-relaxed text-muted-foreground">
            This policy explains how cancellations and refund requests work for
            FeedLoop subscriptions purchased through Paddle. Paddle acts as the
            reseller and merchant of record for these purchases.
          </p>
        </header>

        <div className="space-y-8 leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-xl font-semibold">Subscription renewals</h2>
            <p>
              Paid subscriptions renew automatically for the billing interval
              shown at checkout until canceled. The price, billing interval, and
              applicable taxes are shown during checkout.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold">How to cancel</h2>
            <p>
              Use the subscription-management link in your Paddle confirmation
              email or visit{" "}
              <a
                href="https://paddle.net"
                className="text-primary underline underline-offset-4"
              >
                Paddle.net
              </a>{" "}
              to request cancellation. Cancellation takes effect at the end of
              the current billing period and prevents future renewals. It does
              not automatically refund a charge for the current period.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold">How to request a refund</h2>
            <p>
              Submit a refund request through the link in your Paddle receipt or
              at Paddle.net. Paddle reviews requests under its{" "}
              <a
                href="https://www.paddle.com/legal/refund-policy"
                className="text-primary underline underline-offset-4"
              >
                Refund Policy
              </a>{" "}
              and the laws that apply to your purchase. Refund eligibility and
              processing are determined under those rules.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold">Product access issues</h2>
            <p>
              If a technical issue prevents you from accessing a paid feature,
              contact us at{" "}
              <a
                href="mailto:davidinprograming@gmail.com"
                className="text-primary underline underline-offset-4"
              >
                davidinprograming@gmail.com
              </a>{" "}
              so we can try to resolve it. If the issue is not resolved, contact
              Paddle through Paddle.net to discuss your order or refund request.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold">Your legal rights</h2>
            <p>
              This policy does not limit any non-waivable rights you may have
              under applicable law, including statutory cancellation,
              withdrawal, or refund rights. Your rights may depend on your
              location and whether you purchased FeedLoop for business or
              personal use. If this policy conflicts with a mandatory legal
              right, that legal right applies.
            </p>
          </section>
        </div>
      </article>
    </main>
  )
}
