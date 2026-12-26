import { ScrollReveal, StaggerReveal } from "@/components/animations";
import { whyChooseUs } from "@/data/home-sections";
import { Container, Heading, Section, Text } from "@/components/ui";

export function WhyChooseUsSection() {
  return (
    <Section
      id="why-gokiverse"
      surface="default"
      spacing="lg"
      bordered
      aria-labelledby="why-choose-heading"
    >
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          <ScrollReveal variant="fade-up" className="lg:col-span-4">
            <Text variant="eyebrow" tone="accent">
              Why Choose GOKIVERSE
            </Text>
            <Heading id="why-choose-heading" as="h2" className="mt-3">
              BUILT WITH INTENT. ENGINEERED TO LAST.
            </Heading>
            <Text variant="body" tone="secondary" className="mt-4">
              Every project combines thoughtful design, clean engineering, and
              honest collaboration focused on real business requirements.
            </Text>
          </ScrollReveal>

          <StaggerReveal stagger={0.05} className="lg:col-span-8">
            <ol className="grid grid-cols-1 gap-x-8 gap-y-0 divide-y divide-border border-y border-border sm:grid-cols-2">
              {whyChooseUs.map((item) => (
                <li
                  key={item.number}
                  data-stagger-item
                  className="flex items-start gap-4 py-6"
                >
                  <span className="gv-tech mt-1 text-accent-text">
                    {item.number}
                  </span>
                  <div>
                    <Heading as="h3" variant="h4">
                      {item.title}
                    </Heading>
                    <Text variant="small" tone="secondary" className="mt-2">
                      {item.description}
                    </Text>
                  </div>
                </li>
              ))}
            </ol>
          </StaggerReveal>
        </div>
      </Container>
    </Section>
  );
}
