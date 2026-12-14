"use client";

import type { ReactElement } from "react";
import type { PortfolioProject } from "@/types/portfolio";
import { ProjectRowItem } from "./ProjectRowItem";

export interface ProjectListPanelProps {
  projects: PortfolioProject[];
  activeIndex: number;
  onOpenCaseStudy: (index: number) => void;
}

/**
 * Right-half editorial column progressing sequentially through projects on scroll.
 */
export function ProjectListPanel({
  projects,
  activeIndex,
  onOpenCaseStudy,
}: ProjectListPanelProps): ReactElement {
  const paddedCurrent = String(activeIndex + 1).padStart(2, "0");
  const paddedTotal = String(projects.length).padStart(2, "0");

  return (
    <div className="flex w-full min-w-0 flex-col justify-center bg-surface px-5 py-8 sm:px-8 lg:py-20 lg:pr-10 lg:pl-48 xl:pr-16 xl:pl-60 2xl:pl-68">
      <div className="mx-auto w-full max-w-xl lg:mx-0">
        <div className="mb-4 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
          <span>Scroll to explore</span>
          <span>
            {paddedCurrent} / {paddedTotal}
          </span>
        </div>

        <div className="border-t border-hairline">
          {projects.map((project, index) => (
            <ProjectRowItem
              key={project.slug}
              project={project}
              isActive={index === activeIndex}
              onOpenCaseStudy={() => onOpenCaseStudy(index)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
