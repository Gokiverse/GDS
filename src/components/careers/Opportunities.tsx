import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ScrollReveal, StaggerReveal } from "@/components/animations";
import {
  activeJobOpenings,
  potentialRoleCategories,
} from "@/data/supporting-pages";
import { buttonVariants, Container, Heading, Section, Text } from "@/components/ui";

export function Opportunities() {
  return (
    <Section
      id="opportunities"
      surface="default"
      spacing="lg"
      bordered
      className="scroll-mt-20"
      aria-labelledby="opportunities-heading"
    >
      <Container>
        <ScrollReveal variant="fade-up" className="max-w-3xl">
          <Text variant="eyebrow" tone="accent">
            02 / Opportunities
          </Text>
          <Heading id="opportunities-heading" as="h2" className="mt-3">
            FIND YOUR PLACE IN WHAT&apos;S NEXT.
          </Heading>
        </ScrollReveal>

        {activeJobOpenings.length > 0 ? (
          <StaggerReveal stagger={0.07} className="mt-10 space-y-4">
            {activeJobOpenings.map((opening) => (
              <article
                key={opening.id}
                data-stagger-item
                className="flex flex-col justify-between gap-4 rounded-md border border-border bg-surface p-6 sm:flex-row sm:items-center"
              >
                <div>
                  <Text as="span" variant="tech" tone="accent">
                    {opening.category} · {opening.type} · {opening.location}
                  </Text>
                  <Heading as="h3" variant="h4" className="mt-2">
                    {opening.title}
                  </Heading>
                  <Text variant="small" tone="secondary" className="mt-1.5">
                    {opening.summary}
                  </Text>
                </div>
                <Link
                  href="/contact"
                  className={buttonVariants({ variant: "outline", size: "sm" })}
                >
                  <span>Apply</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </StaggerReveal>
        ) : (
          <ScrollReveal variant="fade-up" className="mt-10">
            <div className="rounded-lg border border-border bg-background-secondary p-8 sm:p-10 lg:p-12">
              <div className="max-w-2xl">
                <span className="gv-tech inline-flex rounded-xs bg-accent-soft px-2.5 py-1 text-accent-soft-foreground">
                  NO ACTIVE VACANCIES
                </span>
                <Heading as="h3" variant="h2" className="mt-5">
                  NO OPEN POSITIONS RIGHT NOW.
                </Heading>
                <Text variant="body" tone="secondary" className="mt-4">
                  We&apos;re always interested in connecting with curious and
                  creative people. Share your profile with us, and we may reach
                  out when a suitable opportunity becomes available.
                </Text>

                <div className="mt-8">
                  <Link
                    href="/contact"
                    className={buttonVariants({ variant: "primary", size: "md" })}
                  >
                    <span>Introduce Yourself</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              {/* Clearly Labeled Potential Future Disciplines (Not Active Openings) */}
              <div className="mt-10 border-t border-border pt-6">
                <Text variant="tech" tone="secondary">
                  AREAS OF FUTURE INTEREST (NOT ACTIVE OPENINGS)
                </Text>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {potentialRoleCategories.map((role) => (
                    <li
                      key={role}
                      className="gv-tech rounded-xs border border-border bg-surface px-3 py-1.5 text-foreground"
                    >
                      {role}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </ScrollReveal>
        )}
      </Container>
    </Section>
  );
}
