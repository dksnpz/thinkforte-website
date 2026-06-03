"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { X, Plus, Minus, ShoppingBag, Trash2, ArrowRight } from "lucide-react";
import { useCart, cartSubtotal, cartCount, lineTotal } from "@/store/cart";
import { formatPrice, SITE } from "@/lib/site";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { useFocusTrap } from "@/lib/useFocusTrap";

export function CartDrawer() {
  const { lines, isOpen, close, setArea, setQty, removeItem } = useCart();
  const [mounted, setMounted] = useState(false);
  const trapRef = useFocusTrap<HTMLElement>(isOpen, close);
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const subtotal = mounted ? cartSubtotal(lines) : 0;
  const count = mounted ? cartCount(lines) : 0;
  const threshold = SITE.promises.freeShippingThreshold;
  const remaining = Math.max(0, threshold - subtotal);
  const progress = Math.min(100, (subtotal / threshold) * 100);

  return (
    <div
      className={cn(
        "fixed inset-0 z-[60]",
        isOpen ? "pointer-events-auto" : "pointer-events-none"
      )}
      aria-hidden={!isOpen}
    >
      <div
        className={cn(
          "absolute inset-0 bg-black/70 transition-opacity duration-300",
          isOpen ? "opacity-100" : "opacity-0"
        )}
        onClick={close}
      />
      <aside
        ref={trapRef}
        className={cn(
          "absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-surface shadow-soft transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]",
          isOpen ? "translate-x-0" : "translate-x-full"
        )}
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
      >
        <div className="flex items-center justify-between border-b border-line px-6 py-5">
          <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.16em]">
            <ShoppingBag width={17} height={17} /> Your Cart ({count})
          </h2>
          <button
            type="button"
            onClick={close}
            aria-label="Close cart"
            className="flex h-9 w-9 items-center justify-center rounded-xs text-muted hover:bg-elevated hover:text-fg"
          >
            <X width={19} height={19} />
          </button>
        </div>

        {count === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-5 px-6 text-center">
            <ShoppingBag width={40} height={40} className="text-line-strong" />
            <p className="text-muted">Your cart is empty.</p>
            <Button href="/shop" variant="secondary" onClick={close}>
              Start Shopping
            </Button>
          </div>
        ) : (
          <>
            <div className="border-b border-line px-6 py-4">
              {remaining > 0 ? (
                <p className="text-xs text-muted">
                  Add{" "}
                  <span className="font-semibold text-fg">
                    {formatPrice(remaining)}
                  </span>{" "}
                  more for free delivery
                </p>
              ) : (
                <p className="text-xs font-semibold text-accent">
                  You have unlocked free UK delivery
                </p>
              )}
              <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-line">
                <div
                  className="h-full rounded-full bg-accent transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-4">
              <ul className="space-y-5">
                {lines.map((line) => (
                  <li key={line.key} className="flex gap-4">
                    <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-sm border border-line">
                      <Image
                        src={line.image}
                        alt={line.productName}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex flex-1 flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <Link
                            href={`/product/${line.slug}`}
                            onClick={close}
                            className="text-sm font-semibold leading-tight hover:text-accent"
                          >
                            {line.productName}
                          </Link>
                          <p className="mt-0.5 text-xs text-faint">
                            {line.kind === "sample"
                              ? `Sample · ${formatPrice(line.unitPrice ?? 0)} each`
                              : `${formatPrice(line.pricePerM2)} / m²`}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeItem(line.key)}
                          aria-label="Remove item"
                          className="text-faint transition-colors hover:text-fg"
                        >
                          <Trash2 width={15} height={15} />
                        </button>
                      </div>
                      <div className="mt-auto flex items-center justify-between pt-2">
                        {line.kind === "sample" ? (
                          <div className="flex items-center border border-line">
                            <button
                              type="button"
                              aria-label="Decrease quantity"
                              onClick={() => setQty(line.key, (line.qty ?? 0) - 1)}
                              className="flex h-8 w-8 items-center justify-center text-muted hover:text-fg"
                            >
                              <Minus width={13} height={13} />
                            </button>
                            <span className="w-14 text-center text-sm font-medium">
                              {line.qty} pcs
                            </span>
                            <button
                              type="button"
                              aria-label="Increase quantity"
                              onClick={() => setQty(line.key, (line.qty ?? 0) + 1)}
                              className="flex h-8 w-8 items-center justify-center text-muted hover:text-fg"
                            >
                              <Plus width={13} height={13} />
                            </button>
                          </div>
                        ) : (
                          <div className="flex items-center border border-line">
                            <button
                              type="button"
                              aria-label="Decrease area"
                              onClick={() => setArea(line.key, line.areaM2 - 1)}
                              className="flex h-8 w-8 items-center justify-center text-muted hover:text-fg"
                            >
                              <Minus width={13} height={13} />
                            </button>
                            <span className="w-14 text-center text-sm font-medium">
                              {line.areaM2} m²
                            </span>
                            <button
                              type="button"
                              aria-label="Increase area"
                              onClick={() => setArea(line.key, line.areaM2 + 1)}
                              className="flex h-8 w-8 items-center justify-center text-muted hover:text-fg"
                            >
                              <Plus width={13} height={13} />
                            </button>
                          </div>
                        )}
                        <span className="text-sm font-semibold">
                          {formatPrice(lineTotal(line))}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-line px-6 py-5">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted">Subtotal</span>
                <span className="text-lg font-bold">{formatPrice(subtotal)}</span>
              </div>
              <p className="mt-1 text-xs text-faint">
                Shipping &amp; taxes calculated at checkout.
              </p>
              <div className="mt-4 space-y-2">
                <Button href="/checkout" fullWidth onClick={close}>
                  Checkout <ArrowRight width={16} height={16} />
                </Button>
                <Button
                  href="/shop"
                  variant="ghost"
                  fullWidth
                  size="sm"
                  onClick={close}
                >
                  Continue Shopping
                </Button>
              </div>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
