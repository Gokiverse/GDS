import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  Button,
  Card,
  Container,
  Heading,
  Section,
  Text,
} from "@/components/ui";
import {
  brandColors,
  brandIdentity,
  darkThemeColors,
  lightThemeColors,
  spacingScale,
  typeSpecimens,
  type ColorSwatch,
} from "@/data/design-system";

export const metadata: Metadata = {
  title: "Design System Preview (Dev Only)",
  robots: {
    index: false,
    follow: false,
  },
};

function SwatchGrid({ swatches }: { swatches: readonly ColorSwatch[] }) {
  return (
    <div className="grid grid-cols-1 gap-[var(--grid-gap-sm)] sm:grid-cols-2 lg:grid-cols-4">
      {swatches.map((swatch) => (
        <div
          key={`${swatch.token}-${swatch.hex}`}
          className="overflow-hidden rounded-md border border-border bg-surface"
        >
          <div
            className="h-20 w-full border-b border-border"
            style={{ backgroundColor: swatch.hex }}
            aria-hidden="true"
          />
          <div className="p-4">
            <div className="flex items-baseline justify-between gap-2">
              <p className="text-sm font-medium text-foreground">
                {swatch.name}
              </p>
              <code className="gv-tech text-foreground-secondary">
                {swatch.hex}
              </code>
            </div>
            <p className="gv-tech mt-1 text-accent-text">{swatch.token}</p>
            <p className="gv-body-sm mt-2 text-foreground-secondary">
              {swatch.usage}
            </p>
            {swatch.contrast ? (
              <p className="gv-tech mt-2 border-t border-border pt-2 text-foreground-secondary">
                {swatch.contrast}
              </p>
            ) : null}
          </div>
        </div>
      ))}
    </div>
  );
}

function ComponentMatrix({ theme }: { theme: "light" | "dark" }) {
  const label = theme === "light" ? "Light Theme Surface" : "Dark Theme Surface";

  return (
    <div
      data-theme={theme}
      className="rounded-lg border border-border bg-background p-[var(--card-padding-lg)] text-foreground"
    >
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
        <div>
          <Text variant="eyebrow" tone="accent">
            data-theme=&quot;{theme}&quot;
          </Text>
          <Heading as="h3" className="mt-2">
            {label}
          </Heading>
        </div>
        <a href="#accessibility" className="gv-link gv-body-sm">
          Editorial link hover state →
        </a>
      </div>

      {/* Buttons */}
      <div className="space-y-6">
        <Text variant="tech" tone="secondary">
          BUTTON VARIANTS — PRIMARY / SECONDARY / OUTLINE / GHOST
        </Text>
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="primary">Primary Action</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="primary" disabled>
            Disabled
          </Button>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Button variant="primary" size="sm">
            Small (36px)
          </Button>
          <Button variant="primary" size="md">
            Medium (44px)
          </Button>
          <Button variant="primary" size="lg">
            Large (48px)
          </Button>
        </div>
      </div>

      {/* Cards */}
      <div className="mt-10 space-y-5">
        <Text variant="tech" tone="secondary">
          CARD FOUNDATION — DEFAULT / ELEVATED / OUTLINED / INTERACTIVE
        </Text>
        <div className="grid grid-cols-1 gap-[var(--grid-gap-sm)] md:grid-cols-2 lg:grid-cols-4">
          <Card variant="default">
            <Text variant="tech" tone="accent">
              default
            </Text>
            <Heading as="h4" className="mt-2">
              Base Surface
            </Heading>
            <Text variant="small" tone="secondary" className="mt-2">
              Minimal container with subtle hairline border.
            </Text>
          </Card>

          <Card variant="elevated">
            <Text variant="tech" tone="accent">
              elevated
            </Text>
            <Heading as="h4" className="mt-2">
              Elevated
            </Heading>
            <Text variant="small" tone="secondary" className="mt-2">
              Uses secondary surface tone for gentle depth.
            </Text>
          </Card>

          <Card variant="outlined">
            <Text variant="tech" tone="accent">
              outlined
            </Text>
            <Heading as="h4" className="mt-2">
              Strong Border
            </Heading>
            <Text variant="small" tone="secondary" className="mt-2">
              Transparent fill with WCAG 3:1+ UI border.
            </Text>
          </Card>

          <Card variant="default" interactive>
            <Text variant="tech" tone="accent">
              interactive
            </Text>
            <Heading as="h4" className="mt-2">
              Hover Card
            </Heading>
            <Text variant="small" tone="secondary" className="mt-2">
              Subtle lift, border contrast &amp; shadow transition.
            </Text>
          </Card>
        </div>
      </div>
    </div>
  );
}

export default function DesignSystemPage() {
  if (process.env.NODE_ENV !== "development") {
    notFound();
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header / Brand Identity */}
      <Section surface="default" spacing="md" bordered>
        <Container>
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center rounded-xs bg-accent-soft px-2.5 py-1 gv-tech text-accent-soft-foreground">
              DEV-ONLY PREVIEW
            </span>
            <Text as="span" variant="eyebrow" tone="secondary">
              Phase 02 — Brand Identity &amp; Design System
            </Text>
          </div>

          <Heading as="h1" variant="display" className="mt-6 max-w-4xl">
            {brandIdentity.name}
          </Heading>
          <Text variant="lead" tone="secondary" measure="lead" className="mt-4">
            {brandIdentity.tagline} — {brandIdentity.concept}
          </Text>
          <Text variant="body" tone="secondary" measure="reading" className="mt-4">
            {brandIdentity.positioning}
          </Text>

          <div className="mt-8 grid grid-cols-1 gap-4 border-t border-border pt-8 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <Text variant="tech" tone="secondary">
                DIRECTION
              </Text>
              <Text variant="small" className="mt-1 font-medium">
                {brandIdentity.direction}
              </Text>
            </div>
            <div>
              <Text variant="tech" tone="secondary">
                CATEGORY
              </Text>
              <Text variant="small" className="mt-1 font-medium">
                {brandIdentity.category}
              </Text>
            </div>
            <div>
              <Text variant="tech" tone="secondary">
                TYPEFACES
              </Text>
              <Text variant="small" className="mt-1 font-medium">
                Space Grotesk · Inter · JetBrains Mono
              </Text>
            </div>
            <div>
              <Text variant="tech" tone="secondary">
                CAPABILITIES
              </Text>
              <Text variant="small" className="mt-1 font-medium">
                {brandIdentity.services.length} Core Service Pillars
              </Text>
            </div>
          </div>
        </Container>
      </Section>

      {/* Primary Brand Palette */}
      <Section surface="secondary" spacing="md" bordered>
        <Container>
          <Text variant="eyebrow" tone="accent">
            01 / Color System
          </Text>
          <Heading as="h2" className="mt-3">
            Brand Anchor Palette
          </Heading>
          <Text variant="body" tone="secondary" measure="reading" className="mt-3">
            Core identity colors stay consistent across both light and dark themes.
            Accent text automatically adapts to maintain WCAG AA readability.
          </Text>

          <div className="mt-8">
            <SwatchGrid swatches={brandColors} />
          </div>
        </Container>
      </Section>

      {/* Light Theme Tokens */}
      <Section surface="default" spacing="md" bordered>
        <Container>
          <div data-theme="light" className="rounded-lg border border-border bg-background p-[var(--card-padding-lg)] text-foreground">
            <Text variant="eyebrow" tone="accent">
              02 / Light Theme Tokens
            </Text>
            <Heading as="h2" className="mt-3">
              Light Experience Palette
            </Heading>
            <Text variant="body" tone="secondary" measure="reading" className="mt-3">
              Uses Royal Blue (#2457E6) for accessible accent text (5.86:1 on #FFFFFF).
            </Text>
            <div className="mt-8">
              <SwatchGrid swatches={lightThemeColors} />
            </div>
          </div>
        </Container>
      </Section>

      {/* Dark Theme Tokens */}
      <Section surface="secondary" spacing="md" bordered>
        <Container>
          <div data-theme="dark" className="rounded-lg border border-border bg-background p-[var(--card-padding-lg)] text-foreground">
            <Text variant="eyebrow" tone="accent">
              03 / Dark Theme Tokens
            </Text>
            <Heading as="h2" className="mt-3">
              Dark Experience Palette
            </Heading>
            <Text variant="body" tone="secondary" measure="reading" className="mt-3">
              Uses Electric Blue (#4D8DFF) for accessible accent text (6.06:1 on #080D1B).
            </Text>
            <div className="mt-8">
              <SwatchGrid swatches={darkThemeColors} />
            </div>
          </div>
        </Container>
      </Section>

      {/* Typography Hierarchy */}
      <Section surface="default" spacing="md" bordered>
        <Container>
          <Text variant="eyebrow" tone="accent">
            04 / Typography System
          </Text>
          <Heading as="h2" className="mt-3">
            Fluid Editorial Hierarchy
          </Heading>
          <Text variant="body" tone="secondary" measure="reading" className="mt-3">
            Responsive sizing via CSS clamp(), loaded and self-hosted through{" "}
            <code className="gv-tech text-foreground">next/font/google</code>.
          </Text>

          <div className="mt-10 divide-y divide-border border-y border-border">
            {typeSpecimens.map((specimen) => (
              <div
                key={specimen.label}
                className="grid grid-cols-1 gap-4 py-6 lg:grid-cols-12 lg:items-baseline"
              >
                <div className="lg:col-span-4">
                  <p className="text-sm font-medium text-foreground">
                    {specimen.label}
                  </p>
                  <p className="gv-tech mt-1 text-foreground-secondary">
                    {specimen.font} · {specimen.weight} · {specimen.tracking}
                  </p>
                  <p className="gv-tech mt-0.5 text-foreground-secondary">
                    {specimen.size}
                  </p>
                </div>
                <div className="lg:col-span-8">
                  <p className={`${specimen.className} text-foreground`}>
                    {specimen.sample}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Spacing, Radii & Layout Tokens */}
      <Section surface="secondary" spacing="md" bordered>
        <Container>
          <Text variant="eyebrow" tone="accent">
            05 / Spacing &amp; Layout Rhythm
          </Text>
          <Heading as="h2" className="mt-3">
            4px / 8px Spacing Scale &amp; Containers
          </Heading>

          <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-7">
              {spacingScale.map((item) => (
                <div
                  key={item.name}
                  className="grid grid-cols-[6.5rem_4.5rem_1fr] items-center gap-4"
                >
                  <code className="gv-tech text-foreground-secondary">
                    {item.token}
                  </code>
                  <span className="gv-tech text-foreground">
                    {item.pixels}px
                  </span>
                  <div className="h-3 overflow-hidden rounded-xs bg-border">
                    <div
                      className="h-full rounded-xs bg-accent"
                      style={{ width: `${Math.min(item.pixels * 4, 384)}px`, maxWidth: "100%" }}
                      aria-hidden="true"
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-4 lg:col-span-5">
              <Card variant="default">
                <Text variant="tech" tone="accent">
                  LAYOUT WIDTHS
                </Text>
                <dl className="mt-4 space-y-3">
                  <div className="flex justify-between border-b border-border pb-2">
                    <dt className="gv-body-sm text-foreground-secondary">Narrow</dt>
                    <dd className="gv-tech text-foreground">768px (48rem)</dd>
                  </div>
                  <div className="flex justify-between border-b border-border pb-2">
                    <dt className="gv-body-sm text-foreground-secondary">Default</dt>
                    <dd className="gv-tech text-foreground">1280px (80rem)</dd>
                  </div>
                  <div className="flex justify-between pb-1">
                    <dt className="gv-body-sm text-foreground-secondary">Wide</dt>
                    <dd className="gv-tech text-foreground">1440px (90rem)</dd>
                  </div>
                </dl>
              </Card>

              <Card variant="default">
                <Text variant="tech" tone="accent">
                  BORDER RADIUS
                </Text>
                <div className="mt-4 grid grid-cols-4 gap-3 text-center">
                  {[
                    { name: "xs", radius: "var(--radius-xs)", px: "4px" },
                    { name: "sm", radius: "var(--radius-sm)", px: "6px" },
                    { name: "md", radius: "var(--radius-md)", px: "8px" },
                    { name: "lg", radius: "var(--radius-lg)", px: "12px" },
                  ].map((r) => (
                    <div key={r.name}>
                      <div
                        className="mx-auto h-12 w-full border border-border-strong bg-surface-elevated"
                        style={{ borderRadius: r.radius }}
                        aria-hidden="true"
                      />
                      <p className="gv-tech mt-2 text-foreground-secondary">
                        {r.name} · {r.px}
                      </p>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </Container>
      </Section>

      {/* Interactive Component Matrix — Light & Dark */}
      <Section surface="default" spacing="md" bordered>
        <Container>
          <Text variant="eyebrow" tone="accent">
            06 / UI Primitives
          </Text>
          <Heading as="h2" className="mt-3">
            Buttons, Cards &amp; States Across Themes
          </Heading>
          <Text variant="body" tone="secondary" measure="reading" className="mt-3">
            Tab across interactive elements to inspect WCAG keyboard focus rings,
            hover transitions, and contrast consistency on both light and dark canvases.
          </Text>

          <div className="mt-8 space-y-8">
            <ComponentMatrix theme="light" />
            <ComponentMatrix theme="dark" />
          </div>
        </Container>
      </Section>

      {/* Container Widths Demonstration */}
      <Section surface="secondary" spacing="md" bordered>
        <Container>
          <Text variant="eyebrow" tone="accent">
            07 / Container &amp; Section System
          </Text>
          <Heading as="h2" className="mt-3">
            Container Width Variants
          </Heading>
        </Container>

        <div className="mt-8 space-y-4">
          <Container size="narrow">
            <div className="rounded-sm border border-border-strong bg-surface px-4 py-3 text-center">
              <span className="gv-tech text-foreground">
                Container size=&quot;narrow&quot; · max-width: 768px
              </span>
            </div>
          </Container>
          <Container size="default">
            <div className="rounded-sm border border-border-strong bg-surface px-4 py-3 text-center">
              <span className="gv-tech text-foreground">
                Container size=&quot;default&quot; · max-width: 1280px
              </span>
            </div>
          </Container>
          <Container size="wide">
            <div className="rounded-sm border border-border-strong bg-surface px-4 py-3 text-center">
              <span className="gv-tech text-foreground">
                Container size=&quot;wide&quot; · max-width: 1440px
              </span>
            </div>
          </Container>
        </div>
      </Section>

      {/* Accessibility & Micro-Interaction Summary */}
      <Section id="accessibility" surface="default" spacing="md">
        <Container>
          <Text variant="eyebrow" tone="accent">
            08 / Accessibility &amp; Motion Standards
          </Text>
          <Heading as="h2" className="mt-3">
            Verified Baseline Guarantees
          </Heading>

          <div className="mt-8 grid grid-cols-1 gap-[var(--grid-gap-md)] md:grid-cols-3">
            <Card variant="default">
              <Text variant="tech" tone="accent">
                WCAG AA / AAA
              </Text>
              <Heading as="h4" className="mt-2">
                Contrast Disciplined
              </Heading>
              <Text variant="small" tone="secondary" className="mt-2">
                Body copy achieves 17.37:1 (light) and 19.38:1 (dark). Secondary
                copy exceeds 4.81:1 everywhere. Interactive borders exceed 3.61:1.
              </Text>
            </Card>

            <Card variant="default">
              <Text variant="tech" tone="accent">
                KEYBOARD &amp; FOCUS
              </Text>
              <Heading as="h4" className="mt-2">
                Visible Focus Rings
              </Heading>
              <Text variant="small" tone="secondary" className="mt-2">
                Global 2px solid focus-visible outline with 2px offset uses Royal
                Blue (light) and Electric Blue (dark).
              </Text>
            </Card>

            <Card variant="default">
              <Text variant="tech" tone="accent">
                REDUCED MOTION
              </Text>
              <Heading as="h4" className="mt-2">
                Restrained Interactions
              </Heading>
              <Text variant="small" tone="secondary" className="mt-2">
                CSS-only transitions (150ms–360ms). Users with{" "}
                <code className="gv-tech text-foreground">prefers-reduced-motion: reduce</code>{" "}
                automatically receive instant transitions.
              </Text>
            </Card>
          </div>
        </Container>
      </Section>
    </div>
  );
}
