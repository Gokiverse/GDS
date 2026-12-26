import type { Metadata } from "next";
import {
  CreativeCapabilities,
  FeaturedProjectSection,
  WorkCTA,
  WorkHero,
  WorkShowcase,
} from "@/components/work";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Explore GOKIVERSE digital experiences, creative solutions, and technology-driven project studies across web, UI/UX, software, AI & automation, and branding.",
  alternates: {
    canonical: "/work",
  },
  openGraph: {
    title: "Work | GOKIVERSE",
    description:
      "Ideas built into reality — explore selected GOKIVERSE projects and concept studies.",
  },
};

export default function WorkPage() {
  return (
    <>
      <WorkHero />
      <WorkShowcase />
      <FeaturedProjectSection />
      <CreativeCapabilities />
      <WorkCTA />
    </>
  );
}
