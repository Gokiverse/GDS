import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import {
  HeroEntrance,
  ImageReveal,
  ScrollReveal,
  TextReveal,
} from "@/components/animations";
import type { PortfolioProject } from "@/types/content";
import { buttonVariants, Container, Heading, Section, Text } from "@/components/ui";
import { ProjectVisualFrame } from "./ProjectVisualFrame";
import { WorkCTA } from "./WorkCTA";

export interface ProjectDetailViewProps {
  project: PortfolioProject;
  previous: PortfolioProject | null;
  next: PortfolioProject | null;
}

export function ProjectDetailView({
  project,
  previous,
  next,
}: ProjectDetailViewProps) {
  return (
    <>
      {/* Detail Hero */}
      <Section
        surface="default"
        spacing="none"
        bordered
        aria-labelledby="project-detail-heading"
      >
        <HeroEntrance>
          <Container className="py-12 sm:py-16 lg:py-20">
            <div data-hero-eyebrow className="mb-8">
              <Link
                href="/work"
                className="gv-body-sm inline-flex items-center gap-2 text-foreground-secondary transition-colors duration-[var(--duration-fast)] ease-[var(--ease-standard)] hover:text-foreground"
              >
                <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Back to All Projects</span>
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Text as="span" variant="eyebrow" tone="accent">
                {project.number} / {project.category}
              </Text>
              <span className="gv-tech rounded-xs bg-accent-soft px-2.5 py-0.5 text-accent-soft-foreground">
                {project.status}
              </span>
            </div>

            <Heading
              id="project-detail-heading"
              as="h1"
              variant="h1"
              className="mt-5 max-w-4xl"
            >
              <TextReveal lines={[project.title]} />
            </Heading>

            <div data-hero-copy className="mt-6 max-w-3xl">
              <Text variant="lead" tone="secondary">
                {project.overview}
              </Text>
            </div>

            {/* Structured Metadata Strip */}
            <dl
              data-hero-cta
              className="mt-10 grid grid-cols-2 gap-6 border-t border-border pt-6 sm:grid-cols-4"
            >
              <div>
                <dt className="gv-tech text-foreground-secondary">CATEGORY</dt>
                <dd className="gv-body-sm mt-1 font-medium text-foreground">
                  {project.category}
                </dd>
              </div>
              <div>
                <dt className="gv-tech text-foreground-secondary">TYPE</dt>
                <dd className="gv-body-sm mt-1 font-medium text-foreground">
                  {project.projectType}
                </dd>
              </div>
              <div>
                <dt className="gv-tech text-foreground-secondary">STATUS</dt>
                <dd className="gv-body-sm mt-1 font-medium text-foreground">
                  {project.status}
                </dd>
              </div>
              {project.year ? (
                <div>
                  <dt className="gv-tech text-foreground-secondary">YEAR</dt>
                  <dd className="gv-body-sm mt-1 font-medium text-foreground">
                    {project.year}
                  </dd>
                </div>
              ) : null}
            </dl>

            {project.liveUrl ? (
              <div className="mt-8">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonVariants({ variant: "primary", size: "md" })}
                >
                  <span>Visit Website</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            ) : null}
          </Container>
        </HeroEntrance>
      </Section>

      {/* Primary Visual */}
      <Section surface="secondary" spacing="md" bordered>
        <Container>
          <ImageReveal direction="up">
            <div className="overflow-hidden rounded-md border border-border">
              <ProjectVisualFrame
                project={project}
                aspectClassName="aspect-[16/9]"
                sizes="(max-width: 1280px) 100vw, 1200px"
                priority
              />
            </div>
          </ImageReveal>
        </Container>
      </Section>

      {/* Problem / Solution / Features / Tech Stack */}
      <Section surface="default" spacing="lg" bordered>
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="space-y-10 lg:col-span-8">
              {project.problem ? (
                <ScrollReveal variant="fade-up">
                  <Text variant="eyebrow" tone="accent">
                    Problem / Objective
                  </Text>
                  <Text variant="lead" tone="secondary" className="mt-3">
                    {project.problem}
                  </Text>
                </ScrollReveal>
              ) : null}

              {project.solution ? (
                <ScrollReveal variant="fade-up">
                  <Text variant="eyebrow" tone="accent">
                    Solution Approach
                  </Text>
                  <Text variant="lead" tone="secondary" className="mt-3">
                    {project.solution}
                  </Text>
                </ScrollReveal>
              ) : null}

              {project.features && project.features.length > 0 ? (
                <ScrollReveal variant="fade-up">
                  <Text variant="eyebrow" tone="accent">
                    Main Features
                  </Text>
                  <ul className="mt-4 divide-y divide-border border-y border-border">
                    {project.features.map((feature, index) => (
                      <li
                        key={feature}
                        className="flex items-baseline gap-4 py-4 text-base text-foreground"
                      >
                        <span className="gv-tech text-accent-text">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </ScrollReveal>
              ) : null}
            </div>

            <aside className="lg:col-span-4">
              <ScrollReveal variant="fade-up">
                <div className="rounded-md border border-border bg-background-secondary p-6">
                  <Text variant="tech" tone="secondary">
                    TECHNOLOGY STACK
                  </Text>
                  <ul
                    className="mt-4 flex flex-wrap gap-2"
                    aria-label="Technology stack"
                  >
                    {project.technologies.map((tech) => (
                      <li
                        key={tech}
                        className="gv-tech rounded-xs border border-border bg-background px-2.5 py-1 text-foreground"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              </ScrollReveal>
            </aside>
          </div>

          {/* Optional Gallery */}
          {project.gallery && project.gallery.length > 0 ? (
            <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
              {project.gallery.map((item) => (
                <figure
                  key={item.src}
                  className="overflow-hidden rounded-md border border-border bg-surface"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-background-secondary">
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                  {item.caption ? (
                    <figcaption className="gv-body-sm border-t border-border p-4 text-foreground-secondary">
                      {item.caption}
                    </figcaption>
                  ) : null}
                </figure>
              ))}
            </div>
          ) : null}
        </Container>
      </Section>

      {/* Previous / Next Project Navigation */}
      <Section surface="secondary" spacing="sm" bordered aria-label="Project navigation">
        <Container>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {previous ? (
              <Link
                href={`/work/${previous.slug}`}
                className="group flex flex-col rounded-md border border-border bg-surface p-5 transition-colors duration-[var(--duration-fast)] ease-[var(--ease-standard)] hover:border-border-strong"
              >
                <span className="gv-tech inline-flex items-center gap-1.5 text-foreground-secondary">
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Previous Project</span>
                </span>
                <span className="mt-2 font-display text-lg font-medium text-foreground transition-colors duration-[var(--duration-fast)] group-hover:text-accent-text">
                  {previous.title}
                </span>
              </Link>
            ) : (
              <div className="hidden sm:block" aria-hidden="true" />
            )}

            {next ? (
              <Link
                href={`/work/${next.slug}`}
                className="group flex flex-col items-end rounded-md border border-border bg-surface p-5 text-right transition-colors duration-[var(--duration-fast)] ease-[var(--ease-standard)] hover:border-border-strong"
              >
                <span className="gv-tech inline-flex items-center gap-1.5 text-foreground-secondary">
                  <span>Next Project</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span className="mt-2 font-display text-lg font-medium text-foreground transition-colors duration-[var(--duration-fast)] group-hover:text-accent-text">
                  {next.title}
                </span>
              </Link>
            ) : null}
          </div>
        </Container>
      </Section>

      <WorkCTA />
    </>
  );
}
