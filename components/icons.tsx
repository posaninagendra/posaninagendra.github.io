import { Github, Instagram, Linkedin } from "lucide-react";
import type { Social } from "@/lib/data";

/**
 * Stroke-weight–matched icon set. LinkedIn, GitHub and Instagram come from
 * Lucide; X and Cosign are hand-drawn to sit at the same optical weight
 * (1.75 stroke, round caps) rather than mixing filled brand glyphs in.
 */
export function SocialIcon({
  icon,
  className = "h-[18px] w-[18px]",
}: {
  icon: Social["icon"];
  className?: string;
}) {
  const stroke = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.75,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  switch (icon) {
    case "linkedin":
      return <Linkedin className={className} strokeWidth={1.75} />;
    case "github":
      return <Github className={className} strokeWidth={1.75} />;
    case "instagram":
      return <Instagram className={className} strokeWidth={1.75} />;
    case "x":
      return (
        <svg
          viewBox="0 0 24 24"
          className={className}
          aria-hidden="true"
          {...stroke}
        >
          <path d="M4 4h3.9l4.7 6.2L17.6 4h2.5l-6.3 7.4L20.5 20h-3.9l-5.1-6.7L6 20H3.5l6.8-8L4 4Z" />
        </svg>
      );
    case "cosign":
      return (
        <svg
          viewBox="0 0 24 24"
          className={className}
          aria-hidden="true"
          {...stroke}
        >
          <path d="M20.2 12.6A8.3 8.3 0 1 1 17 6.1" />
          <path d="m9.4 12.2 2.5 2.5 8-8.4" />
        </svg>
      );
  }
}
