import { ScrollReveal, StaggerReveal } from "@/components/animations";
import { whatWeValue } from "@/data/home-sections";
import { Container, Heading, Section, Text } from "@/components/ui";

/**
 * Honest editorial substitute for client testimonials until verified,
 * permissioned client reviews are supplied.
 */
export function ValuesSection() {
  return (
    <Section
      id="our-values"
      surface="secondary"
      spacing="lg"
      bordered
      aria-labelledby="values-heading"
    >
      <Container>
        <ScrollReveal variant="fade-up" className="max-w-3xl">
          <Text variant="eyebrow" tone="accent">
            What We Value
          </Text>
          <Heading id="values-heading" as="h2" className="mt-3">
            STANDARDS WE HOLD ON EVERY PROJECT.
          </Heading>
          <Text variant="lead" tone="secondary" measure="lead" className="mt-4">
            We publish verified client feedback only with permission. Until
            then, here are the working principles behind every engagement.
          </Text>
        </ScrollReveal>

        <StaggerReveal
          stagger={0.09}
          className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3"
        >
          {whatWeValue.map((value) => (
            <article
              key={value.number}
              data-stagger-item
              className="flex flex-col justify-between rounded-md border border-border bg-surface p-7"
            >
              <div>
                <span className="gv-tech text-accent-text">{value.number}</span>
                <Heading as="h3" variant="h3" className="mt-5">
                  {value.title}
                </Heading>
                <Text variant="body" tone="secondary" className="mt-3">
                  {value.description}
                </Text>
              </div>
            </article>
          ))}
        </StaggerReveal>
      </Container>
    </Section>
  );
}
