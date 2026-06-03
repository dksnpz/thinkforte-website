import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { ProductCard } from "@/components/product/ProductCard";
import { Reveal } from "@/components/ui/Reveal";
import { FEATURED_PRODUCTS } from "@/data/products";

export function FeaturedKits() {
  return (
    <Section bordered>
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="max-w-xl">
          <p className="eyebrow mb-4">Best sellers</p>
          <h2 className="text-3xl font-bold leading-tight md:text-4xl">
            The floors everyone is talking about
          </h2>
          <p className="mt-4 text-muted">
            Our most-loved finishes, chosen by thousands of UK homeowners. Each
            one ships as a complete kit, built to the exact size you need.
          </p>
        </div>
        <Link
          href="/shop"
          className="link-underline inline-flex items-center gap-2 self-start text-sm font-semibold uppercase tracking-[0.12em] text-muted hover:text-fg md:self-auto"
        >
          View all products <ArrowRight width={16} height={16} />
        </Link>
      </div>

      <div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
        {FEATURED_PRODUCTS.map((product, i) => (
          <Reveal key={product.id} delay={i * 0.06}>
            <ProductCard product={product} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
