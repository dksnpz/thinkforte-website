"use client";

import { useState } from "react";
import { Check, Sparkles } from "lucide-react";
import type { Product } from "@/data/types";
import { SAMPLE_PRICE } from "@/data/products";
import { formatPrice } from "@/lib/site";
import { useCart } from "@/store/cart";
import { cn } from "@/lib/utils";

export function SampleButton({
  product,
  className,
}: {
  product: Product;
  className?: string;
}) {
  const addSample = useCart((s) => s.addSample);
  const [added, setAdded] = useState(false);

  function order() {
    addSample({
      productId: product.id,
      productName: `${product.name} sample`,
      slug: product.slug,
      image: product.image,
      unitPrice: SAMPLE_PRICE,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2200);
  }

  return (
    <div className={cn("rounded-md border border-dashed border-line-strong bg-surface/60 p-4", className)}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-start gap-2.5">
          <Sparkles width={18} height={18} className="mt-0.5 shrink-0 text-accent" />
          <div>
            <p className="text-sm font-semibold">Not sure yet? Order a sample</p>
            <p className="mt-0.5 text-xs text-muted">
              See {product.name} in your own light. {formatPrice(SAMPLE_PRICE)},
              refunded against your first kit.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={order}
          className={cn(
            "inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-xs border px-4 text-sm font-semibold transition-colors",
            added
              ? "border-accent bg-accent text-canvas"
              : "border-line-strong text-fg hover:border-fg"
          )}
        >
          {added ? (
            <>
              <Check width={15} height={15} /> Added
            </>
          ) : (
            <>Order a sample</>
          )}
        </button>
      </div>
    </div>
  );
}
