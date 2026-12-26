import { ScrollReveal, StaggerReveal } from "@/components/animations";
import { impactPillars } from "@/data/services";
import { Container, Heading, Section, Text } from "@/components/ui";

export function ImpactSection() {
  return (
    <Section
      id="impact"
      surface="default"
      spacing="lg"
      bordered
      aria-labelledby="impact-heading"
    >
      <Container>
        <ScrollReveal variant="fade-up" className="max-w-3xl">
          <Text variant="eyebrow" tone="accent">
            02 / How We Create Impact
          </Text>
          <Heading id="impact-heading" as="h2" className="mt-3">
            MORE THAN SERVICES. WE CREATE POSSIBILITIES.
          </Heading>
        </ScrollReveal>

        <StaggerReveal
          stagger={0.12}
          className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-6 lg:gap-8"
        >
          {impactPillars.map((pillar, index) => (
            <div
              key={pillar.number}
              data-stagger-item
              className="relative flex flex-col border-t-2 border-border pt-6 md:pt-8"
            >
              {/* Visual Connector Accent */}
              <div className="mb-5 flex items-center gap-3">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-accent-text/50 bg-accent-soft gv-tech text-accent-soft-foreground">
                  {pillar.number}
                </span>
                {index < impactPillars.length - 1 ? (
                  <span
                    aria-hidden="true"
                    className="hidden h-px flex-1 bg-border md:block"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className="h-px flex-1 bg-accent-text/40"
                  />
                )}
              </div>

              <Heading as="h3" variant="h3">
                {pillar.title}
              </Heading>

              <Text variant="body" tone="secondary" className="mt-3">
                {pillar.description}
              </Text>
            </div>
          ))}
        </StaggerReveal>
      </Container>
    </Section>
  );
}
