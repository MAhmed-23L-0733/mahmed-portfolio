"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import type { ReactElement } from "react";
import { portfolioData } from "@/data/portfolio";
import { VIEWPORT_ONCE, getTransition } from "@/lib/motion";

/**
 * Top-bleeding centered studio portrait frame with a floating frosted "about me"
 * pill overlapping its bottom edge that smoothly scrolls to #about.
 */
export function FooterPortraitCard(): ReactElement {
  const prefersReducedMotion = useReducedMotion();
  const { identity } = portfolioData;

  const handleScrollToAbout = (): void => {
    const aboutSection = document.getElementById("about");
    aboutSection?.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <div className="flex w-full flex-col items-center">
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: -24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT_ONCE}
        transition={getTransition(prefersReducedMotion, 0.75)}
        className="relative aspect-[3/4] w-52 overflow-hidden rounded-b-2xl border-x border-b border-hairline bg-surface sm:w-60 md:w-72"
      >
        <Image
          src={identity.portraitStudio}
          alt={`Studio portrait of ${identity.fullName}`}
          fill
          sizes="(max-width: 640px) 208px, (max-width: 768px) 240px, 288px"
          className="object-cover object-top"
        />
      </motion.div>

      <motion.button
        type="button"
        onClick={handleScrollToAbout}
        initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.92 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={VIEWPORT_ONCE}
        transition={getTransition(prefersReducedMotion, 0.5, 0.2)}
        className="relative z-10 -mt-5 inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-[#0A0A0A]/85 px-5 font-sans text-[13px] font-medium tracking-[0.01em] text-[#FAFAFA] backdrop-blur-md transition-all duration-200 hover:bg-[#0A0A0A] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink/30 dark:border-hairline dark:bg-surface-elevated/90 dark:text-ink dark:hover:bg-surface-elevated"
      >
        <span
          aria-hidden="true"
          className="font-mono text-xs leading-none text-accent-mark"
        >
          ⋮
        </span>
        <span>about me</span>
      </motion.button>
    </div>
  );
}
