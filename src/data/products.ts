import type { Product, StoneFamily, SpecRow } from "./types";
import { FAMILY_LABELS } from "./types";

export const COLLECTION = "Stone Carpet Kit";
export const MIN_AREA = 1;
export const DEFAULT_AREA = 10;
/** Flat price of a single colour sample, refunded against the first full order. */
export const SAMPLE_PRICE = 4.95;

interface KitSeed {
  id: string;
  name: string;
  image: string;
  accent: string;
  family: StoneFamily;
  pricePerM2: number;
  compareAtPerM2?: number;
  tagline: string;
  blurb: string;
  rating: number;
  reviewCount: number;
  badges?: string[];
  featured?: boolean;
  bestSeller?: boolean;
}

const SHARED_FEATURES = [
  "UV-stable, non-yellowing finish",
  "Seamless, anti-slip surface",
  "Interior & exterior rated",
  "Single-day installation",
];

const SHARED_INCLUDED = (colour: string) => [
  `Natural ${colour} stone aggregate`,
  "Premium 2-part UV-stable resin binder",
  "Penetrating primer",
  "Nitrile gloves & mixing stick",
  "Step-by-step installation guide",
];

const SHARED_SPECS: SpecRow[] = [
  { label: "Application", value: "Interior & exterior" },
  { label: "Install depth", value: "15 mm" },
  { label: "Cure time", value: "12-24 hours" },
  { label: "Aggregate", value: "Natural stone, 2-5mm" },
  { label: "Warranty", value: "15 years" },
];

function makeKit(seed: KitSeed): Product {
  return {
    id: seed.id,
    slug: seed.id,
    name: seed.name,
    collection: COLLECTION,
    image: seed.image,
    accent: seed.accent,
    family: seed.family,
    familyLabel: FAMILY_LABELS[seed.family],
    tagline: seed.tagline,
    description: seed.blurb,
    longDescription: [
      `${seed.name} is part of the THINK FORTE Stone Carpet Kit collection - a premium poured stone floor that arrives matched, measured and ready to install.`,
      "Every kit is built to the exact area you enter, so you only pay for what you need. UV-stable binder means the finish stays true indoors and out, with a seamless, hard-wearing, anti-slip surface that lasts for decades.",
      "Designed to be installed in a single day with no specialist trade skills - just choose your colour, enter your square metres, and pour.",
    ],
    pricePerM2: seed.pricePerM2,
    compareAtPerM2: seed.compareAtPerM2,
    rating: seed.rating,
    reviewCount: seed.reviewCount,
    badges: seed.badges ?? [],
    features: SHARED_FEATURES,
    specs: SHARED_SPECS,
    whatsIncluded: SHARED_INCLUDED(seed.name.replace("Forte ", "")),
    depthMm: 15,
    isFeatured: seed.featured,
    isBestSeller: seed.bestSeller,
  };
}

export const PRODUCTS: Product[] = [
  makeKit({
    id: "forte-onyx",
    name: "Forte Onyx",
    image: "/products/stone-04.png",
    accent: "#1b1b1d",
    family: "dark",
    pricePerM2: 79,
    compareAtPerM2: 89,
    rating: 4.9,
    reviewCount: 318,
    badges: ["Best Seller"],
    featured: true,
    bestSeller: true,
    tagline: "Deep gloss black with a dramatic, light-catching sparkle.",
    blurb:
      "A bold, high-gloss black aggregate that turns a floor into a statement. Onyx grounds modern interiors and looks razor-sharp under feature lighting.",
  }),
  makeKit({
    id: "forte-pearl",
    name: "Forte Pearl",
    image: "/products/stone-05.png",
    accent: "#efe9dd",
    family: "light",
    pricePerM2: 79,
    compareAtPerM2: 89,
    rating: 4.9,
    reviewCount: 264,
    badges: ["Premium"],
    featured: true,
    tagline: "Bright, fine pearl-white quartz with a soft natural shimmer.",
    blurb:
      "A crisp, luminous white with a delicate sparkle. Pearl opens up small rooms and brings a clean, contemporary calm to any space.",
  }),
  makeKit({
    id: "forte-ivory",
    name: "Forte Ivory",
    image: "/products/stone-02.png",
    accent: "#e2d8c4",
    family: "light",
    pricePerM2: 69,
    compareAtPerM2: 79,
    rating: 4.8,
    reviewCount: 207,
    featured: true,
    tagline: "Warm cream marble for a soft, timeless finish.",
    blurb:
      "A gentle, creamy marble tone that feels warm and inviting underfoot. Ivory is the effortless choice for hallways, kitchens and living spaces.",
  }),
  makeKit({
    id: "forte-storm",
    name: "Forte Storm",
    image: "/products/stone-11.png",
    accent: "#8d9094",
    family: "cool",
    pricePerM2: 69,
    compareAtPerM2: 79,
    rating: 4.8,
    reviewCount: 176,
    featured: true,
    tagline: "Mid silver-grey with charcoal depth.",
    blurb:
      "A confident, cool grey blend that hides everyday dust and pairs beautifully with concrete, oak and monochrome interiors.",
  }),
  makeKit({
    id: "forte-amber",
    name: "Forte Amber",
    image: "/products/stone-03.png",
    accent: "#c79a5b",
    family: "warm",
    pricePerM2: 69,
    compareAtPerM2: 79,
    rating: 4.8,
    reviewCount: 154,
    tagline: "Golden honey tones with a sunlit glow.",
    blurb:
      "A rich, golden aggregate full of warmth and movement. Amber brings a Mediterranean lightness to driveways, patios and conservatories.",
  }),
  makeKit({
    id: "forte-autumn",
    name: "Forte Autumn",
    image: "/products/stone-07.png",
    accent: "#8a5a32",
    family: "warm",
    pricePerM2: 65,
    compareAtPerM2: 75,
    rating: 4.8,
    reviewCount: 142,
    tagline: "Rounded warm-brown pebbles in a natural earthy blend.",
    blurb:
      "Smooth, rounded river-style stone in warm browns and ambers. Autumn is a natural, hard-wearing favourite for driveways and garden paths.",
  }),
  makeKit({
    id: "forte-sandstone",
    name: "Forte Sandstone",
    image: "/products/stone-06.png",
    accent: "#c4b79c",
    family: "neutral",
    pricePerM2: 65,
    compareAtPerM2: 75,
    rating: 4.7,
    reviewCount: 131,
    tagline: "Soft greige stone with subtle natural variation.",
    blurb:
      "An understated, sandy neutral that goes with everything. Sandstone is the quiet all-rounder for both modern and traditional homes.",
  }),
  makeKit({
    id: "forte-sterling",
    name: "Forte Sterling",
    image: "/products/stone-10.png",
    accent: "#c9ccd0",
    family: "cool",
    pricePerM2: 72,
    compareAtPerM2: 82,
    rating: 4.8,
    reviewCount: 118,
    tagline: "Light silver-white with occasional pewter flecks.",
    blurb:
      "A bright, cool silver-white blend with just enough contrast to feel crisp and contemporary. Sterling lifts bathrooms and feature floors.",
  }),
  makeKit({
    id: "forte-quartz",
    name: "Forte Quartz",
    image: "/products/stone-08.png",
    accent: "#ddd4c2",
    family: "light",
    pricePerM2: 75,
    compareAtPerM2: 85,
    rating: 4.8,
    reviewCount: 109,
    badges: ["New"],
    tagline: "Fine white quartz scattered with amber and bronze grains.",
    blurb:
      "A delicate, fine-grained white quartz speckled with warm flecks. Quartz reads as soft and luminous while staying wonderfully easy to live with.",
  }),
  makeKit({
    id: "forte-riverstone",
    name: "Forte Riverstone",
    image: "/products/stone-09.png",
    accent: "#a89a82",
    family: "neutral",
    pricePerM2: 65,
    compareAtPerM2: 75,
    rating: 4.7,
    reviewCount: 96,
    tagline: "A true natural mix of grey, brown and cream pebbles.",
    blurb:
      "An organic, multi-tonal blend that feels straight from a riverbank. Riverstone is forgiving, characterful and brilliant for high-traffic areas.",
  }),
  makeKit({
    id: "forte-graphite",
    name: "Forte Graphite",
    image: "/products/stone-12.png",
    accent: "#2c3034",
    family: "dark",
    pricePerM2: 75,
    compareAtPerM2: 85,
    rating: 4.8,
    reviewCount: 88,
    tagline: "Charcoal black blended with silver and pearl highlights.",
    blurb:
      "A softer take on black - charcoal stone lifted with silver and pale highlights for depth without the starkness of pure Onyx.",
  }),
  makeKit({
    id: "forte-rosso",
    name: "Forte Rosso",
    image: "/products/stone-01.png",
    accent: "#7c3a2c",
    family: "warm",
    pricePerM2: 72,
    compareAtPerM2: 82,
    rating: 4.7,
    reviewCount: 74,
    tagline: "Deep, glossy red-brown with rich terracotta warmth.",
    blurb:
      "A striking, warm red-brown aggregate with real depth and character. Rosso makes a confident statement on driveways and feature entrances.",
  }),
];

export const FEATURED_PRODUCTS = PRODUCTS.filter((p) => p.isFeatured);
export const BEST_SELLERS = PRODUCTS.filter((p) => p.isBestSeller);

export function getProduct(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getRelated(product: Product, limit = 4): Product[] {
  const sameFamily = PRODUCTS.filter(
    (p) => p.id !== product.id && p.family === product.family
  );
  const others = PRODUCTS.filter(
    (p) => p.id !== product.id && p.family !== product.family
  );
  return [...sameFamily, ...others].slice(0, limit);
}

export function kitPrice(pricePerM2: number, areaM2: number): number {
  return Math.round(pricePerM2 * areaM2 * 100) / 100;
}
