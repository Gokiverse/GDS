import { ProcessTimeline, ScrollReveal } from "@/components/animations";
import { detailedProcessStages } from "@/data/supporting-pages";
import { Container, Heading, Section, Text } from "@/components/ui";

export function ProcessTimelineSection() {
  return (
    <Section
      id="stages"
      surface="secondary"
      spacing="lg"
      bordered
      aria-labelledby="stages-heading"
    >
      <Container>
        <ScrollReveal variant="fade-up" className="max-w-3xl">
          <Text variant="eyebrow" tone="accent">
            01 / The Four-Stage Process
          </Text>
          <Heading id="stages-heading" as="h2" className="mt-3">
            FROM FIRST CONVERSATION TO FINAL LAUNCH.
          </Heading>
        </ScrollReveal>

        <ProcessTimeline className="mt-14">
          <ol className="space-y-8">
            {detailedProcessStages.map((stage) => (
              <li
                key={stage.number}
                data-process-step
                className="rounded-md border border-border bg-surface p-6 sm:p-8 lg:p-10"
              >
                {/* Connecting Scrubbed Progress Track */}
                <div className="mb-6 flex items-center gap-3">
                  <span
                    data-process-node
                    className="inline-flex h-2.5 w-2.5 shrink-0 rounded-full bg-accent-text"
                    aria-hidden="true"
                  />
                  <span
                    className="relative h-px flex-1 overflow-hidden bg-border"
                    aria-hidden="true"
                  >
                    <span
                      data-process-line
                      className="absolute inset-0 origin-left bg-accent-text"
                    />
                  </span>
                  <span className="gv-tech text-accent-text">
                    STAGE {stage.number}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
                  <div className="lg:col-span-5">
                    <p
                      className="font-display text-4xl font-semibold tracking-[-0.04em] text-border-strong/50 lg:text-5xl"
                      aria-hidden="true"
                    >
                      {stage.number}
                    </p>
                    <Heading as="h3" variant="h2" className="mt-2">
                      {stage.title}
                    </Heading>
                    <Text variant="body" tone="secondary" className="mt-3">
                      {stage.description}
                    </Text>
                  </div>

                  <div className="lg:col-span-4">
                    <Text variant="tech" tone="secondary">
                      KEY ACTIVITIES
                    </Text>
                    <ul className="mt-3 space-y-2.5">
                      {stage.activities.map((activity) => (
                        <li
                          key={activity}
                          className="flex items-start gap-2.5 text-sm text-foreground"
                        >
                          <span
                            className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent-text"
                            aria-hidden="true"
                          />
                          <span>{activity}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col justify-between rounded-sm border border-border bg-background-secondary p-5 lg:col-span-3">
                    <Text variant="tech" tone="accent">
                      DELIVERABLE
                    </Text>
                    <Text variant="small" className="mt-3 font-medium">
                      {stage.deliverable}
                    </Text>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </ProcessTimeline>
      </Container>
    </Section>
  );
}
