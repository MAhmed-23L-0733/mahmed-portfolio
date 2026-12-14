"use client";

import { useState, type MouseEvent, type ReactElement } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Top-left editorial monogram ("A") that expands on desktop hover/focus
 * to reveal stacked "Muhammad / Ahmed" and smoothly scrolls to #hero on click.
 */
export function MonogramMark(): ReactElement {
  const [isExpanded, setIsExpanded] = useState<boolean>(false);
  const prefersReducedMotion = useReducedMotion();

  const handleScrollTop = (event: MouseEvent<HTMLAnchorElement>): void => {
    event.preventDefault();
    const behavior: ScrollBehavior = prefersReducedMotion ? "auto" : "smooth";
    const hero = document.getElementById("hero");
    if (hero) {
      hero.scrollIntoView({ behavior });
      return;
    }
    window.scrollTo({ top: 0, behavior });
  };

  return (
    <a
      href="#hero"
      onClick={handleScrollTop}
      onMouseEnter={() => setIsExpanded(true)}
      onMouseLeave={() => setIsExpanded(false)}
      onFocus={() => setIsExpanded(true)}
      onBlur={() => setIsExpanded(false)}
      aria-label="Muhammad Ahmed — scroll to top"
      className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full px-2.5 text-ink transition-colors duration-200 hover:bg-surface-elevated/85 hover:backdrop-blur-md focus-visible:bg-surface-elevated/85 focus-visible:backdrop-blur-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink/25"
    >
      <span className="font-sans text-[28px] leading-none font-bold tracking-tight">
        {portfolioData.identity.monogram}
      </span>

      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.span
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: "auto", opacity: 1 }}
            exit={{ width: 0, opacity: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.32,
              ease: EDITORIAL_EASE,
            }}
            className="hidden items-center overflow-hidden whitespace-nowrap md:inline-flex"
          >
            <span className="ml-2.5 flex flex-col border-l border-hairline pl-2.5 text-left">
              <span className="font-sans text-[11px] leading-[1.15] font-medium tracking-[0.02em] text-ink-secondary">
                {portfolioData.identity.firstName}
              </span>
              <span className="font-serif text-[16px] leading-[1.05] font-normal italic text-ink">
                {portfolioData.identity.lastName}
              </span>
            </span>
          </motion.span>
        )}
      </AnimatePresence>
    </a>
  );
}
