import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  HeroEntrance,
  ScrollReveal,
  TextReveal,
} from "@/components/animations";
import { insightCategories, publishedInsights } from "@/data/home-sections";
import { buttonVariants, Container, Heading, Section, Text } from "@/components/ui";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Explore upcoming GOKIVERSE insights across web development, AI & technology, UI/UX design, business & digital growth, and software engineering.",
  alternates: {
    canonical: "/insights",
  },
  openGraph: {
    title: "Insights | GOKIVERSE",
    description:
      "Ideas, engineering notes, and creative perspectives from GOKIVERSE.",
  },
};

export default function InsightsPage() {
  return (
    <>
      <Section
        surface="default"
        spacing="none"
        bordered
        aria-labelledby="insights-hero-heading"
        className="relative overflow-x-clip"
      >
        <HeroEntrance>
          <Container className="py-14 sm:py-20 lg:py-24">
            <div className="max-w-4xl">
              <div data-hero-eyebrow className="flex items-center gap-3">
                <span
                  className="inline-block h-1.5 w-1.5 rounded-full bg-accent-text"
                  aria-hidden="true"
                />
                <Text as="span" variant="eyebrow" tone="accent">
                  INSIGHTS &amp; BLOG
                </Text>
              </div>
              <Heading
                id="insights-hero-heading"
                as="h1"
                variant="display"
                className="mt-6"
              >
                <TextReveal lines={["IDEAS WORTH", "SHARING."]} />
              </Heading>
              <div data-hero-copy>
                <Text
                  variant="lead"
                  tone="secondary"
                  measure="lead"
                  className="mt-6"
                >
                  Practical thinking on modern web engineering, AI automation,
                  design systems, and building digital products that work.
                </Text>
              </div>
            </div>
          </Container>
        </HeroEntrance>
      </Section>

      <Section surface="secondary" spacing="lg">
        <Container>
          {publishedInsights.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {publishedInsights.map((article) => (
                <article
                  key={article.slug}
                  className="rounded-md border border-border bg-surface p-6"
                >
                  <Text as="span" variant="tech" tone="accent">
                    {article.category}
                  </Text>
                  <Heading as="h2" variant="h4" className="mt-3">
                    {article.title}
                  </Heading>
                  <Text variant="small" tone="secondary" className="mt-2">
                    {article.summary}
                  </Text>
                </article>
              ))}
            </div>
          ) : (
            <ScrollReveal variant="fade-up">
              <div className="rounded-lg border border-border bg-surface p-8 sm:p-12">
                <span className="gv-tech inline-flex rounded-xs bg-accent-soft px-2.5 py-1 text-accent-soft-foreground">
                  COMING SOON
                </span>
                <Heading as="h2" variant="h2" className="mt-5">
                  First articles are in preparation.
                </Heading>
                <Text
                  variant="body"
                  tone="secondary"
                  measure="reading"
                  className="mt-4"
                >
                  We only publish genuine, carefully written articles. Planned
                  topics include the categories below.
                </Text>

                <ul
                  className="mt-6 flex flex-wrap gap-2"
                  aria-label="Planned article categories"
                >
                  {insightCategories.map((category) => (
                    <li
                      key={category}
                      className="gv-tech rounded-xs border border-border bg-background-secondary px-3 py-1.5 text-foreground"
                    >
                      {category}
                    </li>
                  ))}
                </ul>

                <div className="mt-9 flex flex-wrap gap-3">
                  <Link
                    href="/work"
                    className={buttonVariants({ variant: "primary", size: "md" })}
                  >
                    <span>Explore Our Work</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/contact"
                    className={buttonVariants({ variant: "outline", size: "md" })}
                  >
                    <span>Start a Project</span>
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          )}
        </Container>
      </Section>
    </>
  );
}
