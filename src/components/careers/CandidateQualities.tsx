import { ScrollReveal, StaggerReveal } from "@/components/animations";
import { candidateQualities } from "@/data/supporting-pages";
import { Container, Heading, Section, Text } from "@/components/ui";

export function CandidateQualities() {
  return (
    <Section
      id="qualities"
      surface="secondary"
      spacing="lg"
      aria-labelledby="qualities-heading"
    >
      <Container>
        <ScrollReveal variant="fade-up" className="max-w-3xl">
          <Text variant="eyebrow" tone="accent">
            03 / Who We Look For
          </Text>
          <Heading id="qualities-heading" as="h2" className="mt-3">
            CURIOUS MINDS. CREATIVE THINKERS.
          </Heading>
        </ScrollReveal>

        <StaggerReveal stagger={0.06} className="mt-12">
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {candidateQualities.map((quality, index) => (
              <li
                key={quality}
                data-stagger-item
                className="flex items-center gap-4 rounded-md border border-border bg-surface p-5"
              >
                <span className="gv-tech text-accent-text">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-base font-medium text-foreground">
                  {quality}
                </span>
              </li>
            ))}
          </ul>
        </StaggerReveal>
      </Container>
    </Section>
  );
}
