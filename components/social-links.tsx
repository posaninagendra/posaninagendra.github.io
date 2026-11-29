import { socials } from "@/lib/data";
import { SocialIcon } from "./icons";

/** Clean icon pills with subtle hover elevation. */
export function SocialLinks({ size = "md" }: { size?: "md" | "lg" }) {
  const box = size === "lg" ? "h-11 w-11" : "h-10 w-10";
  const icon = size === "lg" ? "h-5 w-5" : "h-[18px] w-[18px]";

  return (
    <ul className="flex flex-wrap items-center gap-2.5">
      {socials.map((social) => (
        <li key={social.label}>
          <a
            href={social.href}
            target="_blank"
            rel="noopener noreferrer me"
            aria-label={social.label}
            title={social.label}
            className={`group grid ${box} place-items-center rounded-full border border-line bg-card text-muted shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-line-strong hover:text-ink hover:shadow-lift`}
          >
            <SocialIcon icon={social.icon} className={icon} />
          </a>
        </li>
      ))}
    </ul>
  );
}
