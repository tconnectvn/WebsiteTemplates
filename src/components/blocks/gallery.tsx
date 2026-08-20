"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { GalleryBlock } from "@/lib/blocks";
import { Container, Section, SectionHeading } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/reveal";

export function Gallery({ block }: { block: GalleryBlock }) {
  const [active, setActive] = useState<number | null>(null);

  return (
    <Section id="gallery">
      <Container>
        {block.title ? <SectionHeading eyebrow={block.eyebrow} title={block.title} align="center" /> : null}
        <div className="mt-12 columns-2 gap-4 sm:columns-3 lg:columns-4 [&>*]:mb-4">
          {block.images.map((src, i) => (
            <Reveal key={src + i} delay={(i % 4) * 0.05} from="scale">
              <button
                type="button"
                onClick={() => setActive(i)}
                className="group block w-full overflow-hidden rounded-theme-lg bg-surface-alt focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={src}
                  alt=""
                  loading="lazy"
                  className="w-full transition-transform duration-500 group-hover:scale-105"
                  style={{ aspectRatio: i % 3 === 0 ? "3 / 4" : "1 / 1" }}
                />
              </button>
            </Reveal>
          ))}
        </div>
      </Container>

      <AnimatePresence>
        {active !== null ? (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
          >
            <motion.img
              key={active}
              src={block.images[active]}
              alt=""
              className="max-h-[85vh] max-w-[90vw] rounded-theme-lg object-contain shadow-2xl"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
            />
            <button
              type="button"
              onClick={() => setActive(null)}
              aria-label="Close"
              className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-2xl text-white hover:bg-white/20"
            >
              ×
            </button>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </Section>
  );
}
