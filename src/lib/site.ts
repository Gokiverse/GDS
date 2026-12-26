import type { SiteConfig } from "@/types/site";

function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/$/, "");

  const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelProd) return `https://${vercelProd.replace(/\/$/, "")}`;

  const vercelPreview = process.env.VERCEL_URL?.trim();
  if (vercelPreview) return `https://${vercelPreview.replace(/\/$/, "")}`;

  return "http://localhost:3000";
}

export const siteConfig: SiteConfig = {
  name: "GOKIVERSE",
  tagline: "Build Ideas, Make Them Work.",
  description:
    "GOKIVERSE designs, develops, and delivers meaningful digital experiences that help businesses turn ambitious ideas into working solutions.",
  language: "en",
  locale: "en_US",
  url: resolveSiteUrl(),
  keywords: [
    "GOKIVERSE",
    "creative digital agency",
    "software company",
    "web development",
    "mobile app development",
    "UI/UX design",
    "AI and automation",
    "cloud solutions",
    "branding",
  ],
};
