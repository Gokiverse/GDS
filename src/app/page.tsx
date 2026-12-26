import type { Metadata } from "next";
import {
  AboutSection,
  BrandStatement,
  CareersPreviewSection,
  ContactCTA,
  FaqSection,
  HeroSection,
  IndustriesSection,
  InsightsPreviewSection,
  PortfolioSection,
  ProcessSection,
  ServicesSection,
  TechnologiesSection,
  ValuesSection,
  WhyChooseUsSection,
} from "@/components/sections";
import { officialContact, siteConfig } from "@/lib/site";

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
      email: officialContact.email,
      telephone: officialContact.phoneDisplay,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Chennai",
        addressRegion: "Tamil Nadu",
        addressCountry: "IN",
      },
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
      <WhyChooseUsSection />
      <IndustriesSection />
      <PortfolioSection />
      <TechnologiesSection />
      <ProcessSection />
      <ValuesSection />
      <FaqSection />
      <InsightsPreviewSection />
      <CareersPreviewSection />
      <ContactCTA />
    </>
  );
}
