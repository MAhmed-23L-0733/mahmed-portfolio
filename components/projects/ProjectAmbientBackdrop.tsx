"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { ReactElement } from "react";
import { VIEWPORT_ONCE, getTransition } from "@/lib/motion";
import type { PortfolioProject, ThemeMode } from "@/types/portfolio";
import { buildAmbientGradientStyle, formatProjectCount } from "./projectStyles";

export interface ProjectAmbientBackdropProps {
  projects: PortfolioProject[];
  activeIndex: number;
  theme: ThemeMode;
}

/**
 * Sticky left-column editorial heading with cross-fading multi-radial mist.
 */
export function ProjectAmbientBackdrop({
  projects,
  activeIndex,
  theme,
}: ProjectAmbientBackdropProps): ReactElement {
  const reduced = useReducedMotion();
  const activeProject = projects[activeIndex] ?? projects[0];
  const paddedIndex = String(activeIndex + 1).padStart(2, "0");
  const paddedTotal = String(projects.length).padStart(2, "0");

  return (
    <div className="relative flex min-h-[260px] w-full items-center justify-center overflow-hidden border-b border-hairline px-6 pt-12 pb-20 sm:min-h-[300px] lg:h-full lg:border-r lg:border-b-0 lg:py-0 lg:pr-44 xl:pr-56">
      {projects.map((project, index) => (
        <div
          key={project.slug}
          aria-hidden="true"
          style={buildAmbientGradientStyle(project, theme)}
          className={`pointer-events-none absolute inset-0 transition-opacity duration-700 ease-out ${
            index === activeIndex ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}

      <div aria-hidden="true" className="pointer-events-none absolute inset-0 backdrop-blur-[2px]" />

      <motion.div
        initial={reduced ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT_ONCE}
        transition={getTransition(reduced, 0.7)}
        className="relative z-10 max-w-sm text-center"
      >
        <h2 className="font-serif text-[clamp(2.35rem,4vw,4rem)] italic leading-[1.05] tracking-[-0.025em] text-ink">
          Projects
          <sup className="ml-1.5 align-super font-mono text-xs not-italic tracking-[0.02em] text-ink-secondary">
            {formatProjectCount(projects.length)}
          </sup>
        </h2>
        <div className="mt-3 h-5 overflow-hidden">
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={activeProject.slug}
              initial={reduced ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={getTransition(reduced, 0.28)}
              className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-secondary"
            >
              {paddedIndex} / {paddedTotal} — {activeProject.name}
            </motion.p>
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
