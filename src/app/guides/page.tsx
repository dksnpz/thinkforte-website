import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import { Container } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { GUIDES } from "@/data/guides";

export const metadata: Metadata = {
  title: "Installation Guides",
  description:
    "Step-by-step guides to installing, choosing and caring for your stone carpet floor.",
};

export default function GuidesPage() {
  return (
    <div className="pb-24 pt-12 md:pt-16">
      <Container>
        <header className="max-w-2xl">
          <p className="eyebrow mb-4">Learn</p>
          <h1 className="text-4xl font-extrabold leading-tight md:text-5xl">
            Guides &amp; how-tos
          </h1>
          <p className="mt-4 text-lg text-muted">
            Everything you need to plan, install and look after a flawless stone
            floor - written for first-timers and pros alike.
          </p>
        </header>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {GUIDES.map((guide, i) => (
            <Reveal key={guide.slug} delay={i * 0.08}>
              <Link
                href={`/guides/${guide.slug}`}
                className="group flex h-full flex-col rounded-md border border-line bg-surface p-7 transition-colors hover:border-line-strong"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-accent">
                    {guide.category}
                  </span>
                  <ArrowUpRight
                    width={20}
                    height={20}
                    className="text-faint transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent"
                  />
                </div>
                <h2 className="mt-5 text-xl font-semibold leading-snug">
                  {guide.title}
                </h2>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                  {guide.excerpt}
                </p>
                <span className="mt-6 inline-flex items-center gap-1.5 text-xs text-faint">
                  <Clock width={13} height={13} /> {guide.readMinutes} min read
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </div>
  );
}
