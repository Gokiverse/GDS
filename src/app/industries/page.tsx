import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { HeroEntrance, StaggerReveal, TextReveal } from "@/components/animations";
import { industries } from "@/data/industries";
import { buttonVariants, Container, Heading, Section, Text } from "@/components/ui";

export const metadata: Metadata = {
  title: "Industries We Serve",
  description:
    "Explore how GOKIVERSE Digital Solutions approaches challenges across Travel & Tourism, Healthcare, Education, E-commerce, Real Estate, Hospitality, Startups, and Enterprise.",
  alternates: { canonical: "/industries" },
  openGraph: {
    title: "Industries | GOKIVERSE Digital Solutions",
    description:
      "Practical digital challenges and suitable technology solutions across 8 key sectors.",
  },
};

export default function IndustriesPage() {
  return (
    <>
      <Section surface="default" spacing="none" bordered>
        <HeroEntrance>
          <Container className="py-14 sm:py-20 lg:py-24">
            <div className="max-w-4xl">
              <div data-hero-eyebrow className="flex items-center gap-3">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-brand-gold" aria-hidden="true" />
                <Text as="span" variant="eyebrow" tone="accent">
                  INDUSTRIES WE SERVE
                </Text>
              </div>
              <Heading as="h1" variant="display" className="mt-6">
                <TextReveal lines={["BUILT FOR REAL", "INDUSTRY NEEDS."]} />
              </Heading>
              <div data-hero-copy>
                <Text variant="lead" tone="secondary" measure="lead" className="mt-6">
                  Every sector faces distinct digital challenges. Here is how
                  our software, web, design, and AI capabilities can be applied
                  to solve them.
                </Text>
              </div>
            </div>
          </Container>
        </HeroEntrance>
      </Section>

      <Section surface="secondary" spacing="lg" bordered>
        <Container>
          <StaggerReveal stagger={0.06} className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {industries.map((industry) => (
              <article
                key={industry.number}
                data-stagger-item
                className="flex flex-col justify-between rounded-lg border border-border bg-surface p-7 lg:p-8"
              >
                <div>
                  <span className="gv-tech text-accent-text">{industry.number}</span>
                  <Heading as="h2" variant="h3" className="mt-3">
                    {industry.name}
                  </Heading>

                  <div className="mt-6 space-y-4 border-t border-border pt-5">
                    <div>
                      <Text variant="tech" tone="secondary">TYPICAL CHALLENGE</Text>
                      <Text variant="small" tone="secondary" className="mt-1.5">
                        {industry.challenge}
                      </Text>
                    </div>
                    <div>
                      <Text variant="tech" tone="accent">TECHNOLOGY SOLUTION</Text>
                      <Text variant="small" className="mt-1.5">
                        {industry.solution}
                      </Text>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </StaggerReveal>

          <p className="gv-tech mt-8 text-foreground-secondary">
            Note: This page outlines applicable capabilities and solution
            approaches rather than verified client endorsements.
          </p>
        </Container>
      </Section>

      <Section surface="default" spacing="md">
        <Container>
          <div data-theme="dark" className="rounded-lg border border-border bg-background-secondary px-6 py-14 text-foreground sm:px-10 lg:px-16">
            <div className="max-w-3xl">
              <Text variant="eyebrow" tone="accent">Let&apos;s Collaborate</Text>
              <Heading as="h2" variant="h1" className="mt-4">
                BUILDING FOR YOUR INDUSTRY?
              </Heading>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/contact" className={buttonVariants({ variant: "primary", size: "lg" })}>
                  <span>Start Your Project</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
                <Link href="/services" className={buttonVariants({ variant: "outline", size: "lg" })}>
                  <span>Explore Our Services</span>
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
