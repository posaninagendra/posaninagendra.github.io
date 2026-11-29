"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, MapPin } from "lucide-react";
import { profile, stats, yearsOfExperience } from "@/lib/data";
import { SocialLinks } from "./social-links";
import { OrgMarquee } from "./org-marquee";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Years of experience, computed at build time and refreshed on the client
 * after mount so the number stays correct even if the site was built
 * before an anniversary passed.
 */
function useExperienceYears() {
  const [years, setYears] = useState(() => yearsOfExperience());
  useEffect(() => {
    setYears(yearsOfExperience());
  }, []);
  return years;
}

export function Hero() {
  const reduced = useReducedMotion();
  const years = useExperienceYears();

  const rise = (delay: number) => ({
    initial: reduced ? { opacity: 0 } : { opacity: 0, y: 28 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reduced ? 0.3 : 0.8, delay, ease: EASE },
  });

  return (
    <section id="about" className="relative overflow-hidden pt-28 pb-16 sm:pt-36 lg:pb-24">
      <div className="shell">
        <div className="grid items-center gap-12 lg:grid-cols-[1.25fr_0.9fr] lg:gap-20">
          {/* Copy */}
          <div>
            <motion.div {...rise(0)}>
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-4 py-1.5 text-[13px] font-medium text-muted shadow-sm">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sage-strong opacity-40" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-sage-strong" />
                </span>
                {profile.role} · {profile.current}
              </span>
            </motion.div>

            <motion.h1
              {...rise(0.08)}
              className="mt-6 text-[2.6rem] font-extrabold leading-[1.04] text-ink sm:text-6xl lg:text-[4.25rem]"
            >
              {profile.headline.lead}
              <br />
              <span className="bg-gradient-to-r from-sky-strong via-peach-strong to-sage-strong bg-clip-text text-transparent">
                {profile.headline.accent}
              </span>
            </motion.h1>

            <motion.p
              {...rise(0.16)}
              className="mt-7 max-w-xl text-[17px] leading-[1.75] text-muted"
            >
              {profile.intro}
            </motion.p>

            <motion.ul {...rise(0.24)} className="mt-7 flex flex-wrap gap-2">
              {profile.facts.map((fact) => (
                <li
                  key={fact}
                  className="rounded-full border border-line bg-card/70 px-3.5 py-1.5 text-[13px] font-medium text-muted"
                >
                  {fact}
                </li>
              ))}
              <li className="rounded-full border border-line bg-card/70 px-3.5 py-1.5 text-[13px] font-medium text-muted">
                {years} years building production software
              </li>
              <li className="inline-flex items-center gap-1.5 rounded-full border border-line bg-card/70 px-3.5 py-1.5 text-[13px] font-medium text-muted">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                {profile.location}
              </li>
            </motion.ul>

            <motion.div {...rise(0.32)} className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href={`mailto:${profile.email}?subject=Hello%20Nagendra`}
                className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-cream shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lift"
              >
                Get in touch
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href={profile.resume}
                className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-6 py-3 text-sm font-semibold text-ink shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lift"
              >
                Résumé
              </a>
              <SocialLinks />
            </motion.div>
          </div>

          {/* Portrait */}
          <motion.div
            {...rise(0.2)}
            className="relative mx-auto w-full max-w-[340px] lg:max-w-[400px]"
          >
            <div
              aria-hidden="true"
              className="absolute -inset-6 rounded-[3.5rem] bg-gradient-to-br from-sky-soft via-peach-soft to-sage-soft blur-2xl"
            />
            <motion.div
              aria-hidden="true"
              className="absolute -inset-3 rounded-[3rem] border border-line-strong"
              animate={reduced ? {} : { rotate: [0, 1.2, 0, -1.2, 0] }}
              transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
            />
            <div className="photo-frame relative overflow-hidden p-2.5 shadow-ambient">
              <Image
                src="/images/nagendra.jpg"
                alt="Portrait of Nagendra Posani"
                width={800}
                height={800}
                priority
                className="aspect-square w-full rounded-[1.9rem_1.9rem_1.9rem_5rem] object-cover"
              />
            </div>
            <div className="absolute -bottom-4 left-6 rounded-2xl border border-line bg-card px-4 py-2.5 shadow-lift">
              <p className="font-display text-[13px] font-semibold text-ink">
                {profile.current}
              </p>
              <p className="text-[11px] font-medium text-faint">
                {profile.role}
              </p>
            </div>
          </motion.div>
        </div>

        {/* Stats strip */}
        <motion.dl
          {...rise(0.4)}
          className="mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line shadow-ambient sm:mt-24 lg:grid-cols-4"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="bg-card px-6 py-6 sm:px-8">
              <dt className="sr-only">{stat.label}</dt>
              <dd>
                <span className="font-display text-2xl font-bold tracking-tight text-ink sm:text-[1.75rem]">
                  {stat.dynamic ? `${years} yrs` : stat.value}
                </span>
                <span className="mt-1 block text-[13px] font-medium leading-snug text-faint">
                  {stat.label}
                </span>
              </dd>
            </div>
          ))}
        </motion.dl>

        {/* Where I've built — rolling logo strip */}
        <motion.div {...rise(0.45)}>
          <OrgMarquee />
        </motion.div>
      </div>
    </section>
  );
}
