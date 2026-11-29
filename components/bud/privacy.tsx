"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Check, CloudDownload, CloudOff, Infinity as InfinityIcon, Lock, Wifi } from "lucide-react";
import { Reveal } from "./ui";

const leaving = [
  ["Mail & calendar sync", "to your provider, as any mail app"],
  ["The model download", "the model file only, once"],
  ["A signal that mail arrived", "not what it says"],
  ["Crash reports", "off unless you turn them on"],
];

const forever = [
  { icon: Wifi, label: "Works offline" },
  { icon: Check, label: "No per-email cost" },
  { icon: Lock, label: "Private by design" },
];

function AgentDiagram() {
  const reduced = useReducedMotion();

  return (
    <div className="rounded-[32px] border border-[#302c25] bg-white/[0.03] p-4 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 px-1">
        <p className="bud-serif text-[23px] leading-none text-[#f4f0e7]">
          The whole agent, on one phone.
        </p>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#3a5a45] bg-[#15251b] px-2.5 py-1 text-[9px] font-semibold text-[#78c99a]">
          <Lock className="h-2.5 w-2.5" />
          0 bytes uploaded
        </span>
      </div>

      {/* Step 1 — the one download */}
      <div className="rounded-2xl border border-[#3a352c] bg-[#1a1814] p-4">
        <div className="flex items-center gap-3">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#2b2620] text-[10px] font-bold text-[#d9c98c]">
            1
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[12.5px] font-semibold text-[#f4f0e7]">
              Download the model — once
            </p>
            <p className="mt-0.5 text-[10px] text-[#9b9386]">
              2.5 GB · Wi-Fi · one time only
            </p>
          </div>
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-[#4a4020] bg-[#241f12]">
            <CloudDownload className="h-4 w-4 text-[var(--bud-yellow)]" />
          </span>
        </div>

        <div className="relative mt-3 flex items-center gap-2.5 pl-11" aria-hidden="true">
          <span className="relative h-px flex-1 border-t border-dashed border-[#d9b52f]/60">
            <motion.span
              className="absolute -top-[3px] h-[7px] w-[7px] rounded-full bg-[var(--bud-yellow)] shadow-[0_0_12px_rgba(255,212,74,0.6)]"
              initial={reduced ? { left: "calc(100% - 7px)" } : { left: "0%" }}
              whileInView={{ left: "calc(100% - 7px)" }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 2.6, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            />
          </span>
          <span className="rounded-full bg-[#2b2618] px-2 py-[2px] text-[8px] font-semibold uppercase tracking-[0.12em] text-[#d9c98c]">
            once
          </span>
        </div>
      </div>

      {/* Step 2 — forever on the phone */}
      <div className="relative mt-3 overflow-hidden rounded-2xl border border-[#3a4a3a] bg-[linear-gradient(150deg,#1b211b,#161a15)] p-4">
        <div
          aria-hidden="true"
          className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#38b36a]/15 blur-2xl"
        />
        <div className="relative flex flex-wrap items-center gap-3">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#1d3a29] text-[10px] font-bold text-[#7fd3a1]">
            2
          </span>
          <div className="bud-agent-ring h-11 w-11 shrink-0 overflow-hidden rounded-xl ring-1 ring-white/10">
            <Image
              src="/images/bud/peep-light.png"
              alt=""
              width={88}
              height={88}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-[12.5px] font-semibold text-[#f4f0e7]">
              Then the agent runs here — forever
            </p>
            <p className="mt-0.5 text-[10px] text-[#9b9386]">
              Local model · on-device · yours forever
            </p>
          </div>
          <span className="hidden shrink-0 items-center gap-1 rounded-full border border-[#3a5a45] bg-[#15251b] px-2 py-1 text-[8.5px] font-semibold text-[#7fd3a1] sm:inline-flex">
            <InfinityIcon className="h-3 w-3" />
            Forever
          </span>
        </div>

        <div className="relative mt-3 flex flex-wrap gap-1.5 pl-11">
          {forever.map(({ icon: Icon, label }) => (
            <span
              key={label}
              className="flex items-center gap-1 whitespace-nowrap rounded-full border border-[#34402f] bg-[#181d15] px-2 py-1.5 text-[8px] font-medium text-[#a9c3a0]"
            >
              <Icon className="h-2.5 w-2.5 shrink-0" />
              {label}
            </span>
          ))}
        </div>

        <div className="relative mt-3 flex items-center gap-2 rounded-xl border border-[#34402f] bg-[#141812] px-3 py-2.5">
          <span className="flex -space-x-1" aria-hidden="true">
            <span className="h-3.5 w-3.5 rounded-full border border-[#141812] bg-[#EA4335]" />
            <span className="h-3.5 w-3.5 rounded-full border border-[#141812] bg-[#0F6CBD]" />
            <span className="h-3.5 w-3.5 rounded-full border border-[#141812] bg-[#8c857a]" />
          </span>
          <p className="min-w-0 flex-1 text-[9.5px] leading-snug text-[#b1a99d]">
            Gmail · Outlook · iCloud sync in.{" "}
            <span className="text-[#8c857a]">
              Your provider never sees the agent.
            </span>
          </p>
          <span className="shrink-0 text-[8.5px] font-semibold text-[#7fd3a1]">
            sync only
          </span>
        </div>
      </div>

      {/* Blocked */}
      <div className="mt-3 flex items-center gap-3 rounded-2xl border border-[#5a2e2b] bg-[#241514] px-4 py-3">
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#3a1c1a]">
          <CloudOff className="h-4 w-4 text-[#e0645a]" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-[11.5px] font-semibold text-[#f0c7c3]">
            0 bytes of mail to the cloud
          </p>
          <p className="mt-0.5 text-[9.5px] text-[#b98580]">
            Threads, prompts, evidence and answers stay on the phone.
          </p>
        </div>
        <span className="hidden shrink-0 rounded-full border border-[#5a2e2b] px-2 py-[2px] text-[8px] font-semibold text-[#e0645a] sm:inline">
          never
        </span>
      </div>
    </div>
  );
}

export function BudPrivacy() {
  return (
    <section id="privacy" className="bud-anchor bud-dark relative overflow-hidden py-20 sm:py-24 lg:py-28">
      <div
        aria-hidden="true"
        className="absolute -right-32 top-0 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(107,92,255,0.18),transparent_65%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="absolute -left-24 bottom-0 h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,rgba(56,179,106,0.12),transparent_65%)] blur-2xl"
      />

      <div className="bud-shell relative grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8c857a]">
            Privacy &amp; cost
          </p>
          <h2 className="bud-serif mt-4 text-[clamp(2.4rem,4.6vw,3.7rem)] leading-[1.01] text-[#f4f0e7]">
            Downloaded once.
            <br />
            <span className="bud-italic text-[var(--bud-yellow)]">Yours forever.</span>
          </h2>
          <p className="mt-5 max-w-lg text-[15.5px] leading-relaxed text-[#b1a99d]">
            The agent is not a subscription to a server. You download a local
            model one time; after that bud reads, sorts, drafts and answers on
            the phone. Free to run, offline, and yours to keep — no per-email
            cost, no cloud round-trip.
          </p>
          <p className="mt-4 max-w-lg text-[13.5px] leading-relaxed text-[#8c857a]">
            Your mail is never sent to bud&apos;s makers, logged or used to train anything. The
            model has no tools, so it can only suggest — anything with a side
            effect waits for your tap.
          </p>

          <div className="mt-7 overflow-hidden rounded-2xl border border-[#302c25] bg-white/[0.03]">
            <p className="border-b border-[#302c25] px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8c857a]">
              What leaves your phone
            </p>
            <ul>
              {leaving.map(([label, detail]) => (
                <li
                  key={label}
                  className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-[#302c25] px-5 py-3 last:border-b-0"
                >
                  <span className="text-[12.5px] font-medium text-[#f4f0e7]">{label}</span>
                  <span className="text-[11.5px] text-[#8c857a]">{detail}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <AgentDiagram />
        </Reveal>
      </div>
    </section>
  );
}
