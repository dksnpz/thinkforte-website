import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { GALLERY } from "@/data/gallery";
import { getProduct, PRODUCTS } from "@/data/products";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Project Gallery",
  description:
    "Browse real stone carpet and resin floors installed by our customers - interiors, driveways, wetrooms and commercial spaces.",
};

const aspect: Record<string, string> = {
  tall: "aspect-[3/4]",
  wide: "aspect-[4/3]",
  square: "aspect-square",
};

export default function GalleryPage() {
  return (
    <div className="pb-24 pt-12 md:pt-16">
      <Container>
        <header className="max-w-2xl">
          <p className="eyebrow mb-4">Inspiration</p>
          <h1 className="text-4xl font-extrabold leading-tight md:text-5xl">
            Real floors, laid by people like you.
          </h1>
          <p className="mt-4 text-lg text-muted">
            Every project below was installed with a THINK FORTE kit - no
            contractors. Find the finish you love, then build it to your size.
          </p>
        </header>

        <div className="mt-12 columns-1 gap-4 sm:columns-2 lg:columns-3">
          {GALLERY.map((item, i) => {
            const product = getProduct(item.productId) ?? PRODUCTS[0];
            return (
              <Reveal key={item.id} delay={(i % 3) * 0.06} className="mb-4 break-inside-avoid">
                <Link
                  href={`/product/${product.slug}`}
                  className="group relative block overflow-hidden rounded-md border border-line"
                >
                  <div className={cn("relative w-full", aspect[item.span])}>
                    <Image
                      src={product.image}
                      alt={`${item.title} - ${product.name}`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-5">
                    <p className="text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-accent">
                      {item.application}
                    </p>
                    <p className="mt-1 font-semibold text-white">{item.title}</p>
                    <p className="text-sm text-white/70">
                      {item.location} - {product.name}
                    </p>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-16 flex flex-col items-center gap-5 rounded-lg border border-line bg-surface px-8 py-14 text-center">
          <h2 className="max-w-xl text-2xl font-bold md:text-3xl">
            Picture it in your space
          </h2>
          <p className="max-w-md text-muted">
            Explore all twelve finishes and build a kit to your exact size.
          </p>
          <Button href="/shop" size="lg">
            Browse All Finishes <ArrowRight width={18} height={18} />
          </Button>
          <Link
            href="/calculator"
            className="link-underline text-sm font-semibold uppercase tracking-[0.12em] text-muted hover:text-fg"
          >
            Or calculate my floor
          </Link>
        </div>
      </Container>
    </div>
  );
}
