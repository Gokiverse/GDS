"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";
import { faqItems } from "@/data/home-sections";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";
import { Container, Heading, Section, Text } from "@/components/ui";

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(faqItems[0]?.id ?? null);
  const reducedMotion = useReducedMotion();

  return (
    <Section
      id="faq"
      surface="default"
      spacing="lg"
      bordered
      aria-labelledby="faq-heading"
    >
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <Text variant="eyebrow" tone="accent">
              FAQ
            </Text>
            <Heading id="faq-heading" as="h2" className="mt-3">
              FREQUENTLY ASKED QUESTIONS.
            </Heading>
            <Text variant="body" tone="secondary" className="mt-4">
              Honest answers on how we work, what we build, and how to start a
              project with GOKIVERSE.
            </Text>
          </div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-border border-y border-border">
              {faqItems.map((item) => {
                const isOpen = openId === item.id;
                const panelId = `faq-panel-${item.id}`;
                const triggerId = `faq-trigger-${item.id}`;

                return (
                  <div key={item.id}>
                    <h3>
                      <button
                        id={triggerId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() =>
                          setOpenId((prev) => (prev === item.id ? null : item.id))
                        }
                        className="flex w-full cursor-pointer items-center justify-between gap-4 py-6 text-left transition-colors duration-[var(--duration-fast)] ease-[var(--ease-standard)] hover:text-accent-text"
                      >
                        <span className="font-display text-lg font-medium text-foreground sm:text-xl">
                          {item.question}
                        </span>
                        <Plus
                          className={cn(
                            "h-5 w-5 shrink-0 text-accent-text transition-transform duration-[var(--duration-fast)] ease-[var(--ease-standard)]",
                            isOpen && "rotate-45",
                          )}
                          aria-hidden="true"
                        />
                      </button>
                    </h3>

                    <AnimatePresence initial={false}>
                      {isOpen ? (
                        <motion.div
                          id={panelId}
                          role="region"
                          aria-labelledby={triggerId}
                          initial={reducedMotion ? false : { opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={
                            reducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }
                          }
                          transition={{
                            duration: reducedMotion ? 0 : 0.24,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="overflow-hidden"
                        >
                          <Text
                            variant="body"
                            tone="secondary"
                            measure="reading"
                            className="pb-6"
                          >
                            {item.answer}
                          </Text>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
