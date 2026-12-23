"use client";

import { useState, type ComponentProps, type ReactNode } from "react";
import { initializePaddle } from "@paddle/paddle-js";
import { createCheckout, type CheckoutPlan } from "@/app/action/payment";
import { Button } from "@/components/ui/button";
import { notify } from "@/lib/notify";

type Props = {
  plan: CheckoutPlan;
  children: ReactNode;
  className?: string;
  variant?: ComponentProps<typeof Button>["variant"];
  pendingLabel?: string;
};

export function PlanCheckoutButton({
  plan,
  children,
  className,
  variant,
  pendingLabel = "Starting checkout…",
}: Props) {
  const [busy, setBusy] = useState(false);

  const handleClick = async () => {
    if (busy) return
    setBusy(true);
    try {
      let paddle;
      if (plan !== "free") {
        const token = process.env.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN;
        if (!token) {
          notify.error("Paddle client token is not configured.");
          return;
        }

        paddle = await initializePaddle({
          environment:
            process.env.NEXT_PUBLIC_PADDLE_ENVIRONMENT === "production"
              ? "production"
              : "sandbox",
          token,
        });
        if (!paddle) {
          notify.error("Could not initialize Paddle Checkout.");
          return;
        }
      }

      const result = await createCheckout(plan);
      if (result.error) {
        notify.error(result.error);
        return;
      }

      if (result.transactionId && paddle) {
        paddle.Checkout.open({
          transactionId: result.transactionId,
          settings: {
            displayMode: "overlay",
            theme: "dark",
            successUrl: `${window.location.origin}/settings?billing=success`,
          },
        });
        return;
      }

      notify.success(result.message || "Plan activated successfully.");
    } catch (error) {
      console.error("[Paddle] checkout failed", error);
      notify.error("Could not start checkout. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <Button
      type="button"
      className={className}
      variant={variant}
      disabled={busy}
      onClick={handleClick}
    >
      {busy ? pendingLabel : children}
    </Button>
  );
}
