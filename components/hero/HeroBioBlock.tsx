"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactElement } from "react";
import { Button } from "@/components/ui/Button";
import { getTransition } from "@/lib/motion";

export interface HeroBioBlockProps {
  leadPrefix: string;
  leadItalicRole: string;
  leadSuffix: string;
  secondarySummary: string;
  certificationUrl: string;
  onExploreWork: () => void;
}

export function HeroBioBlock({
  leadPrefix,
  leadItalicRole,
  leadSuffix,
  secondarySummary,
  certificationUrl,
  onExploreWork,
}: HeroBioBlockProps): ReactElement {
  const reduced = useReducedMotion();

  return (
    <div className="min-w-0 max-w-sm space-y-4 sm:space-y-5">
      <motion.h1
        initial={reduced ? false : { opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={getTransition(reduced, 0.75, 0.2)}
        className="text-[clamp(1.2rem,1.85vw,1.75rem)] font-normal leading-[1.3] tracking-[-0.02em] text-ink"
      >
        {leadPrefix}
        <span className="font-serif italic font-normal text-[1.14em]">
          {leadItalicRole}
        </span>
        {leadSuffix}
      </motion.h1>

      <motion.div
        aria-hidden="true"
        initial={reduced ? false : { opacity: 0, scale: 0.75 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={getTransition(reduced, 0.5, 0.32)}
        className="font-mono text-xs tracking-[0.2em] text-accent-mark select-none"
      >
        **
      </motion.div>

      <motion.p
        initial={reduced ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={getTransition(reduced, 0.7, 0.38)}
        className="text-sm sm:text-[0.9375rem] leading-relaxed text-ink-secondary"
      >
        {secondarySummary}
      </motion.p>

      <motion.div
        initial={reduced ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={getTransition(reduced, 0.65, 0.46)}
        className="flex flex-wrap items-center justify-center md:justify-start gap-x-5 gap-y-2 pt-2"
      >
        <Button variant="pill" size="md" onClick={onExploreWork}>
          Explore work
        </Button>

        <a
          href={certificationUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center border-b border-hairline px-1 font-sans text-xs font-medium tracking-[0.01em] text-ink-secondary transition-colors duration-200 hover:border-accent-mark hover:text-ink"
        >
          AWS Cloud Certified ↗
        </a>
      </motion.div>
    </div>
  );
}
