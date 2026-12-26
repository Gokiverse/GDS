import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ScrollReveal, StaggerReveal } from "@/components/animations";
import { industries } from "@/data/industries";
import { buttonVariants, Container, Heading, Section, Text } from "@/components/ui";

export function IndustriesSection() {
  return (
    <Section
      id="industries"
      surface="default"
      spacing="lg"
      bordered
      aria-labelledby="industries-heading"
    >
      <Container>
        <ScrollReveal
          variant="fade-up"
          className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-2xl">
            <Text variant="eyebrow" tone="accent">
              Industries We Serve
            </Text>
            <Heading id="industries-heading" as="h2" className="mt-3">
              TAILORED SOLUTIONS ACROSS SECTORS.
            </Heading>
            <Text variant="body" tone="secondary" className="mt-4">
              How our engineering, design, and AI capabilities address common
              digital challenges across growing industries.
            </Text>
          </div>
          <Link
            href="/industries"
            className={buttonVariants({ variant: "outline", size: "md" })}
          >
            <span>Explore Industries</span>
            <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>
        </ScrollReveal>

        <StaggerReveal
          stagger={0.05}
          className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-md border border-border bg-border sm:grid-cols-2 lg:grid-cols-4"
        >
          {industries.map((industry) => (
            <div
              key={industry.number}
              data-stagger-item
              className="flex flex-col justify-between bg-surface p-6 transition-colors duration-[var(--duration-fast)] hover:bg-surface-elevated"
            >
              <div>
                <span className="gv-tech text-accent-text">{industry.number}</span>
                <Heading as="h3" variant="h4" className="mt-4">
                  {industry.name}
                </Heading>
                <Text variant="small" tone="secondary" className="mt-2.5">
                  {industry.solution}
                </Text>
              </div>
            </div>
          ))}
        </StaggerReveal>
      </Container>
    </Section>
  );
}
