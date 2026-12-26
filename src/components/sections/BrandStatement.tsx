import { ParallaxElement, ScrollReveal } from "@/components/animations";
import { Container, Heading, Section, Text } from "@/components/ui";

export function BrandStatement() {
  return (
    <Section
      surface="secondary"
      spacing="lg"
      bordered
      aria-labelledby="brand-statement-heading"
    >
      <Container>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-3">
            <ScrollReveal variant="fade-in">
              <Text variant="eyebrow" tone="accent">
                02 / Statement
              </Text>
            </ScrollReveal>
          </div>

          <div className="lg:col-span-9">
            <ParallaxElement amount={16}>
              <ScrollReveal variant="fade-up" duration={0.8}>
                <Heading
                  id="brand-statement-heading"
                  as="h2"
                  variant="h1"
                  className="max-w-4xl"
                >
                  IDEAS DESERVE TO BECOME REALITY.
                </Heading>
              </ScrollReveal>

              <ScrollReveal variant="slide-right" delay={0.12}>
                <div className="mt-8 border-l-2 border-accent-text pl-6">
                  <Text variant="lead" tone="secondary" measure="reading">
                    Every great digital experience begins with an idea. At
                    GOKIVERSE, we bring those ideas to life through thoughtful
                    design, powerful technology and creative execution.
                  </Text>
                </div>
              </ScrollReveal>
            </ParallaxElement>
          </div>
        </div>
      </Container>
    </Section>
  );
}
