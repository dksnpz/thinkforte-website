import Link from "next/link";
import Image from "next/image";
import { Check, Truck, ShieldCheck, Undo2 } from "lucide-react";
import type { Product } from "@/data/types";
import { PRODUCTS } from "@/data/products";
import { formatPrice } from "@/lib/site";
import { Rating } from "@/components/ui/Rating";
import { Badge } from "@/components/ui/Badge";
import { KitConfigurator } from "@/components/product/KitConfigurator";
import { SampleButton } from "@/components/product/SampleButton";

export function ProductDetail({ product }: { product: Product }) {
  const otherFinishes = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 8);

  return (
    <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
      {/* Visual */}
      <div className="lg:sticky lg:top-28 lg:self-start">
        <div className="relative aspect-square overflow-hidden rounded-md border border-line">
          <Image
            src={product.image}
            alt={`${product.name} stone carpet finish`}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_30%,transparent_45%,rgba(0,0,0,0.25))]" />
        </div>
        <p className="mt-3 text-center text-xs text-faint">
          Sealed {product.name} finish - actual poured texture
        </p>
      </div>

      {/* Info */}
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-accent">
            {product.collection}
          </span>
          {product.badges.map((b) => (
            <Badge key={b}>{b}</Badge>
          ))}
        </div>

        <h1 className="mt-3 text-3xl font-extrabold leading-tight md:text-4xl">
          {product.name}
        </h1>
        <p className="mt-3 text-lg text-muted">{product.tagline}</p>

        <div className="mt-4">
          <Rating value={product.rating} count={product.reviewCount} />
        </div>

        <div className="mt-6 flex items-end gap-3">
          <span className="text-3xl font-bold">
            {formatPrice(product.pricePerM2)}
            <span className="text-base font-normal text-faint"> / m²</span>
          </span>
          {product.compareAtPerM2 && (
            <span className="mb-1 text-lg text-faint line-through">
              {formatPrice(product.compareAtPerM2)}
            </span>
          )}
          {product.compareAtPerM2 && (
            <Badge variant="accent" className="mb-1.5">
              Save {formatPrice(product.compareAtPerM2 - product.pricePerM2)}/m²
            </Badge>
          )}
        </div>

        {/* Configurator (custom area) - primary CTA kept high on the page */}
        <div className="mt-6">
          <KitConfigurator
            products={[product]}
            lockProduct
            title="Choose your area"
          />
        </div>

        {/* Sample order - low-commitment secondary action */}
        <div className="mt-4">
          <SampleButton product={product} />
        </div>

        {/* Trust badges */}
        <div className="mt-7 grid grid-cols-1 gap-3 border-t border-line pt-7 sm:grid-cols-3">
          <div className="flex items-center gap-2.5 text-sm text-muted">
            <Truck width={18} height={18} className="text-accent" /> Free delivery
            over £250
          </div>
          <div className="flex items-center gap-2.5 text-sm text-muted">
            <ShieldCheck width={18} height={18} className="text-accent" /> 15-year
            warranty
          </div>
          <div className="flex items-center gap-2.5 text-sm text-muted">
            <Undo2 width={18} height={18} className="text-accent" /> 30-day returns
          </div>
        </div>

        <p className="mt-7 leading-relaxed text-muted">{product.description}</p>

        {/* Features */}
        {product.features.length > 0 && (
          <ul className="mt-7 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {product.features.map((f) => (
              <li key={f} className="flex items-start gap-2.5 text-sm">
                <Check width={16} height={16} className="mt-0.5 shrink-0 text-accent" />
                <span className="text-muted">{f}</span>
              </li>
            ))}
          </ul>
        )}

        {/* Other finishes */}
        <div className="mt-9 border-t border-line pt-7">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
              Explore other finishes
            </p>
            <Link
              href="/shop"
              className="text-xs font-semibold uppercase tracking-[0.12em] text-accent hover:underline"
            >
              View all
            </Link>
          </div>
          <div className="mt-4 flex flex-wrap gap-2.5">
            {otherFinishes.map((p) => (
              <Link
                key={p.id}
                href={`/product/${p.slug}`}
                aria-label={p.name}
                title={p.name}
                className="relative h-12 w-12 overflow-hidden rounded-full ring-1 ring-inset ring-black/30 transition-all hover:ring-2 hover:ring-fg hover:ring-offset-2 hover:ring-offset-canvas"
              >
                <Image src={p.image} alt={p.name} fill className="object-cover" sizes="48px" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
