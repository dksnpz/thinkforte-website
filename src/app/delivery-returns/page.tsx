import type { Metadata } from "next";
import { LegalLayout, LegalSection } from "@/components/legal/LegalLayout";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Delivery & Returns",
  description:
    "How THINK FORTE ships your stone carpet kits, delivery timescales, and our 30-day returns policy.",
};

export default function DeliveryReturnsPage() {
  return (
    <LegalLayout
      eyebrow="Support"
      title="Delivery & Returns"
      intro="Fast, tracked UK delivery and a no-stress returns policy on every order."
    >
      <LegalSection heading="Delivery timescales">
        <p>
          Orders placed before 1pm on a working day are dispatched the same day.
          Most kits arrive within 2-3 working days via tracked courier. Larger
          orders and exterior driveway quantities may be sent on a pallet, which
          can take 3-5 working days.
        </p>
      </LegalSection>
      <LegalSection heading="Delivery cost">
        <p>
          Delivery is free on all UK mainland orders over{" "}
          {SITE.currency.symbol}
          {SITE.promises.freeShippingThreshold}. Below that, a flat tracked
          delivery fee is calculated at checkout. Highlands, islands and offshore
          addresses may incur a surcharge - we will always confirm before
          shipping.
        </p>
      </LegalSection>
      <LegalSection heading="Tracking your order">
        <p>
          You will receive a confirmation email when your order is placed and a
          tracking link as soon as it leaves our warehouse. If anything looks
          delayed, contact us at {SITE.email} and we will chase it for you.
        </p>
      </LegalSection>
      <LegalSection heading="Returns & refunds">
        <p>
          We offer a {SITE.promises.guaranteeDays}-day returns window on unopened
          kits and full components. If you change your mind, get in touch within{" "}
          {SITE.promises.guaranteeDays} days of delivery and we will arrange a
          collection or return. Refunds are issued to your original payment
          method within 5-10 working days of us receiving the goods.
        </p>
        <p>
          Samples are charged at a small fee and refunded against your first full
          kit order. Opened or part-used resin and aggregate cannot be returned
          for hygiene and safety reasons unless faulty.
        </p>
      </LegalSection>
      <LegalSection heading="Damaged or incorrect items">
        <p>
          Please inspect your delivery on arrival. If anything is damaged in
          transit or incorrect, email {SITE.email} with a photo within 48 hours
          and we will send a free replacement straight away.
        </p>
      </LegalSection>
    </LegalLayout>
  );
}
