import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  HeroEntrance,
  MotionButtonWrap,
  TextReveal,
} from "@/components/animations";
import { HeroScene } from "@/components/three";
import {
  buttonVariants,
  Container,
  Heading,
  Section,
  Text,
} from "@/components/ui";
import { siteConfig } from "@/lib/site";

const HEADING_LINES = ["BUILDING", "WHAT'S NEXT."] as const;

export function HeroSection() {
  return (
    <Section
      surface="default"
      spacing="none"
      bordered
      aria-labelledby="hero-heading"
      className="relative overflow-x-clip"
    >
      {/* Subtle Theme-Aware Atmospheric Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 76% 44%, color-mix(in srgb, var(--accent-secondary) 13%, transparent), transparent 46%), radial-gradient(circle at 18% 82%, color-mix(in srgb, var(--accent) 7%, transparent), transparent 42%)",
        }}
      />

      {/* Fine Architectural Hairline Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage:
            "radial-gradient(ellipse at 65% 45%, black 15%, transparent 74%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at 65% 45%, black 15%, transparent 74%)",
        }}
      />

      <HeroEntrance className="relative z-[var(--z-elevated)] flex min-h-[calc(100svh-var(--navbar-height-mobile))] flex-col justify-between lg:min-h-[calc(100svh-var(--navbar-height))]">
        {/* Main Editorial & 3D Composition */}
        <Container className="flex flex-1 flex-col justify-center py-10 sm:py-14 lg:py-16">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
            {/* Editorial Copy Column */}
            <div className="lg:col-span-6 xl:col-span-6">
              <div data-hero-eyebrow className="flex items-center gap-3">
                <span
                  className="inline-block h-1.5 w-1.5 rounded-full bg-accent-text"
                  aria-hidden="true"
                />
                <Text as="span" variant="eyebrow" tone="accent">
                  {siteConfig.name} — Ideas into Digital Reality
                </Text>
              </div>

              <Heading
                id="hero-heading"
                as="h1"
                variant="display"
                className="mt-6 max-w-3xl"
              >
                <TextReveal lines={HEADING_LINES} />
              </Heading>

              <div data-hero-copy>
                <Text
                  variant="lead"
                  tone="secondary"
                  measure="lead"
                  className="mt-6"
                >
                  We transform bold ideas into powerful digital experiences
                  through technology, creativity and innovation.
                </Text>
              </div>

              <div
                data-hero-cta
                className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
              >
                <MotionButtonWrap className="w-full sm:w-auto">
                  <Link
                    href="/work"
                    className={buttonVariants({
                      variant: "primary",
                      size: "lg",
                      className: "w-full sm:w-auto",
                    })}
                  >
                    <span>Explore Our Work</span>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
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

            {/* Interactive 3D Centerpiece — The GOKIVERSE Digital Universe */}
            <div className="lg:col-span-6 xl:col-span-6">
              <div
                data-hero-stage
                data-slot="hero-3d-visual"
                className="relative mx-auto aspect-square w-full max-w-[23rem] sm:max-w-[27rem] lg:ml-auto lg:mr-0 lg:max-w-[34rem] xl:max-w-[36rem]"
              >
                {/* Soft Halo Behind the 3D Sculpture */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-[8%] rounded-full"
                  style={{
                    background:
                      "radial-gradient(circle, color-mix(in srgb, var(--accent-secondary) 18%, transparent), transparent 66%)",
                  }}
                />

                {/* Minimal Corner Framing Marks */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-0 top-0 h-5 w-5 border-l border-t border-border-strong/50"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-0 top-0 h-5 w-5 border-r border-t border-border-strong/50"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-0 left-0 h-5 w-5 border-b border-l border-border-strong/50"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-0 right-0 h-5 w-5 border-b border-r border-border-strong/50"
                />

                {/* Dynamic Code-Split 3D Canvas with Static Architectural Fallback */}
                <div className="relative h-full w-full">
                  <HeroScene />
                </div>

                {/* Understated Technical Caption */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none gv-tech absolute bottom-3 left-4 text-foreground-secondary"
                >
                  GV // 01
                </div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none gv-tech absolute bottom-3 right-4 text-foreground-secondary"
                >
                  IDEA → REALITY
                </div>
              </div>
            </div>
          </div>
        </Container>

        {/* Bottom Editorial Index Strip */}
        <div
          data-hero-footer
          className="border-t border-border bg-background/80 backdrop-blur-[2px]"
        >
          <Container className="flex flex-col gap-2 py-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="gv-tech text-foreground-secondary">
              {siteConfig.tagline}
            </p>
            <p className="gv-tech text-foreground-secondary">
              Strategy · Design · Engineering · AI
            </p>
          </Container>
        </div>
      </HeroEntrance>
    </Section>
  );
}
