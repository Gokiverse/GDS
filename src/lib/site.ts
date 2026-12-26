import type { SiteConfig } from "@/types/site";

function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/$/, "");

  const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelProd) return `https://${vercelProd.replace(/\/$/, "")}`;

  return "https://gokiversedigitalsolution.com";
}

export const siteConfig: SiteConfig = {
  name: "GOKIVERSE Digital Solutions",
  tagline: "Build Ideas, Make Them Work.",
  description:
    "From custom software and web applications to AI-powered automation, GOKIVERSE Digital Solutions helps businesses innovate, scale, and succeed through technology.",
  language: "en",
  locale: "en_US",
  url: resolveSiteUrl(),
  keywords: [
    "GOKIVERSE Digital Solutions",
    "software development",
    "web development",
    "mobile app development",
    "AI and automation",
    "UI/UX design",
    "digital marketing",
    "cloud solutions",
    "branding",
    "Chennai",
    "India",
  ],
};

export const officialContact = {
  email: "gokiverse20@gmail.com",
  phoneDisplay: "+91 9488502174",
  phoneHref: "tel:+919488502174",
  whatsappUrl:
    "https://wa.me/919488502174?text=Hi%20GOKIVERSE%20Digital%20Solutions%2C%20I%27d%20like%20to%20discuss%20a%20project.",
  location: "Chennai, Tamil Nadu, India",
  mapsEmbedUrl:
    "https://www.google.com/maps?q=Chennai,+Tamil+Nadu,+India&output=embed",
  mapsLinkUrl:
    "https://www.google.com/maps/search/?api=1&query=Chennai%2C+Tamil+Nadu%2C+India",
} as const;
