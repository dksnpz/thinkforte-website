import type { ReactNode } from "react";
import { Container } from "@/components/ui/Section";

export function LegalLayout({
  eyebrow = "Legal",
  title,
  intro,
  updated,
  children,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  updated?: string;
  children: ReactNode;
}) {
  return (
    <div className="pb-24 pt-12 md:pt-16">
      <Container>
        <div className="mx-auto max-w-3xl">
          <header>
            <p className="eyebrow mb-4">{eyebrow}</p>
            <h1 className="text-4xl font-extrabold leading-tight md:text-5xl">
              {title}
            </h1>
            {intro && <p className="mt-4 text-lg text-muted">{intro}</p>}
            {updated && (
              <p className="mt-3 text-xs text-faint">Last updated {updated}</p>
            )}
          </header>
          <div className="mt-10 space-y-9">{children}</div>
        </div>
      </Container>
    </div>
  );
}

export function LegalSection({
  heading,
  children,
}: {
  heading: string;
  children: ReactNode;
}) {
  return (
    <section>
      <h2 className="text-xl font-bold md:text-2xl">{heading}</h2>
      <div className="mt-3 space-y-3 leading-relaxed text-muted">{children}</div>
    </section>
  );
}
