"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const links = [
  { href: "#what", label: "What it does" },
  { href: "#tour", label: "Tour" },
  { href: "#privacy", label: "Privacy" },
  { href: "#models", label: "Models" },
  { href: "#modes", label: "Modes" },
];

export function BudNav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-[var(--bud-line)] bg-[var(--bud-cream)]/85 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="bud-shell flex h-16 items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-2.5" aria-label="bud, back to top">
          <span className="h-8 w-8 overflow-hidden rounded-[10px] ring-1 ring-[var(--bud-line)]">
            <Image
              src="/images/bud/peep-light.png"
              alt=""
              width={64}
              height={64}
              className="h-full w-full object-cover"
            />
          </span>
          <span className="bud-serif text-[26px] leading-none">bud</span>
          <span className="ml-1 hidden rounded-full border border-[var(--bud-line)] bg-[var(--bud-paper)] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--bud-muted)] sm:inline-flex">
            Coming soon
          </span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="bud page sections">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-3.5 py-2 text-[13.5px] font-medium text-[var(--bud-muted)] transition-colors hover:bg-[var(--bud-cream-deep)] hover:text-[var(--bud-ink)]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="/"
          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--bud-line)] bg-[var(--bud-paper)] px-3.5 py-2 text-[12.5px] font-semibold text-[var(--bud-ink)] transition-colors hover:border-[var(--bud-line-strong)]"
        >
          <span className="hidden sm:inline">Portfolio</span>
          <span className="sm:hidden">Home</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </header>
  );
}
