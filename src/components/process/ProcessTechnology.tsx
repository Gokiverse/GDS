import { ScrollReveal, StaggerReveal } from "@/components/animations";
import { technologyCategories } from "@/data/technologies";
import { Container, Heading, Section, Text } from "@/components/ui";

export function ProcessTechnology() {
  return (
    <Section
      id="technology-quality"
      surface="secondary"
      spacing="lg"
      aria-labelledby="process-tech-heading"
    >
      <Container>
        <ScrollReveal variant="fade-up" className="max-w-3xl">
          <Text variant="eyebrow" tone="accent">
            03 / Technology &amp; Quality
          </Text>
          <Heading id="process-tech-heading" as="h2" className="mt-3">
            THE RIGHT TOOLS. THE RIGHT APPROACH.
          </Heading>
          <Text variant="lead" tone="secondary" measure="lead" className="mt-4">
            Technology choices always depend on the goals, constraints, and
            scale of each project. We focus on maintainable tools that fit real
            requirements.
          </Text>
        </ScrollReveal>

        <StaggerReveal stagger={0.07}>
          <ul className="mt-12 divide-y divide-border border-y border-border">
            {technologyCategories.map((category) => (
              <li
                key={category.name}
                data-stagger-item
                className="grid grid-cols-1 gap-4 py-6 lg:grid-cols-12 lg:items-center lg:gap-8"
              >
                <div className="flex items-baseline gap-4 lg:col-span-4">
                  <span className="gv-tech text-accent-text">
                    {category.number}
                  </span>
                  <Heading as="h3" variant="h4">
                    {category.name}
                  </Heading>
                </div>
                <div className="lg:col-span-4">
                  <Text variant="small" tone="secondary">
                    {category.description}
                  </Text>
                </div>
                <div className="lg:col-span-4">
                  <ul className="flex flex-wrap gap-2 lg:justify-end">
                    {category.items.map((item) => (
                      <li
                        key={item}
                        className="gv-tech rounded-xs border border-border bg-background px-2.5 py-1 text-foreground"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ul>
        </StaggerReveal>
      </Container>
    </Section>
  );
}
