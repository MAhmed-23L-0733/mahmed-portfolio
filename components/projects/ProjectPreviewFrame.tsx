"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import type { ReactElement } from "react";
import type { PortfolioProject } from "@/types/portfolio";
import { formatDisplayUrl } from "./projectStyles";

export interface ProjectPreviewFrameProps {
  project: PortfolioProject;
  screenshotIndex: number;
  onSelectScreenshot: (index: number) => void;
  onOpenCaseStudy: () => void;
}

/**
 * Center-seam browser frame cycling through the active project's screenshots.
 */
export function ProjectPreviewFrame({
  project,
  screenshotIndex,
  onSelectScreenshot,
  onOpenCaseStudy,
}: ProjectPreviewFrameProps): ReactElement {
  const prefersReducedMotion = useReducedMotion();
  const activeShot = project.screenshots[screenshotIndex] ?? project.screenshots[0];
  const transition = { duration: prefersReducedMotion ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] as const };
  return (
    <div className="w-full">
      <div className="overflow-hidden rounded-2xl border border-hairline bg-surface-elevated shadow-2xl">
        <div className="flex items-center justify-between gap-2 border-b border-hairline bg-surface/85 px-3.5 py-2.5">
          <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
            <span className="size-2.5 rounded-full bg-hairline" />
            <span className="size-2.5 rounded-full bg-hairline" />
            <span className="size-2.5 rounded-full bg-hairline" />
          </div>
          <span className="min-w-0 truncate rounded-full border border-hairline bg-surface-elevated px-3 py-0.5 font-mono text-[11px] text-ink-muted">
            {formatDisplayUrl(project.liveUrl)}
          </span>
          <span className="shrink-0 font-mono text-[11px] text-ink-secondary">{activeShot.label}</span>
        </div>

        <button
          type="button"
          onClick={onOpenCaseStudy}
          aria-label={`Open ${project.name} case study`}
          className="group relative block aspect-video w-full cursor-pointer overflow-hidden bg-surface text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink/30"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={`${project.slug}-${activeShot.src}`}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 1.015 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
              transition={transition}
              className="absolute inset-0"
            >
              <Image src={activeShot.src} alt={activeShot.alt} fill sizes="(max-width: 1024px) 92vw, 460px" className="object-cover object-top" />
            </motion.div>
          </AnimatePresence>
          <span className="pointer-events-none absolute right-3 bottom-3 rounded-full bg-ink/80 px-3 py-1 font-mono text-[11px] text-canvas opacity-100 backdrop-blur-md transition-opacity duration-200 lg:opacity-0 lg:group-hover:opacity-100 lg:group-focus-visible:opacity-100">
            Case Study ↗
          </span>
        </button>
      </div>

      <div className="mt-2 flex items-center justify-between gap-3 px-1">
        <div role="tablist" aria-label={`${project.name} screenshots`} className="flex items-center">
          {project.screenshots.map((shot, idx) => (
            <button
              key={shot.src}
              type="button"
              role="tab"
              aria-selected={idx === screenshotIndex}
              aria-label={`Show ${shot.label} screenshot`}
              onClick={() => onSelectScreenshot(idx)}
              className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center md:min-h-[32px] md:min-w-[32px]"
            >
              <span
                className={`h-2 rounded-full transition-all duration-300 ${
                  idx === screenshotIndex ? "w-6 bg-ink" : "w-2 bg-ink-unlit hover:bg-ink-muted"
                }`}
              />
            </button>
          ))}
        </div>
        <span className="truncate font-mono text-[11px] text-ink-muted">
          {activeShot.label} ({screenshotIndex + 1}/{project.screenshots.length})
        </span>
      </div>
    </div>
  );
}
