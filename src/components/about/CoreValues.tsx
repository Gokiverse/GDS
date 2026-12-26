import { ScrollReveal, StaggerReveal } from "@/components/animations";
import { coreValues } from "@/data/supporting-pages";
import { Container, Heading, Section, Text } from "@/components/ui";

export function CoreValues() {
  return (
    <Section
      id="principles"
      surface="secondary"
      spacing="lg"
      bordered
      aria-labelledby="core-values-heading"
    >
      <Container>
        <ScrollReveal variant="fade-up" className="max-w-3xl">
          <Text variant="eyebrow" tone="accent">
            04 / What Drives Us
          </Text>
          <Heading id="core-values-heading" as="h2" className="mt-3">
            THE PRINCIPLES BEHIND EVERYTHING WE BUILD.
          </Heading>
        </ScrollReveal>

        <StaggerReveal
          stagger={0.08}
          className="mt-12 grid grid-cols-1 gap-[var(--grid-gap-md)] sm:grid-cols-2 lg:grid-cols-4"
        >
          {coreValues.map((value) => (
            <article
              key={value.number}
              data-stagger-item
              className="flex flex-col justify-between rounded-md border border-border bg-surface p-6 transition-[border-color,transform] duration-[var(--duration-base)] ease-[var(--ease-standard)] hover:-translate-y-0.5 hover:border-border-strong lg:p-7"
            >
              <div>
                <span className="gv-tech text-accent-text">{value.number}</span>
                <Heading as="h3" variant="h4" className="mt-6">
                  {value.title}
                </Heading>
                <Text variant="small" tone="secondary" className="mt-3">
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
