import { ScrollReveal, StaggerReveal } from "@/components/animations";
import { technologyCategories } from "@/data/technologies";
import { Container, Heading, Section, Text } from "@/components/ui";

export function TechnologiesSection() {
  return (
    <Section
      id="technologies"
      surface="secondary"
      spacing="lg"
      bordered
      aria-labelledby="technologies-heading"
    >
      <Container>
        <ScrollReveal variant="fade-up" className="max-w-2xl">
          <Text variant="eyebrow" tone="accent">
            06 / Technology &amp; Capabilities
          </Text>
          <Heading id="technologies-heading" as="h2" className="mt-3">
            POWERED BY THE RIGHT TECHNOLOGY.
          </Heading>
          <Text variant="lead" tone="secondary" measure="lead" className="mt-4">
            We combine modern tools, creative thinking and engineering expertise
            to build digital experiences that are ready for tomorrow.
          </Text>
        </ScrollReveal>

        {/* Editorial Capability Ledger */}
        <StaggerReveal stagger={0.07}>
          <ul className="mt-12 divide-y divide-border border-y border-border">
            {technologyCategories.map((category) => (
              <li
                key={category.name}
                data-stagger-item
                className="grid grid-cols-1 gap-5 py-7 transition-colors duration-[var(--duration-fast)] ease-[var(--ease-standard)] hover:bg-background/50 lg:grid-cols-12 lg:items-center lg:gap-8 lg:py-8"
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
                  <Text variant="small" tone="secondary" measure="tight">
                    {category.description}
                  </Text>
                </div>

                <div className="lg:col-span-4">
                  <ul
                    className="flex flex-wrap gap-2 lg:justify-end"
                    aria-label={`${category.name} technologies`}
                  >
                    {category.items.map((item) => (
                      <li
                        key={item}
                        className="gv-tech rounded-xs border border-border bg-background px-2.5 py-1 text-foreground transition-colors duration-[var(--duration-fast)] ease-[var(--ease-standard)] hover:border-border-strong"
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
