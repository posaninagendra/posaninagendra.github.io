"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useState } from "react";

/**
 * Preview gate.
 *
 * The showcase is a separate chunk, imported only after the code in the URL
 * matches the SHA-256 hash baked in at build time. The raw access code is
 * never stored in this repository or in the built page.
 *
 * This is an unlisted-link gate on a static host, not server-side security.
 */

const Experience = dynamic(() => import("./experience"), { ssr: false });

const ACCESS_HASH = (process.env.NEXT_PUBLIC_BUD_ACCESS_HASH ?? "")
  .trim()
  .toLowerCase();
const SESSION_KEY = "bud-preview-access";
const HASH_PREFIX = "bud-access:";

async function hashCode(code: string): Promise<string> {
  const bytes = new TextEncoder().encode(`${HASH_PREFIX}${code}`);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest), (byte) =>
    byte.toString(16).padStart(2, "0"),
  ).join("");
}

type GateState = "checking" | "open" | "closed";

function ComingSoon() {
  return (
    <main className="grid min-h-screen place-items-center px-6 py-16">
      <div className="flex max-w-sm flex-col items-center text-center">
        <span className="h-16 w-16 overflow-hidden rounded-[20px] shadow-[0_18px_36px_-18px_rgba(28,27,24,0.35)] ring-1 ring-[var(--bud-line)]">
          <Image
            src="/images/bud/peep-light.png"
            alt="bud"
            width={128}
            height={128}
            className="h-full w-full object-cover"
            priority
          />
        </span>
        <p className="bud-serif mt-6 text-[46px] leading-none text-[var(--bud-ink)]">
          bud
        </p>
        <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--bud-faint)]">
          Coming soon · iOS &amp; Android
        </p>
        <a
          href="/"
          className="mt-8 rounded-full border border-[var(--bud-line)] bg-[var(--bud-paper)] px-4 py-2 text-[12px] font-semibold text-[var(--bud-ink)] transition-colors hover:border-[var(--bud-line-strong)]"
        >
          Back to portfolio
        </a>
      </div>
    </main>
  );
}

export function BudGate() {
  const [state, setState] = useState<GateState>("checking");

  useEffect(() => {
    if (state !== "open") return;
    const timer = window.setTimeout(() => {
      document.title = "bud — A calmer inbox, with an on-device agent";
    }, 600);
    return () => window.clearTimeout(timer);
  }, [state]);

  useEffect(() => {
    let cancelled = false;
    const finish = (next: GateState) => {
      if (!cancelled) setState(next);
    };

    async function run() {
      try {
        // Bind the remembered unlock to the current hash, so rotating the code
        // invalidates already-unlocked tabs on their next load.
        if (
          ACCESS_HASH &&
          window.sessionStorage.getItem(SESSION_KEY) === ACCESS_HASH
        ) {
          finish("open");
          return;
        }
      } catch {
        // Private mode or blocked storage: fall through to the code check.
      }

      const code = new URLSearchParams(window.location.search)
        .get("code")
        ?.trim();

      if (!ACCESS_HASH) {
        if (process.env.NODE_ENV !== "production") {
          console.warn(
            "[bud] NEXT_PUBLIC_BUD_ACCESS_HASH is not set. Every visitor will see the coming-soon page. Run `npm run bud:code` to make one.",
          );
        }
        finish("closed");
        return;
      }

      if (!code) {
        finish("closed");
        return;
      }

      try {
        const digest = await hashCode(code);
        if (digest === ACCESS_HASH) {
          try {
            window.sessionStorage.setItem(SESSION_KEY, ACCESS_HASH);
          } catch {
            // The unlock still applies to this page view.
          }
          finish("open");
        } else {
          finish("closed");
        }
      } catch {
        finish("closed");
      }
    }

    run();
    return () => {
      cancelled = true;
    };
  }, []);

  if (state === "open") return <Experience />;

  if (state === "checking") {
    return (
      <main className="grid min-h-screen place-items-center" aria-busy="true">
        <span className="h-9 w-9 animate-pulse rounded-xl bg-[var(--bud-line)]" aria-hidden="true" />
        <span className="sr-only">Checking access…</span>
      </main>
    );
  }

  return <ComingSoon />;
}
