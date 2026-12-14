"use client";

import type { ReactElement } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { ProjectMenuItem } from "./ProjectMenuItem";

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export interface ProjectsDropdownProps {
  isOpen: boolean;
  onSelectProject: (slug: string) => void;
  onClose: () => void;
}

/**
 * Floating editorial dropdown listing Hiyerr and XaviBoost from portfolioData.
 */
export function ProjectsDropdown({
  isOpen,
  onSelectProject,
  onClose,
}: ProjectsDropdownProps): ReactElement {
  const prefersReducedMotion = useReducedMotion();

  const handleSelect = (slug: string): void => {
    onSelectProject(slug);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id="desktop-projects-menu"
          role="menu"
          aria-label="Selected projects"
          initial={{ opacity: 0, y: -6, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -6, scale: 0.98 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.22,
            ease: EDITORIAL_EASE,
          }}
          className="shadow-ink/[0.05] absolute top-full right-0 mt-3 w-80 max-w-[calc(100vw-2.5rem)] rounded-2xl border border-hairline bg-surface-elevated/95 p-2 shadow-lg backdrop-blur-xl"
        >
          <div className="mb-1 flex items-center justify-between border-b border-hairline px-2.5 pt-1 pb-2">
            <span className="font-serif text-sm italic text-ink-secondary">
              Selected projects
            </span>
            <span className="font-mono text-[11px] text-ink-muted">
              (0{portfolioData.projects.length})
            </span>
          </div>
          <div className="flex flex-col gap-1">
            {portfolioData.projects.map((project, index) => (
              <ProjectMenuItem
                key={project.slug}
                project={project}
                index={index}
                onSelect={handleSelect}
              />
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
