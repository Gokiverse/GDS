import { ArrowDownRight } from "lucide-react";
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

const HERO_LINES = ["CREATE. EXPLORE.", "BUILD WHAT'S", "NEXT."] as const;

export function CareersHero() {
  return (
    <Section
      surface="default"
      spacing="none"
      bordered
      aria-labelledby="careers-hero-heading"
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
          <div className="max-w-4xl">
            <div data-hero-eyebrow className="flex items-center gap-3">
              <span
                className="inline-block h-1.5 w-1.5 rounded-full bg-accent-text"
                aria-hidden="true"
              />
              <Text as="span" variant="eyebrow" tone="accent">
                CAREERS AT GOKIVERSE
              </Text>
            </div>

            <Heading
              id="careers-hero-heading"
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
                We believe great ideas come from curious minds. If you enjoy
                solving problems, exploring technology, and creating meaningful
                digital experiences, we&apos;d love to hear from you.
              </Text>
            </div>

            <div data-hero-cta className="mt-9">
              <MotionButtonWrap className="inline-block w-full sm:w-auto">
                <a
                  href="#opportunities"
                  className={buttonVariants({
                    variant: "primary",
                    size: "lg",
                    className: "w-full sm:w-auto",
                  })}
                >
                  <span>Explore Opportunities</span>
                  <ArrowDownRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              </MotionButtonWrap>
            </div>
          </div>
        </Container>
      </HeroEntrance>
    </Section>
  );
}
