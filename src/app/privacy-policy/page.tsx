import type { Metadata } from "next";
import { officialContact, siteConfig } from "@/lib/site";
import { Container, Heading, Section, Text } from "@/components/ui";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy template for ${siteConfig.name}.`,
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <Section surface="default" spacing="lg">
      <Container size="narrow">
        <span className="gv-tech inline-flex rounded-xs bg-accent-soft px-2.5 py-1 text-accent-soft-foreground">
          TEMPLATE — REQUIRES LEGAL REVIEW
        </span>
        <Heading as="h1" variant="h1" className="mt-5">
          Privacy Policy
        </Heading>
        <Text variant="small" tone="secondary" className="mt-3">
          This editable template outlines how {siteConfig.name} plans to handle
          information submitted through {siteConfig.url}. Have qualified legal
          counsel review and finalize this policy prior to claiming formal legal
          compliance.
        </Text>

        <div className="mt-10 space-y-8 border-t border-border pt-8 text-sm leading-7 text-foreground-secondary sm:text-base">
          <section>
            <Heading as="h2" variant="h3">1. Information We Collect</Heading>
            <p className="mt-3">
              When you submit a project enquiry form, we may collect your name,
              business email address, optional phone number, company name,
              selected service, approximate budget, and project details.
            </p>
          </section>
          <section>
            <Heading as="h2" variant="h3">2. How We Use Information</Heading>
            <p className="mt-3">
              Submitted details are used to review your enquiry, respond via
              your preferred contact method, and prepare project proposals. We
              do not sell personal information to third parties.
            </p>
          </section>
          <section>
            <Heading as="h2" variant="h3">3. Analytics &amp; Cookies</Heading>
            <p className="mt-3">
              We use privacy-conscious web analytics to understand aggregate
              page traffic without sending personal form details into analytics
              events. See our Cookie Policy for additional details.
            </p>
          </section>
          <section>
            <Heading as="h2" variant="h3">4. Data Retention &amp; Contact</Heading>
            <p className="mt-3">
              To request deletion or correction of submitted enquiry data, email{" "}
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
