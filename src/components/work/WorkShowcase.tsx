"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { portfolioCategories, portfolioProjects } from "@/data/projects";
import type { PortfolioCategory, PortfolioProject } from "@/types/content";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";
import { Button, Container, Heading, Section, Text } from "@/components/ui";
import { ProjectVisualFrame } from "./ProjectVisualFrame";

function StatusBadge({ status }: { status: PortfolioProject["status"] }) {
  const isConcept = status === "Concept Project";
  return (
    <span
      className={cn(
        "gv-tech inline-flex items-center rounded-xs px-2 py-0.5",
        isConcept
          ? "bg-accent-soft text-accent-soft-foreground"
          : "border border-border bg-surface-elevated text-foreground",
      )}
    >
      {status}
    </span>
  );
}

function ProjectCard({
  project,
  featuredLayout,
}: {
  project: PortfolioProject;
  featuredLayout: boolean;
}) {
  return (
    <article
      className={cn(
        "group overflow-hidden rounded-md border border-border bg-surface",
        "transition-[border-color,box-shadow,transform] duration-[var(--duration-base)] ease-[var(--ease-standard)]",
        "hover:-translate-y-0.5 hover:border-border-strong hover:shadow-[var(--shadow-md)]",
        featuredLayout
          ? "grid grid-cols-1 lg:col-span-2 lg:grid-cols-12"
          : "flex flex-col",
      )}
    >
      <div
        className={cn(
          featuredLayout ? "lg:col-span-7 border-b border-border lg:border-b-0 lg:border-r" : "border-b border-border",
        )}
      >
        <Link
          href={`/work/${project.slug}`}
          tabIndex={-1}
          aria-hidden="true"
          className="block h-full"
        >
          <ProjectVisualFrame
            project={project}
            aspectClassName={
              featuredLayout
                ? "aspect-[16/9] lg:aspect-auto lg:h-full lg:min-h-[22rem]"
                : "aspect-[16/10]"
            }
            sizes={
              featuredLayout
                ? "(max-width: 1024px) 100vw, 58vw"
                : "(max-width: 1024px) 100vw, 50vw"
            }
          />
        </Link>
      </div>

      <div
        className={cn(
          "flex flex-1 flex-col justify-between p-6 lg:p-8",
          featuredLayout && "lg:col-span-5 lg:p-10",
        )}
      >
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Text as="span" variant="tech" tone="accent">
              {project.category}
            </Text>
            <StatusBadge status={project.status} />
          </div>

          <Heading
            as="h3"
            variant={featuredLayout ? "h2" : "h3"}
            className="mt-4"
          >
            <Link
              href={`/work/${project.slug}`}
              className="transition-colors duration-[var(--duration-fast)] ease-[var(--ease-standard)] hover:text-accent-text"
            >
              {project.title}
            </Link>
          </Heading>

          <Text variant="body" tone="secondary" className="mt-3">
            {project.shortDescription}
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
                className="gv-tech rounded-xs border border-border bg-background-secondary px-2.5 py-1 text-foreground-secondary"
              >
                {tech}
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <span className="gv-tech text-foreground-secondary">
              {project.projectType}
              {project.year ? ` · ${project.year}` : ""}
            </span>

            <Link
              href={`/work/${project.slug}`}
              className="gv-link gv-body-sm inline-flex items-center gap-1.5 font-medium"
            >
              <span>View Project</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

export function WorkShowcase() {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>("All");
  const reducedMotion = useReducedMotion();

  const filteredProjects =
    activeCategory === "All"
      ? portfolioProjects
      : portfolioProjects.filter(
          (project) => project.category === activeCategory,
        );

  return (
    <Section
      id="selected-works"
      surface="secondary"
      spacing="lg"
      bordered
      aria-labelledby="selected-works-heading"
    >
      <Container>
        {/* Heading */}
        <div className="max-w-3xl">
          <Text variant="eyebrow" tone="accent">
            01 / Filter &amp; Explore
          </Text>
          <Heading id="selected-works-heading" as="h2" className="mt-3">
            SELECTED WORKS. REAL IMPACT.
          </Heading>
          <Text variant="lead" tone="secondary" measure="lead" className="mt-4">
            Every project is an opportunity to solve a problem, explore an idea,
            and create something meaningful.
          </Text>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="mt-10 flex flex-wrap gap-2 border-y border-border py-4"
        >
          {portfolioCategories.map((category) => {
            const count =
              category === "All"
                ? portfolioProjects.length
                : portfolioProjects.filter((p) => p.category === category)
                    .length;
            const isSelected = activeCategory === category;

            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(category)}
                className={cn(
                  "inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-sm border px-3.5 py-2 text-sm font-medium",
                  "transition-[background-color,border-color,color] duration-[var(--duration-fast)] ease-[var(--ease-standard)]",
                  isSelected
                    ? "border-accent bg-accent text-accent-foreground"
                    : "border-border bg-surface text-foreground-secondary hover:border-border-strong hover:text-foreground",
                )}
              >
                <span>{category}</span>
                <span
                  className={cn(
                    "gv-tech",
                    isSelected
                      ? "text-accent-foreground/80"
                      : "text-foreground-secondary/80",
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Animated Project Grid or Empty State */}
        <div className="mt-10">
          <AnimatePresence mode="wait">
            {filteredProjects.length > 0 ? (
              <motion.div
                key={activeCategory}
                initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{
                  duration: reducedMotion ? 0 : 0.28,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="grid grid-cols-1 gap-[var(--grid-gap-md)] md:grid-cols-2"
              >
                {filteredProjects.map((project, index) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    featuredLayout={
                      activeCategory === "All" && index === 0 && Boolean(project.featured)
                    }
                  />
                ))}
              </motion.div>
            ) : (
              <motion.div
                key={`empty-${activeCategory}`}
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? { opacity: 0 } : { opacity: 0 }}
                transition={{
                  duration: reducedMotion ? 0 : 0.24,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex flex-col items-center justify-center rounded-md border border-border bg-surface px-6 py-16 text-center"
              >
                <Text variant="tech" tone="accent">
                  NO MATCHING ENTRIES
                </Text>
                <Heading as="h3" variant="h3" className="mt-3">
                  No {activeCategory} projects published yet.
                </Heading>
                <Text
                  variant="body"
                  tone="secondary"
                  measure="tight"
                  className="mt-3"
                >
                  Verified case studies for this category will appear here as
                  soon as project assets are ready.
                </Text>
                <div className="mt-6">
                  <Button
                    variant="outline"
                    onClick={() => setActiveCategory("All")}
                  >
                    View All Projects
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </Container>
    </Section>
  );
}
