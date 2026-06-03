import { MessageCircle, Phone } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { JsonLd } from "@/components/seo/JsonLd";
import { FAQS } from "@/data/faq";
import { SITE } from "@/lib/site";

const FAQ_JSONLD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
};

export function FaqSection() {
  return (
    <Section bordered id="faq">
      <JsonLd data={FAQ_JSONLD} />
      <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow mb-4">Good to know</p>
          <h2 className="text-3xl font-bold leading-tight text-balance md:text-4xl lg:text-[2.75rem]">
            Questions, answered
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted md:text-lg">
            Everything you need to feel confident before you order. Still unsure?
            Our team is a message away.
          </p>

          <div className="mt-8 rounded-md border border-line bg-surface p-6">
            <p className="flex items-center gap-2 text-sm font-semibold">
              <MessageCircle width={17} height={17} className="text-accent" />
              Still have questions?
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Talk to a stone carpet specialist 7 days a week - we will help you
              pick the right finish and get your measurements right.
            </p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <Button href="/contact" size="sm">
                <MessageCircle width={15} height={15} /> Chat to an expert
              </Button>
              <Button
                href={`tel:${SITE.phone.replace(/\s/g, "")}`}
                variant="secondary"
                size="sm"
              >
                <Phone width={15} height={15} /> {SITE.phone}
              </Button>
            </div>
          </div>
        </div>

        <Accordion items={FAQS} />
      </div>
    </Section>
  );
}
