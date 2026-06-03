import { Hero } from "@/components/home/Hero";
import { TrustBar } from "@/components/home/TrustBar";
import { FeaturedKits } from "@/components/home/FeaturedKits";
import { HowItWorks } from "@/components/home/HowItWorks";
import { CalculatorTeaser } from "@/components/home/CalculatorTeaser";
import { GalleryStrip } from "@/components/home/GalleryStrip";
import { Testimonials } from "@/components/home/Testimonials";
import { BrandValues } from "@/components/home/BrandValues";
import { FaqSection } from "@/components/home/FaqSection";
import { FinalCta } from "@/components/home/FinalCta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <FeaturedKits />
      <HowItWorks />
      <CalculatorTeaser />
      <GalleryStrip />
      <Testimonials />
      <BrandValues />
      <FaqSection />
      <FinalCta />
    </>
  );
}
