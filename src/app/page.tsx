import type { Metadata } from "next";
import {
  AboutSection,
  BrandStatement,
  CareersPreviewSection,
  ContactCTA,
  FaqSection,
  HeroSection,
  InsightsPreviewSection,
  PortfolioSection,
  ProcessSection,
  ServicesSection,
  TechnologiesSection,
  ValuesSection,
  WhyChooseUsSection,
} from "@/components/sections";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
      description: siteConfig.description,
      slogan: siteConfig.tagline,
    },
    {
      "@type": "WebSite",
      name: siteConfig.name,
      url: siteConfig.url,
      description: siteConfig.description,
      inLanguage: siteConfig.language,
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replaceAll("<", "\\u003c"),
        }}
      />
      <HeroSection />
      <BrandStatement />
      <AboutSection />
      <ServicesSection />
      <PortfolioSection />
      <TechnologiesSection />
      <WhyChooseUsSection />
      <ProcessSection />
      <ValuesSection />
      <FaqSection />
      <InsightsPreviewSection />
      <CareersPreviewSection />
      <ContactCTA />
    </>
  );
}
