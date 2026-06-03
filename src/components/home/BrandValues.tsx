import { Gem, ShieldCheck, UserCheck, LayoutGrid } from "lucide-react";
import { Container } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

const VALUES = [
  { icon: Gem, title: "Premium Quality", desc: "Natural stone and pro-grade resins, batch-tested for colour and consistency you can count on." },
  { icon: ShieldCheck, title: "Built To Last", desc: "UV-stable, crack-resistant systems engineered to look new for decades - backed by a 15-year warranty." },
  { icon: UserCheck, title: "Pro Results, DIY Simple", desc: "The exact materials the trade uses, matched and measured so a first-timer gets a flawless finish." },
  { icon: LayoutGrid, title: "No Guesswork", desc: "Pre-matched kits and a clear step-by-step guide mean no mixing maths and no costly mistakes." },
];

export function BrandValues() {
  return (
    <section className="hairline border-b border-line bg-surface py-20 md:py-28">
      <Container>
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((value, i) => (
            <Reveal key={value.title} delay={i * 0.08}>
              <div>
                <value.icon width={26} height={26} className="text-accent" />
                <h3 className="mt-5 text-base font-bold uppercase tracking-[0.1em]">
                  {value.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {value.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
