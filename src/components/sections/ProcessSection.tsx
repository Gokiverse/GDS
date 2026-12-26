import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ProcessTimeline, ScrollReveal } from "@/components/animations";
import { processSteps } from "@/data/process";
import { buttonVariants, Container, Heading, Section, Text } from "@/components/ui";

export function ProcessSection() {
  return (
    <Section
      id="process"
      surface="default"
      spacing="lg"
      aria-labelledby="process-heading"
    >
      <Container>
        {/* Header Row */}
        <ScrollReveal variant="fade-up">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <Text variant="eyebrow" tone="accent">
                07 / Our Process
              </Text>
              <Heading id="process-heading" as="h2" className="mt-3">
                FROM IDEA TO IMPACT.
              </Heading>
              <Text variant="lead" tone="secondary" measure="lead" className="mt-4">
                Every successful digital product starts with a clear process. We
                turn complex ideas into structured, meaningful outcomes.
              </Text>
            </div>

            <div className="shrink-0">
              <Link
                href="/process"
                className={buttonVariants({ variant: "outline", size: "md" })}
              >
                <span>Explore Our Process</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </ScrollReveal>

        {/* Scroll-Synced Seven-Step Timeline */}
        <ProcessTimeline className="mt-14">
          <ol className="relative grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
            {processSteps.map((step) => (
              <li
                key={step.number}
                data-process-step
                className="relative flex flex-col"
              >
                {/* Step Connector Track & Scrubbed Progress Line */}
                <div className="mb-6 flex items-center gap-3">
                  <span
                    data-process-node
                    className="inline-flex h-2.5 w-2.5 shrink-0 rounded-full bg-accent-text"
                    aria-hidden="true"
                  />
                  <span
                    className="relative h-px flex-1 overflow-hidden bg-border"
                    aria-hidden="true"
                  >
                    <span
                      data-process-line
                      className="absolute inset-0 origin-left bg-accent-text"
                    />
                  </span>
                  <span className="gv-tech text-foreground-secondary">
                    STEP {step.number}
                  </span>
                </div>

                <p
                  className="font-display text-4xl font-semibold tracking-[-0.04em] text-border-strong/50 lg:text-5xl"
                  aria-hidden="true"
                >
                  {step.number}
                </p>

                <Heading as="h3" variant="h3" className="mt-3">
                  {step.title}
                </Heading>

                <Text variant="body" tone="secondary" className="mt-2.5">
                  {step.description}
                </Text>
              </li>
            ))}
          </ol>
        </ProcessTimeline>
      </Container>
    </Section>
  );
}
