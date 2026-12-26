import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ImageReveal, ScrollReveal, StaggerReveal } from "@/components/animations";
import { featuredProjects } from "@/data/projects";
import type { ProjectItem } from "@/types/content";
import { cn } from "@/lib/utils";
import { buttonVariants, Container, Heading, Section, Text } from "@/components/ui";

function ProjectVisual({ project }: { project: ProjectItem }) {
  if (project.imageSrc) {
    return (
      <div
        className={cn(
          "relative w-full overflow-hidden border-b border-border bg-background-secondary",
          project.featured ? "aspect-[16/9] lg:aspect-[16/10]" : "aspect-[16/10]",
        )}
      >
        <Image
          src={project.imageSrc}
          alt={project.imageAlt ?? project.title}
          fill
          sizes={
            project.featured
              ? "(max-width: 1024px) 100vw, 58vw"
              : "(max-width: 1024px) 100vw, 50vw"
          }
          className="object-cover transition-transform duration-[var(--duration-slow)] ease-[var(--ease-standard)] group-hover:scale-[1.02]"
        />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative w-full overflow-hidden bg-background-secondary",
        project.featured
          ? "aspect-[16/9] border-b border-border lg:aspect-auto lg:h-full lg:min-h-[22rem] lg:border-b-0 lg:border-r"
          : "aspect-[16/10] border-b border-border",
      )}
    >
      {/* Architectural Grid Surface */}
      <div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Restrained Geometric Composition */}
      <div className="absolute inset-0 flex items-center justify-center p-8">
        <div className="relative h-full w-full max-w-md border border-border-strong/40">
          <div className="absolute left-4 right-4 top-4 h-px bg-border" />
          <div className="absolute bottom-4 left-4 right-4 h-px bg-border" />
          <div className="absolute left-1/2 top-1/2 h-14 w-14 -translate-x-1/2 -translate-y-1/2 rotate-45 border border-accent-text/50" />
          <div className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 bg-accent" />
        </div>
      </div>

      {/* Slot Annotation */}
      <div className="gv-tech absolute left-4 top-4 text-foreground-secondary">
        CASE STUDY {project.number}
      </div>
      <div className="gv-tech absolute bottom-4 right-4 text-foreground-secondary">
        MEDIA SLOT
      </div>
    </div>
  );
}

function ProjectMeta({ project }: { project: ProjectItem }) {
  return (
    <div
      className={cn(
        "flex flex-1 flex-col justify-between p-6 lg:p-8",
        project.featured && "lg:p-10",
      )}
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Text as="span" variant="tech" tone="accent">
            {project.category}
          </Text>
          {project.isPlaceholder ? (
            <span className="gv-tech rounded-xs bg-accent-soft px-2 py-0.5 text-accent-soft-foreground">
              CONCEPT PLACEHOLDER
            </span>
          ) : null}
        </div>

        <Heading
          as="h3"
          variant={project.featured ? "h2" : "h3"}
          className="mt-4"
        >
          {project.title}
        </Heading>

        <Text
          variant="body"
          tone="secondary"
          measure="reading"
          className="mt-3"
        >
          {project.summary}
        </Text>
      </div>

      <div className="mt-8 space-y-4 border-t border-border pt-5">
        <ul
          className="flex flex-wrap gap-2"
          aria-label={`Technologies for ${project.title}`}
        >
          {project.technologies.map((tech) => (
            <li
              key={tech}
              className="gv-tech rounded-xs border border-border bg-surface-elevated px-2.5 py-1 text-foreground-secondary"
            >
              {tech}
            </li>
          ))}
        </ul>

        {project.href ? (
          <Link
            href={project.href}
            className="gv-link gv-body-sm inline-flex items-center gap-1.5 font-medium"
          >
            <span>View Case Study</span>
            <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>
        ) : (
          <p className="gv-tech text-foreground-secondary">
            Sample slot — awaiting verified project details
          </p>
        )}
      </div>
    </div>
  );
}

export function PortfolioSection() {
  const [featured, ...secondary] = featuredProjects;

  return (
    <Section
      id="work"
      surface="default"
      spacing="lg"
      bordered
      aria-labelledby="portfolio-heading"
    >
      <Container>
        {/* Header Row */}
        <ScrollReveal variant="fade-up">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <Text variant="eyebrow" tone="accent">
                05 / Portfolio
              </Text>
              <Heading id="portfolio-heading" as="h2" className="mt-3">
                SELECTED WORKS.
              </Heading>
              <Text variant="lead" tone="secondary" measure="lead" className="mt-4">
                A glimpse into the ideas, experiences and digital solutions we
                create.
              </Text>
            </div>

            <div className="shrink-0">
              <Link
                href="/work"
                className={buttonVariants({ variant: "outline", size: "md" })}
              >
                <span>View All Projects</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </ScrollReveal>

        {/* Asymmetric Editorial Showcase */}
        <div className="mt-12 space-y-6">
          {featured ? (
            <article className="group grid grid-cols-1 overflow-hidden rounded-md border border-border bg-surface lg:grid-cols-12">
              <ImageReveal direction="left" className="lg:col-span-7">
                <ProjectVisual project={featured} />
              </ImageReveal>
              <ScrollReveal variant="fade-up" delay={0.14} className="flex lg:col-span-5">
                <ProjectMeta project={featured} />
              </ScrollReveal>
            </article>
          ) : null}

          <StaggerReveal stagger={0.1} className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {secondary.map((project, index) => (
              <article
                key={project.id}
                data-stagger-item
                className="group flex flex-col overflow-hidden rounded-md border border-border bg-surface"
              >
                <ImageReveal direction="up" delay={index * 0.08}>
                  <ProjectVisual project={project} />
                </ImageReveal>
                <ProjectMeta project={project} />
              </article>
            ))}
          </StaggerReveal>
        </div>
      </Container>
    </Section>
  );
}
