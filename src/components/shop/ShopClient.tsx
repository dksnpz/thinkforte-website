"use client";

import { useMemo, useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import type { Product, StoneFamily } from "@/data/types";
import { FAMILY_LABELS } from "@/data/types";
import { ProductCard } from "@/components/product/ProductCard";
import { cn } from "@/lib/utils";

type SortKey = "featured" | "price-asc" | "price-desc" | "rating";

const FAMILIES: { id: StoneFamily | "all"; label: string }[] = [
  { id: "all", label: "All Finishes" },
  { id: "light", label: FAMILY_LABELS.light },
  { id: "neutral", label: FAMILY_LABELS.neutral },
  { id: "warm", label: FAMILY_LABELS.warm },
  { id: "cool", label: FAMILY_LABELS.cool },
  { id: "dark", label: FAMILY_LABELS.dark },
];

const SORTS: { id: SortKey; label: string }[] = [
  { id: "featured", label: "Featured" },
  { id: "price-asc", label: "Price: Low to High" },
  { id: "price-desc", label: "Price: High to Low" },
  { id: "rating", label: "Top Rated" },
];

export function ShopClient({
  products,
  initialFamily = "all",
}: {
  products: Product[];
  initialFamily?: StoneFamily | "all";
}) {
  const [family, setFamily] = useState<StoneFamily | "all">(initialFamily);
  const [sort, setSort] = useState<SortKey>("featured");

  const filtered = useMemo(() => {
    let list = products.slice();
    if (family !== "all") list = list.filter((p) => p.family === family);

    switch (sort) {
      case "price-asc":
        list.sort((a, b) => a.pricePerM2 - b.pricePerM2);
        break;
      case "price-desc":
        list.sort((a, b) => b.pricePerM2 - a.pricePerM2);
        break;
      case "rating":
        list.sort((a, b) => b.rating - a.rating);
        break;
      default:
        list.sort(
          (a, b) => Number(b.isFeatured ?? 0) - Number(a.isFeatured ?? 0)
        );
    }
    return list;
  }, [products, family, sort]);

  return (
    <div className="grid gap-10 lg:grid-cols-[240px_1fr]">
      {/* Sidebar filters (desktop) */}
      <aside className="hidden lg:sticky lg:top-28 lg:block lg:self-start">
        <div className="flex items-center gap-2 border-b border-line pb-4">
          <SlidersHorizontal width={16} height={16} className="text-accent" />
          <span className="text-sm font-bold uppercase tracking-[0.14em]">
            Filter by tone
          </span>
        </div>

        <ul className="space-y-1 py-6">
          {FAMILIES.map((fam) => (
            <li key={fam.id}>
              <button
                type="button"
                onClick={() => setFamily(fam.id)}
                className={cn(
                  "w-full rounded-xs px-3 py-2 text-left text-sm transition-colors",
                  family === fam.id
                    ? "bg-elevated font-semibold text-fg"
                    : "text-muted hover:text-fg"
                )}
              >
                {fam.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="rounded-md border border-line bg-surface p-5 text-sm leading-relaxed text-muted">
          <p className="font-semibold text-fg">One kit. Any size.</p>
          <p className="mt-2">
            Every finish is priced per m² - enter your exact area on the product
            page and we build the kit to fit.
          </p>
        </div>
      </aside>

      {/* Grid */}
      <div>
        {/* Mobile tone filters */}
        <div className="-mx-5 mb-6 flex gap-2 overflow-x-auto px-5 pb-1 lg:hidden">
          {FAMILIES.map((fam) => (
            <button
              key={fam.id}
              type="button"
              onClick={() => setFamily(fam.id)}
              className={cn(
                "shrink-0 rounded-full border px-4 py-2 text-xs font-semibold transition-colors",
                family === fam.id
                  ? "border-fg bg-fg text-canvas"
                  : "border-line text-muted hover:text-fg"
              )}
            >
              {fam.label}
            </button>
          ))}
        </div>

        <div className="mb-8 flex items-center justify-between gap-4 border-b border-line pb-4">
          <p className="text-sm text-muted">
            <span className="font-semibold text-fg">{filtered.length}</span>{" "}
            finishes
          </p>
          <label className="flex items-center gap-2 text-sm">
            <span className="hidden text-faint sm:inline">Sort by</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className="rounded-xs border border-line bg-canvas px-3 py-2 text-sm text-fg focus:border-fg focus:outline-none"
            >
              {SORTS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        {filtered.length > 0 ? (
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-3">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <p className="py-20 text-center text-muted">
            No finishes match this filter.
          </p>
        )}
      </div>
    </div>
  );
}
