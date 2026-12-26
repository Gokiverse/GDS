import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  MotionButtonWrap,
  ParallaxElement,
  ScrollReveal,
} from "@/components/animations";
import { buttonVariants, Container, Heading, Section, Text } from "@/components/ui";

export function ProcessCTA() {
  return (
    <Section surface="default" spacing="md" aria-labelledby="process-cta-heading">
      <Container>
        <div
          data-theme="dark"
          className="relative overflow-hidden rounded-lg border border-border bg-background-secondary px-6 py-14 text-foreground sm:px-10 sm:py-16 lg:px-16 lg:py-20"
        >
          <ParallaxElement
            amount={16}
            className="pointer-events-none absolute -inset-6 opacity-35"
          >
            <div
              aria-hidden="true"
              className="h-full w-full"
              style={{
                backgroundImage:
                  "linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)",
                backgroundSize: "56px 56px",
                maskImage:
                  "radial-gradient(ellipse at top right, black 0%, transparent 65%)",
                WebkitMaskImage:
                  "radial-gradient(ellipse at top right, black 0%, transparent 65%)",
              }}
            />
          </ParallaxElement>

          <ScrollReveal
            variant="fade-up"
            duration={0.8}
            className="relative z-[var(--z-elevated)] max-w-3xl"
          >
            <Text variant="eyebrow" tone="accent">
              04 / Ready to Start
            </Text>
            <Heading id="process-cta-heading" as="h2" variant="h1" className="mt-4">
              EVERY GREAT PROJECT STARTS WITH A CONVERSATION.
            </Heading>
            <Text variant="lead" tone="secondary" measure="lead" className="mt-5">
              Tell us what you&apos;re imagining. Let&apos;s figure out the
              right way to build it.
            </Text>
            <div className="mt-9">
              <MotionButtonWrap className="inline-block w-full sm:w-auto">
                <Link
                  href="/contact"
                  className={buttonVariants({
                    variant: "primary",
                    size: "lg",
                    className: "w-full sm:w-auto",
                  })}
                >
                  <span>Let&apos;s Talk</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
              </MotionButtonWrap>
            </div>
          </ScrollReveal>
        </div>
      </Container>
    </Section>
  );
}
