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

const HERO_LINES = ["GOOD IDEAS", "DESERVE A", "GREAT PROCESS."] as const;

export function ProcessHero() {
  return (
    <Section
      surface="default"
      spacing="none"
      bordered
      aria-labelledby="process-hero-heading"
      className="relative overflow-x-clip"
    >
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
          <div className="max-w-4xl">
            <div data-hero-eyebrow className="flex items-center gap-3">
              <span
                className="inline-block h-1.5 w-1.5 rounded-full bg-accent-text"
                aria-hidden="true"
              />
              <Text as="span" variant="eyebrow" tone="accent">
                HOW WE WORK
              </Text>
            </div>

            <Heading
              id="process-hero-heading"
              as="h1"
              variant="display"
              className="mt-6"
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
                Every successful digital experience starts with a clear
                understanding, thoughtful planning, and a commitment to building
                things right.
              </Text>
            </div>

            <div data-hero-cta className="mt-9">
              <MotionButtonWrap className="inline-block w-full sm:w-auto">
                <Link
                  href="/contact"
                  className={buttonVariants({
                    variant: "primary",
                    size: "lg",
                    className: "w-full sm:w-auto",
                  })}
                >
                  <span>Start Your Project</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
              </MotionButtonWrap>
            </div>
          </div>

          {/* Refined Visual Project Journey Strip */}
          <div
            data-hero-stage
            aria-hidden="true"
            className="mt-14 grid grid-cols-2 gap-4 border-t border-border pt-6 sm:grid-cols-4"
          >
            {["Discover", "Design", "Develop", "Deliver"].map((label, idx) => (
              <div key={label} className="flex items-center gap-3">
                <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-accent-text/50 bg-accent-soft gv-tech text-accent-soft-foreground">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="gv-tech text-foreground-secondary">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </Container>
      </HeroEntrance>
    </Section>
  );
}
