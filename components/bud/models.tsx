"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, ChevronLeft, Cpu, Sparkles } from "lucide-react";
import { Reveal, SectionHead } from "./ui";

const EASE = [0.22, 1, 0.36, 1] as const;

type Model = {
  id: string;
  name: string;
  tag: string;
  tagTone: string;
  detail: string;
  blurb: string;
  speed: number;
  quality: number;
  metrics: { value: string; label: string }[];
};

const models: Model[] = [
  {
    id: "e2b",
    name: "Gemma 4 E2B",
    tag: "Recommended",
    tagTone: "bg-[#173a29] text-[#7fd3a1] border border-[#2c5a40]",
    detail: "2.5 GB download · needs 8 GB of memory",
    blurb:
      "The best fit for most phones: nearly as careful as the larger models, in two thirds of the time.",
    speed: 4,
    quality: 5,
    metrics: [
      { value: "92 in 100", label: "actions right" },
      { value: "72 in 100", label: "requests found" },
      { value: "4 s", label: "per thread" },
    ],
  },
  {
    id: "e4b",
    name: "Gemma 4 E4B",
    tag: "More capable",
    tagTone: "bg-[#1b2c44] text-[#8db8ee] border border-[#2f4a6b]",
    detail: "4.1 GB download · needs 12 GB of memory",
    blurb:
      "A little more recall for phones with memory to spare. About 50% slower per thread.",
    speed: 3,
    quality: 5,
    metrics: [
      { value: "94 in 100", label: "actions right" },
      { value: "75 in 100", label: "requests found" },
      { value: "6 s", label: "per thread" },
    ],
  },
  {
    id: "qwen",
    name: "Qwen3.5 4B",
    tag: "Challenger",
    tagTone: "bg-[#3a2a17] text-[#e6b87e] border border-[#5a4224]",
    detail: "2.6 GB download · needs 12 GB of memory",
    blurb:
      "The fewest false positives in testing. Its weights are a third-party conversion, still being vetted.",
    speed: 2,
    quality: 5,
    metrics: [
      { value: "95 in 100", label: "actions right" },
      { value: "75 in 100", label: "requests found" },
      { value: "7 s", label: "per thread" },
    ],
  },
  {
    id: "system",
    name: "Built-in model",
    tag: "No download",
    tagTone: "bg-[#2b2822] text-[#c9c2b6] border border-[#403a30]",
    detail: "System model · no download needed",
    blurb:
      "Nothing to install and always there. Less careful on mail than the downloaded models.",
    speed: 5,
    quality: 3,
    metrics: [
      { value: "86 in 100", label: "actions right" },
      { value: "60 in 100", label: "requests found" },
      { value: "3 s", label: "per thread" },
    ],
  },
];

function Dots({
  label,
  value,
  tone,
}: {
  label: string;
  value: number;
  tone: string;
}) {
  return (
    <span className="flex items-center gap-1.5">
      <span className="text-[8px] text-[#8c857a]">{label}</span>
      <span className="flex gap-[3px]" aria-label={`${label} ${value} of 5`}>
        {Array.from({ length: 5 }).map((_, index) => (
          <span
            key={index}
            className="h-[4.5px] w-[4.5px] rounded-full"
            style={{ backgroundColor: index < value ? tone : "#3b362e" }}
          />
        ))}
      </span>
    </span>
  );
}

function ModelCard({
  model,
  selected,
  onSelect,
}: {
  model: Model;
  selected: boolean;
  onSelect: () => void;
}) {
  const reduced = useReducedMotion();

  return (
    <button
      type="button"
      onClick={onSelect}
      aria-expanded={selected}
      className={`w-full rounded-[16px] border p-2.5 text-left transition-all duration-300 ${
        selected
          ? "border-[#5b50bb] bg-[#221f38] shadow-[0_0_0_1px_rgba(107,92,255,0.35)]"
          : "border-[#302c25] bg-white/[0.025] hover:bg-white/[0.055]"
      }`}
    >
      <div className="flex items-center gap-2.5">
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-[10px] bg-[linear-gradient(150deg,#8a7dff,#5b50bb)] text-white">
          <Sparkles className="h-3.5 w-3.5" />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="bud-serif text-[17px] leading-none text-[#f4f0e7]">
              {model.name}
            </span>
            <span
              className={`rounded-full px-1.5 py-[1.5px] text-[7.5px] font-semibold ${model.tagTone}`}
            >
              {model.tag}
            </span>
          </div>
          <p className="mt-1 text-[8.5px] text-[#9b9386]">{model.detail}</p>
        </div>
        <ChevronDown
          className={`h-3 w-3 shrink-0 text-[#8c857a] transition-transform duration-300 ${
            selected ? "rotate-180" : ""
          }`}
        />
      </div>

      <AnimatePresence initial={false}>
        {selected ? (
          <motion.div
            key="expanded"
            initial={reduced ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={reduced ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="overflow-hidden"
          >
            <div className="pt-2.5">
              <p className="text-[10px] leading-relaxed text-[#c9c2b6]">{model.blurb}</p>

              <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1">
                <Dots label="Speed" value={model.speed} tone="#6fa4f5" />
                <Dots label="Quality" value={model.quality} tone="#a78bfa" />
              </div>

              <div className="mt-2 grid grid-cols-3 divide-x divide-[#38332b] rounded-xl border border-[#38332b] bg-[#191712] py-2">
                {model.metrics.map((metric) => (
                  <div key={metric.label} className="px-2">
                    <p className="bud-serif text-[16px] leading-none text-[#f4f0e7] tabular-nums">
                      {metric.value}
                    </p>
                    <p className="mt-1 text-[6.5px] uppercase tracking-[0.06em] text-[#8c857a]">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </button>
  );
}

function ModelPickerPhone({
  selected,
  onSelect,
}: {
  selected: string;
  onSelect: (id: string) => void;
}) {
  const active = models.find((model) => model.id === selected) ?? models[0];

  return (
    <div className="relative mx-auto aspect-[390/844] w-full max-w-[358px] rounded-[3rem] bg-[#0e0d0b] p-[7px] shadow-[0_2px_4px_rgba(28,27,24,0.12),0_34px_64px_-30px_rgba(28,27,24,0.6)] ring-1 ring-black/10">
      <div className="relative h-full overflow-hidden rounded-[2.5rem] bg-[var(--bud-dark)]">
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-2 z-20 h-[17px] w-[68px] -translate-x-1/2 rounded-full bg-black"
        />
        <div className="bud-phone-scroll h-full overflow-y-auto px-3.5 pb-5 pt-3.5">
          <div className="flex items-center justify-between px-1 text-[8.5px] font-semibold text-[#9b9386]">
            <span>9:41</span>
            <span className="flex items-center gap-1" aria-hidden="true">
              <span className="flex items-end gap-[2px]">
                <span className="h-1 w-[2px] rounded-sm bg-current" />
                <span className="h-1.5 w-[2px] rounded-sm bg-current" />
                <span className="h-2 w-[2px] rounded-sm bg-current" />
              </span>
              <span className="h-[7px] w-[13px] rounded-[2px] border border-current">
                <span className="m-[1.5px] block h-full rounded-[1px] bg-current" />
              </span>
            </span>
          </div>

          <div className="mt-3 flex items-center gap-1 px-1 text-[8.5px] font-medium text-[#8c857a]">
            <ChevronLeft className="h-3 w-3" />
            Agent
          </div>
          <div className="mt-1 flex items-start justify-between gap-2 px-1">
            <h3 className="bud-serif text-[30px] leading-none text-[#f4f0e7]">Models</h3>
            <span className="mt-1 inline-flex shrink-0 items-center gap-1 rounded-full border border-[#3a352c] bg-white/[0.04] px-2 py-1 text-[7px] font-semibold text-[#b1a99d]">
              <Cpu className="h-2.5 w-2.5 text-[#8a7dff]" />
              This phone
            </span>
          </div>
          <p className="mt-1.5 px-1 text-[9.5px] leading-relaxed text-[#9b9386]">
            Open models that bud has tested on mail. Each one runs on this phone.
            Only models that passed the tests are listed.
          </p>

          {/* sample */}
          <div className="mt-3 rounded-[16px] border border-[#38332b] bg-[#1a1814] p-3">
            <div className="flex items-center justify-between gap-2">
              <p className="text-[7px] font-semibold uppercase tracking-[0.16em] text-[#8c857a]">
                Try it on a sample
              </p>
              <span className="rounded-full bg-[#2e2947] px-1.5 py-[2px] text-[7px] font-semibold text-[#a99fff]">
                {active.name}
              </span>
            </div>
            <p className="mt-1.5 text-[9px] italic leading-relaxed text-[#b1a99d]">
              “…Option A ships everything in November. Option B splits it. I need
              your call by Friday so we can lock the plan before the review…”
            </p>
            <div className="mt-2 rounded-xl border border-[#3f3a6b] bg-[#252146] p-2.5">
              <p className="flex items-center gap-1 text-[7px] font-semibold text-[#b3a4d6]">
                <Sparkles className="h-2 w-2" />
                What it would suggest
              </p>
              <div className="mt-1 flex items-center gap-1.5">
                <span className="rounded-full bg-[#f6e2d3] px-1.5 py-[2px] text-[7px] font-semibold text-[#8a5a3b]">
                  Reply
                </span>
                <span className="text-[7.5px] text-[#b1a99d]">
                  Due Fri · from “by Friday”
                </span>
              </div>
              <p className="mt-1 text-[8.5px] leading-relaxed text-[#e6e0f5]">
                “I need your call by Friday so we can lock the plan before the
                review.”
              </p>
            </div>
            <p className="mt-1.5 text-[7px] leading-relaxed text-[#7d7466]">
              A prepared example. The real test runs when you choose the model.
            </p>
          </div>

          <p className="mt-3 px-1 text-[7px] font-semibold uppercase tracking-[0.16em] text-[#8c857a]">
            Tested for this phone
          </p>

          <div className="mt-1.5 space-y-1.5" role="group" aria-label="Choose a model">
            {models.map((model) => (
              <ModelCard
                key={model.id}
                model={model}
                selected={model.id === selected}
                onSelect={() => onSelect(model.id)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function BudModels() {
  const [selected, setSelected] = useState(models[0].id);

  return (
    <section id="models" className="bud-anchor py-20 sm:py-24 lg:py-28">
      <div className="bud-shell">
        <SectionHead
          eyebrow="On-device models"
          title={
            <>
              A model that <span className="bud-italic">fits your phone.</span>
            </>
          }
          intro="bud ships a local model, not a cloud service. Only models that passed bud's tests on mail are listed, with plain numbers. The recommended one is chosen for your phone's memory — and you can change it any time."
        />

        <div className="mt-12 grid items-center gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
          <Reveal>
            <div className="mx-auto w-full max-w-[358px]">
              <ModelPickerPhone selected={selected} onSelect={setSelected} />
              <p className="mt-3 text-center text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--bud-faint)]">
                Models · You › Agent › Models
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="mx-auto max-w-[460px]">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--bud-faint)]">
                Settings
              </p>
              <h3 className="bud-serif mt-3 text-[clamp(2rem,3.6vw,2.8rem)] leading-[1.03] text-[var(--bud-ink)]">
                The agent lives in Settings.
              </h3>
              <p className="mt-4 max-w-md text-[14px] leading-relaxed text-[var(--bud-muted)]">
                Two taps from the home screen. The switch, the model and what
                counts as To do sit together, so changing the model never
                changes your conversations, categories or list.
              </p>

              <ol className="mt-7 space-y-4">
                {[
                  ["01", "You", "Your account, notifications and preferences."],
                  ["02", "Agent", "The on-device switch, what bud did today, and the model."],
                  ["03", "Models", "Only tested models, with speed, quality and results."],
                ].map(([n, title, body]) => (
                  <li key={title} className="flex gap-3">
                    <span className="bud-serif mt-0.5 text-[16px] leading-none text-[var(--bud-faint)]">
                      {n}
                    </span>
                    <div>
                      <p className="text-[12.5px] font-semibold text-[var(--bud-ink)]">
                        {title}
                      </p>
                      <p className="mt-0.5 text-[11.5px] leading-relaxed text-[var(--bud-muted)]">
                        {body}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>

              <p className="mt-6 inline-flex rounded-full border border-[var(--bud-line)] bg-[var(--bud-paper)] px-3 py-1.5 text-[10px] font-semibold text-[var(--bud-muted)]">
                You › Agent › Models
              </p>
            </div>
          </Reveal>
        </div>

        <p className="mt-8 max-w-2xl text-[10.5px] leading-relaxed text-[var(--bud-faint)]">
          Figures are from bud&apos;s test set on synthetic mail; phone speed
          and memory vary by device. Model names and results are illustrative
          until the launch decision.
        </p>
      </div>
    </section>
  );
}
