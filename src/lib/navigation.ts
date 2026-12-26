import { services } from "@/data/services";
import { officialContact, siteConfig } from "@/lib/site";

export interface NavItem {
  readonly label: string;
  readonly href: string;
}

export interface SocialLink {
  readonly label: string;
  readonly href: string;
}

export const primaryNavItems: readonly NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Industries", href: "/industries" },
  { label: "Work", href: "/work" },
  { label: "Process", href: "/process" },
  { label: "Contact", href: "/contact" },
];

export const ctaNavItem: NavItem = {
  label: "Start a Project",
  href: "/contact",
};

export const footerQuickLinks: readonly NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Industries", href: "/industries" },
  { label: "Work", href: "/work" },
  { label: "Our Process", href: "/process" },
  { label: "Insights", href: "/insights" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

export const serviceNavItems: readonly NavItem[] = services.map((service) => ({
  label: service.title,
  href: `/services/${service.slug === "branding-creative-design" ? "branding-creative" : service.slug}`,
}));

export const verifiedFooterContact = {
  email: officialContact.email,
  phoneDisplay: officialContact.phoneDisplay,
  phoneHref: officialContact.phoneHref,
  whatsappUrl: officialContact.whatsappUrl,
  location: officialContact.location,
  website: siteConfig.url,
} as const;

export const socialLinks: readonly SocialLink[] = [];

export const legalLinks: readonly NavItem[] = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Cookie Policy", href: "/cookie-policy" },
];

export function isRouteActive(pathname: string, href: string): boolean {
  const baseHref = href.split("#")[0] || "/";
  if (baseHref === "/") {
    return pathname === "/";
  }
  return pathname === baseHref || pathname.startsWith(`${baseHref}/`);
}
