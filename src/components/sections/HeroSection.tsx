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
            "radial-gradient(circle at 76% 44%, color-mix(in srgb, var(--accent-secondary) 15%, transparent), transparent 46%), radial-gradient(circle at 18% 82%, color-mix(in srgb, var(--accent) 8%, transparent), transparent 42%)",
        }}
      />

      {/* Fine Architectural Hairline Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-30"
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
        <Container className="flex flex-1 flex-col justify-center py-10 sm:py-14 lg:py-16">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
            {/* Editorial Copy Column */}
            <div className="lg:col-span-6">
              <div data-hero-eyebrow className="flex items-center gap-3">
                <span
                  className="inline-block h-1.5 w-1.5 rounded-full bg-accent-text"
                  aria-hidden="true"
                />
                <Text as="span" variant="eyebrow" tone="accent">
                  {siteConfig.name} — Creative Technology Studio
                </Text>
              </div>

              <Heading
                id="hero-heading"
                as="h1"
                variant="display"
                className="mt-6 max-w-3xl"
              >
                <TextReveal lines={["WE TURN YOUR", "DIGITAL IDEAS INTO"]} />
                <span className="text-accent-text">
                  <TextReveal lines={["REAL-WORLD SOLUTIONS."]} />
                </span>
              </Heading>

              <div data-hero-copy>
                <Text
                  variant="lead"
                  tone="secondary"
                  measure="lead"
                  className="mt-6"
                >
                  From custom software and web applications to AI-powered
                  automation, we help businesses innovate, scale, and succeed
                  through technology.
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
                    <span>Start Your Project</span>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                  </Link>
                </MotionButtonWrap>

                <MotionButtonWrap className="w-full sm:w-auto">
                  <Link
                    href="/services"
                    className={buttonVariants({
                      variant: "outline",
                      size: "lg",
                      className: "w-full sm:w-auto",
                    })}
                  >
                    <span>Explore Our Services</span>
                  </Link>
                </MotionButtonWrap>
              </div>
            </div>

            {/* Interactive 3D Centerpiece with Bespoke GR Fallback */}
            <div className="lg:col-span-6">
              <div
                data-hero-stage
                data-slot="hero-3d-visual"
                className="relative mx-auto aspect-square w-full max-w-[23rem] sm:max-w-[27rem] lg:ml-auto lg:mr-0 lg:max-w-[33rem] xl:max-w-[36rem]"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-[8%] rounded-full"
                  style={{
                    background:
                      "radial-gradient(circle, color-mix(in srgb, var(--accent-secondary) 20%, transparent), transparent 66%)",
                  }}
                />
                <div className="relative h-full w-full">
                  <HeroScene />
                </div>
              </div>
            </div>
          </div>
        </Container>

        {/* Bottom Editorial Index Strip */}
        <div
          data-hero-footer
          className="border-t border-border bg-background/85 backdrop-blur-[2px]"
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
