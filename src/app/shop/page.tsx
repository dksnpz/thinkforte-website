import type { Metadata } from "next";
import { Container } from "@/components/ui/Section";
import { ShopClient } from "@/components/shop/ShopClient";
import { PRODUCTS } from "@/data/products";
import type { StoneFamily } from "@/data/types";

export const metadata: Metadata = {
  title: "Shop Stone Carpet Kit Colours",
  description:
    "Browse the THINK FORTE Stone Carpet Kit in 12 premium finishes. One kit, any colour, priced per m². Free UK delivery over £250.",
};

const VALID: (StoneFamily | "all")[] = [
  "all",
  "light",
  "neutral",
  "warm",
  "cool",
  "dark",
];

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ tone?: string }>;
}) {
  const { tone } = await searchParams;
  const initial =
    tone && VALID.includes(tone as StoneFamily)
      ? (tone as StoneFamily)
      : "all";

  return (
    <div className="pb-24 pt-12 md:pt-16">
      <Container>
        <header className="mb-10 max-w-2xl">
          <p className="eyebrow mb-4">The Collection</p>
          <h1 className="text-4xl font-extrabold leading-tight md:text-5xl">
            One kit. Twelve stunning finishes.
          </h1>
          <p className="mt-4 text-lg text-muted">
            The THINK FORTE Stone Carpet Kit in twelve designer finishes. Priced
            per m², built to your exact area, and delivered free over £250 - so
            you only ever pay for the floor you need.
          </p>
        </header>
        <ShopClient products={PRODUCTS} initialFamily={initial} />
      </Container>
    </div>
  );
}
