"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Check,
  Lock,
  ShoppingBag,
  ChevronRight,
  Truck,
  CreditCard,
  PartyPopper,
} from "lucide-react";
import { useCart, cartSubtotal, lineTotal } from "@/store/cart";
import { formatPrice, SITE } from "@/lib/site";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

type Step = "cart" | "details" | "payment" | "done";

const field =
  "h-12 w-full rounded-xs border border-line bg-canvas px-4 text-sm text-fg placeholder:text-faint focus:border-fg focus:outline-none";

const STEP_ORDER: Step[] = ["cart", "details", "payment"];

export function CheckoutClient() {
  const { lines, setArea, setQty, removeItem, clear } = useCart();
  const [mounted, setMounted] = useState(false);
  const [step, setStep] = useState<Step>("cart");
  const [orderId, setOrderId] = useState("");

  useEffect(() => setMounted(true), []);

  const subtotal = mounted ? cartSubtotal(lines) : 0;
  const freeShip = subtotal >= SITE.promises.freeShippingThreshold;
  const shipping = subtotal === 0 || freeShip ? 0 : 9.95;
  const total = subtotal + shipping;

  function placeOrder() {
    setOrderId("TF-" + Math.floor(100000 + Math.random() * 900000));
    clear();
    setStep("done");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (!mounted) {
    return <div className="py-24 text-center text-muted">Loading your cart...</div>;
  }

  if (step === "done") {
    return (
      <div className="mx-auto max-w-xl py-16 text-center">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-accent/15 text-accent">
          <PartyPopper width={30} height={30} />
        </span>
        <h1 className="mt-6 text-3xl font-extrabold md:text-4xl">
          Order confirmed
        </h1>
        <p className="mt-3 text-muted">
          Thank you for your order. A confirmation has been sent to your email.
        </p>
        <p className="mt-6 inline-block rounded-md border border-line bg-surface px-6 py-3 text-sm">
          Order reference{" "}
          <span className="font-bold tracking-wide">{orderId}</span>
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button href="/shop" size="lg">
            Continue shopping
          </Button>
          <Button href="/guides/how-to-install-stone-carpet" variant="secondary" size="lg">
            Read the install guide
          </Button>
        </div>
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <div className="flex flex-col items-center gap-5 py-24 text-center">
        <ShoppingBag width={44} height={44} className="text-line-strong" />
        <h1 className="text-2xl font-bold">Your cart is empty</h1>
        <p className="max-w-sm text-muted">
          Add a kit or some materials and they will show up here, ready to
          checkout.
        </p>
        <Button href="/shop" size="lg">
          Browse the shop
        </Button>
      </div>
    );
  }

  const stepIndex = STEP_ORDER.indexOf(step);

  return (
    <div>
      {/* Stepper */}
      <ol className="mb-10 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em]">
        {STEP_ORDER.map((s, i) => (
          <li key={s} className="flex items-center gap-2">
            <span
              className={cn(
                "flex h-7 w-7 items-center justify-center rounded-full border",
                i <= stepIndex
                  ? "border-accent bg-accent text-canvas"
                  : "border-line text-faint"
              )}
            >
              {i < stepIndex ? <Check width={14} height={14} /> : i + 1}
            </span>
            <span className={i <= stepIndex ? "text-fg" : "text-faint"}>
              {s === "cart" ? "Cart" : s === "details" ? "Details" : "Payment"}
            </span>
            {i < STEP_ORDER.length - 1 && (
              <ChevronRight width={14} height={14} className="text-faint" />
            )}
          </li>
        ))}
      </ol>

      <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr]">
        <div>
          {step === "cart" && (
            <div className="space-y-5">
              {lines.map((line) => (
                <div
                  key={line.key}
                  className="flex gap-4 border-b border-line pb-5"
                >
                  <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-sm border border-line">
                    <Image
                      src={line.image}
                      alt={line.productName}
                      fill
                      sizes="96px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col">
                    <div className="flex justify-between gap-3">
                      <div>
                        <p className="font-semibold">{line.productName}</p>
                        <p className="text-sm text-faint">
                          {line.kind === "sample"
                            ? `Sample · ${formatPrice(line.unitPrice ?? 0)} each`
                            : `${formatPrice(line.pricePerM2)} / m²`}
                        </p>
                      </div>
                      <p className="font-semibold">
                        {formatPrice(lineTotal(line))}
                      </p>
                    </div>
                    <div className="mt-auto flex items-center justify-between pt-3">
                      {line.kind === "sample" ? (
                        <div className="flex items-center border border-line">
                          <button
                            type="button"
                            aria-label="Decrease quantity"
                            onClick={() => setQty(line.key, (line.qty ?? 0) - 1)}
                            className="flex h-9 w-9 items-center justify-center text-muted hover:text-fg"
                          >
                            -
                          </button>
                          <span className="w-16 text-center text-sm">
                            {line.qty} pcs
                          </span>
                          <button
                            type="button"
                            aria-label="Increase quantity"
                            onClick={() => setQty(line.key, (line.qty ?? 0) + 1)}
                            className="flex h-9 w-9 items-center justify-center text-muted hover:text-fg"
                          >
                            +
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center border border-line">
                          <button
                            type="button"
                            aria-label="Decrease area"
                            onClick={() => setArea(line.key, line.areaM2 - 1)}
                            className="flex h-9 w-9 items-center justify-center text-muted hover:text-fg"
                          >
                            -
                          </button>
                          <span className="w-16 text-center text-sm">
                            {line.areaM2} m²
                          </span>
                          <button
                            type="button"
                            aria-label="Increase area"
                            onClick={() => setArea(line.key, line.areaM2 + 1)}
                            className="flex h-9 w-9 items-center justify-center text-muted hover:text-fg"
                          >
                            +
                          </button>
                        </div>
                      )}
                      <button
                        type="button"
                        onClick={() => removeItem(line.key)}
                        className="text-xs text-faint underline-offset-2 hover:text-fg hover:underline"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              <Button onClick={() => setStep("details")} size="lg" fullWidth>
                Continue to details
              </Button>
            </div>
          )}

          {step === "details" && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setStep("payment");
              }}
              className="space-y-5"
            >
              <h2 className="flex items-center gap-2 text-lg font-bold">
                <Truck width={18} height={18} className="text-accent" /> Delivery
                details
              </h2>
              <div className="grid gap-5 sm:grid-cols-2">
                <input required className={field} placeholder="First name" aria-label="First name" autoComplete="given-name" />
                <input required className={field} placeholder="Last name" aria-label="Last name" autoComplete="family-name" />
              </div>
              <input required type="email" className={field} placeholder="Email address" aria-label="Email address" autoComplete="email" />
              <input required className={field} placeholder="Address line 1" aria-label="Address line 1" autoComplete="address-line1" />
              <input className={field} placeholder="Address line 2 (optional)" aria-label="Address line 2 (optional)" autoComplete="address-line2" />
              <div className="grid gap-5 sm:grid-cols-2">
                <input required className={field} placeholder="City" aria-label="City" autoComplete="address-level2" />
                <input required className={field} placeholder="Postcode" aria-label="Postcode" autoComplete="postal-code" />
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button
                  type="button"
                  variant="secondary"
                  size="lg"
                  onClick={() => setStep("cart")}
                >
                  Back
                </Button>
                <Button type="submit" size="lg" fullWidth>
                  Continue to payment
                </Button>
              </div>
            </form>
          )}

          {step === "payment" && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                placeOrder();
              }}
              className="space-y-5"
            >
              <h2 className="flex items-center gap-2 text-lg font-bold">
                <CreditCard width={18} height={18} className="text-accent" /> Payment
              </h2>
              <div className="rounded-md border border-dashed border-line-strong bg-surface p-4 text-sm text-muted">
                <p className="flex items-center gap-2 font-medium text-fg">
                  <Lock width={14} height={14} /> Demo checkout
                </p>
                <p className="mt-1">
                  This is a frontend demo - no real payment is taken and card
                  details are not stored.
                </p>
              </div>
              <input className={field} placeholder="Card number" aria-label="Card number" inputMode="numeric" autoComplete="cc-number" defaultValue="4242 4242 4242 4242" />
              <div className="grid gap-5 sm:grid-cols-2">
                <input className={field} placeholder="MM / YY" aria-label="Card expiry date" autoComplete="cc-exp" defaultValue="12 / 28" />
                <input className={field} placeholder="CVC" aria-label="Card security code" inputMode="numeric" autoComplete="cc-csc" defaultValue="123" />
              </div>
              <input className={field} placeholder="Name on card" aria-label="Name on card" autoComplete="cc-name" />
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button
                  type="button"
                  variant="secondary"
                  size="lg"
                  onClick={() => setStep("details")}
                >
                  Back
                </Button>
                <Button type="submit" size="lg" fullWidth>
                  <Lock width={16} height={16} /> Pay {formatPrice(total)}
                </Button>
              </div>
            </form>
          )}
        </div>

        {/* Summary */}
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-md border border-line bg-surface p-6">
            <h2 className="text-sm font-bold uppercase tracking-[0.14em]">
              Order summary
            </h2>
            <ul className="mt-5 space-y-3">
              {lines.map((line) => (
                <li key={line.key} className="flex justify-between gap-3 text-sm">
                  <span className="text-muted">
                    {line.productName}{" "}
                    ({line.kind === "sample"
                      ? `×${line.qty}`
                      : `${line.areaM2} m²`})
                  </span>
                  <span>{formatPrice(lineTotal(line))}</span>
                </li>
              ))}
            </ul>
            <div className="mt-5 space-y-2 border-t border-line pt-5 text-sm">
              <div className="flex justify-between">
                <span className="text-muted">Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">Delivery</span>
                <span>{shipping === 0 ? "Free" : formatPrice(shipping)}</span>
              </div>
            </div>
            <div className="mt-5 flex items-center justify-between border-t border-line pt-5">
              <span className="font-semibold">Total</span>
              <span className="text-xl font-bold">{formatPrice(total)}</span>
            </div>
            <p className="mt-4 flex items-center gap-2 text-xs text-faint">
              <Lock width={13} height={13} /> Secure 256-bit encrypted checkout
            </p>
          </div>
          <Link
            href="/shop"
            className="mt-4 block text-center text-xs font-semibold uppercase tracking-[0.12em] text-muted hover:text-fg"
          >
            Continue shopping
          </Link>
        </aside>
      </div>
    </div>
  );
}
