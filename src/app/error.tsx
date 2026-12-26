"use client";

import Link from "next/link";
import { ArrowLeft, RotateCcw } from "lucide-react";
import {
  Button,
  buttonVariants,
  Container,
  Heading,
  Section,
  Text,
} from "@/components/ui";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <Section
      surface="default"
      spacing="lg"
      className="flex min-h-[calc(100svh-var(--navbar-height-mobile))] items-center lg:min-h-[calc(100svh-var(--navbar-height))]"
    >
      <Container>
        <div className="max-w-2xl" role="alert">
          <Text variant="eyebrow" tone="accent">
            Something Went Wrong
          </Text>
          <Heading as="h1" variant="h1" className="mt-4">
            WE HIT AN UNEXPECTED ISSUE.
          </Heading>
          <Text variant="lead" tone="secondary" measure="lead" className="mt-5">
            Please try loading this page again or return to the homepage.
          </Text>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <Button variant="primary" size="lg" onClick={() => reset()}>
              <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Try Again</span>
            </Button>
            <Link
              href="/"
              className={buttonVariants({ variant: "outline", size: "lg" })}
            >
              <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Back to Home</span>
            </Link>
          </div>
        </div>
      </Container>
    </Section>
  );
}
