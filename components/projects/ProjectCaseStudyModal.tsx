"use client";

import { ArrowUpRight, Lock } from "lucide-react";
import Image from "next/image";
import type { ReactElement } from "react";
import { Badge } from "@/components/ui/Badge";
import { Modal } from "@/components/ui/Modal";
import type { PortfolioProject } from "@/types/portfolio";
import { ProjectModalGallery } from "./ProjectModalGallery";

export interface ProjectCaseStudyModalProps {
  project: PortfolioProject;
  open: boolean;
  shotIndex: number;
  onSelectShot: (index: number) => void;
  onClose: () => void;
}

/**
 * Editorial case study modal with interactive gallery, highlights, and live demo link.
 */
export function ProjectCaseStudyModal({
  project,
  open,
  shotIndex,
  onSelectShot,
  onClose,
}: ProjectCaseStudyModalProps): ReactElement {
  return (
    <Modal open={open} onClose={onClose} title={`${project.name} — Case Study`} variant="center">
      <div className="space-y-6">
        <div className="flex flex-col gap-4 border-b border-hairline pb-5 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex min-w-0 items-start gap-3.5">
            <Image
              src={project.logo}
              alt={`${project.name} logo`}
              width={44}
              height={44}
              className="size-11 shrink-0 rounded-xl border border-hairline bg-surface object-cover"
            />
            <div className="min-w-0 space-y-1">
              <h3 className="font-serif text-3xl italic leading-tight text-ink">{project.name}</h3>
              <p className="text-sm text-ink-secondary">{project.tagline}</p>
              <p className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-ink-muted">
                <span>{project.role} · {project.year}</span>
                <span className="inline-flex items-center gap-1">
                  <Lock className="size-3" strokeWidth={1.5} />
                  {project.repoStatus} Repository
                </span>
              </p>
            </div>
          </div>

          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-full bg-ink px-5 text-xs font-medium text-canvas transition-opacity hover:opacity-85"
          >
            Open Live Demo
            <ArrowUpRight className="size-3.5" strokeWidth={1.75} />
          </a>
        </div>

        <ProjectModalGallery project={project} activeShotIndex={shotIndex} onSelectShot={onSelectShot} />

        <p className="text-sm leading-relaxed text-ink-secondary md:text-base">{project.summary}</p>

        <div className="grid gap-6 border-t border-hairline pt-6 md:grid-cols-3">
          <div className="space-y-3 md:col-span-2">
            <h4 className="font-mono text-xs uppercase tracking-wider text-ink-muted">
              Engineering Highlights
            </h4>
            <ul className="space-y-2.5">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-secondary">
                  <span className="mt-0.5 shrink-0 font-mono text-xs text-accent-mark">**</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="font-mono text-xs uppercase tracking-wider text-ink-muted">Tech Stack</h4>
            <div className="flex flex-wrap gap-1.5">
              {project.techStack.map((tech) => (
                <Badge key={tech} variant="surface">{tech}</Badge>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
}
