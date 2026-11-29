"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { Reveal, SectionHead } from "./ui";

const EASE = [0.22, 1, 0.36, 1] as const;
const DURATION = 7000;

const steps = [
  {
    title: "Mail, sorted before you look",
    body: "Rules categorize the obvious on arrival. Rows that need you carry an action, not just a label.",
    image: "/images/bud/screens/inbox-deck-light.webp",
    alt: "bud's Inbox with categorized mail and the To do deck docked above the tab bar",
    caption: "Inbox + To do",
  },
  {
    title: "bud suggests. You decide.",
    body: "The on-device model finds requests and deadlines. Suggestions wait in their own tray; nothing joins your list until you keep it.",
    image: "/images/bud/screens/suggestions-light.webp",
    alt: "The Suggestions review screen showing a suggested action to keep or dismiss",
    caption: "Suggestions",
  },
  {
    title: "The reason is on the card",
    body: "Why it is here, who found it, and the line from the email that backs it up. Open the (i) any time.",
    image: "/images/bud/screens/why-sheet.webp",
    alt: "A card explaining why an action is in the list, with its reason and source",
    caption: "Why this is here",
  },
  {
    title: "Ask your mail anything",
    body: "Answers cite the threads they came from. bud can draft and suggest; it cannot send, book, or cancel.",
    image: "/images/bud/screens/bud-answer-dark.webp",
    alt: "bud answering a question about replies with two source threads and evidence",
    caption: "Ask your mail",
  },
  {
    title: "A first look, not a feed",
    body: "On day one, bud reads the last seven days on the phone and shows only what it found. Keep the real ones.",
    image: "/images/bud/screens/first-look-cta.webp",
    alt: "The first-run screen offering to review things bud found in the last seven days",
    caption: "First look",
  },
];

export function BudTour() {
  const [active, setActive] = useState(0);
  const [hovering, setHovering] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const reduced = useReducedMotion();
  const step = steps[active];
  const paused = hovering || userPaused;

  useEffect(() => {
    if (paused || reduced) return;
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % steps.length);
    }, DURATION);
    return () => window.clearInterval(timer);
  }, [active, paused, reduced]);

  return (
    <section
      id="tour"
      className="bud-anchor relative overflow-hidden bg-[var(--bud-cream-deep)] py-20 sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="absolute -left-32 top-24 h-80 w-80 rounded-full bg-[var(--bud-blue-soft)]/70 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-[var(--bud-yellow-soft)]/60 blur-3xl"
      />

      <div className="bud-shell relative">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead
            eyebrow="The tour"
            title={
              <>
                See it in <span className="bud-italic">motion.</span>
              </>
            }
            intro="Five moments from the design, on a real phone layout. Let it play, or step through it yourself."
          />
          <button
            type="button"
            onClick={() => setUserPaused((value) => !value)}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--bud-line-strong)] bg-[var(--bud-paper)] px-4 py-2.5 text-[12px] font-semibold text-[var(--bud-ink)] transition-colors hover:bg-white"
            aria-pressed={userPaused}
          >
            {userPaused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
            {userPaused ? "Play tour" : "Pause tour"}
          </button>
        </div>

        <div
          className="mt-12 grid items-center gap-10 lg:grid-cols-[minmax(0,380px)_1fr] lg:gap-20"
          onMouseEnter={() => setHovering(true)}
          onMouseLeave={() => setHovering(false)}
          onFocusCapture={() => setHovering(true)}
          onBlurCapture={() => setHovering(false)}
        >
          {/* Phone */}
          <Reveal className="relative mx-auto w-full max-w-[330px]">
            <div
              aria-hidden="true"
              className="absolute left-1/2 top-5 h-[86%] w-[86%] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,212,74,0.5),transparent_68%)] blur-2xl"
            />
            <div className="bud-screen relative mx-auto aspect-[390/844] w-[292px] sm:w-[318px]">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={step.image}
                    initial={reduced ? false : { opacity: 0, scale: 0.985 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.01 }}
                    transition={{ duration: 0.45, ease: EASE }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={step.image}
                      alt={step.alt}
                      width={390}
                      height={844}
                      className="h-full w-full object-cover"
                      sizes="(max-width: 640px) 292px, 318px"
                      loading="eager"
                    />
                  </motion.div>
                </AnimatePresence>
            </div>
            <p className="mt-3 text-center text-[10px] font-medium uppercase tracking-[0.18em] text-[var(--bud-faint)]">
              {step.caption} · design preview
            </p>
          </Reveal>

          {/* Steps */}
          <div className="space-y-2.5">
            {steps.map((item, index) => {
              const isActive = index === active;
              return (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => setActive(index)}
                  aria-current={isActive ? "step" : undefined}
                  className={`relative w-full overflow-hidden rounded-2xl border px-5 py-4 text-left transition-all duration-300 ${
                    isActive
                      ? "border-[var(--bud-line-strong)] bg-[var(--bud-paper)] bud-soft-shadow"
                      : "border-transparent bg-transparent hover:border-[var(--bud-line)] hover:bg-[var(--bud-paper)]/60"
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <span
                      className={`bud-serif mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full text-[14px] transition-colors ${
                        isActive
                          ? "bg-[var(--bud-ink)] text-[var(--bud-cream)]"
                          : "border border-[var(--bud-line-strong)] text-[var(--bud-faint)]"
                      }`}
                    >
                      {index + 1}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p
                        className={`bud-serif text-[20px] leading-tight transition-colors sm:text-[22px] ${
                          isActive ? "text-[var(--bud-ink)]" : "text-[var(--bud-muted)]"
                        }`}
                      >
                        {item.title}
                      </p>
                      <div
                        className={`grid transition-all duration-300 ${
                          isActive ? "mt-1.5 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                        }`}
                      >
                        <p className="overflow-hidden text-[13px] leading-relaxed text-[var(--bud-muted)]">
                          {item.body}
                        </p>
                      </div>
                    </div>
                  </div>
                  {isActive && !reduced ? (
                    <span
                      key={`progress-${active}`}
                      className="absolute inset-x-0 bottom-0 h-[2px] bg-[var(--bud-line)]"
                      aria-hidden="true"
                    >
                      <span
                        className="bud-progress block h-full w-full bg-[var(--bud-ink)]"
                        data-paused={paused}
                      />
                    </span>
                  ) : null}
                </button>
              );
            })}
            <p className="pt-2 text-[10.5px] leading-relaxed text-[var(--bud-faint)]">
              Screens are rendered from the current design boards. Copy and
              layout may change before release.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
