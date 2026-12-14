"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import type { ReactElement } from "react";
import type { PortfolioProject } from "@/types/portfolio";

export interface ProjectModalGalleryProps {
  project: PortfolioProject;
  activeShotIndex: number;
  onSelectShot: (index: number) => void;
}

/**
 * Interactive screenshot hero and thumbnail strip for the case study modal.
 */
export function ProjectModalGallery({
  project,
  activeShotIndex,
  onSelectShot,
}: ProjectModalGalleryProps): ReactElement {
  const prefersReducedMotion = useReducedMotion();
  const activeShot =
    project.screenshots[activeShotIndex] ?? project.screenshots[0];

  return (
    <div>
      <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-hairline bg-surface">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${project.slug}-modal-${activeShot.src}`}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.25 }}
            className="absolute inset-0"
          >
            <Image
              src={activeShot.src}
              alt={activeShot.alt}
              fill
              sizes="(max-width: 768px) 92vw, 800px"
              className="object-cover object-top"
            />
          </motion.div>
        </AnimatePresence>
        <span className="pointer-events-none absolute bottom-3 left-3 rounded-full bg-ink/80 px-3 py-1 font-mono text-[11px] text-canvas backdrop-blur-md">
          {activeShot.label}
        </span>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2.5 sm:grid-cols-5">
        {project.screenshots.map((shot, idx) => {
          const isSelected = idx === activeShotIndex;
          return (
            <button
              key={shot.src}
              type="button"
              onClick={() => onSelectShot(idx)}
              aria-label={`Preview ${shot.label}`}
              aria-pressed={isSelected}
              className={`flex min-h-[44px] cursor-pointer flex-col gap-1.5 rounded-lg p-1 text-left transition-all ${
                isSelected
                  ? "bg-surface ring-1 ring-ink"
                  : "opacity-70 hover:opacity-100"
              }`}
            >
              <span className="relative block aspect-video w-full overflow-hidden rounded-md border border-hairline bg-surface">
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  fill
                  sizes="(max-width: 640px) 30vw, 140px"
                  className="object-cover object-top"
                />
              </span>
              <span className="block truncate px-0.5 font-mono text-[10px] text-ink-secondary">
                {shot.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
