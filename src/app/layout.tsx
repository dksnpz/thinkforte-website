import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import { SITE } from "@/lib/site";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { CookieConsent } from "@/components/layout/CookieConsent";
import { HelpWidget } from "@/components/layout/HelpWidget";
import { JsonLd } from "@/components/seo/JsonLd";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(`https://${SITE.domain}`),
  title: {
    default: `${SITE.name} | Premium Stone Carpet & Marble Resin Systems`,
    template: `%s | ${SITE.name}`,
  },
  description:
    "Professional-grade stone carpet and marble resin kits, aggregates, binders and sealers. Built to last, simple to install, engineered for a flawless seamless finish.",
  keywords: [
    "stone carpet",
    "marble resin",
    "resin bound",
    "DIY stone carpet kit",
    "resin flooring",
    "seamless stone flooring",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "/",
    title: `${SITE.name} | Premium Stone Carpet & Marble Resin Systems`,
    description:
      "Professional-grade stone carpet and marble resin kits. One premium kit, twelve designer finishes, priced by the m² and laid in a single day.",
    siteName: SITE.name,
    locale: "en_GB",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} | Premium Stone Carpet & Marble Resin Systems`,
    description:
      "One premium kit, twelve designer finishes, priced by the m² and laid in a single day.",
  },
};

const ORGANIZATION_JSONLD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE.name,
  url: `https://${SITE.domain}`,
  logo: `https://${SITE.domain}/brand/thinkforte-logo.png`,
  email: SITE.email,
  telephone: SITE.phone,
  slogan: SITE.tagline,
  sameAs: [
    SITE.social.instagram,
    SITE.social.youtube,
    SITE.social.facebook,
    SITE.social.tiktok,
  ],
};

const WEBSITE_JSONLD = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE.name,
  url: `https://${SITE.domain}`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${montserrat.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-canvas text-fg">
        <JsonLd data={[ORGANIZATION_JSONLD, WEBSITE_JSONLD]} />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-sm focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-canvas"
        >
          Skip to content
        </a>
        <AnnouncementBar />
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <CartDrawer />
        <HelpWidget />
        <CookieConsent />
      </body>
    </html>
  );
}
