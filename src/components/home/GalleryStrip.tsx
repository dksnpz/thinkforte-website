"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Section";
import { GALLERY } from "@/data/gallery";
import { getProduct, PRODUCTS } from "@/data/products";

const ITEMS = GALLERY.map((item) => {
  const product = getProduct(item.productId) ?? PRODUCTS[0];
  return { ...item, image: product.image, finish: product.name, slug: product.slug };
});

// Duplicated track for a seamless infinite loop
const TRACK = [...ITEMS, ...ITEMS];

export function GalleryStrip() {
  return (
    <section className="hairline overflow-hidden border-b border-line py-20 md:py-28">
      <Container>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="eyebrow mb-4">Real projects</p>
            <h2 className="text-3xl font-bold leading-tight md:text-4xl">
              Floors we are proud of
            </h2>
          </div>
          <Link
            href="/gallery"
            className="link-underline inline-flex items-center gap-2 self-start text-sm font-semibold uppercase tracking-[0.12em] text-muted hover:text-fg md:self-auto"
          >
            Explore the gallery <ArrowRight width={16} height={16} />
          </Link>
        </div>
      </Container>

      {/* Auto-scrolling marquee */}
      <div className="group relative mt-12">
        {/* edge fades */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-canvas to-transparent md:w-32" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-canvas to-transparent md:w-32" />

        <div className="flex w-max animate-[marquee_50s_linear_infinite] gap-4 group-hover:[animation-play-state:paused] motion-reduce:animate-none">
          {TRACK.map((item, i) => (
            <Link
              key={`${item.id}-${i}`}
              href={`/product/${item.slug}`}
              aria-label={`${item.title} - ${item.finish}`}
              className="group/card relative block aspect-[4/5] w-56 shrink-0 overflow-hidden rounded-md border border-line sm:w-64"
            >
              <Image
                src={item.image}
                alt={`${item.title} - ${item.finish}`}
                fill
                sizes="256px"
                className="object-cover transition-transform duration-700 group-hover/card:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4">
                <p className="text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-accent">
                  {item.application}
                </p>
                <p className="mt-1 text-sm font-semibold text-white">{item.title}</p>
                <p className="text-xs text-white/70">
                  {item.location} · {item.finish}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
