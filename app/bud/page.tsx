import type { Metadata } from "next";
import { Geist, Instrument_Serif } from "next/font/google";
import "./bud.css";

import { BudGate } from "@/components/bud/gate";

const geist = Geist({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-bud-sans",
  display: "swap",
});

const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-bud-serif",
  display: "swap",
});

/**
 * Deliberately generic metadata: the showcase itself is behind a preview code
 * and should not leak through tabs, search results or link previews.
 */
export const metadata: Metadata = {
  title: "bud — Coming soon",
  description: "bud is coming soon to iOS and Android.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false },
  },
  icons: {
    icon: "/images/bud/peep-light.png",
    apple: "/images/bud/peep-light.png",
  },
  openGraph: {
    title: "bud — Coming soon",
    description: "bud is coming soon to iOS and Android.",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "bud — Coming soon",
    description: "bud is coming soon to iOS and Android.",
  },
};

export default function BudPage() {
  return (
    <div className={`bud-page ${geist.variable} ${instrument.variable}`}>
      <BudGate />
    </div>
  );
}
