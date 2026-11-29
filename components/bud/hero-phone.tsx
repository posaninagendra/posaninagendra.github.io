"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { CalendarDays, Mail, Search, User } from "lucide-react";
import { Mascot } from "./ui";

const EASE = [0.22, 1, 0.36, 1] as const;

const emails = [
  {
    initial: "P",
    name: "Priya Raman",
    subject: "Q4 roadmap: need your call on scope",
    time: "9:42",
    category: "People",
    action: "Reply",
    avatar: "bg-[var(--bud-peach)] text-[#8a5a3b]",
    chip: "bg-[var(--bud-peach)] text-[#8a5a3b]",
  },
  {
    initial: "M",
    name: "Marcus Lee",
    subject: "Design sync moved to Monday 10:30",
    time: "8:15",
    category: "Invite",
    action: "RSVP",
    avatar: "bg-[var(--bud-blue-soft)] text-[#3f6aa8]",
    chip: "bg-[var(--bud-blue-soft)] text-[#3f6aa8]",
  },
  {
    initial: "C",
    name: "Cedar Power",
    subject: "Your November statement is ready",
    time: "7:30",
    category: "Bills",
    action: "Pay",
    avatar: "bg-[var(--bud-green-soft)] text-[#2f7750]",
    chip: "bg-[var(--bud-green-soft)] text-[#2f7750]",
  },
];

const list = {
  hidden: {},
  show: { transition: { staggerChildren: 0.11, delayChildren: 0.35 } },
};

const item = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
};

function StatusBar() {
  return (
    <div className="flex items-center justify-between px-5 pt-3 text-[10px] font-semibold text-[var(--bud-ink)]">
      <span>9:41</span>
      <div className="flex items-center gap-1.5" aria-hidden="true">
        <span className="flex items-end gap-[2px]">
          <span className="h-1 w-[2px] rounded-sm bg-current" />
          <span className="h-1.5 w-[2px] rounded-sm bg-current" />
          <span className="h-2 w-[2px] rounded-sm bg-current" />
          <span className="h-2.5 w-[2px] rounded-sm bg-current" />
        </span>
        <svg width="12" height="9" viewBox="0 0 12 9" fill="none">
          <path
            d="M1 3.2a7.5 7.5 0 0 1 10 0M2.8 5.1a5 5 0 0 1 6.4 0M4.6 7a2.4 2.4 0 0 1 2.8 0"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        </svg>
        <span className="relative h-[8px] w-[15px] rounded-[2.5px] border border-current">
          <span className="absolute inset-[1.5px] right-[4px] rounded-[1px] bg-current" />
          <span className="absolute -right-[2px] top-[2px] h-[3px] w-[1px] rounded-r bg-current" />
        </span>
      </div>
    </div>
  );
}

function TabBar() {
  const tabs = [
    { label: "Mail", icon: <Mail className="h-[15px] w-[15px]" />, active: true },
    { label: "Calendar", icon: <CalendarDays className="h-[15px] w-[15px]" /> },
    { label: "Search", icon: <Search className="h-[15px] w-[15px]" /> },
    { label: "bud", icon: <Mascot className="h-[17px] w-[17px]" blink={false} /> },
    { label: "You", icon: <User className="h-[15px] w-[15px]" /> },
  ];

  return (
    <div className="flex items-center justify-between border-t border-[var(--bud-line)] bg-[var(--bud-paper)]/95 px-5 pb-4 pt-2">
      {tabs.map((tab) => (
        <div
          key={tab.label}
          className={`flex flex-col items-center gap-0.5 ${
            tab.active ? "text-[var(--bud-ink)]" : "text-[var(--bud-faint)]"
          }`}
        >
          {tab.icon}
          <span className="text-[7.5px] font-semibold tracking-tight">{tab.label}</span>
        </div>
      ))}
    </div>
  );
}

export function PhoneMock() {
  const reduced = useReducedMotion();

  return (
    <div className="bud-phone-shadow relative w-[286px] rounded-[46px] bg-[var(--bud-dark)] p-[7px] sm:w-[302px]">
      <div className="relative flex h-[586px] flex-col overflow-hidden rounded-[39px] bg-[var(--bud-cream)] sm:h-[602px]">
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-2 z-20 h-[18px] w-[76px] -translate-x-1/2 rounded-full bg-[var(--bud-dark)]"
        />
        <div className="pt-1.5">
          <StatusBar />
        </div>

        {/* Header */}
        <div className="flex items-end justify-between px-5 pt-3.5">
          <h3 className="bud-serif text-[29px] leading-none">Inbox</h3>
          <span className="inline-flex items-center gap-1 rounded-full border border-[var(--bud-line)] bg-[var(--bud-paper)] px-2.5 py-1 text-[8px] font-semibold text-[var(--bud-muted)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--bud-green)]" />
            Up to date · this phone
          </span>
        </div>

        {/* Accounts */}
        <div className="mt-3 flex items-center gap-2 px-5">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--bud-line)] bg-[var(--bud-paper)] px-2.5 py-1 text-[8.5px] font-semibold">
            <span className="flex -space-x-1" aria-hidden="true">
              <span className="h-3 w-3 rounded-full border border-white bg-[#3c6bd1]" />
              <span className="h-3 w-3 rounded-full border border-white bg-[#ff9838]" />
              <span className="h-3 w-3 rounded-full border border-white bg-[#2a9658]" />
            </span>
            All accounts
            <span className="text-[7px] text-[var(--bud-faint)]">▾</span>
          </span>
        </div>

        {/* Mail list */}
        <motion.div
          className="mt-4 flex-1 space-y-2.5 overflow-hidden px-3"
          variants={list}
          initial={reduced ? false : "hidden"}
          animate="show"
        >
          {emails.map((email) => (
            <motion.div
              key={email.name}
              variants={item}
              className="rounded-[18px] border border-[var(--bud-line)] bg-[var(--bud-paper)] px-3 py-2.5"
            >
              <div className="flex items-start gap-2.5">
                <span
                  className={`bud-serif grid h-8 w-8 shrink-0 place-items-center rounded-full text-[15px] ${email.avatar}`}
                >
                  {email.initial}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="truncate text-[10.5px] font-semibold">{email.name}</p>
                    <span className="shrink-0 text-[8px] text-[var(--bud-faint)]">{email.time}</span>
                  </div>
                  <p className="mt-0.5 truncate text-[10px] leading-snug text-[var(--bud-ink)]">
                    {email.subject}
                  </p>
                  <div className="mt-1.5 flex items-center gap-1">
                    <span
                      className={`rounded-full px-1.5 py-[2px] text-[7px] font-semibold ${email.chip}`}
                    >
                      {email.category}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full border border-[var(--bud-line)] px-1.5 py-[2px] text-[7px] font-medium text-[var(--bud-muted)]">
                      <span className="text-[var(--bud-ink)]">✓</span> In To do
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* The To do deck */}
        <motion.div
          className="relative z-10 mx-2 mt-2 rounded-t-[24px] border border-b-0 border-[var(--bud-line)] bg-[var(--bud-cream-deep)]/80 px-2.5 pb-1 pt-2.5 backdrop-blur"
          initial={reduced ? false : { y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.95, duration: 0.75, ease: EASE }}
        >
          <div className="flex items-center justify-between px-1">
            <div className="flex items-baseline gap-1.5">
              <span className="bud-serif text-[17px]">To do</span>
              <span className="rounded-full bg-[var(--bud-lilac)] px-1.5 py-[2px] text-[7px] font-bold">
                7
              </span>
            </div>
            <div className="flex items-center gap-2 text-[7.5px] text-[var(--bud-muted)]">
              <span>‹</span>
              <span>1 of 7</span>
              <span>›</span>
            </div>
          </div>

          <div className="mt-1.5 rounded-[18px] border border-[var(--bud-line)] bg-[var(--bud-paper)] p-3 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1">
                <span className="rounded-full bg-[var(--bud-peach)] px-1.5 py-[2px] text-[7px] font-semibold text-[#8a5a3b]">
                  Reply
                </span>
                <span className="text-[7px] text-[var(--bud-faint)]">Due Fri · from email</span>
              </div>
              <span className="rounded-full bg-[var(--bud-indigo-soft)] px-1.5 py-[2px] text-[7px] font-semibold text-[var(--bud-indigo)]">
                + bud
              </span>
            </div>
            <p className="bud-serif mt-1.5 text-[16px] leading-[1.08]">
              Priya needs your call on Evals v2
            </p>
            <p className="mt-1 line-clamp-2 text-[8.5px] leading-snug text-[var(--bud-muted)]">
              “I need your call by Friday so we can lock the plan before the
              review.”
            </p>
            <p className="mt-1 line-clamp-1 text-[7.5px] text-[var(--bud-faint)]">
              Why: asks you for a decision. You have replied before.
            </p>
            <div className="mt-2 flex items-center gap-1.5">
              <span className="flex-1 rounded-full bg-[var(--bud-ink)] py-1.5 text-center text-[8px] font-semibold text-[var(--bud-cream)]">
                Reply
              </span>
              <span className="rounded-full border border-[var(--bud-line)] px-2 py-1.5 text-[8px] font-medium text-[var(--bud-muted)]">
                Later
              </span>
              <span className="rounded-full border border-[var(--bud-line)] px-2 py-1.5 text-[8px] font-medium text-[var(--bud-muted)]">
                Done
              </span>
            </div>
          </div>

          <div className="mt-1.5 flex items-center justify-between pb-1">
            <span className="bud-dashed inline-flex items-center gap-1 rounded-full border border-[var(--bud-line-strong)] px-2 py-1 text-[7.5px] font-medium text-[var(--bud-muted)]">
              <span className="text-[var(--bud-indigo)]">✦</span> 6 suggestions
            </span>
            <span className="text-[7.5px] font-medium text-[var(--bud-muted)]">See all</span>
          </div>
        </motion.div>

        <TabBar />
      </div>
    </div>
  );
}

export function FloatingCard({
  children,
  className = "",
  rotate = 0,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  rotate?: number;
  delay?: number;
}) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      className={`absolute z-20 ${className}`}
      initial={reduced ? false : { opacity: 0, scale: 0.92 }}
      animate={
        reduced
          ? { opacity: 1, scale: 1 }
          : {
              opacity: 1,
              scale: 1,
              y: [0, -10, 0],
              rotate: [rotate, rotate + 1.4, rotate],
            }
      }
      transition={{
        opacity: { delay: 0.15 + delay, duration: 0.7, ease: EASE },
        scale: { delay: 0.15 + delay, duration: 0.7, ease: EASE },
        y: {
          delay,
          duration: 8 + delay,
          repeat: Infinity,
          ease: "easeInOut",
        },
        rotate: {
          delay,
          duration: 8 + delay,
          repeat: Infinity,
          ease: "easeInOut",
        },
      }}
    >
      {children}
    </motion.div>
  );
}
