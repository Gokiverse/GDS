import type { Metadata } from "next";
import {
  ImpactSection,
  ServicesCTA,
  ServicesHero,
  ServicesOverview,
  ServicesProcess,
  TechnologySection,
} from "@/components/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore GOKIVERSE services: web development, mobile app development, digital marketing, UI/UX design, software development, AI & automation, cloud & IT solutions, and branding.",
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: "Services | GOKIVERSE",
    description:
      "From bold concepts to powerful digital solutions, we combine creativity, technology, and strategy to help businesses move forward.",
  },
};

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <ServicesOverview />
      <ImpactSection />
      <TechnologySection />
      <ServicesProcess />
      <ServicesCTA />
    </>
  );
}
