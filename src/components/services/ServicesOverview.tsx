import { ScrollReveal, StaggerReveal } from "@/components/animations";
import { services } from "@/data/services";
import { Container, Heading, Section, Text } from "@/components/ui";
import { ServiceCard } from "./ServiceCard";

export function ServicesOverview() {
  return (
    <Section
      id="services-overview"
      surface="secondary"
      spacing="lg"
      bordered
      aria-labelledby="services-overview-heading"
    >
      <Container>
        <ScrollReveal variant="fade-up" className="max-w-3xl">
          <Text variant="eyebrow" tone="accent">
            01 / Services Overview
          </Text>
          <Heading id="services-overview-heading" as="h2" className="mt-3">
            OUR EXPERTISE. YOUR NEXT BIG MOVE.
          </Heading>
          <Text variant="lead" tone="secondary" measure="lead" className="mt-4">
            We bring design, technology, and innovation together to create
            digital solutions that make a difference.
          </Text>
        </ScrollReveal>

        <StaggerReveal
          stagger={0.06}
          className="mt-12 grid grid-cols-1 gap-[var(--grid-gap-md)] md:grid-cols-2"
        >
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </StaggerReveal>
      </Container>
    </Section>
  );
}
