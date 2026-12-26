import { ScrollReveal, StaggerReveal } from "@/components/animations";
import { whyGokiverse } from "@/data/supporting-pages";
import { Container, Heading, Section, Text } from "@/components/ui";

export function WhyGokiverse() {
  return (
    <Section
      id="why-gokiverse"
      surface="secondary"
      spacing="lg"
      bordered
      aria-labelledby="why-gokiverse-heading"
    >
      <Container>
        <ScrollReveal variant="fade-up" className="max-w-3xl">
          <Text variant="eyebrow" tone="accent">
            01 / Why GOKIVERSE
          </Text>
          <Heading id="why-gokiverse-heading" as="h2" className="mt-3">
            MORE THAN A ROLE. A SPACE TO GROW.
          </Heading>
        </ScrollReveal>

        <StaggerReveal
          stagger={0.08}
          className="mt-12 grid grid-cols-1 gap-[var(--grid-gap-md)] sm:grid-cols-2 lg:grid-cols-4"
        >
          {whyGokiverse.map((item) => (
            <article
              key={item.number}
              data-stagger-item
              className="flex flex-col rounded-md border border-border bg-surface p-6 transition-[border-color,transform] duration-[var(--duration-base)] ease-[var(--ease-standard)] hover:-translate-y-0.5 hover:border-border-strong lg:p-7"
            >
              <span className="gv-tech text-accent-text">{item.number}</span>
              <Heading as="h3" variant="h4" className="mt-6">
                {item.title}
              </Heading>
              <Text variant="small" tone="secondary" className="mt-3">
                {item.description}
              </Text>
            </article>
          ))}
        </StaggerReveal>
      </Container>
    </Section>
  );
}
