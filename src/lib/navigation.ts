import { services } from "@/data/services";

export interface NavItem {
  readonly label: string;
  readonly href: string;
}

export interface ContactPlaceholder {
  readonly label: string;
  readonly placeholder: string;
}

export interface SocialLink {
  readonly label: string;
  readonly href: string;
}

export interface LegalItem {
  readonly label: string;
  readonly note: string;
}

export const primaryNavItems: readonly NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "Process", href: "/process" },
  { label: "Careers", href: "/careers" },
];

export const ctaNavItem: NavItem = {
  label: "Start a Project",
  href: "/contact",
};

export const footerQuickLinks: readonly NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "Our Process", href: "/process" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

export const serviceNavItems: readonly NavItem[] = services.map((service) => ({
  label: service.title,
  href: service.href,
}));

/**
 * Contact details intentionally remain configurable placeholders.
 * Replace these values only when official company contact details are confirmed.
 */
export const contactPlaceholders: readonly ContactPlaceholder[] = [
  { label: "Business Email", placeholder: "To be configured" },
  { label: "Phone Number", placeholder: "To be configured" },
  { label: "Location", placeholder: "To be configured" },
];

/**
 * Social links stay empty until verified official profile URLs are provided.
 */
export const socialLinks: readonly SocialLink[] = [];

/**
 * Legal links remain honest placeholders until actual policy pages are published.
 */
export const legalPlaceholders: readonly LegalItem[] = [
  { label: "Privacy Policy", note: "Pending publication" },
  { label: "Terms & Conditions", note: "Pending publication" },
];

export function isRouteActive(pathname: string, href: string): boolean {
  const baseHref = href.split("#")[0] || "/";
  if (baseHref === "/") {
    return pathname === "/";
  }
  return pathname === baseHref || pathname.startsWith(`${baseHref}/`);
}
