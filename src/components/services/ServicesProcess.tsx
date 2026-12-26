import { ProcessTimeline, ScrollReveal } from "@/components/animations";
import { servicesProcessSteps } from "@/data/services";
import { Container, Heading, Section, Text } from "@/components/ui";

export function ServicesProcess() {
  return (
    <Section
      id="services-process"
      surface="default"
      spacing="lg"
      aria-labelledby="services-process-heading"
    >
      <Container>
        <ScrollReveal variant="fade-up" className="max-w-3xl">
          <Text variant="eyebrow" tone="accent">
            04 / Our Process
          </Text>
          <Heading id="services-process-heading" as="h2" className="mt-3">
            FROM FIRST IDEA TO FINAL EXPERIENCE.
          </Heading>
        </ScrollReveal>

        <ProcessTimeline className="mt-14">
          <ol className="relative grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {servicesProcessSteps.map((step) => (
              <li
                key={step.number}
                data-process-step
                className="relative flex flex-col"
              >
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
