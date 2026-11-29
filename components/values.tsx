"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { values } from "@/lib/data";
import { SectionHeading } from "./reveal";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Values() {
  const [active, setActive] = useState(values[0].id);
  const reduced = useReducedMotion();
  const current = values.find((v) => v.id === active) ?? values[0];

  return (
    <section id="values" className="py-20 lg:py-28">
      <div className="shell">
        <SectionHeading
          eyebrow="Engineering values"
          title="The principles I build by"
        />

        {/* Pill tabs */}
        <div
          role="tablist"
          aria-label="Engineering values"
          className="mt-10 flex flex-wrap gap-2"
        >
          {values.map((value) => {
            const selected = value.id === active;
            return (
              <button
                key={value.id}
                role="tab"
                aria-selected={selected}
                aria-controls={`value-panel-${value.id}`}
                id={`value-tab-${value.id}`}
                onClick={() => setActive(value.id)}
                onMouseEnter={() => setActive(value.id)}
                onFocus={() => setActive(value.id)}
                className={`relative rounded-full px-5 py-2.5 text-sm font-semibold transition-colors duration-200 ${
                  selected ? "text-cream" : "text-muted hover:text-ink"
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId="value-pill"
                    className="absolute inset-0 rounded-full bg-ink shadow-lift"
                    transition={
                      reduced
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 420, damping: 34 }
                    }
                  />
                )}
                <span className="relative z-10">{value.label}</span>
              </button>
            );
          })}
        </div>

        {/* Active card — the container stays put; only the content crossfades,
            so there is no blank gap between selections. */}
        <motion.article
          layout
          transition={
            reduced
              ? { duration: 0 }
              : { type: "spring", stiffness: 380, damping: 38 }
          }
          className="card-surface relative mt-8 overflow-hidden rounded-3xl p-8 sm:p-10"
        >
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-sky-soft via-peach-soft to-sage-soft"
          />
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div
              key={current.id}
              role="tabpanel"
              id={`value-panel-${current.id}`}
              aria-labelledby={`value-tab-${current.id}`}
              initial={
                reduced ? { opacity: 0 } : { opacity: 0, y: 12, filter: "blur(2px)" }
              }
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={
                reduced
                  ? { opacity: 0 }
                  : { opacity: 0, y: -10, filter: "blur(2px)" }
              }
              transition={{ duration: reduced ? 0.2 : 0.3, ease: EASE }}
            >
              <h3 className="max-w-xl font-display text-xl font-bold text-ink sm:text-2xl">
                {current.title}
              </h3>
              <p className="mt-4 max-w-2xl text-[15.5px] leading-[1.8] text-muted">
                {current.body}
              </p>
              <p className="mt-6 border-l-2 border-peach-mid pl-4 text-[14px] font-medium italic leading-relaxed text-faint">
                {current.note}
              </p>
            </motion.div>
          </AnimatePresence>
        </motion.article>
      </div>
    </section>
  );
}
