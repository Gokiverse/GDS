import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ImageReveal, ScrollReveal } from "@/components/animations";
import { buttonVariants, Container, Heading, Section, Text } from "@/components/ui";

export function CareersPreviewSection() {
  return (
    <Section
      id="careers-preview"
      surface="default"
      spacing="lg"
      aria-labelledby="careers-preview-heading"
    >
      <Container>
        <div
          data-theme="dark"
          className="grid grid-cols-1 items-center gap-8 overflow-hidden rounded-lg border border-border bg-background p-6 text-foreground sm:p-10 lg:grid-cols-12 lg:p-12"
        >
          <ScrollReveal variant="fade-up" className="lg:col-span-7">
            <Text variant="eyebrow" tone="accent">
              Careers &amp; Collaboration
            </Text>
            <Heading id="careers-preview-heading" as="h2" className="mt-3">
              CREATE, EXPLORE &amp; COLLABORATE WITH US.
            </Heading>
            <Text
              variant="lead"
              tone="secondary"
              measure="lead"
              className="mt-4"
            >
              Whether you&apos;re a developer, designer, or creative thinker,
              we&apos;re always glad to connect with curious minds who love
              turning ideas into working products.
            </Text>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/careers"
                className={buttonVariants({ variant: "primary", size: "md" })}
              >
                <span>Explore Careers</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className={buttonVariants({ variant: "outline", size: "md" })}
              >
                <span>Introduce Yourself</span>
              </Link>
            </div>
          </ScrollReveal>

          <ImageReveal direction="up" className="lg:col-span-5">
            <div className="relative mx-auto aspect-square w-full max-w-[19rem] overflow-hidden rounded-md bg-background">
              <Image
                src="/images/goki-mascot.jpg"
                alt="GOKI — the friendly futuristic 3D GOKIVERSE mascot giving a thumbs-up"
                fill
                sizes="(max-width: 1024px) 70vw, 300px"
                className="object-contain"
              />
            </div>
          </ImageReveal>
        </div>
      </Container>
    </Section>
  );
}
