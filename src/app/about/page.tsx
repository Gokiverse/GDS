import type { Metadata } from "next";
import {
  AboutCTA,
  AboutHero,
  AboutServices,
  CoreValues,
  OurStory,
  VisionMission,
} from "@/components/about";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Get to know GOKIVERSE — a creative technology company transforming ideas into meaningful digital experiences through design, development, and innovation.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Us | GOKIVERSE",
    description:
      "We build ideas that move the world forward through creativity, technology, and thoughtful engineering.",
  },
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <OurStory />
      <VisionMission />
      <CoreValues />
      <AboutServices />
      <AboutCTA />
    </>
  );
}
