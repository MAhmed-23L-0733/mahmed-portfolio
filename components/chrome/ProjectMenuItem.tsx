"use client";

import Image from "next/image";
import type { ReactElement } from "react";
import { ArrowUpRight } from "lucide-react";
import type { PortfolioProject } from "@/types/portfolio";

export interface ProjectMenuItemProps {
  project: PortfolioProject;
  index: number;
  onSelect: (slug: string) => void;
}

/**
 * Shared project row rendered inside both the desktop dropdown and mobile drawer.
 */
export function ProjectMenuItem({
  project,
  index,
  onSelect,
}: ProjectMenuItemProps): ReactElement {
  return (
    <button
      type="button"
      role="menuitem"
      onClick={() => onSelect(project.slug)}
      className="group flex min-h-[44px] w-full cursor-pointer items-center gap-3 rounded-xl px-2.5 py-2 text-left transition-colors duration-200 hover:bg-surface focus-visible:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink/25"
    >
      <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg border border-hairline/70 bg-surface">
        <Image
          src={project.logo}
          alt={`${project.name} logo`}
          width={40}
          height={40}
          sizes="40px"
          className="h-full w-full object-cover"
        />
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-2">
          <span className="font-sans text-sm font-medium text-ink">
            {project.name}
          </span>
          <span className="font-mono text-[10px] text-ink-muted">
            0{index + 1}
          </span>
        </span>
        <span className="block truncate font-sans text-xs text-ink-muted">
          {project.tagline}
        </span>
      </span>
      <ArrowUpRight
        className="h-3.5 w-3.5 shrink-0 text-ink-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink"
        aria-hidden="true"
      />
    </button>
  );
}
