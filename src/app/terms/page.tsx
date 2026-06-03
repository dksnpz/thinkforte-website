import type { Metadata } from "next";
import { LegalLayout, LegalSection } from "@/components/legal/LegalLayout";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `The terms and conditions governing your use of ${SITE.name} and purchases made through it.`,
};

export default function TermsPage() {
  return (
    <LegalLayout
      title="Terms & Conditions"
      updated="June 2026"
      intro={`These terms govern your use of ${SITE.name} and any purchase you make through it.`}
    >
      <LegalSection heading="Ordering">
        <p>
          By placing an order you confirm the details you provide are accurate. A
          contract is formed once we confirm your order by email. We reserve the
          right to decline or cancel an order, refunding any payment taken.
        </p>
      </LegalSection>
      <LegalSection heading="Pricing">
        <p>
          Products are priced per square metre and built to the area you enter.
          Prices include VAT where applicable. We take care to price accurately,
          but if an error is found we will contact you before proceeding.
        </p>
      </LegalSection>
      <LegalSection heading="Delivery & returns">
        <p>
          Delivery timescales and our returns policy are set out on our{" "}
          Delivery &amp; Returns page and form part of these terms.
        </p>
      </LegalSection>
      <LegalSection heading="Use of products">
        <p>
          Our products are construction materials. You are responsible for
          assessing suitability for your project and for following our
          installation guide and all safety guidance. The warranty applies only
          when products are installed as directed.
        </p>
      </LegalSection>
      <LegalSection heading="Liability">
        <p>
          Nothing in these terms limits liability for death, personal injury or
          fraud. Otherwise, our liability is limited to the value of the products
          purchased. These terms do not affect your statutory rights.
        </p>
      </LegalSection>
      <LegalSection heading="Contact">
        <p>
          For any questions about these terms, email {SITE.email} or call{" "}
          {SITE.phone}.
        </p>
      </LegalSection>
    </LegalLayout>
  );
}
