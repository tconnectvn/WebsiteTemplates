"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { FaqBlock } from "@/lib/blocks";
import { Container, Section, SectionHeading } from "@/components/ui/primitives";

export function Faq({ block }: { block: FaqBlock }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <Section id="faq" alt>
      <Container>
        <SectionHeading eyebrow={block.eyebrow} title={block.title} align="center" />
        <div className="mx-auto mt-12 max-w-3xl divide-y divide-line rounded-theme-lg border border-line bg-surface">
          {block.items.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="font-medium text-ink">{item.q}</span>
                  <span
                    className={`grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand-soft text-brand transition-transform ${
                      isOpen ? "rotate-45" : ""
                    }`}
                    aria-hidden
                  >
                    +
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-5 text-sm leading-relaxed text-ink-muted">{item.a}</p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
