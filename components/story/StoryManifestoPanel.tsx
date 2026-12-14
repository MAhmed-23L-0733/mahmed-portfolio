"use client";

import type { MotionValue } from "framer-motion";
import type { ReactElement } from "react";
import { buildManifestoLines } from "@/components/story/manifestoLines";
import { ManifestoWord } from "@/components/story/ManifestoWord";
import { portfolioData } from "@/data/portfolio";
import { cn } from "@/lib/utils";

export interface StoryManifestoPanelProps {
  progress: MotionValue<number> | null;
  isDesktop: boolean;
  reducedMotion: boolean;
}

const { indexedLines: MANIFESTO_LINES, totalWords: TOTAL_MANIFESTO_WORDS } =
  buildManifestoLines(portfolioData.story.manifestoLines);

/**
 * Spread 2: Giant kinetic scroll-lit manifesto illuminating word-by-word
 * across scroll progress [0.28, 0.68] on desktop.
 */
export function StoryManifestoPanel({
  progress,
  isDesktop,
  reducedMotion,
}: StoryManifestoPanelProps): ReactElement {
  const isLitStatic = !isDesktop || reducedMotion;

  return (
    <article
      className={cn(
        "flex flex-col justify-between bg-canvas/65 backdrop-blur-[1px]",
        isDesktop
          ? "h-full w-screen shrink-0 border-r border-hairline px-10 pt-24 pb-24 xl:px-16 xl:pt-28 xl:pb-28"
          : "w-full gap-10 border-b border-hairline px-6 py-16 sm:px-10"
      )}
    >
      <div className="flex items-center justify-between font-mono text-xs tracking-[0.02em]">
        <span className="text-ink-muted">02 / MANIFESTO</span>
        <span className="text-accent-mark">**</span>
      </div>

      <h2
        className={cn(
          "my-auto font-normal",
          isDesktop
            ? "max-w-5xl text-[clamp(2.25rem,4.5vw,4.5rem)] leading-[1.06] tracking-[-0.025em]"
            : "text-[clamp(1.65rem,7vw,2.25rem)] leading-[1.12] tracking-[-0.025em]"
        )}
      >
        {MANIFESTO_LINES.map((line) => (
          <span key={line.lineKey} className="flex flex-wrap gap-x-[0.28em]">
            {line.words.map((item) => (
              <ManifestoWord
                key={item.key}
                word={item.word}
                index={item.index}
                totalWords={TOTAL_MANIFESTO_WORDS}
                progress={progress}
                isItalic={line.isItalic}
                isLitStatic={isLitStatic}
              />
            ))}
          </span>
        ))}
      </h2>

      <div className="flex items-center justify-between border-t border-hairline pt-4 font-mono text-xs tracking-[0.02em] text-ink-muted">
        <span>SYSTEMS ARCHITECTURE</span>
        <span>FAST · SCALABLE · SEAMLESS</span>
      </div>
    </article>
  );
}
