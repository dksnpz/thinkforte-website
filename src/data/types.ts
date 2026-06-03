export type StoneFamily = "light" | "neutral" | "warm" | "cool" | "dark";

export const FAMILY_LABELS: Record<StoneFamily, string> = {
  light: "Light Tones",
  neutral: "Neutral Tones",
  warm: "Warm Tones",
  cool: "Cool Tones",
  dark: "Dark Tones",
};

export interface SpecRow {
  label: string;
  value: string;
}

/**
 * The store sells a single product - the THINK FORTE Stone Carpet Kit -
 * available in a range of colours. Each colour is its own product, priced
 * per square metre and configured to the exact area the customer needs.
 */
export interface Product {
  id: string;
  slug: string;
  /** Branded colour name, e.g. "Forte Onyx" */
  name: string;
  /** Display collection / product line */
  collection: string;
  /** Real aggregate photo */
  image: string;
  /** Accent hex used for swatch dots and subtle UI accents */
  accent: string;
  family: StoneFamily;
  familyLabel: string;
  tagline: string;
  description: string;
  longDescription: string[];
  pricePerM2: number;
  compareAtPerM2?: number;
  rating: number;
  reviewCount: number;
  badges: string[];
  features: string[];
  specs: SpecRow[];
  whatsIncluded: string[];
  depthMm: number;
  isFeatured?: boolean;
  isBestSeller?: boolean;
}

export interface Review {
  id: string;
  productId?: string;
  author: string;
  location: string;
  rating: number;
  title: string;
  body: string;
  date: string;
  verified: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  location: string;
  application: string;
  /** Product id whose photo represents this project */
  productId: string;
  span: "tall" | "wide" | "square";
}

export interface Guide {
  slug: string;
  title: string;
  excerpt: string;
  readMinutes: number;
  category: string;
  steps: { heading: string; body: string }[];
  tips: string[];
}
