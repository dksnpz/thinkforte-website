import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { getProduct, PRODUCTS } from "@/data/products";

const BG = getProduct("forte-onyx") ?? PRODUCTS[0];

export function FinalCta() {
  return (
    <section className="py-20 md:py-28">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-lg border border-line">
            <Image
              src={BG.image}
              alt=""
              fill
              sizes="100vw"
              className="object-cover opacity-50"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-canvas/90 via-canvas/85 to-canvas/60" />
            <div className="relative px-8 py-16 text-center md:px-16 md:py-24">
              <p className="eyebrow mb-5">Your floor starts here</p>
              <h2 className="mx-auto max-w-2xl text-3xl font-extrabold leading-tight text-balance md:text-5xl">
                Your dream floor is one weekend away.
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-lg text-muted">
                Pick your finish, enter your area, and we build a complete kit to
                match - dispatched same day and delivered to your door.
              </p>
              <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Button href="/shop" size="lg">
                  Shop All Finishes <ArrowRight width={18} height={18} />
                </Button>
                <Button href="/calculator" variant="secondary" size="lg">
                  Calculate My Floor
                </Button>
              </div>
              <p className="mt-6 text-xs font-medium uppercase tracking-[0.14em] text-faint">
                Free UK delivery over £250 · 15-year warranty · 30-day returns
              </p>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
