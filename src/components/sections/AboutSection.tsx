import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  ImageReveal,
  ScrollReveal,
  StaggerReveal,
} from "@/components/animations";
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
          {/* Editorial Intro + Bespoke 3D Sculpture */}
          <div className="space-y-8 lg:col-span-6">
            <ScrollReveal variant="fade-up">
              <Text variant="eyebrow" tone="accent">
                About GOKIVERSE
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
                GOKIVERSE is a creative technology brand focused on building
                purposeful digital experiences through design, engineering, and
                innovation.
              </Text>

              <div className="mt-7">
                <Link
                  href="/about"
                  className={buttonVariants({ variant: "outline", size: "md" })}
                >
                  <span>Discover GOKIVERSE</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </ScrollReveal>

            <ImageReveal direction="up">
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg border border-border bg-brand-navy">
                <Image
                  src="/images/about-sculpture.jpg"
                  alt="Abstract GOKIVERSE 3D sculpture representing the fusion of creativity and technology"
                  fill
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover"
                />
              </div>
            </ImageReveal>
          </div>

          {/* Three Brand Principles Ledger */}
          <StaggerReveal stagger={0.1} className="lg:col-span-6 lg:self-center">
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
