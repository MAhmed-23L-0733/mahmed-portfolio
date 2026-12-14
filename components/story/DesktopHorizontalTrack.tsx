"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useRef, type ReactElement } from "react";
import { StoryBackdropCanvas } from "@/components/story/StoryBackdropCanvas";
import { StoryCredentialsPanel } from "@/components/story/StoryCredentialsPanel";
import { StoryEthosPanel } from "@/components/story/StoryEthosPanel";
import { StoryManifestoPanel } from "@/components/story/StoryManifestoPanel";

/**
 * Desktop (>= 1024px) sticky horizontal scroll track spanning 440vh scroll
 * travel with gentle entry/exit dwell plateaus across 3 full-viewport spreads.
 */
export function DesktopHorizontalTrack(): ReactElement {
  const trackRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion() ?? false;

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 68,
    damping: 24,
    mass: 0.5,
    restDelta: 0.0005,
  });

  const activeProgress = prefersReducedMotion
    ? scrollYProgress
    : smoothProgress;
  const x = useTransform(
    activeProgress,
    [0, 0.08, 0.46, 0.54, 0.92, 1],
    ["0vw", "0vw", "-100vw", "-100vw", "-200vw", "-200vw"]
  );
  const progressScale = useTransform(activeProgress, [0.08, 0.92], [0, 1]);
  const barOpacity = useTransform(
    activeProgress,
    [0.04, 0.09, 0.91, 0.96],
    [0, 1, 1, 0]
  );

  return (
    <section
      id="about"
      ref={trackRef}
      aria-label="About M Ahmed"
      className="relative h-[440vh] w-full border-t border-hairline bg-canvas text-ink"
    >
      <div className="sticky top-0 h-dvh w-full overflow-hidden bg-canvas">
        <StoryBackdropCanvas />

        <motion.div
          style={{ x }}
          className="relative z-10 flex h-full w-[300vw] will-change-transform"
        >
          <StoryEthosPanel isDesktop />
          <StoryManifestoPanel
            progress={activeProgress}
            isDesktop
            reducedMotion={prefersReducedMotion}
          />
          <StoryCredentialsPanel isDesktop />
        </motion.div>

        <motion.div
          aria-hidden="true"
          style={{ opacity: barOpacity }}
          className="pointer-events-none absolute bottom-7 left-1/2 z-20 h-[1px] w-28 -translate-x-1/2 bg-hairline"
        >
          <motion.div
            style={{ scaleX: progressScale }}
            className="h-full origin-left bg-ink"
          />
        </motion.div>
      </div>
    </section>
  );
}
