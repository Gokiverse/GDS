import type { Metadata } from "next";
import {
  CandidateQualities,
  CareersCTA,
  CareersHero,
  Opportunities,
  WhyGokiverse,
} from "@/components/careers";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Explore future opportunities at GOKIVERSE. Connect with us if you enjoy solving problems, exploring technology, and building meaningful digital experiences.",
  alternates: {
    canonical: "/careers",
  },
  openGraph: {
    title: "Careers | GOKIVERSE",
    description:
      "Create, explore, and build what's next with curious minds at GOKIVERSE.",
  },
};

export default function CareersPage() {
  return (
    <>
      <CareersHero />
      <WhyGokiverse />
      <Opportunities />
      <CandidateQualities />
      <CareersCTA />
    </>
  );
}
