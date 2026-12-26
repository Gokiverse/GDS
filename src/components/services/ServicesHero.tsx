import Link from "next/link";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import {
  HeroEntrance,
  MotionButtonWrap,
  TextReveal,
} from "@/components/animations";
import {
  buttonVariants,
  Container,
  Heading,
  Section,
  Text,
} from "@/components/ui";

const HERO_LINES = [
  "WE TURN IDEAS",
  "INTO DIGITAL",
  "EXPERIENCES.",
] as const;

export function ServicesHero() {
  return (
    <Section
      surface="default"
      spacing="none"
      bordered
      aria-labelledby="services-hero-heading"
      className="relative overflow-x-clip"
    >
      {/* Subtle Brand Atmospheric Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 80% 42%, color-mix(in srgb, var(--accent-secondary) 11%, transparent), transparent 45%), radial-gradient(circle at 12% 85%, color-mix(in srgb, var(--accent) 6%, transparent), transparent 40%)",
        }}
      />

      <HeroEntrance>
        <Container className="relative z-[var(--z-elevated)] py-14 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Editorial Copy */}
            <div className="lg:col-span-8">
              <div data-hero-eyebrow className="flex items-center gap-3">
                <span
                  className="inline-block h-1.5 w-1.5 rounded-full bg-accent-text"
                  aria-hidden="true"
                />
                <Text as="span" variant="eyebrow" tone="accent">
                  WHAT WE DO
                </Text>
              </div>

              <Heading
                id="services-hero-heading"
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
                  From bold concepts to powerful digital solutions, we combine
                  creativity, technology, and strategy to help businesses move
                  forward.
                </Text>
              </div>

              <div
                data-hero-cta
                className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
              >
                <MotionButtonWrap className="w-full sm:w-auto">
                  <Link
                    href="/contact"
                    className={buttonVariants({
                      variant: "primary",
                      size: "lg",
                      className: "w-full sm:w-auto",
                    })}
                  >
                    <span>Start a Project</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </Link>
                </MotionButtonWrap>

                <MotionButtonWrap className="w-full sm:w-auto">
                  <a
                    href="#services-overview"
                    className={buttonVariants({
                      variant: "outline",
                      size: "lg",
                      className: "w-full sm:w-auto",
                    })}
                  >
                    <span>Explore Our Services</span>
                    <ArrowDownRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                </MotionButtonWrap>
              </div>
            </div>

            {/* Lightweight Abstract Architectural Brand Graphic (No Heavy 3D) */}
            <div className="hidden lg:col-span-4 lg:block">
              <div
                data-hero-stage
                aria-hidden="true"
                className="relative mx-auto aspect-[4/5] w-full max-w-[20rem] overflow-hidden rounded-md border border-border bg-background-secondary"
              >
                <div
                  className="absolute inset-0 opacity-65"
                  style={{
                    backgroundImage:
                      "linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)",
                    backgroundSize: "40px 40px",
                  }}
                />
                <svg
                  viewBox="0 0 320 400"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="relative h-full w-full"
                >
                  <circle
                    cx="160"
                    cy="200"
                    r="112"
                    stroke="var(--border-strong)"
                    strokeOpacity="0.45"
                    strokeWidth="1"
                  />
                  <circle
                    cx="160"
                    cy="200"
                    r="76"
                    stroke="var(--accent-text)"
                    strokeOpacity="0.55"
                    strokeWidth="1.25"
                    strokeDasharray="6 6"
                  />
                  <rect
                    x="104"
                    y="144"
                    width="112"
                    height="112"
                    transform="rotate(45 160 200)"
                    stroke="var(--border-strong)"
                    strokeOpacity="0.65"
                    strokeWidth="1"
                  />
                  <rect
                    x="148"
                    y="188"
                    width="24"
                    height="24"
                    transform="rotate(45 160 200)"
                    fill="var(--accent)"
                  />
                  <line
                    x1="160"
                    y1="40"
                    x2="160"
                    y2="360"
                    stroke="var(--border)"
                    strokeWidth="1"
                  />
                  <line
                    x1="32"
                    y1="200"
                    x2="288"
                    y2="200"
                    stroke="var(--border)"
                    strokeWidth="1"
                  />
                </svg>
                <div className="gv-tech absolute left-4 top-4 text-foreground-secondary">
                  08 DISCIPLINES
                </div>
                <div className="gv-tech absolute bottom-4 right-4 text-accent-text">
                  GV // SERVICES
                </div>
              </div>
            </div>
          </div>
        </Container>
      </HeroEntrance>
    </Section>
  );
}
