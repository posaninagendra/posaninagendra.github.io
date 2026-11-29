"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { GraduationCap } from "lucide-react";
import { timeline, type TimelineEntry } from "@/lib/data";
import { Reveal, SectionHeading } from "./reveal";

const accentText = {
  sky: "text-sky-strong",
  peach: "text-peach-strong",
  sage: "text-sage-strong",
  lilac: "text-lilac-strong",
} as const;

const accentChip = {
  sky: "bg-sky-soft",
  peach: "bg-peach-soft",
  sage: "bg-sage-soft",
  lilac: "bg-lilac-soft",
} as const;

/** Organization logo for the rail badge, with an optional dark-mode variant swap. */
function OrgLogo({ entry }: { entry: TimelineEntry }) {
  if (entry.logo.darkSrc) {
    return (
      <>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={entry.logo.src}
          alt={`${entry.company} logo`}
          width={32}
          height={32}
          loading="lazy"
          className={`${entry.logo.className} object-contain dark:hidden`}
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={entry.logo.darkSrc}
          alt=""
          width={32}
          height={32}
          loading="lazy"
          className={`${entry.logo.className} hidden object-contain dark:block`}
        />
      </>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={entry.logo.src}
      alt={`${entry.company} logo`}
      width={32}
      height={32}
      loading="lazy"
      className={`${entry.logo.className} object-contain`}
    />
  );
}

export function Timeline() {
  const ref = useRef<HTMLOListElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.55"],
  });
  // A touch of smoothing so the line feels drawn, not scrubbed.
  const progress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <section id="experience" className="py-20 lg:py-28">
      <div className="shell">
        <SectionHeading
          eyebrow="Experience"
          title="A career traced in shipped systems"
        />

        <ol ref={ref} className="relative mt-14 space-y-14 pl-14 sm:pl-20">
          {/* Rail: track + progress line that draws itself on scroll */}
          <div
            aria-hidden="true"
            className="absolute left-[23px] top-2 bottom-2 w-0.5 rounded-full bg-line sm:left-[31px]"
          >
            <motion.div
              className="h-full w-full origin-top rounded-full bg-gradient-to-b from-sky-mid via-peach-mid to-sage-mid"
              style={reduced ? { scaleY: 1 } : { scaleY: progress }}
            />
          </div>

          {timeline.map((entry, index) => (
            <Entry key={entry.id} entry={entry} index={index} />
          ))}
        </ol>
      </div>
    </section>
  );
}

function Entry({
  entry,
  index,
}: {
  entry: TimelineEntry;
  index: number;
}) {
  return (
    <li className="relative">
      {/* Organization logo badge on the rail — links to the org's site */}
      <Reveal delay={0.04} y={14} className="absolute -left-14 top-0 sm:-left-20">
        <a
          href={entry.logo.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${entry.company} website`}
          title={`${entry.company} — ${entry.logo.href.replace(/^https?:\/\//, "").replace(/\/$/, "")}`}
          className="grid h-12 w-12 place-items-center rounded-2xl border border-line bg-card shadow-lift ring-4 ring-cream transition-transform duration-300 hover:scale-110 hover:-rotate-3"
        >
          <OrgLogo entry={entry} />
        </a>
      </Reveal>

      <Reveal delay={index * 0.03}>
        <div className="card-surface rounded-3xl p-6 transition-shadow duration-500 hover:shadow-lift sm:p-8">
          <header className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
            <h3 className="flex items-center gap-2.5 font-display text-xl font-bold text-ink sm:text-[1.4rem]">
              {entry.company}
              {entry.kind === "education" && (
                <GraduationCap
                  className="h-[18px] w-[18px] text-faint"
                  aria-label="Education"
                />
              )}
            </h3>
            <p className="text-[13px] font-semibold tabular-nums text-faint">
              {entry.span}
              {entry.location ? ` · ${entry.location}` : ""}
            </p>
          </header>

          <ul className="mt-5 space-y-5">
            {entry.roles.map((role) => (
              <li
                key={role.title + role.period}
                className="border-l border-line pl-5"
              >
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                  <h4 className="text-[15px] font-semibold text-ink">
                    {role.title}
                  </h4>
                  {role.current && (
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide ${accentChip[entry.accent]} ${accentText[entry.accent]}`}
                    >
                      Now
                    </span>
                  )}
                </div>
                <p className="mt-1 text-[13px] font-medium tabular-nums text-faint">
                  {role.period} · {role.duration}
                </p>
                <p className="mt-2 max-w-2xl text-[14.5px] leading-[1.7] text-muted">
                  {role.summary}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </li>
  );
}
