import { Check } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { KitConfigurator } from "@/components/product/KitConfigurator";
import { PRODUCTS } from "@/data/products";

const POINTS = [
  "Pick any of our 12 finishes",
  "Enter your area - we price the exact m²",
  "No over-ordering, no shortfalls, no waste",
];

export function CalculatorTeaser() {
  return (
    <Section bordered>
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <p className="eyebrow mb-4">Take out the guesswork</p>
          <h2 className="text-3xl font-bold leading-tight md:text-4xl">
            See your exact price in seconds
          </h2>
          <p className="mt-5 text-lg text-muted">
            No quotes, no callouts, no waiting. Choose a finish, enter your area,
            and we price the precise amount of kit you need - then add it to your
            cart in one click.
          </p>
          <ul className="mt-8 space-y-4">
            {POINTS.map((point) => (
              <li key={point} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent">
                  <Check width={13} height={13} />
                </span>
                <span className="text-muted">{point}</span>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.1}>
          <KitConfigurator products={PRODUCTS} title="Build my order" />
        </Reveal>
      </div>
    </Section>
  );
}
