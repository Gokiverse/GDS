import Link from "next/link";
import { cacheLife } from "next/cache";
import { ArrowUpRight } from "lucide-react";
import {
  footerQuickLinks,
  legalLinks,
  serviceNavItems,
  socialLinks,
  verifiedFooterContact,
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
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 font-display text-xl font-semibold tracking-[-0.03em] text-foreground transition-opacity duration-[var(--duration-fast)] ease-[var(--ease-standard)] hover:opacity-85"
            >
              <BrandMark className="h-7" />
              <span>GOKIVERSE</span>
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
              From custom software and web applications to AI-powered
              automation, we help businesses innovate, scale, and succeed
              through technology.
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

          {/* Quick Links */}
          <nav aria-label="Footer quick links" className="lg:col-span-2">
            <h2 className="gv-eyebrow text-foreground">Navigation</h2>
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

          {/* Services */}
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

          {/* Verified Contact Details */}
          <div className="lg:col-span-3">
            <h2 className="gv-eyebrow text-foreground">Contact</h2>
            <dl className="mt-4 space-y-3.5">
              <div>
                <dt className="gv-tech text-foreground-secondary">Email</dt>
                <dd className="gv-body-sm mt-0.5">
                  <a
                    href={`mailto:${verifiedFooterContact.email}`}
                    className="gv-link font-medium text-foreground"
                  >
                    {verifiedFooterContact.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="gv-tech text-foreground-secondary">Phone</dt>
                <dd className="gv-body-sm mt-0.5">
                  <a
                    href={verifiedFooterContact.phoneHref}
                    className="gv-link font-medium text-foreground"
                  >
                    {verifiedFooterContact.phoneDisplay}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="gv-tech text-foreground-secondary">WhatsApp</dt>
                <dd className="gv-body-sm mt-0.5">
                  <a
                    href={verifiedFooterContact.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="gv-link inline-flex items-center gap-1 font-medium text-foreground"
                  >
                    <span>Chat on WhatsApp</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </dd>
              </div>
              <div>
                <dt className="gv-tech text-foreground-secondary">Location</dt>
                <dd className="gv-body-sm mt-0.5 text-foreground">
                  {verifiedFooterContact.location}
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="gv-body-sm text-foreground-secondary">
            &copy; {currentYear} {siteConfig.name}. All rights reserved.
          </p>

          <nav aria-label="Legal links">
            <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
              {legalLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="gv-body-sm text-foreground-secondary transition-colors duration-[var(--duration-fast)] hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </Container>
    </footer>
  );
}
