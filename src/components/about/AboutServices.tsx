import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ScrollReveal, StaggerReveal } from "@/components/animations";
import { services } from "@/data/services";
import { buttonVariants, Container, Heading, Section, Text } from "@/components/ui";

export function AboutServices() {
  return (
    <Section
      id="what-we-do"
      surface="default"
      spacing="lg"
      aria-labelledby="about-services-heading"
    >
      <Container>
        <ScrollReveal
          variant="fade-up"
          className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-2xl">
            <Text variant="eyebrow" tone="accent">
              05 / What We Do
            </Text>
            <Heading id="about-services-heading" as="h2" className="mt-3">
              ONE VISION. MULTIPLE POSSIBILITIES.
            </Heading>
          </div>

          <Link
            href="/services"
            className={buttonVariants({ variant: "outline", size: "md" })}
          >
            <span>Explore Services</span>
            <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>
        </ScrollReveal>

        <StaggerReveal
          stagger={0.05}
          className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-md border border-border bg-border sm:grid-cols-2 lg:grid-cols-4"
        >
          {services.map((service) => (
            <Link
              key={service.slug}
              href={service.href}
              data-stagger-item
              className="group flex flex-col justify-between bg-background p-6 transition-colors duration-[var(--duration-fast)] ease-[var(--ease-standard)] hover:bg-surface-elevated"
            >
              <div>
                <span className="gv-tech text-foreground-secondary">
                  {service.number}
                </span>
                <Heading as="h3" variant="h4" className="mt-5">
                  {service.title}
                </Heading>
                <Text variant="small" tone="secondary" className="mt-2.5">
                  {service.description}
                </Text>
              </div>
              <span className="gv-tech mt-6 inline-flex items-center gap-1 text-accent-text">
                <span>View Service</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-[var(--duration-fast)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </span>
            </Link>
          ))}
        </StaggerReveal>
      </Container>
    </Section>
  );
}
