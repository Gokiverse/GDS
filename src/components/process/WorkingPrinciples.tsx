import { ScrollReveal, StaggerReveal } from "@/components/animations";
import { workingPrinciples } from "@/data/supporting-pages";
import { Container, Heading, Section, Text } from "@/components/ui";

export function WorkingPrinciples() {
  return (
    <Section
      id="working-principles"
      surface="default"
      spacing="lg"
      bordered
      aria-labelledby="working-principles-heading"
    >
      <Container>
        <ScrollReveal variant="fade-up" className="max-w-3xl">
          <Text variant="eyebrow" tone="accent">
            02 / Working Principles
          </Text>
          <Heading id="working-principles-heading" as="h2" className="mt-3">
            BUILT AROUND WHAT MATTERS.
          </Heading>
        </ScrollReveal>

        <StaggerReveal
          stagger={0.08}
          className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4"
        >
          {workingPrinciples.map((item) => (
            <div
              key={item.number}
              data-stagger-item
              className="border-t-2 border-border pt-6"
            >
              <span className="gv-tech text-accent-text">{item.number}</span>
              <Heading as="h3" variant="h3" className="mt-4">
                {item.title}
              </Heading>
              <Text variant="body" tone="secondary" className="mt-2.5">
                {item.description}
              </Text>
            </div>
          ))}
        </StaggerReveal>
      </Container>
    </Section>
  );
}
