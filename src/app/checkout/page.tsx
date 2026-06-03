import type { Metadata } from "next";
import { Container } from "@/components/ui/Section";
import { CheckoutClient } from "@/components/checkout/CheckoutClient";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Securely complete your THINK FORTE order.",
};

export default function CheckoutPage() {
  return (
    <div className="pb-24 pt-12 md:pt-16">
      <Container>
        <h1 className="mb-10 text-3xl font-extrabold md:text-4xl">Checkout</h1>
        <CheckoutClient />
      </Container>
    </div>
  );
}
