"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Staggered fade-up reveal as a block enters the viewport. */
export function Reveal({
  children,
  delay = 0,
  y = 26,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduced ? { opacity: 0 } : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-72px" }}
      transition={{ duration: reduced ? 0.3 : 0.75, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/** Section eyebrow + display title + gradient rule. */
export function SectionHeading({
  eyebrow,
  title,
  id,
}: {
  eyebrow: string;
  title: string;
  id?: string;
}) {
  return (
    <Reveal className="max-w-2xl">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-sky-strong">
        {eyebrow}
      </p>
      <h2
        id={id}
        className="mt-3 text-3xl font-bold text-ink sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]"
      >
        {title}
      </h2>
      <div className="gradient-rule mt-6 w-40 rounded-full" />
    </Reveal>
  );
}
