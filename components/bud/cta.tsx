import type { CSSProperties } from "react";
import { ArrowUpRight, Github, Mail } from "lucide-react";
import { profile } from "@/lib/data";
import Image from "next/image";
import { AppleGlyph, PlayGlyph } from "./ui";

const storeLinks = [
  { label: "App Store", icon: <AppleGlyph className="h-4 w-4 text-[#f4f0e7]" /> },
  { label: "Google Play", icon: <PlayGlyph className="h-4 w-4" /> },
];

export function BudCTA() {
  return (
    <section className="pb-20 pt-4 sm:pb-24">
      <div className="bud-shell">
        <div className="relative overflow-hidden rounded-[36px] border border-[#e9c94c] bg-[linear-gradient(135deg,#fff8d9_0%,#ffe58a_46%,#ffd44a_100%)] px-6 py-12 sm:rounded-[44px] sm:px-12 sm:py-16">
          <div
            aria-hidden="true"
            className="absolute -right-20 -top-24 h-80 w-80 rounded-full border border-white/50"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-32 -left-24 h-96 w-96 rounded-full border border-white/40"
          />
          <div
            aria-hidden="true"
            className="absolute right-1/3 top-0 h-40 w-40 rounded-full bg-white/30 blur-3xl"
          />

          <div className="relative grid items-center gap-10 lg:grid-cols-[1fr_auto] lg:gap-16">
            <div className="max-w-xl">
              <p className="inline-flex items-center gap-2 rounded-full border border-[#d9b52f]/60 bg-white/40 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#6b5510]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#2f7750]" />
                Coming soon · iOS &amp; Android
              </p>
              <h2 className="bud-serif mt-5 text-[clamp(2.5rem,5.4vw,4.2rem)] leading-[0.98] text-[var(--bud-ink)]">
                A calmer inbox
                <br />
                is <span className="bud-italic">coming.</span>
              </h2>
              <p className="mt-5 max-w-md text-[15px] leading-relaxed text-[#5c4a14]">
                A calmer inbox, an agent on your phone, and a model that stays
                there. In development for iOS and Android. Leave a note and
                I&apos;ll send the launch email — no list, no spam.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${profile.email}?subject=bud%20launch%20note`}
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--bud-ink)] px-5 py-3 text-[13px] font-semibold text-[var(--bud-cream)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-black"
                >
                  <Mail className="h-4 w-4" />
                  Get the launch note
                </a>
                <a
                  href="https://github.com/posaninagendra/0xbud"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#b99a2c]/60 bg-white/40 px-5 py-3 text-[13px] font-semibold text-[var(--bud-ink)] transition-colors hover:bg-white/70"
                >
                  <Github className="h-4 w-4" />
                  Follow the build
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-2.5">
                {storeLinks.map((store) => (
                  <span
                    key={store.label}
                    className="inline-flex items-center gap-2.5 rounded-2xl bg-[var(--bud-dark)] px-4 py-2.5 text-[var(--bud-cream)]"
                    aria-label={`${store.label} — coming soon`}
                  >
                    {store.icon}
                    <span className="flex flex-col leading-none">
                      <span className="text-[8px] font-medium uppercase tracking-[0.12em] text-white/55">
                        Coming soon
                      </span>
                      <span className="mt-1 text-[12px] font-semibold">{store.label}</span>
                    </span>
                  </span>
                ))}
              </div>
            </div>

            <div className="relative mx-auto w-[220px] shrink-0 sm:w-[260px]">
              <div
                aria-hidden="true"
                className="absolute inset-6 rounded-full bg-white/50 blur-2xl"
              />
              <div className="bud-float relative overflow-hidden rounded-[26%] border border-white/60 shadow-[0_30px_60px_-28px_rgba(92,74,20,0.5)]">
                <Image
                  src="/images/bud/peep-dark.png"
                  alt="The bud app icon"
                  width={260}
                  height={260}
                  className="h-auto w-full"
                />
              </div>

              <div
                className="bud-float absolute -left-6 top-4"
                style={{ "--bud-rot": "-6deg", animationDelay: "1.2s" } as CSSProperties}
              >
                <span className="inline-flex rounded-full border border-white/70 bg-white/85 px-3 py-1.5 text-[10px] font-semibold text-[var(--bud-ink)] shadow-sm">
                  Reply
                </span>
              </div>
              <div
                className="bud-float absolute -right-3 top-1/3"
                style={{ "--bud-rot": "5deg", animationDelay: "2.4s" } as CSSProperties}
              >
                <span className="inline-flex rounded-full border border-white/70 bg-white/85 px-3 py-1.5 text-[10px] font-semibold text-[var(--bud-ink)] shadow-sm">
                  RSVP
                </span>
              </div>
              <div
                className="bud-float absolute -left-2 bottom-10"
                style={{ "--bud-rot": "4deg", animationDelay: "3.6s" } as CSSProperties}
              >
                <span className="inline-flex rounded-full border border-white/70 bg-white/85 px-3 py-1.5 text-[10px] font-semibold text-[var(--bud-ink)] shadow-sm">
                  Pay
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function BudFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="bud-dark border-t border-white/10">
      <div className="bud-shell flex flex-col gap-10 py-12 sm:flex-row sm:items-start sm:justify-between">
        <div className="max-w-sm">
          <div className="flex items-center gap-2.5">
            <span className="h-9 w-9 overflow-hidden rounded-xl">
              <Image
                src="/images/bud/peep-light.png"
                alt=""
                width={72}
                height={72}
                className="h-full w-full object-cover"
              />
            </span>
            <span className="bud-serif text-[26px] leading-none text-[#f4f0e7]">bud</span>
          </div>
          <p className="mt-4 text-[12.5px] leading-relaxed text-[#8c857a]">
            A calmer inbox, built on the phone. Made by{" "}
            <a
              href="/"
              className="font-medium text-[#c9c2b6] underline decoration-white/20 underline-offset-4 transition-colors hover:text-white"
            >
              Nagendra Posani
            </a>
            .
          </p>
          <p className="mt-2 text-[11px] text-[#6f695f]">
            © {year} bud. In development · screens are design previews.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-x-12 gap-y-3 text-[12.5px]">
          <a href="#what" className="text-[#b1a99d] transition-colors hover:text-white">
            What it does
          </a>
          <a href="#tour" className="text-[#b1a99d] transition-colors hover:text-white">
            Tour
          </a>
          <a href="#privacy" className="text-[#b1a99d] transition-colors hover:text-white">
            Privacy
          </a>
          <a href="#models" className="text-[#b1a99d] transition-colors hover:text-white">
            Models
          </a>
          <a href="#modes" className="text-[#b1a99d] transition-colors hover:text-white">
            Modes
          </a>
          <a
            href={`mailto:${profile.email}?subject=Hello%20about%20bud`}
            className="text-[#b1a99d] transition-colors hover:text-white"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
