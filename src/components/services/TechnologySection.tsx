import {
  Cloud,
  Code2,
  Cpu,
  Layers,
  Monitor,
  Smartphone,
} from "lucide-react";
import { ScrollReveal, StaggerReveal } from "@/components/animations";
import { servicesTechnologyCategories } from "@/data/services";
import { Container, Heading, Section, Text } from "@/components/ui";

const categoryIcons = [
  Monitor,
  Code2,
  Smartphone,
  Cloud,
  Cpu,
  Layers,
] as const;

export function TechnologySection() {
  return (
    <Section
      id="technology"
      surface="secondary"
      spacing="lg"
      bordered
      aria-labelledby="services-technology-heading"
    >
      <Container>
        <ScrollReveal variant="fade-up" className="max-w-3xl">
          <Text variant="eyebrow" tone="accent">
            03 / Technology Approach
          </Text>
          <Heading id="services-technology-heading" as="h2" className="mt-3">
            POWERED BY THE RIGHT TECHNOLOGY.
          </Heading>
          <Text variant="lead" tone="secondary" measure="lead" className="mt-4">
            We choose technologies based on the needs of each project, focusing
            on performance, scalability, security, and user experience.
          </Text>
        </ScrollReveal>

        <StaggerReveal
          stagger={0.07}
          className="mt-12 grid grid-cols-1 gap-[var(--grid-gap-md)] md:grid-cols-2 lg:grid-cols-3"
        >
          {servicesTechnologyCategories.map((category, index) => {
            const Icon = categoryIcons[index] ?? Code2;
            return (
              <div
                key={category.name}
                data-stagger-item
                className="flex flex-col justify-between rounded-md border border-border bg-surface p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="gv-tech text-foreground-secondary">
                      {category.number}
                    </span>
                    <Icon
                      className="h-4 w-4 text-accent-text"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </div>

                  <Heading as="h3" variant="h4" className="mt-5">
                    {category.name}
                  </Heading>

                  <Text variant="small" tone="secondary" className="mt-2">
                    {category.description}
                  </Text>
                </div>

                <ul
                  className="mt-6 flex flex-wrap gap-2 border-t border-border pt-4"
                  aria-label={`${category.name} technologies`}
                >
                  {category.items.map((item) => (
                    <li
                      key={item}
                      className="gv-tech rounded-xs border border-border bg-background-secondary px-2.5 py-1 text-foreground"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </StaggerReveal>
      </Container>
    </Section>
  );
}
