import { HeroEntrance, TextReveal } from "@/components/animations";
import { Container, Heading, Section, Text } from "@/components/ui";

const HERO_LINES = ["HAVE AN IDEA?", "LET'S MAKE IT", "HAPPEN."] as const;

export function ContactHero() {
  return (
    <Section
      surface="default"
      spacing="none"
      bordered
      aria-labelledby="contact-hero-heading"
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
                LET&apos;S TALK
              </Text>
            </div>

            <Heading
              id="contact-hero-heading"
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
                Whether you&apos;re starting something new or looking to improve
                an existing digital experience, we&apos;re ready to hear about
                it.
              </Text>
            </div>
          </div>
        </Container>
      </HeroEntrance>
    </Section>
  );
}
