"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactElement } from "react";
import { CredentialsOrbCanvas } from "@/components/story/CredentialsOrbCanvas";
import { StoryCredentialsRight } from "@/components/story/StoryCredentialsRight";
import { portfolioData } from "@/data/portfolio";
import { VIEWPORT_ONCE, getTransition } from "@/lib/motion";
import { cn } from "@/lib/utils";

export interface StoryCredentialsPanelProps {
  isDesktop: boolean;
}

/**
 * Spread 3: Asymmetric editorial grid displaying all four technical skill
 * categories alongside education and verified AWS Cloud credential over 3D orbs.
 */
export function StoryCredentialsPanel({
  isDesktop,
}: StoryCredentialsPanelProps): ReactElement {
  const { skillCategories } = portfolioData.story;
  const reduced = useReducedMotion();

  return (
    <article
      className={cn(
        "relative flex flex-col justify-between overflow-hidden bg-canvas",
        isDesktop
          ? "h-full w-screen shrink-0 px-10 pt-24 pb-24 xl:px-14 xl:pt-28 xl:pb-28"
          : "w-full gap-10 px-6 py-16 sm:px-10"
      )}
    >
      <CredentialsOrbCanvas />

      <div className="relative z-10 flex items-center justify-between font-mono text-xs tracking-[0.02em]">
        <span className="text-ink-secondary">
          03 / CAPABILITIES &amp; CREDENTIALS
        </span>
        <span className="text-accent-mark">**</span>
      </div>

      <div className="relative z-10 my-auto grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-0">
        <div className="min-w-0 lg:col-span-7 lg:border-r lg:border-hairline lg:pr-10">
          <p className="mb-4 font-mono text-xs tracking-[0.02em] text-ink-secondary">
            TECHNICAL STACK
          </p>
          <div className="divide-y divide-hairline border-t border-b border-hairline">
            {skillCategories.map((category, index) => (
              <motion.div
                key={category.title}
                initial={reduced ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={getTransition(reduced, 0.58, index * 0.07)}
                className="grid grid-cols-1 items-baseline gap-2 py-4 sm:grid-cols-12 sm:gap-4"
              >
                <span className="font-mono text-xs uppercase tracking-[0.02em] text-ink-secondary sm:col-span-5">
                  {`0${index + 1} / ${category.title}`}
                </span>
                <span className="text-sm font-medium leading-relaxed text-ink sm:col-span-7 md:text-[15px]">
                  {category.skills.join(" · ")}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="min-w-0 lg:col-span-5 lg:pl-10">
          <StoryCredentialsRight />
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between border-t border-hairline pt-4 font-mono text-xs tracking-[0.02em] text-ink-secondary">
        <span>PRODUCTION READY</span>
        <span>AWS · NEXT.JS · TYPESCRIPT</span>
      </div>
    </article>
  );
}
