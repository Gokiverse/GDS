import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2, MessageCircle } from "lucide-react";
import { HeroEntrance, ScrollReveal, StaggerReveal, TextReveal } from "@/components/animations";
import { getServiceDetailBySlug, serviceDetails } from "@/data/service-details";
import { processSteps } from "@/data/process";
import { officialContact, siteConfig } from "@/lib/site";
import { buttonVariants, Container, Heading, Section, Text } from "@/components/ui";

export function generateStaticParams() {
  return serviceDetails.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceDetailBySlug(slug);
  if (!service) return { title: "Service Not Found" };

  return {
    title: service.title,
    description: service.introduction,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: `${service.title} | ${siteConfig.name}`,
      description: service.tagline,
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceDetailBySlug(slug);
  if (!service) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: service.title,
        description: service.introduction,
        provider: {
          "@type": "Organization",
          name: siteConfig.name,
          url: siteConfig.url,
        },
        areaServed: "Worldwide",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
          {
            "@type": "ListItem",
            position: 2,
            name: "Services",
            item: `${siteConfig.url}/services`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: service.title,
            item: `${siteConfig.url}/services/${service.slug}`,
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replaceAll("<", "\\u003c"),
        }}
      />

      {/* Hero */}
      <Section surface="default" spacing="none" bordered>
        <HeroEntrance>
          <Container className="py-12 sm:py-16 lg:py-22">
            <div data-hero-eyebrow className="mb-8">
              <Link
                href="/services"
                className="gv-body-sm inline-flex items-center gap-2 text-foreground-secondary transition-colors hover:text-foreground"
              >
                <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>All Services</span>
              </Link>
            </div>

            <div className="flex items-center gap-3">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-brand-gold" aria-hidden="true" />
              <Text as="span" variant="eyebrow" tone="accent">
                {service.number} / Service
              </Text>
            </div>

            <Heading as="h1" variant="display" className="mt-5 max-w-4xl">
              <TextReveal lines={[service.title]} />
            </Heading>

            <div data-hero-copy className="mt-6 max-w-3xl">
              <Text variant="lead" tone="secondary">
                {service.introduction}
              </Text>
            </div>

            <div data-hero-cta className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <Link
                href={`/contact?service=${service.contactQuery}`}
                className={buttonVariants({ variant: "primary", size: "lg" })}
              >
                <span>Start Your Project</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
              <a
                href={officialContact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonVariants({ variant: "outline", size: "lg" })}
              >
                <MessageCircle className="h-4 w-4 shrink-0 text-accent-text" aria-hidden="true" />
                <span>WhatsApp Enquiry</span>
              </a>
            </div>
          </Container>
        </HeroEntrance>
      </Section>

      {/* Problems & Solutions */}
      <Section surface="secondary" spacing="lg" bordered>
        <Container>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <ScrollReveal variant="fade-up" className="rounded-lg border border-border bg-surface p-8">
              <Text variant="eyebrow" tone="accent">
                Business Problems Addressed
              </Text>
              <ul className="mt-6 space-y-4">
                {service.problems.map((problem) => (
                  <li key={problem} className="flex items-start gap-3 text-sm text-foreground-secondary sm:text-base">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-gold" aria-hidden="true" />
                    <span>{problem}</span>
                  </li>
                ))}
              </ul>
            </ScrollReveal>

            <ScrollReveal variant="fade-up" delay={0.1} className="rounded-lg border border-border bg-surface p-8">
              <Text variant="eyebrow" tone="accent">
                Our Solutions
              </Text>
              <ul className="mt-6 space-y-4">
                {service.solutions.map((solution) => (
                  <li key={solution} className="flex items-start gap-3 text-sm text-foreground sm:text-base">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent-text" aria-hidden="true" />
                    <span>{solution}</span>
                  </li>
                ))}
              </ul>
            </ScrollReveal>
          </div>
        </Container>
      </Section>

      {/* Capabilities, Tech Stack & Benefits */}
      <Section surface="default" spacing="lg" bordered>
        <Container>
          <StaggerReveal stagger={0.08} className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            <div data-stagger-item className="rounded-md border border-border bg-surface p-6 lg:p-7">
              <Text variant="tech" tone="accent">KEY CAPABILITIES</Text>
              <ul className="mt-5 space-y-3">
                {service.capabilities.map((cap) => (
                  <li key={cap} className="flex items-center gap-3 text-base font-medium text-foreground">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent-text" aria-hidden="true" />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div data-stagger-item className="rounded-md border border-border bg-surface p-6 lg:p-7">
              <Text variant="tech" tone="accent">TECHNOLOGIES USED</Text>
              <ul className="mt-5 flex flex-wrap gap-2">
                {service.technologies.map((tech) => (
                  <li key={tech} className="gv-tech rounded-xs border border-border bg-background-secondary px-3 py-1.5 text-foreground">
                    {tech}
                  </li>
                ))}
              </ul>
            </div>

            <div data-stagger-item className="rounded-md border border-border bg-surface p-6 lg:p-7">
              <Text variant="tech" tone="accent">KEY BENEFITS</Text>
              <ul className="mt-5 space-y-3">
                {service.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2.5 text-sm text-foreground-secondary">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-text" aria-hidden="true" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </StaggerReveal>
        </Container>
      </Section>

      {/* Process Summary */}
      <Section surface="secondary" spacing="lg" bordered>
        <Container>
          <ScrollReveal variant="fade-up" className="max-w-2xl">
            <Text variant="eyebrow" tone="accent">Development Process</Text>
            <Heading as="h2" className="mt-3">HOW WE DELIVER {service.title.toUpperCase()}.</Heading>
          </ScrollReveal>
          <ol className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.slice(0, 4).map((step) => (
              <li key={step.number} className="border-t-2 border-border pt-5">
                <span className="gv-tech text-accent-text">{step.number}</span>
                <Heading as="h3" variant="h4" className="mt-3">{step.title}</Heading>
                <Text variant="small" tone="secondary" className="mt-2">{step.description}</Text>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      {/* Service FAQs */}
      <Section surface="default" spacing="lg" bordered>
        <Container size="narrow">
          <Heading as="h2" className="text-center">Frequently Asked Questions</Heading>
          <div className="mt-10 divide-y divide-border border-y border-border">
            {service.faqs.map((faq) => (
              <div key={faq.question} className="py-6">
                <Heading as="h3" variant="h4">{faq.question}</Heading>
                <Text variant="body" tone="secondary" className="mt-2.5">{faq.answer}</Text>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* CTA */}
      <Section surface="default" spacing="md">
        <Container>
          <div data-theme="dark" className="rounded-lg border border-border bg-background-secondary px-6 py-14 text-foreground sm:px-10 lg:px-16">
            <div className="max-w-3xl">
              <Text variant="eyebrow" tone="accent">Start a Conversation</Text>
              <Heading as="h2" variant="h1" className="mt-4">
                READY TO DISCUSS {service.title.toUpperCase()}?
              </Heading>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href={`/contact?service=${service.contactQuery}`}
                  className={buttonVariants({ variant: "primary", size: "lg" })}
                >
                  <span>Request a Quote</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
                <Link
                  href="/services"
                  className={buttonVariants({ variant: "outline", size: "lg" })}
                >
                  <span>View All Services</span>
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
