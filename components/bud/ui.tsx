"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Fade-up on first scroll into view; collapses to a fade under Reduce Motion. */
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
      viewport={{ once: true, margin: "-64px" }}
      transition={{ duration: reduced ? 0.25 : 0.7, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

export function Eyebrow({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p
      className={`text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--bud-faint)] ${className}`}
    >
      {children}
    </p>
  );
}

export function SectionHead({
  eyebrow,
  title,
  intro,
  align = "left",
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
}) {
  const centered = align === "center";
  return (
    <Reveal
      className={
        centered
          ? "mx-auto max-w-2xl text-center"
          : "max-w-2xl text-left"
      }
    >
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="bud-serif mt-4 text-[clamp(2.25rem,4.4vw,3.5rem)] leading-[1.02] text-[var(--bud-ink)]">
        {title}
      </h2>
      {intro ? (
        <p
          className={`mt-5 text-[15.5px] leading-relaxed text-[var(--bud-muted)] ${
            centered ? "mx-auto max-w-xl" : "max-w-xl"
          }`}
        >
          {intro}
        </p>
      ) : null}
    </Reveal>
  );
}

/** The budgie, drawn from the app's own SVG master. Eyes blink. */
export function Mascot({
  className,
  blink = true,
}: {
  className?: string;
  blink?: boolean;
}) {
  const eye = blink ? "bud-eye" : undefined;

  return (
    <svg
      viewBox="0 0 1024 1024"
      className={className}
      aria-hidden="true"
      focusable="false"
      role="presentation"
    >
      <g transform="translate(26 4) rotate(-8 512 700)">
        <path
          d="M250 1100 C210 900 300 730 520 700 C760 668 960 780 1010 1100 Z"
          fill="#38B36A"
        />
        <path
          d="M560 1100 C560 940 660 850 800 850 C900 850 980 920 1010 1100 Z"
          fill="#2A9658"
        />
        <ellipse cx="470" cy="478" rx="304" ry="288" fill="#FFD44A" />
        <path
          d="M520 236 q22 -24 44 8 q22 24 44 8 q22 -24 44 8"
          fill="none"
          stroke="#1C1B18"
          strokeWidth="22"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M560 290 q22 -24 44 8 q22 24 44 8 q22 -24 44 8"
          fill="none"
          stroke="#1C1B18"
          strokeWidth="22"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <ellipse
          cx="640"
          cy="668"
          rx="54"
          ry="34"
          transform="rotate(-24 640 668)"
          fill="#6B5CFF"
        />
        <g className={eye}>
          <circle cx="318" cy="492" r="74" fill="#FFFFFF" />
          <circle cx="313" cy="483" r="46" fill="#1C1B18" />
          <path
            d="M0 -1 C0.12 -0.3 0.3 -0.12 1 0 C0.3 0.12 0.12 0.3 0 1 C-0.12 0.3 -0.3 0.12 -1 0 C-0.3 -0.12 -0.12 -0.3 0 -1 Z"
            transform="translate(329 467) scale(20)"
            fill="#FFFFFF"
          />
        </g>
        <g className={eye}>
          <circle cx="566" cy="468" r="100" fill="#FFFFFF" />
          <circle cx="560" cy="456" r="63" fill="#1C1B18" />
          <path
            d="M0 -1 C0.12 -0.3 0.3 -0.12 1 0 C0.3 0.12 0.12 0.3 0 1 C-0.12 0.3 -0.3 0.12 -1 0 C-0.3 -0.12 -0.12 -0.3 0 -1 Z"
            transform="translate(581 435) scale(27)"
            fill="#FFFFFF"
          />
        </g>
        <path
          d="M366 604 H470 C472 660 448 706 410 722 C392 700 366 660 366 604 Z"
          fill="#FF9838"
        />
        <path
          d="M356 600 C356 560 480 560 480 600 C480 626 356 626 356 600 Z"
          fill="#6FA4F5"
        />
      </g>
    </svg>
  );
}

export function AppleGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="currentColor"
        d="M16.36 12.68c-.03-2.6 2.12-3.85 2.22-3.91-1.21-1.77-3.1-2.02-3.77-2.05-1.6-.16-3.13.94-3.94.94-.81 0-2.07-.92-3.4-.9-1.75.03-3.36 1.02-4.26 2.58-1.81 3.14-.46 7.78 1.3 10.33.86 1.25 1.89 2.65 3.24 2.6 1.3-.05 1.79-.84 3.36-.84s2.01.84 3.39.81c1.4-.02 2.28-1.27 3.13-2.53.99-1.45 1.39-2.86 1.41-2.93-.03-.01-2.7-1.04-2.68-4.1ZM13.77 4.9c.71-.87 1.19-2.07 1.06-3.27-1.02.04-2.26.68-3 1.54-.66.76-1.24 1.98-1.09 3.15 1.14.09 2.31-.58 3.03-1.42Z"
      />
    </svg>
  );
}

export function PlayGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path fill="#34A853" d="M3.6 2.3 13.9 12 3.6 21.7c-.35-.2-.6-.6-.6-1.1V3.4c0-.5.25-.9.6-1.1Z" />
      <path fill="#4285F4" d="M17.2 8.7 5.1 1.9c-.4-.2-.9-.2-1.3 0l10.3 9.7 3.1-2.9Z" />
      <path fill="#FBBC04" d="m17.2 15.3-3.1-2.9-10.3 9.7c.4.2.9.2 1.3 0l12.1-6.8Z" />
      <path fill="#EA4335" d="M20.7 10.6c.7.4 1.1 1 1.1 1.6 0 .6-.4 1.2-1.1 1.6l-3.5 2-3.2-2.9 3.2-2.9 3.5 1.6Z" />
    </svg>
  );
}

/** A tiny phone shell used by the tour and the gallery. */
export function PhoneFrame({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`bud-phone-frame bud-phone-shadow ${className}`}>
      <div className="overflow-hidden rounded-[2.25rem] bg-[var(--bud-cream)]">
        {children}
      </div>
    </div>
  );
}
