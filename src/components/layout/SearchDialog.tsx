"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search, X, ArrowRight } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { formatPrice } from "@/lib/site";
import { useFocusTrap } from "@/lib/useFocusTrap";
import { cn } from "@/lib/utils";

export function SearchDialog({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");
  const ref = useFocusTrap<HTMLDivElement>(open, onClose);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS;
    return PRODUCTS.filter((p) =>
      [p.name, p.tagline, p.familyLabel, p.collection, p.description]
        .join(" ")
        .toLowerCase()
        .includes(q)
    );
  }, [query]);

  return (
    <div
      className={cn(
        "fixed inset-0 z-[80]",
        open ? "pointer-events-auto" : "pointer-events-none"
      )}
      aria-hidden={!open}
    >
      <div
        className={cn(
          "absolute inset-0 bg-black/70 transition-opacity duration-200",
          open ? "opacity-100" : "opacity-0"
        )}
        onClick={onClose}
      />
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-label="Search finishes"
        className={cn(
          "absolute inset-x-0 top-0 mx-auto max-h-[85vh] w-full max-w-2xl overflow-hidden rounded-b-md border border-line bg-surface shadow-soft transition-all duration-200",
          open ? "translate-y-0 opacity-100" : "-translate-y-4 opacity-0"
        )}
      >
        <div className="flex items-center gap-3 border-b border-line px-5">
          <Search width={18} height={18} className="shrink-0 text-faint" />
          <input
            type="search"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search finishes - try 'grey', 'driveway' or 'Onyx'"
            aria-label="Search finishes"
            className="h-16 w-full bg-transparent text-base text-fg placeholder:text-faint focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xs text-muted hover:bg-elevated hover:text-fg"
          >
            <X width={18} height={18} />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-3">
          {results.length === 0 ? (
            <p className="px-3 py-10 text-center text-sm text-muted">
              No finishes match &ldquo;{query}&rdquo;. Try a colour, tone or
              application.
            </p>
          ) : (
            <ul className="space-y-1">
              {results.map((p) => (
                <li key={p.id}>
                  <Link
                    href={`/product/${p.slug}`}
                    onClick={onClose}
                    className="flex items-center gap-4 rounded-sm px-3 py-2.5 transition-colors hover:bg-elevated"
                  >
                    <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-sm border border-line">
                      <Image
                        src={p.image}
                        alt={p.name}
                        fill
                        sizes="48px"
                        className="object-cover"
                      />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold">
                        {p.name}
                      </span>
                      <span className="block truncate text-xs text-muted">
                        {p.familyLabel} · {p.tagline}
                      </span>
                    </span>
                    <span className="shrink-0 text-sm font-semibold">
                      {formatPrice(p.pricePerM2)}
                      <span className="text-xs font-normal text-faint">/m²</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>

        <Link
          href="/shop"
          onClick={onClose}
          className="flex items-center justify-center gap-2 border-t border-line py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-accent hover:bg-elevated"
        >
          View all finishes <ArrowRight width={14} height={14} />
        </Link>
      </div>
    </div>
  );
}
