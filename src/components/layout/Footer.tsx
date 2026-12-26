import Link from "next/link";
import { cacheLife } from "next/cache";
import { ArrowUpRight } from "lucide-react";
import {
  contactPlaceholders,
  footerQuickLinks,
  legalPlaceholders,
  serviceNavItems,
  socialLinks,
} from "@/lib/navigation";
import { siteConfig } from "@/lib/site";
import { BrandMark, Container, Text } from "@/components/ui";

async function getCurrentYear(): Promise<number> {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

export async function Footer() {
  const currentYear = await getCurrentYear();

  return (
    <footer className="w-full border-t border-border bg-background-secondary text-foreground">
      <Container className="py-[var(--section-py-sm)] lg:py-[var(--section-py-md)]">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Section 1: Brand */}
          <div className="sm:col-span-2 lg:col-span-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 font-display text-xl font-semibold tracking-[-0.03em] text-foreground transition-opacity duration-[var(--duration-fast)] ease-[var(--ease-standard)] hover:opacity-85"
            >
              <BrandMark className="h-7" />
              <span>{siteConfig.name}</span>
            </Link>
            <p className="mt-2 font-display text-sm font-medium text-accent-text">
              {siteConfig.tagline}
            </p>
            <Text
              variant="small"
              tone="secondary"
              measure="tight"
              className="mt-4"
            >
              We transform bold ideas into powerful digital experiences through
              technology, creativity and innovation.
            </Text>

            {socialLinks.length > 0 ? (
              <ul className="mt-6 flex flex-wrap gap-4" aria-label="Social links">
                {socialLinks.map((social) => (
                  <li key={social.href}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="gv-link gv-body-sm inline-flex items-center gap-1"
                    >
                      <span>{social.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>

          {/* Section 2: Quick Links */}
          <nav aria-label="Footer quick links" className="lg:col-span-2">
            <h2 className="gv-eyebrow text-foreground">Quick Links</h2>
            <ul className="mt-4 space-y-2.5">
              {footerQuickLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="gv-body-sm inline-block text-foreground-secondary transition-colors duration-[var(--duration-fast)] ease-[var(--ease-standard)] hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Section 3: Services */}
          <nav aria-label="Footer services" className="lg:col-span-3">
            <h2 className="gv-eyebrow text-foreground">Services</h2>
            <ul className="mt-4 space-y-2.5">
              {serviceNavItems.map((service) => (
                <li key={service.href}>
                  <Link
                    href={service.href}
                    className="gv-body-sm inline-block text-foreground-secondary transition-colors duration-[var(--duration-fast)] ease-[var(--ease-standard)] hover:text-foreground"
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Section 4: Contact Placeholders */}
          <div className="lg:col-span-3">
            <h2 className="gv-eyebrow text-foreground">Contact</h2>
            <dl className="mt-4 space-y-3.5">
              {contactPlaceholders.map((entry) => (
                <div key={entry.label}>
                  <dt className="gv-tech text-foreground-secondary">
                    {entry.label}
                  </dt>
                  <dd className="gv-body-sm mt-0.5 text-foreground">
                    {entry.placeholder}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Section 5: Bottom Bar */}
        <div className="mt-12 flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="gv-body-sm text-foreground-secondary">
            &copy; {currentYear} {siteConfig.name}. All rights reserved.
          </p>

          <ul
            aria-label="Legal placeholders"
            className="flex flex-wrap items-center gap-x-6 gap-y-2"
          >
            {legalPlaceholders.map((item) => (
              <li key={item.label}>
                <span
                  aria-disabled="true"
                  title={item.note}
                  className="gv-body-sm text-foreground-secondary"
                >
                  {item.label}{" "}
                  <span className="gv-tech text-foreground-secondary/80">
                    (Pending)
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  );
}
