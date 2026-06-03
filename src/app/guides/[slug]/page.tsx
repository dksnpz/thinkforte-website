import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronRight, Clock, Lightbulb, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { GUIDES, getGuide } from "@/data/guides";

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return { title: "Guide not found" };
  return { title: guide.title, description: guide.excerpt };
}

export default async function GuidePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  return (
    <article className="pb-24 pt-8">
      <Container>
        <nav className="mb-8 flex items-center gap-1.5 text-xs text-faint">
          <Link href="/" className="hover:text-fg">
            Home
          </Link>
          <ChevronRight width={13} height={13} />
          <Link href="/guides" className="hover:text-fg">
            Guides
          </Link>
          <ChevronRight width={13} height={13} />
          <span className="text-muted">{guide.title}</span>
        </nav>

        <div className="mx-auto max-w-3xl">
          <span className="text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-accent">
            {guide.category}
          </span>
          <h1 className="mt-3 text-3xl font-extrabold leading-tight md:text-5xl">
            {guide.title}
          </h1>
          <p className="mt-4 text-lg text-muted">{guide.excerpt}</p>
          <p className="mt-4 inline-flex items-center gap-1.5 text-sm text-faint">
            <Clock width={14} height={14} /> {guide.readMinutes} min read
          </p>

          <div className="mt-12 space-y-10">
            {guide.steps.map((step) => (
              <section key={step.heading}>
                <h2 className="text-xl font-bold md:text-2xl">{step.heading}</h2>
                <p className="mt-3 leading-relaxed text-muted">{step.body}</p>
              </section>
            ))}
          </div>

          {guide.tips.length > 0 && (
            <div className="mt-12 rounded-md border border-line bg-surface p-7">
              <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.14em]">
                <Lightbulb width={16} height={16} className="text-accent" /> Pro tips
              </h3>
              <ul className="mt-4 space-y-2.5">
                {guide.tips.map((tip) => (
                  <li key={tip} className="flex items-start gap-2.5 text-muted">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-12 flex flex-col items-center gap-4 rounded-lg border border-line bg-surface px-8 py-12 text-center">
            <h3 className="text-2xl font-bold">Ready to get started?</h3>
            <p className="max-w-md text-muted">
              Grab a complete kit and put this guide into action this weekend.
            </p>
            <Button href="/shop" size="lg">
              Shop Kits <ArrowRight width={18} height={18} />
            </Button>
          </div>
        </div>
      </Container>
    </article>
  );
}
