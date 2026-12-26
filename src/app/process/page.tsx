import type { Metadata } from "next";
import {
  ProcessCTA,
  ProcessHero,
  ProcessTechnology,
  ProcessTimelineSection,
  WorkingPrinciples,
} from "@/components/process";

export const metadata: Metadata = {
  title: "Our Process",
  description:
    "Learn how GOKIVERSE transforms ideas into launch-ready digital solutions through Discover, Design, Develop, and Deliver.",
  alternates: {
    canonical: "/process",
  },
  openGraph: {
    title: "Our Process | GOKIVERSE",
    description:
      "Good ideas deserve a great process — from first conversation to final launch.",
  },
};

export default function ProcessPage() {
  return (
    <>
      <ProcessHero />
      <ProcessTimelineSection />
      <WorkingPrinciples />
      <ProcessTechnology />
      <ProcessCTA />
    </>
  );
}
