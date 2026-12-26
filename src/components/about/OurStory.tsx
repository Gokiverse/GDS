import { ScrollReveal } from "@/components/animations";
import { Container, Heading, Section, Text } from "@/components/ui";

export function OurStory() {
  return (
    <Section
      id="our-story"
      surface="secondary"
      spacing="lg"
      bordered
      aria-labelledby="our-story-heading"
    >
      <Container>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <ScrollReveal variant="fade-in" className="lg:col-span-3">
            <Text variant="eyebrow" tone="accent">
              01 / Our Story
            </Text>
          </ScrollReveal>

          <ScrollReveal variant="fade-up" className="lg:col-span-9">
            <Heading id="our-story-heading" as="h2" variant="h1" className="max-w-3xl">
              BUILT ON IDEAS. DRIVEN BY POSSIBILITY.
            </Heading>

            <div className="mt-8 border-l-2 border-accent-text pl-6">
              <Text variant="lead" tone="secondary" measure="reading">
                GOKIVERSE brings creativity and technology together to help
                transform ideas into digital solutions. We believe every great
                product starts with understanding a problem, exploring
                possibilities, and building with purpose.
              </Text>
            </div>
          </ScrollReveal>
        </div>
      </Container>
    </Section>
  );
}
