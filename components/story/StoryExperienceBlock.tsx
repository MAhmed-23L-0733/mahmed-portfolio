"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactElement } from "react";
import { VIEWPORT_ONCE, getTransition } from "@/lib/motion";
import type { ExperienceItem } from "@/types/portfolio";

export interface StoryExperienceBlockProps {
  experience: ExperienceItem;
}

/**
 * Editorial experience block for Spread 1 (Web Development Intern — Xavinex).
 */
export function StoryExperienceBlock({
  experience,
}: StoryExperienceBlockProps): ReactElement {
  const reduced = useReducedMotion();

  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={getTransition(reduced, 0.7, 0.08)}
      className="space-y-3"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs tracking-[0.02em]">
        <span className="text-ink-muted">EXPERIENCE</span>
        <span className="text-ink-secondary">
          {experience.period} · {experience.location}
        </span>
      </div>
      <h3 className="text-lg font-medium tracking-[-0.015em] text-ink xl:text-xl">
        {experience.role} — {experience.company}
      </h3>
      <p className="max-w-lg text-sm leading-relaxed text-ink-secondary">
        {experience.summary}
      </p>
      <ul className="space-y-1.5 border-t border-hairline pt-3">
        {experience.highlights.map((item, idx) => (
          <motion.li
            key={item}
            initial={reduced ? false : { opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={getTransition(reduced, 0.55, 0.14 + idx * 0.08)}
            className="flex items-baseline gap-2.5 text-xs leading-relaxed text-ink-secondary xl:text-sm"
          >
            <span aria-hidden="true" className="font-mono text-accent-mark">
              *
            </span>
            <span>{item}</span>
          </motion.li>
        ))}
      </ul>
    </motion.div>
  );
}
