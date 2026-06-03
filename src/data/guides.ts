import type { Guide } from "./types";

export const GUIDES: Guide[] = [
  {
    slug: "how-to-install-stone-carpet",
    title: "How to Install a Stone Carpet Floor",
    excerpt:
      "A complete, beginner-friendly walkthrough of laying a seamless stone carpet floor in a single day.",
    readMinutes: 8,
    category: "Installation",
    steps: [
      {
        heading: "1. Prepare the substrate",
        body: "The surface must be sound, dry and clean. Remove dust and grease, fill any major cracks, and make sure the floor is level. A solid base is the single biggest factor in a flawless finish.",
      },
      {
        heading: "2. Prime the floor",
        body: "Apply an even coat of penetrating primer with a roller. This locks down dust and creates the mechanical key the binder bonds to. Allow it to become tacky before pouring.",
      },
      {
        heading: "3. Mix the aggregate and binder",
        body: "Add part A and part B of the binder to your bucket, mix thoroughly, then add the aggregate. Use a forced-action paddle for 2-3 minutes until every stone is coated and glossy.",
      },
      {
        heading: "4. Pour and trowel",
        body: "Tip the mixed stone onto the floor and spread it with a stainless steel trowel to your target depth. Work in manageable bays, keeping a wet edge so joints disappear.",
      },
      {
        heading: "5. Smooth and de-air",
        body: "Smooth the surface with a clean float, lightly oiled to prevent sticking. A spiked roller releases trapped air and levels the grain for that signature seamless look.",
      },
      {
        heading: "6. Cure and seal",
        body: "Leave the floor to cure for 12-24 hours before light foot traffic. For extra protection and colour depth, apply a coat of UV sealer once fully cured.",
      },
    ],
    tips: [
      "Work in a comfortable temperature - 15-25°C is ideal for curing.",
      "Always keep a wet edge to avoid visible joins.",
      "Order 5-10% extra aggregate for trickier shaped rooms.",
    ],
  },
  {
    slug: "choosing-the-right-colour",
    title: "Choosing the Right Stone Colour",
    excerpt:
      "Light, space and style - how to pick a finish you will still love in ten years.",
    readMinutes: 5,
    category: "Inspiration",
    steps: [
      {
        heading: "Consider the light",
        body: "North-facing rooms suit warmer tones like Forte Sandstone or Forte Autumn, while bright spaces can carry cooler greys and the crisp Forte Pearl beautifully.",
      },
      {
        heading: "Think about traffic",
        body: "Mid-tones and blends hide everyday dust best in busy hallways and kitchens. Pure white and pure black look spectacular but show more in high-traffic zones.",
      },
      {
        heading: "Match the architecture",
        body: "Period properties pair well with natural marble blends; contemporary spaces shine with engineered quartz and monochrome finishes.",
      },
      {
        heading: "Always sample first",
        body: "Order a sample and live with the finishes in your own light for a few days. It is the single best way to commit with confidence.",
      },
    ],
    tips: [
      "Photograph samples in both daylight and evening light.",
      "Lay samples flat on the floor, not held at eye level.",
    ],
  },
  {
    slug: "caring-for-your-floor",
    title: "Caring for Your Stone Carpet Floor",
    excerpt:
      "Simple maintenance to keep your seamless floor looking showroom-fresh for years.",
    readMinutes: 4,
    category: "Maintenance",
    steps: [
      {
        heading: "Everyday cleaning",
        body: "Sweep or vacuum loose dust, then mop with warm water and a pH-neutral cleaner. Avoid harsh solvents and abrasive pads.",
      },
      {
        heading: "Spills",
        body: "Sealed stone carpet repels most liquids. Wipe spills promptly and they will not penetrate the surface.",
      },
      {
        heading: "Refresh the seal",
        body: "Re-apply UV sealer every few years in high-traffic areas to maintain colour depth and stain resistance.",
      },
    ],
    tips: [
      "Place mats at entrances to catch grit.",
      "Use felt pads under heavy furniture.",
    ],
  },
];

export function getGuide(slug: string): Guide | undefined {
  return GUIDES.find((g) => g.slug === slug);
}
