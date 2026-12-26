import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ImageReveal, ScrollReveal } from "@/components/animations";
import { portfolioProjects } from "@/data/projects";
import { buttonVariants, Container, Heading, Section, Text } from "@/components/ui";
import { ProjectVisualFrame } from "./ProjectVisualFrame";

export function FeaturedProjectSection() {
  const featured = portfolioProjects.find((project) => project.featured);
  if (!featured) return null;

  return (
    <Section
      id="featured-case-study"
      surface="default"
      spacing="lg"
      bordered
      aria-labelledby="featured-project-heading"
    >
      <Container>
        <ScrollReveal variant="fade-up" className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Text variant="eyebrow" tone="accent">
              02 / Featured Spotlight
            </Text>
            <Heading id="featured-project-heading" as="h2" className="mt-3">
              {featured.title}
            </Heading>
          </div>

          <span className="gv-tech inline-flex w-fit items-center rounded-xs bg-accent-soft px-2.5 py-1 text-accent-soft-foreground">
            {featured.status}
          </span>
        </ScrollReveal>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <ImageReveal direction="left" className="lg:col-span-7">
            <div className="overflow-hidden rounded-md border border-border">
              <ProjectVisualFrame
                project={featured}
                aspectClassName="aspect-[16/10]"
                sizes="(max-width: 1024px) 100vw, 58vw"
              />
            </div>
          </ImageReveal>

          <ScrollReveal variant="fade-up" delay={0.12} className="space-y-6 lg:col-span-5">
            <div>
              <Text variant="tech" tone="secondary">
                OVERVIEW
              </Text>
              <Text variant="body" tone="secondary" className="mt-2">
                {featured.overview}
              </Text>
            </div>

            {featured.problem ? (
              <div className="border-t border-border pt-5">
                <Text variant="tech" tone="secondary">
                  PROBLEM / OBJECTIVE
                </Text>
                <Text variant="small" tone="secondary" className="mt-2">
                  {featured.problem}
                </Text>
              </div>
            ) : null}

            {featured.solution ? (
              <div className="border-t border-border pt-5">
                <Text variant="tech" tone="secondary">
                  SOLUTION APPROACH
                </Text>
                <Text variant="small" tone="secondary" className="mt-2">
                  {featured.solution}
                </Text>
              </div>
            ) : null}

            {featured.features && featured.features.length > 0 ? (
              <div className="border-t border-border pt-5">
                <Text variant="tech" tone="secondary">
                  KEY FEATURES
                </Text>
                <ul className="mt-3 space-y-2">
                  {featured.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm text-foreground"
                    >
                      <span
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent-text"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href={`/work/${featured.slug}`}
                className={buttonVariants({ variant: "primary", size: "md" })}
              >
                <span>Read Case Study</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>

              {featured.liveUrl ? (
                <a
                  href={featured.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonVariants({ variant: "outline", size: "md" })}
                >
                  <span>Visit Website</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              ) : null}
            </div>
          </ScrollReveal>
        </div>
      </Container>
    </Section>
  );
}
