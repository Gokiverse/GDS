import { ScrollReveal, StaggerReveal } from "@/components/animations";
import { creativeCapabilities } from "@/data/projects";
import { Container, Heading, Section, Text } from "@/components/ui";

export function CreativeCapabilities() {
  return (
    <Section
      id="capabilities"
      surface="secondary"
      spacing="lg"
      aria-labelledby="capabilities-heading"
    >
      <Container>
        <ScrollReveal variant="fade-up" className="max-w-3xl">
          <Text variant="eyebrow" tone="accent">
            03 / Capabilities
          </Text>
          <Heading id="capabilities-heading" as="h2" className="mt-3">
            BUILT WITH CREATIVITY. POWERED BY TECHNOLOGY.
          </Heading>
        </ScrollReveal>

        <StaggerReveal
          stagger={0.09}
          className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6"
        >
          {creativeCapabilities.map((item, index) => (
            <div
              key={item.number}
              data-stagger-item
              className="flex flex-col border-t-2 border-border pt-6"
            >
              <div className="mb-5 flex items-center gap-3">
                <span className="gv-tech text-accent-text">{item.number}</span>
                {index < creativeCapabilities.length - 1 ? (
                  <span
                    aria-hidden="true"
                    className="h-px flex-1 bg-border"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className="h-px flex-1 bg-accent-text/45"
                  />
                )}
              </div>

              <Heading as="h3" variant="h3">
                {item.title}
              </Heading>

              <Text variant="body" tone="secondary" className="mt-3">
                {item.description}
              </Text>
            </div>
          ))}
        </StaggerReveal>
      </Container>
    </Section>
  );
}
