import type { Metadata } from "next";
import { LegalLayout, LegalSection } from "@/components/legal/LegalLayout";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Warranty",
  description:
    "THINK FORTE stone carpet systems carry up to a 15-year warranty against delamination, cracking and colour fade.",
};

export default function WarrantyPage() {
  return (
    <LegalLayout
      eyebrow="Support"
      title={`${SITE.promises.warrantyYears}-Year Warranty`}
      intro="Engineered to last. Every THINK FORTE system is backed by an industry-leading warranty."
    >
      <LegalSection heading="What's covered">
        <p>
          When installed in line with our official installation guide, your
          THINK FORTE Stone Carpet System is warranted for up to{" "}
          {SITE.promises.warrantyYears} years against:
        </p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Delamination from a correctly prepared and primed substrate</li>
          <li>Cracking under normal domestic and light commercial use</li>
          <li>UV colour fade and yellowing of the resin binder</li>
        </ul>
      </LegalSection>
      <LegalSection heading="Conditions">
        <p>
          The warranty applies to the original purchaser and requires the system
          to be installed following our published guide, on a sound, dry and
          suitably prepared surface. Full written terms are included with every
          order.
        </p>
      </LegalSection>
      <LegalSection heading="What's not covered">
        <p>
          The warranty does not cover damage from structural movement or rising
          damp, installation that deviates from our guide, abuse, abrasion from
          unsuitable cleaning, or general wear in excess of the rated use. It
          does not affect your statutory rights.
        </p>
      </LegalSection>
      <LegalSection heading="Making a claim">
        <p>
          To make a claim, email {SITE.email} with your order reference and
          photos of the issue. Our team will assess it and arrange a remedy where
          the claim is valid under these terms.
        </p>
      </LegalSection>
    </LegalLayout>
  );
}
