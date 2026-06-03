"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Check, ShoppingBag, Minus, Plus, Truck, Clock } from "lucide-react";
import type { Product } from "@/data/types";
import { kitPrice, MIN_AREA, DEFAULT_AREA } from "@/data/products";
import { formatPrice } from "@/lib/site";
import { Button } from "@/components/ui/Button";
import { useCart } from "@/store/cart";
import { cn } from "@/lib/utils";

interface Props {
  products: Product[];
  defaultProductId?: string;
  /** Lock the colour (used on the product page) */
  lockProduct?: boolean;
  title?: string;
  className?: string;
}

const QUICK = [5, 10, 20, 50];

export function KitConfigurator({
  products,
  defaultProductId,
  lockProduct,
  title = "Build your kit",
  className,
}: Props) {
  const addArea = useCart((s) => s.addArea);

  const [productId, setProductId] = useState(
    defaultProductId ?? products[0]?.id
  );
  const [area, setArea] = useState<string>(String(DEFAULT_AREA));
  const [waste, setWaste] = useState(true);
  const [added, setAdded] = useState(false);

  const product = products.find((p) => p.id === productId) ?? products[0];
  const showPicker = !lockProduct && products.length > 1;

  const rawArea = Math.max(0, parseFloat(area) || 0);
  const effectiveArea = useMemo(
    () => Math.round((waste ? rawArea * 1.1 : rawArea) * 10) / 10,
    [rawArea, waste]
  );

  const unitPrice = product?.pricePerM2 ?? 0;
  const total = product ? kitPrice(unitPrice, effectiveArea) : 0;
  const compareTotal = product?.compareAtPerM2
    ? kitPrice(product.compareAtPerM2, effectiveArea)
    : 0;

  function step(delta: number) {
    const next = Math.max(MIN_AREA, Math.round((rawArea + delta) * 10) / 10);
    setArea(String(next));
    setAdded(false);
  }

  function add() {
    if (!product || effectiveArea < MIN_AREA) return;
    addArea({
      productId: product.id,
      productName: `${product.name} ${product.collection}`,
      slug: product.slug,
      image: product.image,
      pricePerM2: product.pricePerM2,
      areaM2: effectiveArea,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2200);
  }

  return (
    <>
    <div
      className={cn(
        "rounded-md border border-line bg-surface p-6 md:p-7",
        className
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-sm font-bold uppercase tracking-[0.16em]">{title}</h3>
        <span className="text-sm text-muted">
          <span className="font-semibold text-fg">{formatPrice(unitPrice)}</span>{" "}
          / m²
        </span>
      </div>

      {showPicker && product && (
        <div className="mt-5">
          <span className="mb-3 block text-xs font-semibold uppercase tracking-[0.12em] text-muted">
            Finish:{" "}
            <span className="font-bold text-fg">{product.name}</span>
          </span>
          <div className="flex flex-wrap gap-3">
            {products.map((p) => {
              const selected = p.id === productId;
              return (
                <button
                  key={p.id}
                  type="button"
                  aria-label={p.name}
                  aria-pressed={selected}
                  title={p.name}
                  onClick={() => {
                    setProductId(p.id);
                    setAdded(false);
                  }}
                  className={cn(
                    "relative h-12 w-12 rounded-full transition-all duration-200",
                    "ring-2 ring-offset-2 ring-offset-surface",
                    selected
                      ? "scale-110 ring-accent"
                      : "ring-transparent hover:ring-line-strong"
                  )}
                >
                  <span className="absolute inset-0 overflow-hidden rounded-full ring-1 ring-inset ring-black/30">
                    <Image src={p.image} alt={p.name} fill className="object-cover" sizes="48px" />
                  </span>
                  {selected && (
                    <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-canvas shadow-soft">
                      <Check width={12} height={12} strokeWidth={3} />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Area input */}
      <div className="mt-6">
        <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-muted">
          Area you need (m²)
        </span>
        <div className="flex items-stretch gap-2">
          <button
            type="button"
            aria-label="Decrease area"
            onClick={() => step(-1)}
            className="flex h-12 w-12 shrink-0 items-center justify-center border border-line text-muted hover:text-fg"
          >
            <Minus width={16} height={16} />
          </button>
          <input
            type="number"
            min={MIN_AREA}
            inputMode="decimal"
            value={area}
            onChange={(e) => {
              setArea(e.target.value);
              setAdded(false);
            }}
            className="h-12 w-full flex-1 rounded-xs border border-line bg-canvas px-4 text-center text-base font-semibold text-fg focus:border-fg focus:outline-none"
          />
          <button
            type="button"
            aria-label="Increase area"
            onClick={() => step(1)}
            className="flex h-12 w-12 shrink-0 items-center justify-center border border-line text-muted hover:text-fg"
          >
            <Plus width={16} height={16} />
          </button>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {QUICK.map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => {
                setArea(String(q));
                setAdded(false);
              }}
              className={cn(
                "rounded-xs border px-3 py-1.5 text-xs font-medium transition-colors",
                String(q) === area
                  ? "border-fg text-fg"
                  : "border-line text-muted hover:text-fg"
              )}
            >
              {q} m²
            </button>
          ))}
        </div>
      </div>

      <label className="mt-5 flex cursor-pointer items-center gap-2.5 text-sm text-muted">
        <input
          type="checkbox"
          checked={waste}
          onChange={(e) => {
            setWaste(e.target.checked);
            setAdded(false);
          }}
          className="h-4 w-4 accent-[#c2a079]"
        />
        Add 10% for cuts &amp; waste (recommended)
      </label>

      {/* Result */}
      <div className="mt-6 flex items-end justify-between border-t border-line pt-6">
        <div>
          {rawArea > 0 ? (
            <p className="text-xs text-faint">
              Covers {effectiveArea} m²{waste ? " (incl. 10%)" : ""}
            </p>
          ) : (
            <p className="text-xs text-faint">Enter your area to see the price</p>
          )}
          <div className="mt-0.5 flex items-end gap-2">
            <p className="text-2xl font-bold">{formatPrice(total)}</p>
            {compareTotal > total && total > 0 && (
              <p className="mb-1 text-sm text-faint line-through">
                {formatPrice(compareTotal)}
              </p>
            )}
          </div>
        </div>
        <Button
          onClick={add}
          variant={added ? "accent" : "primary"}
          size="lg"
        >
          {added ? (
            <>
              <Check width={16} height={16} /> Added
            </>
          ) : (
            <>
              <ShoppingBag width={16} height={16} /> Add to cart
            </>
          )}
        </Button>
      </div>

      {/* Reassurance */}
      <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs text-faint">
        <span className="inline-flex items-center gap-1.5">
          <Truck width={13} height={13} className="text-accent" /> Free delivery
          over £250
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Clock width={13} height={13} className="text-accent" /> Order before
          1pm ships today
        </span>
      </div>
    </div>

    {/* Sticky mobile add-to-cart bar (product page only) */}
    {lockProduct && product && (
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-surface/95 px-4 py-3 backdrop-blur-xl lg:hidden">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate text-xs text-faint">
              {product.name} · {effectiveArea > 0 ? `${effectiveArea} m²` : "Choose area"}
            </p>
            <p className="text-lg font-bold leading-tight">{formatPrice(total)}</p>
          </div>
          <Button onClick={add} variant={added ? "accent" : "primary"} size="lg">
            {added ? (
              <>
                <Check width={16} height={16} /> Added
              </>
            ) : (
              <>
                <ShoppingBag width={16} height={16} /> Add to cart
              </>
            )}
          </Button>
        </div>
      </div>
    )}
    </>
  );
}
