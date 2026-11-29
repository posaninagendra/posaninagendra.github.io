import { orgMarquee } from "@/lib/data";

/**
 * Infinite horizontal marquee of the organizations Nagendra has built at.
 * Pure CSS animation (duplicated track), pauses on hover, and stops
 * entirely under prefers-reduced-motion.
 */
export function OrgMarquee() {
  const items = orgMarquee;

  const Row = ({ hidden }: { hidden?: boolean }) => (
    <ul
      aria-hidden={hidden || undefined}
      className="flex shrink-0 items-center gap-3 pr-3"
    >
      {items.map((org) => (
        <li
          key={org.label}
          className="shrink-0"
        >
          <a
            href={org.logo.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${org.label} website`}
            className="flex items-center gap-2.5 rounded-full border border-line bg-card py-2 pl-3 pr-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-line-strong hover:text-ink hover:shadow-lift"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {org.logo.darkSrc ? (
              <>
                <img
                  src={org.logo.src}
                  alt=""
                  width={20}
                  height={20}
                  loading="lazy"
                  className={`${org.logo.className} object-contain dark:hidden`}
                />
                <img
                  src={org.logo.darkSrc}
                  alt=""
                  width={20}
                  height={20}
                  loading="lazy"
                  className={`${org.logo.className} hidden object-contain dark:block`}
                />
              </>
            ) : (
              <img
                src={org.logo.src}
                alt=""
                width={20}
                height={20}
                loading="lazy"
                className={`${org.logo.className} object-contain`}
              />
            )}
            <span className="whitespace-nowrap text-[13px] font-semibold text-muted">
              {org.label}
            </span>
          </a>
        </li>
      ))}
    </ul>
  );

  return (
    <div
      className="marquee mt-4 overflow-hidden rounded-2xl py-1"
      role="region"
      aria-label="Organizations I have built at"
    >
      <div className="marquee-track flex w-max">
        <Row />
        <Row hidden />
      </div>
    </div>
  );
}
