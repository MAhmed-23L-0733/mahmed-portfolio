"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, BadgeCheck } from "lucide-react";
import type { ReactElement } from "react";
import { portfolioData } from "@/data/portfolio";
import { VIEWPORT_ONCE, getTransition } from "@/lib/motion";

/**
 * Right column of Spread 3: Education timeline (FAST-NUCES & FCCU)
 * paired with the verified AWS Academy Credly credential link.
 */
export function StoryCredentialsRight(): ReactElement {
  const { education, certification } = portfolioData.story;
  const reduced = useReducedMotion();

  return (
    <div className="flex flex-col justify-between gap-8">
      <div className="space-y-5">
        <p className="font-mono text-xs tracking-[0.02em] text-ink-secondary">
          EDUCATION
        </p>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
          {education.map((item, idx) => (
            <motion.div
              key={item.institution}
              initial={reduced ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={getTransition(reduced, 0.58, 0.1 + idx * 0.09)}
              className="space-y-1 border-l border-hairline pl-4"
            >
              <p className="font-mono text-xs tracking-[0.02em] text-ink-secondary">
                {item.period}
              </p>
              <h3 className="text-base font-medium tracking-[-0.01em] text-ink">
                {item.institution}
              </h3>
              <p className="text-sm leading-snug text-ink-secondary">
                {item.degree}
              </p>
              <p className="font-mono text-xs text-ink-secondary">
                {item.status}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      <motion.a
        href={certification.credentialUrl}
        target="_blank"
        rel="noopener noreferrer"
        initial={reduced ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT_ONCE}
        transition={getTransition(reduced, 0.62, 0.24)}
        className="group flex min-h-[44px] min-w-[44px] items-center justify-between gap-4 rounded-xl border border-hairline bg-surface/85 p-4 backdrop-blur-md transition-colors hover:border-ink/40"
      >
        <div className="flex min-w-0 items-center gap-3.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-hairline bg-canvas">
            <BadgeCheck className="h-4 w-4 text-ink" aria-hidden="true" />
          </div>
          <div className="min-w-0 space-y-0.5">
            <p className="font-mono text-[11px] tracking-[0.02em] text-ink-secondary">
              VERIFIED CREDLY CREDENTIAL
            </p>
            <p className="truncate text-sm font-medium text-ink">
              {certification.title}
            </p>
            <p className="truncate text-xs text-ink-secondary">
              {certification.issuer}
            </p>
          </div>
        </div>
        <ArrowUpRight
          className="h-4 w-4 shrink-0 text-ink-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink"
          aria-hidden="true"
        />
      </motion.a>
    </div>
  );
}
