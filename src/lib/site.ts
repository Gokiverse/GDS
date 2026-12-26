import type { SiteConfig } from "@/types/site";

export const siteConfig: SiteConfig = {
  name: "GOKIVERSE",
  tagline: "Build ideas, Make them work.",
  description:
    "GOKIVERSE transforms bold ideas into powerful digital experiences through technology, creativity and innovation.",
  language: "en",
  locale: "en_US",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  keywords: [
    "GOKIVERSE",
    "software company",
    "digital agency",
    "creative technology",
    "web development",
    "interactive experiences",
  ],
};
