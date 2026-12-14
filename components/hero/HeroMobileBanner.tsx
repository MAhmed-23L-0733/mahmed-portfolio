"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactElement } from "react";
import { getTransition } from "@/lib/motion";

export interface HeroMobileBannerProps {
  leftWords: readonly [string, string, string];
  rightWords: readonly [string, string, string];
}

export function HeroMobileBanner({
  leftWords,
  rightWords,
}: HeroMobileBannerProps): ReactElement {
  const reduced = useReducedMotion();

  return (
    <div
      aria-label="Code is the craft of scale"
      className="lg:hidden mx-auto mb-6 w-full max-w-md min-w-0 select-none text-[clamp(1.75rem,8.5vw,2.85rem)] leading-[0.98] tracking-[-0.035em] font-normal text-ink"
    >
      {leftWords.map((leftWord, index) => {
        const rightWord = rightWords[index];
        const isLast = index === rightWords.length - 1;
        return (
          <div key={`${leftWord}-${rightWord}`} className="overflow-hidden py-[0.04em]">
            <motion.div
              initial={reduced ? false : { y: "105%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              transition={getTransition(reduced, 0.72, 0.06 + index * 0.09)}
              className="flex items-baseline justify-between gap-4"
            >
              <span>{leftWord}</span>
              <span
                className={
                  isLast
                    ? "font-serif italic font-normal tracking-[-0.02em]"
                    : undefined
                }
              >
                {rightWord}
              </span>
            </motion.div>
          </div>
        );
      })}
    </div>
  );
}
