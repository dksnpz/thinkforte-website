import type { Metadata } from "next";
import { Tag, Truck, UserCog, Palette, BadgePercent, Boxes } from "lucide-react";
import { Container } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { WholesaleForm } from "@/components/wholesale/WholesaleForm";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Trade & Wholesale",
  description:
    "Partner with THINK FORTE for trade pricing, bulk delivery and dedicated account support on premium stone carpet systems.",
  alternates: { canonical: "/wholesale" },
};

const BENEFITS = [
  {
    icon: Tag,
    title: "Trade pricing",
    body: "Tiered discounts that scale with your volume, so your margins grow as your projects do.",
  },
  {
    icon: Truck,
    title: "Bulk & pallet delivery",
    body: "Priority dispatch and palletised delivery direct to site or your yard across the UK.",
  },
  {
    icon: UserCog,
    title: "Dedicated account manager",
    body: "One point of contact for quotes, lead times, technical advice and aftercare.",
  },
  {
    icon: Palette,
    title: "Samples & display kits",
    body: "Branded sample sets and showroom displays to help you win and close more work.",
  },
  {
    icon: BadgePercent,
    title: "Flexible terms",
    body: "Approved trade accounts can access credit terms and consolidated monthly invoicing.",
  },
  {
    icon: Boxes,
    title: "Stock on demand",
    body: "Reliable supply of every finish in volume, with forecasting support for repeat orders.",
  },
];

export default function WholesalePage() {
  return (
    <div className="pb-24 pt-12 md:pt-16">
      <Container>
        <header className="max-w-2xl">
          <p className="eyebrow mb-4">Trade &amp; Wholesale</p>
          <h1 className="text-4xl font-extrabold leading-tight md:text-5xl">
            Build your business on THINK FORTE
          </h1>
          <p className="mt-4 text-lg text-muted">
            Whether you install, build or sell, partner with us for trade pricing,
            reliable supply and the support to take on more projects with
            confidence.
          </p>
        </header>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map((b, i) => (
            <Reveal key={b.title} delay={i * 0.05}>
              <div className="flex h-full flex-col rounded-md border border-line bg-surface p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-md border border-line text-accent">
                  <b.icon width={20} height={20} />
                </span>
                <h2 className="mt-5 text-lg font-bold">{b.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {b.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <div className="space-y-6">
            <h2 className="text-2xl font-bold md:text-3xl">
              Request trade pricing
            </h2>
            <p className="leading-relaxed text-muted">
              Tell us a little about your business and the volumes you work with.
              Our trade team will get back to you within one working day with a
              tailored pricing proposal.
            </p>
            <div className="rounded-md border border-line bg-surface p-6 text-sm leading-relaxed text-muted">
              <p className="font-semibold text-fg">Prefer to talk?</p>
              <p className="mt-2">
                Call our trade line on{" "}
                <a
                  href={`tel:${SITE.phone.replace(/\s/g, "")}`}
                  className="text-fg hover:text-accent"
                >
                  {SITE.phone}
                </a>{" "}
                or email{" "}
                <a
                  href={`mailto:${SITE.email}`}
                  className="text-fg hover:text-accent"
                >
                  {SITE.email}
                </a>
                .
              </p>
            </div>
          </div>

          <WholesaleForm />
        </div>
      </Container>
    </div>
  );
}
