import type { Metadata } from "next";
import { officialContact, siteConfig } from "@/lib/site";
import { Container, Heading, Section, Text } from "@/components/ui";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: `Cookie Policy template for ${siteConfig.name}.`,
  alternates: { canonical: "/cookie-policy" },
};

export default function CookiePolicyPage() {
  return (
    <Section surface="default" spacing="lg">
      <Container size="narrow">
        <span className="gv-tech inline-flex rounded-xs bg-accent-soft px-2.5 py-1 text-accent-soft-foreground">
          TEMPLATE — REQUIRES LEGAL REVIEW
        </span>
        <Heading as="h1" variant="h1" className="mt-5">
          Cookie Policy
        </Heading>
        <Text variant="small" tone="secondary" className="mt-3">
          This editable template explains how browser storage and cookies may be
          used on {siteConfig.url}. Have legal counsel review before claiming
          formal compliance.
        </Text>

        <div className="mt-10 space-y-8 border-t border-border pt-8 text-sm leading-7 text-foreground-secondary sm:text-base">
          <section>
            <Heading as="h2" variant="h3">1. Essential Preferences</Heading>
            <p className="mt-3">
              Local browser storage is used to remember your preferred Light,
              Dark, or System color theme between visits.
            </p>
          </section>
          <section>
            <Heading as="h2" variant="h3">2. Privacy-Conscious Analytics</Heading>
            <p className="mt-3">
              Aggregate traffic measurement via Vercel Web Analytics operates
              without storing personal advertising cookies or collecting form
              contents.
            </p>
          </section>
          <section>
            <Heading as="h2" variant="h3">3. Managing Preferences</Heading>
            <p className="mt-3">
              You can clear site data or restrict cookies directly in your
              browser settings at any time. Questions? Email{" "}
              <a href={`mailto:${officialContact.email}`} className="gv-link">
                {officialContact.email}
              </a>
              .
            </p>
          </section>
        </div>
      </Container>
    </Section>
  );
}
