"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactElement } from "react";
import { getTransition } from "@/lib/motion";

export interface HeroSplitStatementProps {
  words: readonly [string, string, string];
  align: "left" | "right";
  italicLast?: boolean;
}

export function HeroSplitStatement({
  words,
  align,
  italicLast = false,
}: HeroSplitStatementProps): ReactElement {
  const reduced = useReducedMotion();
  const alignmentClass =
    align === "right" ? "items-end text-right" : "items-start text-left";

  return (
    <div
      className={`pointer-events-none hidden lg:flex flex-col self-center pb-12 select-none text-[clamp(3.25rem,6.2vw,6.25rem)] leading-[0.95] tracking-[-0.035em] font-normal text-white mix-blend-difference ${alignmentClass}`}
    >
      {words.map((word, index) => {
        const isItalicWord = italicLast && index === words.length - 1;
        return (
          <span key={word} className="block overflow-hidden py-[0.06em]">
            <motion.span
              initial={reduced ? false : { y: "110%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              transition={getTransition(reduced, 0.78, 0.08 + index * 0.1)}
              className={
                isItalicWord
                  ? "block font-serif italic font-normal tracking-[-0.02em]"
                  : "block"
              }
            >
              {word}
            </motion.span>
          </span>
        );
      })}
    </div>
  );
}
