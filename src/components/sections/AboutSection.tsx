import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ScrollReveal, StaggerReveal } from "@/components/animations";
import { brandPrinciples } from "@/data/about";
import { buttonVariants, Container, Heading, Section, Text } from "@/components/ui";

export function AboutSection() {
  return (
    <Section
      id="about"
      surface="secondary"
      spacing="lg"
      bordered
      aria-labelledby="about-heading"
    >
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Intro Column */}
          <ScrollReveal variant="fade-up" className="lg:col-span-5">
            <Text variant="eyebrow" tone="accent">
              04 / About
            </Text>
            <Heading id="about-heading" as="h2" className="mt-3">
              WE THINK BEYOND THE ORDINARY.
            </Heading>
            <Text
              variant="body"
              tone="secondary"
              measure="reading"
              className="mt-5"
            >
              GOKIVERSE is a creative technology company focused on transforming
              ideas into meaningful digital experiences. We combine design,
              development and innovation to create solutions that move
              businesses forward.
            </Text>

            <div className="mt-8">
              <Link
                href="/about"
                className={buttonVariants({ variant: "outline", size: "md" })}
              >
                <span>Discover GOKIVERSE</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>
          </ScrollReveal>

          {/* Three Brand Principles Ledger */}
          <StaggerReveal stagger={0.1} className="lg:col-span-7">
            <ol className="divide-y divide-border border-y border-border">
              {brandPrinciples.map((principle) => (
                <li
                  key={principle.number}
                  data-stagger-item
                  className="grid grid-cols-1 gap-3 py-7 sm:grid-cols-[4rem_1fr] sm:items-baseline sm:gap-6 lg:py-9"
                >
                  <span className="gv-tech text-accent-text">
                    {principle.number}
                  </span>
                  <div>
                    <Heading as="h3" variant="h3">
                      {principle.title}
                    </Heading>
                    <Text
                      variant="body"
                      tone="secondary"
                      measure="reading"
                      className="mt-2.5"
                    >
                      {principle.description}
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
