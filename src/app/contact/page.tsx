import { Suspense } from "react";
import type { Metadata } from "next";
import {
  ContactAlternatives,
  ContactClosingCTA,
  ContactForm,
  ContactHero,
  ContactInformation,
} from "@/components/contact";
import { Container, Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a conversation with GOKIVERSE. Tell us about your project, goals, or digital transformation idea.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact | GOKIVERSE",
    description:
      "Have an idea? Let's make it happen. Reach out to discuss your next digital project.",
  },
};

function FormFallback() {
  return (
    <div className="min-h-[36rem] rounded-lg border border-border bg-surface p-8">
      <div className="h-6 w-48 rounded-xs bg-background-secondary" />
      <div className="mt-4 h-10 w-3/4 rounded-xs bg-background-secondary" />
      <div className="mt-8 space-y-5">
        <div className="h-12 w-full rounded-sm bg-background-secondary" />
        <div className="h-12 w-full rounded-sm bg-background-secondary" />
        <div className="h-32 w-full rounded-sm bg-background-secondary" />
      </div>
    </div>
  );
}

export default function ContactPage() {
  return (
    <>
      <ContactHero />

      <Section
        id="enquiry"
        surface="secondary"
        spacing="lg"
        bordered
        aria-label="Contact information and project enquiry form"
      >
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-6 lg:col-span-4">
              <ContactInformation />
              <ContactAlternatives />
            </div>

            <div className="lg:col-span-8">
              <Suspense fallback={<FormFallback />}>
                <ContactForm />
              </Suspense>
            </div>
          </div>
        </Container>
      </Section>

      <ContactClosingCTA />
    </>
  );
}
