import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Star, Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { PRODUCTS, getProduct } from "@/data/products";

const FEATURE = getProduct("forte-ivory") ?? PRODUCTS[0];
const SWATCHES = ["forte-pearl", "forte-storm", "forte-autumn", "forte-onyx"]
  .map((id) => getProduct(id))
  .filter(Boolean) as typeof PRODUCTS;

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 noise-overlay opacity-60" />
      <div className="pointer-events-none absolute -right-40 top-0 h-[600px] w-[600px] rounded-full bg-accent/5 blur-[120px]" />

      <div className="container-tf relative grid items-center gap-12 py-16 md:py-24 lg:grid-cols-[1.05fr_1fr] lg:py-28">
        <div>
          <Reveal>
            <p className="eyebrow mb-6">Premium Stone Carpet &amp; Marble Resin</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="text-[2.6rem] font-extrabold leading-[0.98] tracking-tight text-balance sm:text-6xl lg:text-[4.4rem]">
              Floors that look
              <br />
              <span className="text-accent">poured by hand.</span>
              <br />
              Built to last.
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-7 max-w-md text-lg leading-relaxed text-muted">
              Get the seamless, hand-poured stone floor you have always wanted -
              without the contractor quotes. One premium kit, twelve designer
              finishes, priced by the m² and laid in a single day.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button href="/shop" size="lg">
                Shop Finishes <ArrowRight width={18} height={18} />
              </Button>
              <Button href="/calculator" variant="secondary" size="lg">
                Calculate My Floor
              </Button>
            </div>
            <p className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted">
              <span className="inline-flex items-center gap-1.5">
                <Check width={15} height={15} className="text-accent" /> Free UK
                delivery over £250
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check width={15} height={15} className="text-accent" /> 30-day
                returns
              </span>
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-10 flex items-center gap-6">
              <div className="flex items-center gap-2">
                <div className="flex">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      width={16}
                      height={16}
                      className="fill-accent text-accent"
                    />
                  ))}
                </div>
                <span className="text-sm text-muted">
                  <span className="font-semibold text-fg">4.9</span> / 1,200+ floors
                </span>
              </div>
              <div className="h-8 w-px bg-line" />
              <span className="text-sm text-muted">15-year warranty</span>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="relative">
          <Link
            href={`/product/${FEATURE.slug}`}
            className="group relative block aspect-[16/10] overflow-hidden rounded-md border border-line shadow-soft sm:aspect-[3/2] lg:aspect-[4/5]"
          >
            <Image
              src={FEATURE.image}
              alt={`${FEATURE.name} stone carpet finish`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-6">
              <p className="text-xs uppercase tracking-[0.2em] text-white/70">
                {FEATURE.collection}
              </p>
              <p className="text-lg font-semibold text-white">{FEATURE.name}</p>
            </div>
          </Link>

          {/* Floating finish picker card */}
          <div className="absolute -bottom-6 -left-4 hidden rounded-md border border-line bg-surface/90 p-4 backdrop-blur-xl sm:block">
            <p className="mb-3 text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-faint">
              12 signature finishes
            </p>
            <div className="flex gap-2">
              {SWATCHES.map((p) => (
                <Link
                  key={p.id}
                  href={`/product/${p.slug}`}
                  aria-label={p.name}
                  title={p.name}
                  className="relative h-9 w-9 overflow-hidden rounded-full ring-1 ring-inset ring-black/30 transition-transform hover:scale-110"
                >
                  <Image src={p.image} alt={p.name} fill className="object-cover" sizes="36px" />
                </Link>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
