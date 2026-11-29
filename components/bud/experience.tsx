"use client";

import { BudNav } from "./nav";
import { BudHero } from "./hero";
import { Features } from "./features";
import { BudTour } from "./tour";
import { BudPrivacy } from "./privacy";
import { BudModels } from "./models";
import { BudModes } from "./modes";
import { BudCTA, BudFooter } from "./cta";

/**
 * The actual showcase. Loaded dynamically only after the preview code in the
 * URL has been verified, so this markup never appears in the locked /bud HTML.
 */
export default function BudExperience() {
  return (
    <>
      <a
        href="#what"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-[var(--bud-ink)] focus:px-4 focus:py-2 focus:text-[13px] focus:font-semibold focus:text-[var(--bud-cream)]"
      >
        Skip to content
      </a>

      <BudNav />
      <main>
        <BudHero />
        <Features />
        <BudTour />
        <BudPrivacy />
        <BudModels />
        <BudModes />
        <BudCTA />
      </main>
      <BudFooter />
      <div className="bud-grain" aria-hidden="true" />
    </>
  );
}
