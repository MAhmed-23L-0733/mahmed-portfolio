"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactElement } from "react";
import { StoryCraftVisual } from "@/components/story/StoryCraftVisual";
import { StoryExperienceBlock } from "@/components/story/StoryExperienceBlock";
import { portfolioData } from "@/data/portfolio";
import { VIEWPORT_ONCE, getTransition } from "@/lib/motion";
import { cn } from "@/lib/utils";

export interface StoryEthosPanelProps {
  isDesktop: boolean;
}

/**
 * Spread 1: Engineering ethos editorial lead paired with Xavinex experience
 * and an organic liquid-masked Xavinex visual showcase.
 */
export function StoryEthosPanel({
  isDesktop,
}: StoryEthosPanelProps): ReactElement {
  const { story } = portfolioData;
  const exp = story.experience[0];
  const reduced = useReducedMotion();

  return (
    <article
      className={cn(
        isDesktop
          ? "grid h-full w-screen shrink-0 grid-cols-12 border-r border-hairline"
          : "flex w-full flex-col"
      )}
    >
      <div
        className={cn(
          "flex min-w-0 flex-col justify-between bg-surface/92 backdrop-blur-[2px]",
          isDesktop
            ? "col-span-6 border-r border-hairline px-10 pt-24 pb-24 xl:px-14 xl:pt-28 xl:pb-28"
            : "gap-8 border-b border-hairline px-6 py-14 sm:px-10"
        )}
      >
        <div className="flex items-center justify-between font-mono text-xs tracking-[0.02em]">
          <span className="text-ink-muted">01 / ETHOS</span>
          <span className="text-accent-mark">**</span>
        </div>

        <motion.div
          initial={reduced ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={getTransition(reduced, 0.75)}
          className="space-y-5"
        >
          <p className="font-serif text-xl italic text-ink-muted xl:text-2xl">
            {story.eyebrow}
          </p>
          <h2 className="max-w-xl text-[clamp(1.75rem,3vw,3rem)] leading-[1.16] font-normal tracking-[-0.025em] text-ink">
            {story.ethosLeadPrefix}
            <span className="font-serif italic">{story.ethosItalicOne}</span>
            {story.ethosMiddle}
            <span className="font-serif italic">{story.ethosItalicTwo}</span>
          </h2>
        </motion.div>

        <div className="flex items-center justify-between border-t border-hairline pt-4 font-mono text-xs tracking-[0.02em] text-ink-muted">
          <span>FULL STACK SYSTEMS</span>
          <span>LAHORE · PK</span>
        </div>
      </div>

      <div
        className={cn(
          "flex min-w-0 flex-col justify-between gap-6 bg-canvas/70 backdrop-blur-[2px]",
          isDesktop
            ? "col-span-6 px-10 pt-24 pb-24 xl:px-14 xl:pt-28 xl:pb-28"
            : "border-b border-hairline px-6 py-14 sm:px-10"
        )}
      >
        {exp ? <StoryExperienceBlock experience={exp} /> : null}
        <div className="flex justify-start">
          <StoryCraftVisual />
        </div>
      </div>
    </article>
  );
}
