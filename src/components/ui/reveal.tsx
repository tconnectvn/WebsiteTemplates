"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  /** Stagger delay in seconds. */
  delay?: number;
  /** Direction the element travels in from. */
  from?: "up" | "down" | "left" | "right" | "scale";
  className?: string;
  /** Render as an inline element instead of a block. */
  as?: "div" | "span" | "li";
};

const offsets: Record<NonNullable<RevealProps["from"]>, { x?: number; y?: number; scale?: number }> = {
  up: { y: 28 },
  down: { y: -28 },
  left: { x: 32 },
  right: { x: -32 },
  scale: { scale: 0.94 },
};

/**
 * Scroll-triggered reveal. Respects `prefers-reduced-motion` (accessibility)
 * by rendering statically. Used across every section for tasteful entrance
 * animation without a heavy animation library footprint.
 */
export function Reveal({ children, delay = 0, from = "up", className, as = "div" }: RevealProps) {
  const reduce = useReducedMotion();
  const MotionTag = motion[as];

  if (reduce) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  const offset = offsets[from];
  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, x: offset.x ?? 0, y: offset.y ?? 0, scale: offset.scale ?? 1 }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </MotionTag>
  );
}

/** Staggers direct children with an incremental delay. */
export function RevealGroup({
  children,
  className,
  step = 0.08,
  from = "up",
}: {
  children: ReactNode[];
  className?: string;
  step?: number;
  from?: RevealProps["from"];
}) {
  return (
    <div className={className}>
      {children.map((child, i) => (
        <Reveal key={i} delay={i * step} from={from}>
          {child}
        </Reveal>
      ))}
    </div>
  );
}
