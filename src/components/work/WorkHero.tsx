import {
  HeroEntrance,
  TextReveal,
} from "@/components/animations";
import { portfolioProjects } from "@/data/projects";
import { Container, Heading, Section, Text } from "@/components/ui";

const HERO_LINES = ["IDEAS BUILT", "INTO REALITY."] as const;

export function WorkHero() {
  const countLabel = String(portfolioProjects.length).padStart(2, "0");

  return (
    <Section
      surface="default"
      spacing="none"
      bordered
      aria-labelledby="work-hero-heading"
      className="relative overflow-x-clip"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 82% 38%, color-mix(in srgb, var(--accent-secondary) 11%, transparent), transparent 45%), radial-gradient(circle at 10% 85%, color-mix(in srgb, var(--accent) 6%, transparent), transparent 40%)",
        }}
      />

      <HeroEntrance>
        <Container className="relative z-[var(--z-elevated)] py-14 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div data-hero-eyebrow className="flex flex-wrap items-center gap-3">
                <span
                  className="inline-block h-1.5 w-1.5 rounded-full bg-accent-text"
                  aria-hidden="true"
                />
                <Text as="span" variant="eyebrow" tone="accent">
                  OUR WORK
                </Text>
                <span className="gv-tech text-foreground-secondary">
                  / SELECTED PROJECTS
                </span>
              </div>

              <Heading
                id="work-hero-heading"
                as="h1"
                variant="display"
                className="mt-6 max-w-4xl"
              >
                <TextReveal lines={HERO_LINES} />
              </Heading>

              <div data-hero-copy>
                <Text
                  variant="lead"
                  tone="secondary"
                  measure="lead"
                  className="mt-6"
                >
                  Explore a collection of digital experiences, creative
                  solutions, and technology-driven projects built with purpose.
                </Text>
              </div>
            </div>

            {/* Honest Computed Portfolio Counter */}
            <div className="lg:col-span-4 lg:flex lg:justify-end">
              <div
                data-hero-stage
                className="inline-flex w-full max-w-xs flex-col rounded-md border border-border bg-background-secondary p-6"
              >
                <span className="gv-tech text-foreground-secondary">
                  SHOWCASE ENTRIES
                </span>
                <span className="mt-2 font-display text-5xl font-semibold tracking-[-0.04em] text-foreground">
                  {countLabel}
                </span>
                <span className="gv-body-sm mt-2 text-foreground-secondary">
                  Concept studies ready to transition into verified client case
                  studies.
                </span>
              </div>
            </div>
          </div>
        </Container>
      </HeroEntrance>
    </Section>
  );
}
