import type { Metadata } from "next";
import { Mail, Phone, Clock, MapPin } from "lucide-react";
import { Container } from "@/components/ui/Section";
import { ContactForm } from "@/components/contact/ContactForm";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Questions about products, coverage or delivery? Talk to the THINK FORTE team - we reply within one working day.",
};

const DETAILS = [
  { icon: Mail, label: "Email", value: SITE.email, href: `mailto:${SITE.email}` },
  { icon: Phone, label: "Phone", value: SITE.phone, href: `tel:${SITE.phone.replace(/\s/g, "")}` },
  { icon: Clock, label: "Hours", value: "Mon-Sat, 8am - 6pm" },
  { icon: MapPin, label: "Showroom", value: "Unit 4, Forge Park, London" },
];

export default function ContactPage() {
  return (
    <div className="pb-24 pt-12 md:pt-16">
      <Container>
        <header className="max-w-2xl">
          <p className="eyebrow mb-4">Here to help</p>
          <h1 className="text-4xl font-extrabold leading-tight md:text-5xl">
            Get in touch
          </h1>
          <p className="mt-4 text-lg text-muted">
            Whether you need product advice or a hand with quantities, our team is
            happy to help. We reply within one working day.
          </p>
        </header>

        <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <div className="space-y-8">
            {DETAILS.map((d) => (
              <div key={d.label} className="flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-line text-accent">
                  <d.icon width={18} height={18} />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-faint">
                    {d.label}
                  </p>
                  {d.href ? (
                    <a href={d.href} className="mt-1 block text-fg hover:text-accent">
                      {d.value}
                    </a>
                  ) : (
                    <p className="mt-1 text-fg">{d.value}</p>
                  )}
                </div>
              </div>
            ))}
            <div className="rounded-md border border-line bg-surface p-6 text-sm leading-relaxed text-muted">
              <p className="font-semibold text-fg">Trade enquiries</p>
              <p className="mt-2">
                Installing at scale? Ask about trade pricing, bulk delivery and
                dedicated account support.
              </p>
            </div>
          </div>

          <ContactForm />
        </div>
      </Container>
    </div>
  );
}
