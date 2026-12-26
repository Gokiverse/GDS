import Link from "next/link";
import {
  ArrowUpRight,
  Cloud,
  Code2,
  Cpu,
  Globe,
  Layers,
  Palette,
  Smartphone,
  TrendingUp,
} from "lucide-react";
import { ScrollReveal, StaggerReveal } from "@/components/animations";
import { services } from "@/data/services";
import type { ServiceIconKey } from "@/types/content";
import { buttonVariants, Container, Heading, Section, Text } from "@/components/ui";

const iconMap: Record<ServiceIconKey, typeof Globe> = {
  globe: Globe,
  smartphone: Smartphone,
  "trending-up": TrendingUp,
  layers: Layers,
  code: Code2,
  cpu: Cpu,
  cloud: Cloud,
  palette: Palette,
};

export function ServicesSection() {
  return (
    <Section
      id="services"
      surface="default"
      spacing="lg"
      bordered
      aria-labelledby="services-heading"
    >
      <Container>
        {/* Header Row */}
        <ScrollReveal variant="fade-up">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <Text variant="eyebrow" tone="accent">
                03 / Services
              </Text>
              <Heading id="services-heading" as="h2" className="mt-3">
                WHAT WE DO
              </Heading>
              <Text variant="lead" tone="secondary" measure="lead" className="mt-4">
                From the first idea to the final product, we create digital
                solutions that help businesses move forward.
              </Text>
            </div>

            <div className="shrink-0">
              <Link
                href="/services"
                className={buttonVariants({ variant: "outline", size: "md" })}
              >
                <span>View All Services</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </ScrollReveal>

        {/* Hairline-Divided Architectural Grid */}
        <StaggerReveal stagger={0.055} className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-md border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => {
            const Icon = iconMap[service.icon];
            return (
              <Link
                key={service.slug}
                href={`/services/${service.slug === "branding-creative-design" ? "branding-creative" : service.slug}`}
                data-stagger-item
                className="group flex h-full flex-col justify-between bg-background p-6 transition-colors duration-[var(--duration-fast)] ease-[var(--ease-standard)] hover:bg-surface-elevated lg:p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="gv-tech text-foreground-secondary">
                      {service.number}
                    </span>
                    <Icon
                      className="h-5 w-5 text-accent-text transition-transform duration-[var(--duration-fast)] ease-[var(--ease-standard)] group-hover:-translate-y-0.5 group-hover:scale-105"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </div>

                  <Heading as="h3" variant="h4" className="mt-8">
                    {service.title}
                  </Heading>

                  <Text
                    variant="small"
                    tone="secondary"
                    className="mt-3"
                  >
                    {service.description}
                  </Text>
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-border pt-4">
                  <span className="gv-tech text-foreground-secondary transition-colors duration-[var(--duration-fast)] ease-[var(--ease-standard)] group-hover:text-foreground">
                    Explore
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-foreground-secondary transition-transform duration-[var(--duration-fast)] ease-[var(--ease-standard)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-text"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            );
          })}
        </StaggerReveal>
      </Container>
    </Section>
  );
}
