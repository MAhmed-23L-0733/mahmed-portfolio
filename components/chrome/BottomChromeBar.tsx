"use client";

import { Fragment, type MouseEvent, type ReactElement } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { useLahoreClock } from "@/hooks/useLahoreClock";
import { useFooterVisible, usePastHero } from "./usePastHero";

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Persistent bottom chrome bar displaying the live Lahore clock on the left and
 * a contextual scroll cue / social links cross-fade on the right.
 */
export function BottomChromeBar(): ReactElement {
  const { time, city } = useLahoreClock();
  const isPastHero = usePastHero();
  const isFooterVisible = useFooterVisible();
  const prefersReducedMotion = useReducedMotion();

  const handleScrollCue = (event: MouseEvent<HTMLAnchorElement>): void => {
    event.preventDefault();
    const target = document.getElementById("about");
    target?.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  const fadeTransition = {
    duration: prefersReducedMotion ? 0 : 0.28,
    ease: EDITORIAL_EASE,
  };

  return (
    <div
      aria-hidden={isFooterVisible}
      className={`pointer-events-none fixed inset-x-0 bottom-0 z-40 flex items-end justify-between px-4 pb-[max(1rem,env(safe-area-inset-bottom))] transition-opacity duration-300 md:px-10 md:pb-6 ${
        isFooterVisible ? "opacity-0" : "opacity-100"
      }`}
    >
      <div className="py-2.5 font-mono text-xs tracking-[0.02em] text-ink-muted tabular-nums select-none">
        {time} - {city}
      </div>

      <div className={isFooterVisible ? "pointer-events-none" : "pointer-events-auto"}>
        <AnimatePresence mode="wait" initial={false}>
          {!isPastHero ? (
            <motion.a
              key="scroll-cue"
              href="#about"
              onClick={handleScrollCue}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={fadeTransition}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-end font-serif text-base italic text-ink-secondary transition-colors duration-200 hover:text-ink md:text-lg"
            >
              scroll
            </motion.a>
          ) : (
            <motion.nav
              key="social-links"
              aria-label="Social links"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={fadeTransition}
              className="flex items-center gap-1.5 text-xs text-ink-secondary"
            >
              {portfolioData.socials.map((social, index) => (
                <Fragment key={social.label}>
                  {index > 0 && (
                    <span aria-hidden="true" className="text-accent-mark select-none">
                      *
                    </span>
                  )}
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className={`inline-flex min-h-[44px] items-center px-1.5 transition-colors duration-200 hover:text-ink ${
                      social.shortLabel === "in" ? "font-serif text-[15px] italic" : "font-sans text-xs tracking-[0.02em]"
                    }`}
                  >
                    {social.shortLabel}
                  </a>
                </Fragment>
              ))}
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
