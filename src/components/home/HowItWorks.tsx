import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

const STEPS = [
  {
    n: "01",
    title: "Prime",
    desc: "Clean your floor and roll on the included primer. It bonds permanently to concrete, screed, tiles and more - no specialist tools needed.",
  },
  {
    n: "02",
    title: "Mix & Pour",
    desc: "Blend the pre-measured binder with your aggregate and trowel it out. Everything is matched and measured, so there is nothing to get wrong.",
  },
  {
    n: "03",
    title: "Cure & Enjoy",
    desc: "Leave it overnight and walk on it the next day - a seamless, grout-free stone floor that looks hand-poured and lasts for decades.",
  },
];

export function HowItWorks() {
  return (
    <Section bordered>
      <SectionHeading
        eyebrow="Simple by design"
        title="A professional floor in three steps"
        description="No specialist trade skills, no mess, no waiting weeks for a contractor. Just a beautiful floor by the weekend."
      />
      <div className="mt-14 grid gap-10 md:grid-cols-3">
        {STEPS.map((step, i) => (
          <Reveal key={step.n} delay={i * 0.1}>
            <div className="relative">
              <span className="block text-5xl font-extrabold text-line-strong">
                {step.n}
              </span>
              <h3 className="mt-5 text-xl font-semibold">{step.title}</h3>
              <p className="mt-3 text-muted">{step.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="mt-12 flex flex-col items-center gap-4 sm:flex-row">
        <Button href="/shop" size="lg">
          Choose your finish <ArrowRight width={18} height={18} />
        </Button>
        <Link
          href="/guides"
          className="link-underline text-sm font-semibold uppercase tracking-[0.12em] text-muted hover:text-fg"
        >
          Read the install guide
        </Link>
      </div>
    </Section>
  );
}
