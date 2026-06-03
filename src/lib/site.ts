export const SITE = {
  name: "THINK FORTE",
  tagline: "Strong Surfaces. Lasting Performance.",
  domain: "thinkforte.com",
  email: "hello@thinkforte.com",
  phone: "+44 20 7946 0123",
  currency: {
    code: "GBP",
    symbol: "£",
    locale: "en-GB",
  },
  social: {
    instagram: "https://instagram.com",
    youtube: "https://youtube.com",
    facebook: "https://facebook.com",
    tiktok: "https://tiktok.com",
  },
  // Conversion-supporting promises shown across the store
  promises: {
    freeShippingThreshold: 250,
    warrantyYears: 15,
    guaranteeDays: 30,
  },
} as const;

export const NAV_LINKS = [
  { label: "Shop", href: "/shop" },
  { label: "Calculator", href: "/calculator" },
  { label: "Gallery", href: "/gallery" },
  { label: "Guides", href: "/guides" },
  { label: "About", href: "/about" },
] as const;

export function formatPrice(amount: number): string {
  return new Intl.NumberFormat(SITE.currency.locale, {
    style: "currency",
    currency: SITE.currency.code,
    minimumFractionDigits: amount % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(amount);
}
