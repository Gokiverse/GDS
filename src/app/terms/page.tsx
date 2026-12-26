import type { Metadata } from "next";
import { officialContact, siteConfig } from "@/lib/site";
import { Container, Heading, Section, Text } from "@/components/ui";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Terms & Conditions template for ${siteConfig.name}.`,
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <Section surface="default" spacing="lg">
      <Container size="narrow">
        <span className="gv-tech inline-flex rounded-xs bg-accent-soft px-2.5 py-1 text-accent-soft-foreground">
          TEMPLATE — REQUIRES LEGAL REVIEW
        </span>
        <Heading as="h1" variant="h1" className="mt-5">
          Terms &amp; Conditions
        </Heading>
        <Text variant="small" tone="secondary" className="mt-3">
          This editable template governs general use of {siteConfig.url}. Have
          qualified legal counsel review and finalize these terms before relying
          on them as binding legal agreements.
        </Text>

        <div className="mt-10 space-y-8 border-t border-border pt-8 text-sm leading-7 text-foreground-secondary sm:text-base">
          <section>
            <Heading as="h2" variant="h3">1. Website Information</Heading>
            <p className="mt-3">
              Content on this website is provided for general informational
              purposes. Project scopes, deliverables, timelines, and pricing are
              confirmed strictly through separate written agreements.
            </p>
          </section>
          <section>
            <Heading as="h2" variant="h3">2. Intellectual Property</Heading>
            <p className="mt-3">
              Original brand assets, copy, code, and design elements displayed
              on this website remain the property of {siteConfig.name} unless
              otherwise specified.
            </p>
          </section>
          <section>
            <Heading as="h2" variant="h3">3. External Links</Heading>
            <p className="mt-3">
              Links to third-party services (such as WhatsApp or Google Maps)
              are governed by those platforms&apos; respective terms and privacy
              policies.
            </p>
          </section>
          <section>
            <Heading as="h2" variant="h3">4. Questions</Heading>
            <p className="mt-3">
              For questions about these terms, contact{" "}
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
