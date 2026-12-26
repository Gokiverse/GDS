import { StaggerReveal } from "@/components/animations";
import { aboutVisionMission } from "@/data/supporting-pages";
import { Container, Heading, Section, Text } from "@/components/ui";

export function VisionMission() {
  return (
    <Section
      id="vision-mission"
      surface="default"
      spacing="lg"
      bordered
      aria-label="Vision and Mission"
    >
      <Container>
        <StaggerReveal
          stagger={0.12}
          className="grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          <article
            data-stagger-item
            data-theme="dark"
            className="flex flex-col justify-between rounded-lg border border-border bg-background-secondary p-8 text-foreground lg:p-12"
          >
            <Text variant="eyebrow" tone="accent">
              02 / {aboutVisionMission.vision.label}
            </Text>
            <Heading as="h2" variant="h3" className="mt-6">
              {aboutVisionMission.vision.statement}
            </Heading>
          </article>

          <article
            data-stagger-item
            className="flex flex-col justify-between rounded-lg border border-border-strong/50 bg-surface-elevated p-8 text-foreground lg:p-12"
          >
            <Text variant="eyebrow" tone="accent">
              03 / {aboutVisionMission.mission.label}
            </Text>
            <Heading as="h2" variant="h3" className="mt-6">
              {aboutVisionMission.mission.statement}
            </Heading>
          </article>
        </StaggerReveal>
      </Container>
    </Section>
  );
}
