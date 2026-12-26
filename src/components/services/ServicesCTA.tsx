import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  MotionButtonWrap,
  ParallaxElement,
  ScrollReveal,
} from "@/components/animations";
import { buttonVariants, Container, Heading, Section, Text } from "@/components/ui";

export function ServicesCTA() {
  return (
    <Section
      surface="default"
      spacing="md"
      aria-labelledby="services-cta-heading"
    >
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
              05 / Let&apos;s Collaborate
            </Text>

            <Heading
              id="services-cta-heading"
              as="h2"
              variant="h1"
              className="mt-4"
            >
              READY TO BUILD SOMETHING MEANINGFUL?
            </Heading>

            <Text
              variant="lead"
              tone="secondary"
              measure="lead"
              className="mt-5"
            >
              Have an idea, a challenge, or a project in mind? Let&apos;s turn
              it into something extraordinary.
            </Text>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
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
                <Link
                  href="/work"
                  className={buttonVariants({
                    variant: "outline",
                    size: "lg",
                    className: "w-full sm:w-auto",
                  })}
                >
                  <span>Explore Our Work</span>
                </Link>
              </MotionButtonWrap>
            </div>
          </ScrollReveal>
        </div>
      </Container>
    </Section>
  );
}
