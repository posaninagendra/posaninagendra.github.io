"use client";

import { ArrowDown, Check } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { PhoneMock, FloatingCard } from "./hero-phone";
import { AppleGlyph, PlayGlyph } from "./ui";

const trust = [
  "Local model, never in a cloud",
  "Agent on or off",
  "No per-email cost",
];

export function BudHero() {
  const reduced = useReducedMotion();

  return (
    <section id="top" className="bud-hero-glow relative overflow-hidden pb-16 pt-28 sm:pt-32 lg:pb-24">
      <div className="bud-shell grid items-center gap-14 lg:grid-cols-[1.02fr_0.98fr] lg:gap-8">
        {/* Copy */}
        <div className="relative z-10 max-w-[640px]">
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--bud-line)] bg-[var(--bud-paper)] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--bud-muted)]"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--bud-green)] opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--bud-green)]" />
            </span>
            On-device agent · iOS &amp; Android
          </motion.div>

          <motion.h1
            initial={reduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="bud-serif mt-6 text-[clamp(2.9rem,6.4vw,5.35rem)] leading-[0.94] tracking-[-0.025em] text-[var(--bud-ink)]"
          >
            A calmer inbox,
            <br />
            with an agent
            <br />
            <span className="bud-highlight bud-italic">on your phone.</span>
          </motion.h1>

          <motion.p
            initial={reduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 max-w-[35rem] text-[16.5px] leading-relaxed text-[var(--bud-muted)] sm:text-[17.5px]"
          >
            bud is a mail and calendar app with an on-device agent. A local
            model reads each thread on your phone, sorts the noise, and keeps
            one short list of what actually needs you — with a clear action on
            every card. No cloud, no per-email cost, no upload.
          </motion.p>

          <motion.div
            initial={reduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href="#tour"
              className="group inline-flex items-center gap-2 rounded-full bg-[var(--bud-ink)] px-6 py-3.5 text-[14px] font-semibold text-[var(--bud-cream)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-black hover:shadow-[0_18px_36px_-18px_rgba(28,27,24,0.6)]"
            >
              See it in action
              <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
            </a>
            <span className="inline-flex items-center gap-2.5 rounded-full border border-[var(--bud-line)] bg-[var(--bud-paper)] px-4 py-3 text-[12.5px] font-semibold text-[var(--bud-muted)]">
              <AppleGlyph className="h-4 w-4 text-[var(--bud-ink)]" />
              <span className="h-3 w-px bg-[var(--bud-line-strong)]" />
              <PlayGlyph className="h-4 w-4" />
              Coming soon
            </span>
          </motion.div>

          <motion.ul
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.36 }}
            className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2.5"
          >
            {trust.map((line) => (
              <li
                key={line}
                className="flex items-center gap-1.5 text-[12.5px] font-medium text-[var(--bud-faint)]"
              >
                <Check className="h-3.5 w-3.5 text-[var(--bud-green)]" />
                {line}
              </li>
            ))}
          </motion.ul>
        </div>

        {/* Mail world */}
        <motion.div
          initial={reduced ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto h-[610px] w-full max-w-[560px] sm:h-[660px]"
          aria-label="A phone running bud, with mail from several accounts being sorted into actions"
        >
          {/* glow + orbit rings */}
          <div
            aria-hidden="true"
            className="bud-breathe absolute left-1/2 top-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,212,74,0.34),rgba(255,242,194,0.12)_55%,transparent_72%)] blur-2xl sm:h-[460px] sm:w-[460px]"
          />
          <div
            aria-hidden="true"
            className="bud-ring absolute left-1/2 top-1/2 h-[430px] w-[430px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[var(--bud-line-strong)]/80 sm:h-[510px] sm:w-[510px]"
          />
          <div
            aria-hidden="true"
            className="bud-ring-slow absolute left-1/2 top-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[var(--bud-line)]/70 sm:h-[640px] sm:w-[640px]"
          >
            <span className="absolute left-[12%] top-[18%] h-2 w-2 rounded-full bg-[var(--bud-yellow)]" />
            <span className="absolute bottom-[14%] right-[16%] h-1.5 w-1.5 rounded-full bg-[var(--bud-indigo)]/60" />
          </div>

          {/* the phone */}
          <div className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2">
            <div className="bud-float">
              <PhoneMock />
            </div>
          </div>

          {/* floating mail, drawn from the app's own inbox */}
          <FloatingCard
            className="-left-2 top-[7%] hidden w-[158px] sm:block lg:hidden xl:-left-6 xl:block"
            rotate={-4}
            delay={0}
          >
            <div className="rounded-2xl border border-[var(--bud-line)] bg-[var(--bud-paper)] p-3 bud-soft-shadow">
              <div className="flex items-center gap-1.5 text-[8.5px] font-semibold uppercase tracking-[0.12em] text-[var(--bud-faint)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#EA4335]" />
                Gmail
                <span className="ml-auto normal-case tracking-normal text-[var(--bud-muted)]">
                  14 new
                </span>
              </div>
              <p className="mt-2 text-[11px] font-semibold text-[var(--bud-ink)]">Priya Raman</p>
              <p className="mt-0.5 text-[10.5px] leading-snug text-[var(--bud-muted)]">
                Q4 roadmap: need your call on scope
              </p>
              <span className="mt-2 inline-flex rounded-full bg-[var(--bud-peach)] px-2 py-[3px] text-[8px] font-semibold text-[#8a5a3b]">
                Reply
              </span>
            </div>
          </FloatingCard>

          <FloatingCard
            className="-right-1 top-[4%] hidden w-[164px] sm:block lg:hidden xl:-right-6 xl:block"
            rotate={3.5}
            delay={0.35}
          >
            <div className="rounded-2xl border border-[var(--bud-line)] bg-[var(--bud-paper)] p-3 bud-soft-shadow">
              <div className="flex items-center gap-1.5 text-[8.5px] font-semibold uppercase tracking-[0.12em] text-[var(--bud-faint)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#0F6CBD]" />
                Outlook
                <span className="ml-auto normal-case tracking-normal text-[var(--bud-muted)]">
                  3 new
                </span>
              </div>
              <p className="mt-2 text-[11px] font-semibold text-[var(--bud-ink)]">Marcus Lee</p>
              <p className="mt-0.5 text-[10.5px] leading-snug text-[var(--bud-muted)]">
                Design sync moved to Monday 10:30
              </p>
              <span className="mt-2 inline-flex rounded-full bg-[var(--bud-blue-soft)] px-2 py-[3px] text-[8px] font-semibold text-[#3f6aa8]">
                RSVP
              </span>
            </div>
          </FloatingCard>

          <FloatingCard
            className="-right-3 top-[48%] hidden w-[172px] sm:block lg:hidden xl:-right-10 xl:block"
            rotate={-2.5}
            delay={0.7}
          >
            <div className="rounded-2xl border border-[var(--bud-line)] bg-[var(--bud-paper)] p-3 bud-soft-shadow">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-semibold text-[var(--bud-ink)]">Cedar Power</span>
                <span className="rounded-full bg-[var(--bud-green-soft)] px-1.5 py-[2px] text-[7.5px] font-semibold text-[#2f7750]">
                  Bills
                </span>
              </div>
              <p className="mt-1.5 text-[10px] leading-snug text-[var(--bud-muted)]">
                Your statement is ready
              </p>
              <div className="mt-2 flex items-center justify-between">
                <span className="text-[11px] font-semibold">$128.40</span>
                <span className="rounded-full bg-[var(--bud-ink)] px-2 py-[3px] text-[8px] font-semibold text-[var(--bud-cream)]">
                  Pay
                </span>
              </div>
            </div>
          </FloatingCard>

          <FloatingCard
            className="-left-4 bottom-[13%] hidden w-[176px] sm:block lg:hidden xl:-left-10 xl:block"
            rotate={2}
            delay={1.05}
          >
            <div className="rounded-2xl border border-[var(--bud-line)] bg-[var(--bud-paper)] p-3 bud-soft-shadow">
              <div className="flex items-center gap-1.5">
                <span className="text-[11px] text-[var(--bud-indigo)]">✦</span>
                <span className="text-[10.5px] font-semibold">6 suggestions</span>
              </div>
              <p className="mt-1 text-[9px] leading-snug text-[var(--bud-muted)]">
                bud found things that might need you. Keep the real ones.
              </p>
              <div className="mt-2 flex items-center justify-between text-[8.5px] font-semibold">
                <span className="text-[var(--bud-muted)]">Not this</span>
                <span className="rounded-full bg-[var(--bud-yellow)] px-2 py-[3px] text-[var(--bud-ink)]">
                  Keep
                </span>
              </div>
            </div>
          </FloatingCard>

          <FloatingCard
            className="-right-2 bottom-[7%] hidden w-[150px] sm:block lg:hidden xl:-right-6 xl:block"
            rotate={4}
            delay={1.4}
          >
            <div className="flex items-center gap-2 rounded-2xl border border-[var(--bud-line)] bg-[var(--bud-paper)] px-3 py-2.5 bud-soft-shadow">
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[var(--bud-green-soft)]">
                <Check className="h-3.5 w-3.5 text-[var(--bud-green)]" />
              </span>
              <div>
                <p className="text-[9.5px] font-semibold leading-tight text-[var(--bud-ink)]">
                  Sorted on this phone
                </p>
                <p className="text-[8px] text-[var(--bud-faint)]">0 bytes uploaded</p>
              </div>
            </div>
          </FloatingCard>
        </motion.div>
      </div>
    </section>
  );
}
