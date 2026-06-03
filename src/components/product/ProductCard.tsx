"use client";

import Link from "next/link";
import Image from "next/image";
import { Plus } from "lucide-react";
import type { Product } from "@/data/types";
import { DEFAULT_AREA } from "@/data/products";
import { formatPrice } from "@/lib/site";
import { Rating } from "@/components/ui/Rating";
import { Badge } from "@/components/ui/Badge";
import { useCart } from "@/store/cart";

export function ProductCard({ product }: { product: Product }) {
  const addArea = useCart((s) => s.addArea);

  function quickAdd() {
    addArea({
      productId: product.id,
      productName: `${product.name} ${product.collection}`,
      slug: product.slug,
      image: product.image,
      pricePerM2: product.pricePerM2,
      areaM2: DEFAULT_AREA,
    });
  }

  return (
    <div className="group relative flex flex-col">
      <Link
        href={`/product/${product.slug}`}
        className="relative block aspect-square overflow-hidden rounded-sm border border-line"
      >
        <Image
          src={product.image}
          alt={`${product.name} stone carpet finish`}
          fill
          sizes="(max-width: 768px) 50vw, 25vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {product.badges[0] && (
          <span className="absolute left-3 top-3">
            <Badge variant={product.isBestSeller ? "solid" : "accent"}>
              {product.badges[0]}
            </Badge>
          </span>
        )}
      </Link>

      <button
        type="button"
        onClick={quickAdd}
        aria-label={`Quick add ${product.name}`}
        className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-fg text-canvas shadow-soft transition-all duration-300 hover:bg-white lg:translate-y-1 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100"
      >
        <Plus width={18} height={18} />
      </button>

      <div className="mt-4 flex flex-1 flex-col">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-faint">
            {product.familyLabel}
          </span>
          <Rating value={product.rating} count={product.reviewCount} size={12} />
        </div>
        <Link href={`/product/${product.slug}`}>
          <h3 className="mt-1.5 text-base font-semibold leading-snug transition-colors group-hover:text-accent">
            {product.name}
          </h3>
        </Link>
        <p className="mt-1 line-clamp-2 text-sm text-muted">{product.tagline}</p>

        <div className="mt-3 flex items-baseline gap-2">
          <span className="text-sm font-bold">
            {formatPrice(product.pricePerM2)}
            <span className="text-xs font-normal text-faint"> / m²</span>
          </span>
          {product.compareAtPerM2 && (
            <span className="text-xs text-faint line-through">
              {formatPrice(product.compareAtPerM2)}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
