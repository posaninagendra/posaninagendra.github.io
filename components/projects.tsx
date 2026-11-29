"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";
import { ArrowUpRight, ChevronDown, X } from "lucide-react";import { projects, type Project } from "@/lib/data";
import { SectionHeading } from "./reveal";

/* Gradient-tinted metric chips — identical styling in card and overlay. */
const accentBadge = {
  sky: "bg-gradient-to-r from-sky-soft to-sky-mid text-sky-strong border border-sky-mid/70",
  peach:
    "bg-gradient-to-r from-peach-soft to-peach-mid text-peach-strong border border-peach-mid/70",
  sage: "bg-gradient-to-r from-sage-soft to-sage-mid text-sage-strong border border-sage-mid/70",
  lilac:
    "bg-gradient-to-r from-lilac-soft to-lilac-mid text-lilac-strong border border-lilac-mid/70",
} as const;

const accentRule = {
  sky: "from-sky-soft via-sky-mid to-transparent",
  peach: "from-peach-soft via-peach-mid to-transparent",
  sage: "from-sage-soft via-sage-mid to-transparent",
  lilac: "from-lilac-soft via-lilac-mid to-transparent",
} as const;

const accentDot = {
  sky: "bg-sky-strong",
  peach: "bg-peach-strong",
  sage: "bg-sage-strong",
  lilac: "bg-lilac-strong",
} as const;

const spring = { type: "spring", stiffness: 380, damping: 36 } as const;

export function Projects() {
  const [openId, setOpenId] = useState<string | null>(null);
  const reduced = useReducedMotion();
  const cardRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const openProject = projects.find((p) => p.id === openId) ?? null;

  const close = () => {
    setOpenId(null);
    // Return focus to the card that opened the overlay.
    const trigger = openId ? cardRefs.current[openId] : null;
    requestAnimationFrame(() => trigger?.focus());
  };

  // Escape closes; background scroll locks while the overlay is up.
  useEffect(() => {
    if (!openId) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenId(null);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [openId]);

  return (
    <section id="projects" className="py-20 lg:py-28">
      <div className="shell">
        <SectionHeading
          eyebrow="Selected work"
          title="Projects & measurable impact"
        />

        <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-faint">
          Open a card to read the architecture, my part in it, and the stack
          behind it — nothing else on the page moves.
        </p>

        <div className="mt-10 grid grid-cols-1 items-start gap-5 lg:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onOpen={() => setOpenId(project.id)}
              registerTrigger={(el) => {
                cardRefs.current[project.id] = el;
              }}
            />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {openProject && (
          <ProjectOverlay
            key={openProject.id}
            project={openProject}
            reduced={reduced ?? false}
            onClose={close}
          />
        )}
      </AnimatePresence>
    </section>
  );
}

function ProjectCard({
  project,
  onOpen,
  registerTrigger,
}: {
  project: Project;
  onOpen: () => void;
  registerTrigger: (el: HTMLButtonElement | null) => void;
}) {
  return (
    <motion.article
      layoutId={`project-${project.id}`}
      transition={spring}
      className="card-surface relative overflow-hidden rounded-3xl shadow-ambient transition-shadow duration-500 hover:shadow-lift"
    >
      <div
        aria-hidden="true"
        className={`absolute inset-x-0 top-0 h-24 bg-gradient-to-b ${accentRule[project.accent]} opacity-50`}
      />
      <button
        type="button"
        ref={registerTrigger}
        onClick={onOpen}
        aria-haspopup="dialog"
        aria-label={`Open details for ${project.title}`}
        className="group relative block w-full cursor-pointer p-6 text-left sm:p-8"
      >
        <CardHeader project={project} />
        {/* hover affordance — the whole card opens the overlay */}
        <span
          aria-hidden="true"
          className="absolute right-6 top-6 grid h-8 w-8 place-items-center rounded-full border border-line bg-card text-faint opacity-0 shadow-sm transition-all duration-300 group-hover:translate-y-0.5 group-hover:opacity-100 sm:right-8 sm:top-8"
        >
          <ChevronDown className="h-4 w-4" />
        </span>
      </button>
    </motion.article>
  );
}

/** Shared header markup — identical in card and overlay so the morph is seamless. */
function CardHeader({ project }: { project: Project }) {
  return (
    <>
      <h3 className="pr-10 font-display text-xl font-bold text-ink sm:text-[1.35rem]">
        {project.title}
      </h3>
      <p className="mt-2 max-w-xl text-[14.5px] leading-relaxed text-muted">
        {project.hook}
      </p>
      <div className="mt-5 flex flex-wrap items-center gap-2.5">
        <span
          className={`inline-flex items-baseline gap-2 rounded-full px-4 py-2 text-[14px] font-bold shadow-sm ${accentBadge[project.accent]}`}
        >
          {project.metric}
          <span className="text-[13px] font-medium opacity-90">
            {project.metricLabel}
          </span>
        </span>
      </div>
    </>
  );
}

function ProjectOverlay({
  project,
  reduced,
  onClose,
}: {
  project: Project;
  reduced: boolean;
  onClose: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);

  // Move focus into the dialog when it opens.
  useEffect(() => {
    closeRef.current?.focus();
  }, []);

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: reduced ? 0.15 : 0.3 }}
        onClick={onClose}
        className="fixed inset-0 z-40 bg-ink/25 backdrop-blur-[3px] dark:bg-black/60"
        aria-hidden="true"
      />
      <div className="pointer-events-none fixed inset-0 z-50 grid place-items-center p-4 sm:p-8">
        <motion.div
          layoutId={`project-${project.id}`}
          transition={reduced ? { duration: 0.2 } : spring}
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
          className="card-surface pointer-events-auto relative max-h-[88vh] w-full max-w-3xl overflow-y-auto overscroll-contain rounded-3xl shadow-lift"
        >
          <div
            aria-hidden="true"
            className={`absolute inset-x-0 top-0 h-28 bg-gradient-to-b ${accentRule[project.accent]} opacity-60`}
          />

          <div className="relative p-6 pb-2 sm:p-8 sm:pb-2">
            <CardHeader project={project} />
            <button
              type="button"
              ref={closeRef}
              onClick={onClose}
              aria-label="Close details"
              className="absolute right-5 top-5 grid h-9 w-9 place-items-center rounded-full border border-line bg-card text-faint shadow-sm transition-all duration-300 hover:rotate-90 hover:text-ink sm:right-7 sm:top-7"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <motion.div
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={
              reduced
                ? { duration: 0.2, delay: 0.1 }
                : { duration: 0.35, delay: 0.16, ease: [0.22, 1, 0.36, 1] }
            }
            className="relative border-t border-line px-6 pb-8 pt-6 sm:px-8"
          >
            <p className="text-[15px] leading-[1.8] text-muted">
              {project.description}
            </p>

            <ul className="mt-6 grid gap-3">
              {project.contributions.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 text-[14px] leading-relaxed text-muted"
                >
                  <span
                    aria-hidden="true"
                    className={`mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full ${accentDot[project.accent]}`}
                  />
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap items-center gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-line bg-cream px-3 py-1 text-[12px] font-semibold text-muted"
                >
                  {tech}
                </span>
              ))}
            </div>

            {project.links && project.links.length > 0 && (
              <div className="mt-7 flex flex-wrap items-center gap-2.5">
                {project.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/link inline-flex items-center gap-1.5 rounded-full border border-line bg-card px-4 py-2 text-[13px] font-semibold text-ink shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lift"
                  >
                    {link.label}
                    <ArrowUpRight className="h-3.5 w-3.5 text-faint transition-colors group-hover/link:text-ink" />
                  </a>
                ))}
                {project.linksNote && (
                  <span className="text-[12px] font-medium text-faint">
                    {project.linksNote}
                  </span>
                )}
              </div>
            )}
          </motion.div>
        </motion.div>
      </div>
    </>
  );
}
