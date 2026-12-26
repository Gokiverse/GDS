"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  ChevronDown,
  Cloud,
  Code2,
  Cpu,
  Globe,
  Layers,
  Palette,
  Smartphone,
  TrendingUp,
} from "lucide-react";
import type { ServiceIconKey, ServiceItem } from "@/types/content";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";
import { Heading, Text } from "@/components/ui";

const iconMap: Record<ServiceIconKey, typeof Globe> = {
  globe: Globe,
  smartphone: Smartphone,
  "trending-up": TrendingUp,
  layers: Layers,
  code: Code2,
  cpu: Cpu,
  cloud: Cloud,
  palette: Palette,
};

export interface ServiceCardProps {
  service: ServiceItem;
}

export function ServiceCard({ service }: ServiceCardProps) {
  const [expanded, setExpanded] = useState(false);
  const detailsId = useId();
  const reducedMotion = useReducedMotion();
  const Icon = iconMap[service.icon];

  return (
    <article
      id={service.slug}
      data-stagger-item
      className={cn(
        "group scroll-mt-24 flex h-full flex-col justify-between rounded-md border bg-surface p-6 lg:p-7",
        "transition-[border-color,background-color,box-shadow,transform] duration-[var(--duration-base)] ease-[var(--ease-standard)]",
        "hover:-translate-y-0.5 hover:border-border-strong hover:shadow-[var(--shadow-md)]",
        expanded ? "border-border-strong" : "border-border",
      )}
    >
      <div>
        {/* Number & Icon Header */}
        <div className="flex items-center justify-between gap-3">
          <span className="gv-tech text-accent-text">{service.number}</span>
          <span
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-border bg-background-secondary text-foreground transition-[border-color,color,transform] duration-[var(--duration-fast)] ease-[var(--ease-standard)] group-hover:-translate-y-0.5 group-hover:border-accent-text/40 group-hover:text-accent-text"
            aria-hidden="true"
          >
            <Icon className="h-5 w-5" strokeWidth={1.5} />
          </span>
        </div>

        {/* Title & Description */}
        <Heading as="h3" variant="h3" className="mt-7">
          {service.title}
        </Heading>

        <Text variant="body" tone="secondary" className="mt-3">
          {service.pageDescription}
        </Text>

        {/* Capabilities List */}
        <div className="mt-6 border-t border-border pt-5">
          <Text variant="tech" tone="secondary" className="mb-3">
            CAPABILITIES
          </Text>
          <ul
            className="grid grid-cols-1 gap-2 sm:grid-cols-2"
            aria-label={`${service.title} capabilities`}
          >
            {service.capabilities.map((capability) => (
              <li
                key={capability}
                className="flex items-start gap-2 text-sm text-foreground"
              >
                <span
                  className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent-text"
                  aria-hidden="true"
                />
                <span>{capability}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Working Expandable Learn More Disclosure */}
      <div className="mt-6 border-t border-border pt-4">
        <button
          type="button"
          aria-expanded={expanded}
          aria-controls={detailsId}
          onClick={() => setExpanded((prev) => !prev)}
          className={cn(
            "flex min-h-10 w-full cursor-pointer items-center justify-between gap-3 rounded-xs py-1 text-left text-sm font-medium",
            "text-foreground transition-colors duration-[var(--duration-fast)] ease-[var(--ease-standard)] hover:text-accent-text",
          )}
        >
          <span>{expanded ? "Hide Details" : "Learn More"}</span>
          <ChevronDown
            className={cn(
              "h-4 w-4 shrink-0 transition-transform duration-[var(--duration-fast)] ease-[var(--ease-standard)]",
              expanded && "rotate-180 text-accent-text",
            )}
            aria-hidden="true"
          />
        </button>

        <AnimatePresence initial={false}>
          {expanded ? (
            <motion.div
              id={detailsId}
              initial={reducedMotion ? false : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
              transition={{
                duration: reducedMotion ? 0 : 0.24,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="overflow-hidden"
            >
              <div className="pt-3 pb-1 space-y-4">
                <Text variant="small" tone="secondary">
                  {service.engagementNote}
                </Text>
                <Link
                  href={`/services/${service.slug === "branding-creative-design" ? "branding-creative" : service.slug}`}
                  className="gv-link gv-body-sm inline-flex items-center gap-1.5 font-medium"
                >
                  <span>Explore {service.title}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </article>
  );
}
