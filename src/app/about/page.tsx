import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Container, Section, SectionHeading } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Logo } from "@/components/brand/Logo";
import { BrandValues } from "@/components/home/BrandValues";
import { getProduct, PRODUCTS } from "@/data/products";

const ABOUT_IMAGE = (getProduct("forte-graphite") ?? PRODUCTS[0]).image;

export const metadata: Metadata = {
  title: "About Us",
  description:
    "THINK FORTE makes premium stone carpet and marble resin systems that are built to last and simple to install. This is our story.",
};

const STATS = [
  { value: "1,200+", label: "Floors installed" },
  { value: "12", label: "Signature finishes" },
  { value: "15yr", label: "System warranty" },
  { value: "4.9", label: "Average rating" },
];

export default function AboutPage() {
  return (
    <div className="pb-24">
      {/* Hero */}
      <section className="relative overflow-hidden pt-16 md:pt-24">
        <div className="pointer-events-none absolute -right-40 top-0 h-[500px] w-[500px] rounded-full bg-accent/5 blur-[120px]" />
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <Reveal>
              <p className="eyebrow mb-5">Our story</p>
              <h1 className="text-4xl font-extrabold leading-tight text-balance md:text-5xl lg:text-6xl">
                Strong surfaces.
                <br />
                <span className="text-accent">Lasting performance.</span>
              </h1>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
                We started THINK FORTE with one belief: a premium stone floor
                should not require a premium contractor. By engineering pro-grade
                systems into simple, matched kits, we put a flawless finish within
                reach of anyone.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-md border border-line">
                <Image
                  src={ABOUT_IMAGE}
                  alt="THINK FORTE stone carpet finish"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                  <Logo variant="full" className="scale-110" />
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Stats */}
      <div className="mt-20 hairline border-y border-line bg-surface">
        <Container>
          <div className="grid grid-cols-2 gap-8 py-12 md:grid-cols-4">
            {STATS.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl font-extrabold md:text-4xl">{stat.value}</p>
                <p className="mt-1 text-xs uppercase tracking-[0.14em] text-faint">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </div>

      {/* Mission */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-2">
          <SectionHeading
            eyebrow="Why we exist"
            title="Premium quality, made genuinely simple"
          />
          <div className="space-y-5 leading-relaxed text-muted">
            <p>
              For years, stone carpet was the preserve of specialist installers
              with closely guarded recipes and eye-watering quotes. We thought
              that was nonsense.
            </p>
            <p>
              So we built a range of systems where every component is sourced,
              tested and pre-matched - then paired it with guides clear enough for
              a complete beginner. The result is a floor that looks hand-poured by
              a craftsman, achieved by you, in a single day.
            </p>
            <p>
              Everything we make is held to four simple standards. They are not
              marketing lines - they are how we decide what to sell.
            </p>
          </div>
        </div>
      </Section>

      <BrandValues />

      {/* CTA */}
      <Section>
        <div className="flex flex-col items-center gap-5 text-center">
          <h2 className="max-w-xl text-3xl font-bold md:text-4xl">
            Ready to lay a floor you will love for years?
          </h2>
          <p className="max-w-md text-muted">
            Join 1,200+ homeowners who skipped the contractor and did it
            themselves - with a finish that looks every bit professional.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button href="/shop" size="lg">
              Shop the range <ArrowRight width={18} height={18} />
            </Button>
            <Button href="/contact" variant="secondary" size="lg">
              Talk to us
            </Button>
          </div>
        </div>
      </Section>
    </div>
  );
}
