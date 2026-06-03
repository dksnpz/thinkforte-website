import type { Metadata } from "next";
import { LegalLayout, LegalSection } from "@/components/legal/LegalLayout";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${SITE.name} collects, uses and protects your personal data.`,
};

export default function PrivacyPage() {
  return (
    <LegalLayout
      title="Privacy Policy"
      updated="June 2026"
      intro={`This policy explains how ${SITE.name} collects, uses and protects your personal data.`}
    >
      <LegalSection heading="Information we collect">
        <p>
          We collect information you provide when you place an order, create an
          account, request a sample, sign up to our newsletter or contact us -
          such as your name, delivery address, email and phone number. We also
          collect limited technical data (such as device and usage information)
          to operate and improve the site.
        </p>
      </LegalSection>
      <LegalSection heading="How we use your information">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>To process and deliver your orders and samples</li>
          <li>To provide customer support and respond to enquiries</li>
          <li>To send updates and offers where you have opted in</li>
          <li>To improve our products, website and service</li>
        </ul>
      </LegalSection>
      <LegalSection heading="Cookies">
        <p>
          We use essential cookies to run the store and optional analytics
          cookies to understand how the site is used. You can manage your
          preference at any time using the cookie notice, or through your browser
          settings.
        </p>
      </LegalSection>
      <LegalSection heading="Sharing your data">
        <p>
          We never sell your data. We share it only with trusted partners who
          help us operate - such as couriers and payment processors - and only as
          needed to fulfil your order.
        </p>
      </LegalSection>
      <LegalSection heading="Your rights">
        <p>
          You have the right to access, correct or delete your personal data, and
          to object to or restrict certain processing. To exercise any of these
          rights, email us at {SITE.email}.
        </p>
      </LegalSection>
      <LegalSection heading="Contact">
        <p>
          Questions about this policy? Email {SITE.email} or call {SITE.phone}.
        </p>
      </LegalSection>
    </LegalLayout>
  );
}
