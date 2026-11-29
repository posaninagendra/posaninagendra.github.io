"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Moon, Sparkles } from "lucide-react";
import { Reveal, SectionHead } from "./ui";

const EASE = [0.22, 1, 0.36, 1] as const;

export function BudModes() {
  const [on, setOn] = useState(true);
  const reduced = useReducedMotion();

  const stats = on
    ? [
        ["42", "sorted today"],
        ["9", "in To do"],
        ["3", "suggested"],
      ]
    : [
        ["42", "sorted today"],
        ["9", "in To do"],
        ["0", "suggested"],
      ];

  return (
    <section id="modes" className="bud-anchor py-20 sm:py-24 lg:py-28">
      <div className="bud-shell grid items-center gap-12 lg:grid-cols-[1fr_0.92fr] lg:gap-20">
        <Reveal>
          <SectionHead
            eyebrow="Two modes, one app"
            title={
              <>
                Agent on. Agent off.
                <br />
                <span className="bud-italic">Both are bud.</span>
              </>
            }
            intro="Turning the AI off is a setting, not a downgrade. Manual mode is a complete mail client: rules still sort, search still works, your calendar is still there, and the things you flag land in the same To do list."
          />
          <div className="mt-7 grid max-w-md gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-[var(--bud-line)] bg-[var(--bud-paper)] p-4">
              <Sparkles className="h-4 w-4 text-[var(--bud-indigo)]" />
              <p className="mt-2 text-[13px] font-semibold">Agent on</p>
              <p className="mt-1 text-[12px] leading-relaxed text-[var(--bud-muted)]">
                You, the rules and the on-device model all feed the same list.
              </p>
            </div>
            <div className="rounded-2xl border border-[var(--bud-line)] bg-[var(--bud-paper)] p-4">
              <Moon className="h-4 w-4 text-[var(--bud-faint)]" />
              <p className="mt-2 text-[13px] font-semibold">Agent off</p>
              <p className="mt-1 text-[12px] leading-relaxed text-[var(--bud-muted)]">
                A full mail client. Your flags and the rules keep the list.
              </p>
            </div>
          </div>
          <p className="mt-5 max-w-md text-[12px] leading-relaxed text-[var(--bud-faint)]">
            The switch changes who proposes actions — you, a rule, or bud. It
            never changes how the app works underneath.
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="rounded-[32px] border border-[var(--bud-line)] bg-[linear-gradient(160deg,#fffdf6,var(--bud-cream-deep))] p-5 bud-soft-shadow sm:p-7">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-[15px] font-semibold">On-device AI</p>
                <p className="mt-0.5 text-[11.5px] text-[var(--bud-muted)]">
                  {on
                    ? "bud reads new mail on this phone."
                    : "Rules and your flags only."}
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={on}
                aria-label="On-device AI"
                onClick={() => setOn((value) => !value)}
                className={`relative h-7 w-[52px] shrink-0 rounded-full border transition-colors duration-300 ${
                  on
                    ? "border-[var(--bud-green)] bg-[var(--bud-green)]"
                    : "border-[var(--bud-line-strong)] bg-[var(--bud-line)]"
                }`}
              >
                <motion.span
                  animate={{ x: on ? 26 : 0 }}
                  transition={{ type: "spring", stiffness: 500, damping: 36 }}
                  className="absolute left-[3px] top-1/2 h-[22px] w-[22px] -translate-y-1/2 rounded-full bg-white shadow-sm"
                />
              </button>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-2 rounded-2xl border border-[var(--bud-line)] bg-[var(--bud-paper)] px-3 py-3.5">
              {stats.map(([value, label], index) => (
                <div key={label} className={index > 0 ? "border-l border-[var(--bud-line)] pl-3" : ""}>
                  <p className="bud-serif text-[26px] leading-none tabular-nums">{value}</p>
                  <p className="mt-1 text-[9.5px] text-[var(--bud-muted)]">{label}</p>
                </div>
              ))}
            </div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={on ? "on" : "off"}
                initial={reduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: EASE }}
                className="mt-4 rounded-[22px] border border-[var(--bud-line)] bg-[var(--bud-paper)] p-4"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`rounded-full px-2 py-[3px] text-[9px] font-semibold ${
                        on
                          ? "bg-[var(--bud-indigo-soft)] text-[var(--bud-indigo)]"
                          : "border border-[var(--bud-line)] text-[var(--bud-muted)]"
                      }`}
                    >
                      {on ? "+ bud" : "rule"}
                    </span>
                    <span className="text-[8.5px] text-[var(--bud-faint)]">
                      {on ? "Suggested on this phone" : "No AI was used"}
                    </span>
                  </div>
                  <span className="text-[8.5px] font-semibold uppercase tracking-[0.14em] text-[var(--bud-faint)]">
                    {on ? "Agent on" : "Agent off"}
                  </span>
                </div>

                <p className="bud-serif mt-2.5 text-[22px] leading-[1.06]">
                  {on
                    ? "Priya needs your call on Evals v2"
                    : "No reply from Dana on the venue quote"}
                </p>
                <p className="mt-1 text-[10px] font-medium text-[var(--bud-muted)]">
                  {on ? "Priya Raman · Work" : "Dana Whitfield · Sent 5 days ago"}
                </p>
                <p className="mt-2.5 border-l-2 border-[var(--bud-yellow)] pl-2.5 text-[10.5px] leading-relaxed text-[var(--bud-muted)]">
                  {on
                    ? "bud found a request and quoted the line that supports it."
                    : "A rule found this: you wrote 5 days ago and there is no reply."}
                </p>

                <div className="mt-3.5 flex items-center gap-1.5">
                  <span className="flex-1 rounded-full bg-[var(--bud-ink)] py-2 text-center text-[10px] font-semibold text-[var(--bud-cream)]">
                    {on ? "Reply" : "Write a nudge"}
                  </span>
                  <span className="rounded-full border border-[var(--bud-line)] px-3 py-2 text-[10px] font-medium text-[var(--bud-muted)]">
                    Later
                  </span>
                  <span className="rounded-full border border-[var(--bud-line)] px-3 py-2 text-[10px] font-medium text-[var(--bud-muted)]">
                    Done
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>

            <p className="mt-3 text-center text-[10px] text-[var(--bud-faint)]">
              {on
                ? "Flip it off — the suggestions tray disappears. Nothing else does."
                : "Flip it on — bud starts suggesting, on this phone."}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
