"use client";

import { useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, Info, RotateCcw } from "lucide-react";
import { Reveal, SectionHead } from "./ui";

const EASE = [0.22, 1, 0.36, 1] as const;

/* ------------------------------------------------------------------ */
/* 01 — rules first                                                    */
/* ------------------------------------------------------------------ */

const sortedRows = [
  {
    initial: "H",
    name: "Harbor Lettings",
    subject: "Lease renewal: please sign by 30 November",
    category: "Sign",
    action: "Sign",
    source: "rule",
    avatar: "bg-[var(--bud-orange-soft)] text-[#a85d17]",
    chip: "bg-[var(--bud-orange-soft)] text-[#a85d17]",
  },
  {
    initial: "C",
    name: "Cedar Power",
    subject: "Your November statement is ready",
    category: "Bills",
    action: "Pay",
    source: "rule",
    avatar: "bg-[var(--bud-green-soft)] text-[#2f7750]",
    chip: "bg-[var(--bud-green-soft)] text-[#2f7750]",
  },
  {
    initial: "M",
    name: "Marcus Lee",
    subject: "Design sync moved to Monday 10:30",
    category: "Invite",
    action: "RSVP",
    source: "rule",
    avatar: "bg-[var(--bud-blue-soft)] text-[#3f6aa8]",
    chip: "bg-[var(--bud-blue-soft)] text-[#3f6aa8]",
  },
  {
    initial: "P",
    name: "Priya Raman",
    subject: "Q4 roadmap: need your call on scope",
    category: "People",
    action: "Reply",
    source: "bud",
    avatar: "bg-[var(--bud-peach)] text-[#8a5a3b]",
    chip: "bg-[var(--bud-peach)] text-[#8a5a3b]",
  },
];

function SortVisual() {
  const reduced = useReducedMotion();

  return (
    <div className="relative overflow-hidden rounded-[32px] border border-[var(--bud-line)] bg-[linear-gradient(160deg,var(--bud-paper),var(--bud-cream-deep))] p-4 sm:p-6">
      <div
        aria-hidden="true"
        className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[var(--bud-yellow-soft)]/60 blur-2xl"
      />
      <div className="relative flex items-center justify-between px-1">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--bud-faint)]">
            Inbox · today
          </p>
          <p className="bud-serif mt-0.5 text-[24px] leading-none">Sorted on arrival</p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--bud-line)] bg-[var(--bud-paper)] px-2.5 py-1 text-[9px] font-semibold text-[var(--bud-muted)]">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--bud-green)]" />
          This phone
        </span>
      </div>

      <motion.div
        className="relative mt-4 space-y-2"
        initial={reduced ? false : "hidden"}
        whileInView="show"
        viewport={{ once: true, margin: "-60px" }}
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.13 } } }}
      >
        {sortedRows.map((row) => (
          <motion.div
            key={row.name}
            variants={{
              hidden: { opacity: 0, x: reduced ? 0 : -18 },
              show: { opacity: 1, x: 0, transition: { duration: 0.55, ease: EASE } },
            }}
            className="flex items-center gap-3 rounded-[18px] border border-[var(--bud-line)] bg-[var(--bud-paper)] px-3 py-2.5"
          >
            <span
              className={`bud-serif grid h-9 w-9 shrink-0 place-items-center rounded-full text-[16px] ${row.avatar}`}
            >
              {row.initial}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[12px] font-semibold">{row.name}</p>
              <p className="truncate text-[11px] text-[var(--bud-muted)]">{row.subject}</p>
            </div>
            <div className="flex shrink-0 flex-col items-end gap-1">
              <span className={`rounded-full px-2 py-[3px] text-[9px] font-semibold ${row.chip}`}>
                {row.action}
              </span>
              <span
                className={`rounded-full px-1.5 py-[2px] text-[7.5px] font-semibold ${
                  row.source === "bud"
                    ? "bg-[var(--bud-indigo-soft)] text-[var(--bud-indigo)]"
                    : "border border-[var(--bud-line)] text-[var(--bud-faint)]"
                }`}
              >
                {row.source === "bud" ? "+ bud" : "rule"}
              </span>
            </div>
          </motion.div>
        ))}
      </motion.div>

      <div className="mt-4 flex items-center gap-2 rounded-[16px] border border-dashed border-[var(--bud-line-strong)] px-3 py-2.5">
        <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[var(--bud-green-soft)]">
          <Check className="h-3.5 w-3.5 text-[var(--bud-green)]" />
        </span>
        <p className="text-[10.5px] leading-snug text-[var(--bud-muted)]">
          <span className="font-semibold text-[var(--bud-ink)]">Most mail never touches the model.</span>{" "}
          Rules sort the obvious; the model is asked only what rules can&apos;t read.
        </p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 02 — the To do deck                                                 */
/* ------------------------------------------------------------------ */

type DeckCard = {
  id: string;
  type: string;
  title: string;
  from: string;
  why: string;
  primary: string;
  others: string[];
  chip: string;
};

const deckCards: DeckCard[] = [
  {
    id: "priya",
    type: "Reply",
    title: "Priya needs your call on Evals v2",
    from: "Priya Raman · Work",
    why: "Asks you for a decision. You have replied before.",
    primary: "Reply",
    others: ["Later", "Done"],
    chip: "bg-[var(--bud-peach)] text-[#8a5a3b]",
  },
  {
    id: "marcus",
    type: "RSVP",
    title: "Design sync moved to Mon 10:30",
    from: "Marcus Lee · Work",
    why: "Invite detected. It overlaps your 1:1 with Priya at 11:00.",
    primary: "Accept",
    others: ["Decline", "Later"],
    chip: "bg-[var(--bud-blue-soft)] text-[#3f6aa8]",
  },
  {
    id: "cedar",
    type: "Pay",
    title: "Electric bill, $128.40",
    from: "Cedar Power · Receipts",
    why: "Due Tue 17 Nov. The amount was found in the email.",
    primary: "Remind me",
    others: ["Open link", "Done"],
    chip: "bg-[var(--bud-green-soft)] text-[#2f7750]",
  },
];

function DeckDemo() {
  const [index, setIndex] = useState(0);
  const [done, setDone] = useState<number[]>([]);
  const [lastAction, setLastAction] = useState<string | null>(null);
  const reduced = useReducedMotion();

  const complete = done.length === deckCards.length;
  const card = deckCards[index % deckCards.length];
  const left = deckCards.length - done.length;

  const resolve = (label: string) => {
    if (complete) return;
    setLastAction(label);
    const next = [...done, index];
    setDone(next);
    if (next.length < deckCards.length) {
      setIndex((index + 1) % deckCards.length);
    }
  };

  const reset = () => {
    setDone([]);
    setIndex(0);
    setLastAction(null);
  };

  return (
    <div className="relative overflow-hidden rounded-[32px] border border-[var(--bud-line)] bg-[linear-gradient(160deg,#fffdf6,var(--bud-cream-deep))] p-4 sm:p-6">
      <div
        aria-hidden="true"
        className="absolute -bottom-20 -left-16 h-52 w-52 rounded-full bg-[var(--bud-lilac)]/60 blur-2xl"
      />
      <div className="relative">
        <div className="flex items-center justify-between px-1">
          <div className="flex items-baseline gap-2">
            <span className="bud-serif text-[24px] leading-none">To do</span>
            <span className="rounded-full bg-[var(--bud-lilac)] px-2 py-[2px] text-[9px] font-bold">
              {left}
            </span>
          </div>
          <div className="flex items-center gap-2 text-[9.5px] text-[var(--bud-muted)]">
            <span className="grid h-5 w-5 place-items-center rounded-full border border-[var(--bud-line-strong)] text-[10px]">
              ‹
            </span>
            <span className="tabular-nums">{complete ? "all clear" : `${done.length + 1} of 3`}</span>
            <span className="grid h-5 w-5 place-items-center rounded-full border border-[var(--bud-line-strong)] text-[10px]">
              ›
            </span>
          </div>
        </div>

        <div className="relative mt-3 min-h-[286px]">
          <AnimatePresence mode="wait" initial={false}>
            {complete ? (
              <motion.div
                key="clear"
                initial={reduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.4, ease: EASE }}
                className="flex min-h-[286px] flex-col items-center justify-center rounded-[22px] border border-[var(--bud-line)] bg-[var(--bud-paper)] p-6 text-center"
              >
                <span className="grid h-11 w-11 place-items-center rounded-full bg-[var(--bud-green-soft)]">
                  <Check className="h-5 w-5 text-[var(--bud-green)]" />
                </span>
                <p className="bud-serif mt-3 text-[25px] leading-tight">You&apos;re clear.</p>
                <p className="mt-1 max-w-[220px] text-[11.5px] leading-relaxed text-[var(--bud-muted)]">
                  Nothing is waiting on you. Three things decided, one list
                  shorter.
                </p>
                <button
                  type="button"
                  onClick={reset}
                  className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[var(--bud-ink)] px-4 py-2 text-[10.5px] font-semibold text-[var(--bud-cream)]"
                >
                  <RotateCcw className="h-3 w-3" />
                  Run it again
                </button>
              </motion.div>
            ) : (
              <motion.div
                key={card.id}
                initial={reduced ? false : { opacity: 0, y: 24, rotate: 1.4 }}
                animate={{ opacity: 1, y: 0, rotate: 0 }}
                exit={{ opacity: 0, x: 120, rotate: 4, transition: { duration: 0.32 } }}
                transition={{ duration: 0.45, ease: EASE }}
                className="rounded-[22px] border border-[var(--bud-line)] bg-[var(--bud-paper)] p-4 bud-soft-shadow"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <span className={`rounded-full px-2 py-[3px] text-[9px] font-semibold ${card.chip}`}>
                      {card.type}
                    </span>
                    <span className="text-[8.5px] text-[var(--bud-faint)]">from this email</span>
                  </div>
                  <span className="rounded-full bg-[var(--bud-indigo-soft)] px-2 py-[3px] text-[8.5px] font-semibold text-[var(--bud-indigo)]">
                    + bud
                  </span>
                </div>
                <p className="bud-serif mt-2.5 text-[23px] leading-[1.05]">{card.title}</p>
                <p className="mt-1 text-[10px] font-medium text-[var(--bud-muted)]">{card.from}</p>
                <p className="mt-2.5 border-l-2 border-[var(--bud-yellow)] pl-2.5 text-[10.5px] leading-relaxed text-[var(--bud-muted)]">
                  Why: {card.why}
                </p>
                <div className="mt-4 flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => resolve(card.primary)}
                    className="flex-1 rounded-full bg-[var(--bud-ink)] py-2.5 text-[11px] font-semibold text-[var(--bud-cream)] transition-transform hover:-translate-y-0.5"
                  >
                    {card.primary}
                  </button>
                  {card.others.map((label) => (
                    <button
                      key={label}
                      type="button"
                      onClick={() => resolve(label)}
                      className="rounded-full border border-[var(--bud-line)] px-3 py-2.5 text-[10.5px] font-medium text-[var(--bud-muted)] transition-colors hover:bg-[var(--bud-cream-deep)]"
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="mt-3 flex items-center justify-between px-1">
          <span className="bud-dashed inline-flex items-center gap-1 rounded-full border border-[var(--bud-line-strong)] px-2 py-1 text-[8.5px] font-medium text-[var(--bud-muted)]">
            <span className="text-[var(--bud-indigo)]">✦</span> 6 suggestions
          </span>
          <p className="text-[9px] text-[var(--bud-faint)]" aria-live="polite">
            {lastAction ? `“${lastAction}” — one less thing.` : "Try a button."}
          </p>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 03 — explainability                                                 */
/* ------------------------------------------------------------------ */

const explanations = {
  rule: {
    type: "Follow up",
    chip: "bg-[var(--bud-orange-soft)] text-[#a85d17]",
    title: "No reply from Dana on the venue quote",
    from: "Dana Whitfield · Work · Sent 5 days ago",
    why: "You sent this 5 days ago and there is no reply.",
    found: "A rule. No AI was used.",
    source: "rule",
  },
  bud: {
    type: "Reply",
    chip: "bg-[var(--bud-peach)] text-[#8a5a3b]",
    title: "Confirm the offsite headcount",
    from: "Jörg Weiß · Work · Wed",
    why: "Jörg asks for a number by Wednesday. The venue needs a final count.",
    found: "+ bud · read on this phone",
    source: "bud",
  },
} as const;

function ExplainVisual() {
  const [source, setSource] = useState<"rule" | "bud">("bud");
  const reduced = useReducedMotion();
  const data = explanations[source];

  return (
    <div className="relative overflow-hidden rounded-[32px] border border-[var(--bud-line)] bg-[linear-gradient(160deg,#fffdf7,var(--bud-cream-deep))] p-4 sm:p-6">
      <div className="flex items-center justify-between gap-3 px-1">
        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--bud-faint)]">
          Why this is here
        </p>
        <div className="flex rounded-full border border-[var(--bud-line)] bg-[var(--bud-paper)] p-0.5">
          {(["rule", "bud"] as const).map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setSource(option)}
              aria-pressed={source === option}
              className={`relative rounded-full px-3 py-1.5 text-[10px] font-semibold capitalize transition-colors ${
                source === option ? "text-[var(--bud-cream)]" : "text-[var(--bud-muted)]"
              }`}
            >
              {source === option ? (
                <motion.span
                  layoutId="explain-pill"
                  className="absolute inset-0 rounded-full bg-[var(--bud-ink)]"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              ) : null}
              <span className="relative">{option === "bud" ? "by bud" : "by a rule"}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="mt-3 min-h-[300px]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={source}
            initial={reduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.32, ease: EASE }}
            className="rounded-[22px] border border-[var(--bud-line)] bg-[var(--bud-paper)] p-4 bud-soft-shadow"
          >
            <div className="flex items-center justify-between gap-2">
              <span className={`rounded-full px-2 py-[3px] text-[9px] font-semibold ${data.chip}`}>
                {data.type}
              </span>
              <span className="grid h-5 w-5 place-items-center rounded-full border border-[var(--bud-line)] text-[var(--bud-faint)]">
                <Info className="h-3 w-3" />
              </span>
            </div>
            <p className="bud-serif mt-2.5 text-[23px] leading-[1.06]">{data.title}</p>
            <p className="mt-1 text-[10px] font-medium text-[var(--bud-muted)]">{data.from}</p>

            {source === "bud" ? (
              <p className="mt-3 rounded-xl bg-[var(--bud-cream-deep)] p-2.5 text-[10.5px] italic leading-relaxed text-[var(--bud-muted)]">
                “Can you confirm the headcount by Wednesday? The venue needs a
                final number.”
              </p>
            ) : null}

            <div className="mt-3 space-y-2 text-[10.5px] leading-relaxed">
              <p className="text-[8px] font-semibold uppercase tracking-[0.16em] text-[var(--bud-faint)]">
                Because
              </p>
              <p className="text-[var(--bud-ink)]">{data.why}</p>
              <p className="text-[8px] font-semibold uppercase tracking-[0.16em] text-[var(--bud-faint)]">
                Found by
              </p>
              <p className="text-[var(--bud-ink)]">{data.found}</p>
            </div>

            <div className="mt-4 flex items-center gap-1.5">
              <span className="flex-1 rounded-full border border-[var(--bud-line)] py-2 text-center text-[10px] font-medium text-[var(--bud-muted)]">
                Not an action
              </span>
              <span className="flex-1 rounded-full bg-[var(--bud-ink)] py-2 text-center text-[10px] font-semibold text-[var(--bud-cream)]">
                Change type
              </span>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* section                                                             */
/* ------------------------------------------------------------------ */

function FeatureRow({
  number,
  title,
  body,
  bullets,
  visual,
  reverse = false,
  footer,
}: {
  number: string;
  title: string;
  body: string;
  bullets: string[];
  visual: ReactNode;
  reverse?: boolean;
  footer?: ReactNode;
}) {
  return (
    <div className="grid items-center gap-9 lg:grid-cols-2 lg:gap-16">
      <Reveal className={reverse ? "lg:order-2" : undefined}>
        <div className="flex items-center gap-3">
          <span className="bud-serif text-[30px] leading-none text-[var(--bud-faint)]">
            {number}
          </span>
          <span className="h-px w-10 bg-[var(--bud-line-strong)]" />
        </div>
        <h3 className="bud-serif mt-4 text-[clamp(1.9rem,3.4vw,2.65rem)] leading-[1.03]">
          {title}
        </h3>
        <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-[var(--bud-muted)]">
          {body}
        </p>
        <ul className="mt-5 space-y-2.5">
          {bullets.map((bullet) => (
            <li key={bullet} className="flex items-start gap-2.5 text-[13.5px] text-[var(--bud-ink)]">
              <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-[var(--bud-green-soft)]">
                <Check className="h-2.5 w-2.5 text-[var(--bud-green)]" />
              </span>
              {bullet}
            </li>
          ))}
        </ul>
        {footer}
      </Reveal>

      <Reveal delay={0.08} className={reverse ? "lg:order-1" : undefined}>
        {visual}
      </Reveal>
    </div>
  );
}

export function Features() {
  return (
    <section id="what" className="bud-anchor py-20 sm:py-24 lg:py-28">
      <div className="bud-shell">
        <SectionHead
          eyebrow="What bud does"
          title={
            <>
              Less inbox.
              <br />
              <span className="bud-italic">More decided.</span>
            </>
          }
          intro="bud pairs a calm mail client with an on-device agent. Rules do the obvious work, the local model handles the narrow judgment calls, and every result explains itself."
        />

        <div className="mt-14 space-y-20 lg:mt-20 lg:space-y-28">
          <FeatureRow
            number="01"
            title="Sorted before you look."
            body="bud starts with rules, not a model. Receipts, invites, newsletters and known people are categorized in milliseconds, on the phone. The local model is asked only about the mail rules cannot read — so most of your inbox never needs one."
            bullets={[
              "Categories arrive with a reason",
              "Rules run offline, instantly",
              "The model only sees the ambiguous mail",
            ]}
            visual={<SortVisual />}
            footer={
              <div className="mt-6 flex flex-wrap items-center gap-2 rounded-full border border-[var(--bud-line)] bg-[var(--bud-paper)] px-3.5 py-2 text-[10.5px] font-semibold text-[var(--bud-muted)]">
                <span>Rules</span>
                <ArrowRight className="h-3 w-3 text-[var(--bud-faint)]" />
                <span>Local model, only if needed</span>
                <ArrowRight className="h-3 w-3 text-[var(--bud-faint)]" />
                <span className="text-[var(--bud-ink)]">A card you can act on</span>
              </div>
            }
          />

          <FeatureRow
            number="02"
            title="One short list, not a second inbox."
            body="The To do deck sits above your mail: reply, RSVP, pay, sign. Each card carries one clear primary action, the deadline if there is one, and a count that actually goes down."
            bullets={[
              "Action buttons, not vague priorities",
              "Suggestions wait in their own tray until you keep them",
              "Resolve from the deck or from the thread",
            ]}
            visual={<DeckDemo />}
            reverse
          />

          <FeatureRow
            number="03"
            title="Every card shows its work."
            body="Open the (i) on any card and bud tells you why it is there, who added it, and the line in the email that supports it. A reason for every category; a source for every action — a rule, you, or bud."
            bullets={[
              "Evidence is quoted, never invented",
              "Rules and AI are labelled differently",
              "Your corrections stick",
            ]}
            visual={<ExplainVisual />}
          />
        </div>
      </div>
    </section>
  );
}
