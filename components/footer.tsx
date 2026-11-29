import { Heart } from "lucide-react";
import { profile } from "@/lib/data";
import { SocialLinks } from "./social-links";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-cream-deep/60">
      <div className="shell flex flex-col items-start justify-between gap-8 py-12 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-ink text-[13px] font-bold text-cream">
              {profile.monogram}
            </span>
            <p className="font-display text-[15px] font-semibold text-ink">
              {profile.name}
            </p>
          </div>
          <p className="mt-4 max-w-sm text-[13.5px] leading-relaxed text-faint">
            Built with{" "}
            <Heart
              className="inline h-3.5 w-3.5 -translate-y-px fill-red-500 text-red-500"
              aria-label="love"
            />{" "}
            in Redmond, WA. Measured, evaluated, and shipped with Next.js,
            Tailwind and Framer Motion.
          </p>
          <p className="mt-2 text-[12.5px] text-faint">
            © {year} {profile.name}. All rights reserved.
          </p>
        </div>

        <div className="flex flex-col items-start gap-4 sm:items-end">
          <SocialLinks />
          <a
            href={`mailto:${profile.email}?subject=Hello%20Nagendra`}
            className="text-[13.5px] font-semibold text-muted transition-colors hover:text-ink"
          >
            {profile.email}
          </a>
        </div>
      </div>
    </footer>
  );
}
