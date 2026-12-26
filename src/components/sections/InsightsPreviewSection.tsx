import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ScrollReveal } from "@/components/animations";
import { insightCategories } from "@/data/home-sections";
import { buttonVariants, Container, Heading, Section, Text } from "@/components/ui";

export function InsightsPreviewSection() {
  return (
    <Section
      id="insights"
      surface="secondary"
      spacing="lg"
      bordered
      aria-labelledby="insights-preview-heading"
    >
      <Container>
        <ScrollReveal
          variant="fade-up"
          className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12"
        >
          <div className="lg:col-span-8">
            <Text variant="eyebrow" tone="accent">
              Insights &amp; Perspectives
            </Text>
            <Heading id="insights-preview-heading" as="h2" className="mt-3">
              IDEAS, NOTES &amp; ENGINEERING STORIES.
            </Heading>
            <Text variant="lead" tone="secondary" measure="lead" className="mt-4">
              Articles covering web development, AI, UI/UX, and software
              engineering are currently in preparation.
            </Text>

            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Upcoming insight categories">
              {insightCategories.map((category) => (
                <li
                  key={category}
                  className="gv-tech rounded-xs border border-border bg-surface px-3 py-1 text-foreground-secondary"
                >
                  {category}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4 lg:flex lg:justify-end">
            <Link
              href="/insights"
              className={buttonVariants({ variant: "outline", size: "md" })}
            >
              <span>Visit Insights</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </ScrollReveal>
      </Container>
    </Section>
  );
}
