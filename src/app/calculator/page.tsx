import type { Metadata } from "next";
import { Ruler, Palette, Wallet } from "lucide-react";
import { Container } from "@/components/ui/Section";
import { KitConfigurator } from "@/components/product/KitConfigurator";
import { PRODUCTS } from "@/data/products";

export const metadata: Metadata = {
  title: "Coverage Calculator",
  description:
    "Work out exactly how much stone carpet you need. Pick a finish, enter your area and get a precise price, ready to add to your cart.",
};

const STEPS = [
  { icon: Ruler, title: "Measure", desc: "Enter the area you need in square metres." },
  { icon: Palette, title: "Pick a finish", desc: "Choose from 12 premium THINK FORTE colours." },
  { icon: Wallet, title: "Add & order", desc: "We price the exact amount - add it to your cart." },
];

export default function CalculatorPage() {
  return (
    <div className="pb-24 pt-12 md:pt-16">
      <Container>
        <header className="mx-auto max-w-2xl text-center">
          <p className="eyebrow mb-4">No guesswork</p>
          <h1 className="text-4xl font-extrabold leading-tight md:text-5xl">
            Know your price in 30 seconds.
          </h1>
          <p className="mt-4 text-lg text-muted">
            Enter your area, pick a finish, and we will build the exact kit you
            need - no shortfalls, no over-ordering, no waste. Add it to your cart
            in one click.
          </p>
        </header>

        <div className="mx-auto mt-14 grid max-w-5xl gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-start">
          <div className="space-y-8">
            {STEPS.map((step, i) => (
              <div key={step.title} className="flex gap-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md border border-line text-accent">
                  <step.icon width={20} height={20} />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-faint">
                    Step {i + 1}
                  </p>
                  <h3 className="mt-1 text-lg font-semibold">{step.title}</h3>
                  <p className="mt-1 text-muted">{step.desc}</p>
                </div>
              </div>
            ))}
            <div className="rounded-md border border-line bg-surface p-6 text-sm leading-relaxed text-muted">
              <p className="font-semibold text-fg">Pro tip</p>
              <p className="mt-2">
                Always add 10% for cuts, awkward shapes and future repairs. We
                tick this on by default - keep it on for a stress-free install.
              </p>
            </div>
          </div>

          <KitConfigurator products={PRODUCTS} title="Build my order" />
        </div>
      </Container>
    </div>
  );
}
