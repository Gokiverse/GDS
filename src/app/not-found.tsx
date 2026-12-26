import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { buttonVariants, Container, Heading, Section, Text } from "@/components/ui";

export default function NotFound() {
  return (
    <Section
      surface="default"
      spacing="lg"
      className="flex min-h-[calc(100svh-var(--navbar-height-mobile))] items-center lg:min-h-[calc(100svh-var(--navbar-height))]"
    >
      <Container>
        <div className="max-w-2xl">
          <Text variant="eyebrow" tone="accent">
            404 / Page Not Found
          </Text>
          <Heading as="h1" variant="display" className="mt-4">
            LOST IN THE UNIVERSE.
          </Heading>
          <Text variant="lead" tone="secondary" measure="lead" className="mt-5">
            The page you&apos;re looking for doesn&apos;t exist or may have been
            moved. Let&apos;s get you back on track.
          </Text>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <Link
              href="/"
              className={buttonVariants({ variant: "primary", size: "lg" })}
            >
              <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Back to Home</span>
            </Link>
            <Link
              href="/services"
              className={buttonVariants({ variant: "outline", size: "lg" })}
            >
              <span>Explore Services</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </Container>
    </Section>
  );
}
