import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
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
  "WE BUILD IDEAS",
  "THAT MOVE THE",
  "WORLD FORWARD.",
] as const;

export function AboutHero() {
  return (
    <Section
      surface="default"
      spacing="none"
      bordered
      aria-labelledby="about-hero-heading"
      className="relative overflow-x-clip"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 78% 40%, color-mix(in srgb, var(--accent-secondary) 11%, transparent), transparent 46%), radial-gradient(circle at 12% 85%, color-mix(in srgb, var(--accent) 6%, transparent), transparent 40%)",
        }}
      />

      <HeroEntrance>
        <Container className="relative z-[var(--z-elevated)] py-14 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-8">
              <div data-hero-eyebrow className="flex items-center gap-3">
                <span
                  className="inline-block h-1.5 w-1.5 rounded-full bg-accent-text"
                  aria-hidden="true"
                />
                <Text as="span" variant="eyebrow" tone="accent">
                  GET TO KNOW US
                </Text>
              </div>

              <Heading
                id="about-hero-heading"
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
                  GOKIVERSE is a creative technology company focused on
                  transforming ideas into meaningful digital experiences through
                  design, development, and innovation.
                </Text>
              </div>

              <div
                data-hero-cta
                className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
              >
                <MotionButtonWrap className="w-full sm:w-auto">
                  <Link
                    href="/services"
                    className={buttonVariants({
                      variant: "primary",
                      size: "lg",
                      className: "w-full sm:w-auto",
                    })}
                  >
                    <span>Explore Our Services</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </Link>
                </MotionButtonWrap>

                <MotionButtonWrap className="w-full sm:w-auto">
                  <Link
                    href="/contact"
                    className={buttonVariants({
                      variant: "outline",
                      size: "lg",
                      className: "w-full sm:w-auto",
                    })}
                  >
                    <span>Start a Project</span>
                  </Link>
                </MotionButtonWrap>
              </div>
            </div>

            {/* Subtle Brand-Inspired Geometric Visual (No Heavy 3D) */}
            <div className="hidden lg:col-span-4 lg:block">
              <div
                data-hero-stage
                aria-hidden="true"
                className="relative mx-auto aspect-square w-full max-w-[20rem] overflow-hidden rounded-md border border-border bg-background-secondary"
              >
                <div
                  className="absolute inset-0 opacity-60"
                  style={{
                    backgroundImage:
                      "linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)",
                    backgroundSize: "40px 40px",
                  }}
                />
                <svg viewBox="0 0 320 320" fill="none" className="relative h-full w-full">
                  <path
                    d="M214 106C201 89 181 78 158 78C116 78 82 114 82 160C82 206 116 242 160 242C202 242 234 212 239 170V152H164V180H205C199 200 182 212 160 212C133 212 112 190 112 160C112 130 133 108 159 108C174 108 187 115 196 126L214 106Z"
                    fill="var(--surface)"
                    stroke="var(--border-strong)"
                    strokeWidth="1.25"
                  />
                  <rect x="164" y="152" width="75" height="28" rx="2" fill="var(--accent)" />
                  <circle cx="160" cy="160" r="126" stroke="var(--border-strong)" strokeOpacity="0.4" strokeDasharray="4 6" />
                </svg>
                <div className="gv-tech absolute left-4 top-4 text-foreground-secondary">
                  GOKIVERSE
                </div>
                <div className="gv-tech absolute bottom-4 right-4 text-accent-text">
                  ABOUT // 01
                </div>
              </div>
            </div>
          </div>
        </Container>
      </HeroEntrance>
    </Section>
  );
}
