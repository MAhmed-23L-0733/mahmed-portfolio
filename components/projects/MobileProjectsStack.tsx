"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Lock } from "lucide-react";
import type { ReactElement } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { VIEWPORT_ONCE, getTransition } from "@/lib/motion";
import type { PortfolioProject, ThemeMode } from "@/types/portfolio";
import { ProjectPreviewFrame } from "./ProjectPreviewFrame";
import { buildAmbientGradientStyle, formatProjectCount } from "./projectStyles";

export interface MobileProjectsStackProps {
  projects: PortfolioProject[];
  theme: ThemeMode;
  onOpenCaseStudy: (index: number) => void;
}

/**
 * Mobile/tablet (< 1024px) sequential stack rendering each project one by one.
 */
export function MobileProjectsStack({
  projects,
  theme,
  onOpenCaseStudy,
}: MobileProjectsStackProps): ReactElement {
  const reduced = useReducedMotion();

  return (
    <section id="projects" aria-label="Projects" className="border-t border-hairline bg-surface">
      <div className="border-b border-hairline bg-canvas px-6 py-12 text-center">
        <h2 className="font-serif text-4xl italic leading-tight tracking-[-0.025em] text-ink">
          Projects
          <sup className="ml-1.5 align-super font-mono text-xs not-italic text-ink-secondary">
            {formatProjectCount(projects.length)}
          </sup>
        </h2>
      </div>

      <div className="divide-y divide-hairline">
        {projects.map((project, index) => (
          <motion.article
            key={project.slug}
            id={`project-${project.slug}`}
            initial={reduced ? false : { opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={getTransition(reduced, 0.65, index * 0.08)}
            className="space-y-6 px-5 py-12 sm:px-8"
          >
            <div style={buildAmbientGradientStyle(project, theme)} className="rounded-2xl border border-hairline p-4 sm:p-6">
              <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-secondary">
                {String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")} — {project.name}
              </p>
              <ProjectPreviewFrame
                project={project}
                screenshotIndex={0}
                onSelectScreenshot={() => onOpenCaseStudy(index)}
                onOpenCaseStudy={() => onOpenCaseStudy(index)}
              />
            </div>

            <div className="space-y-3">
              <h3 className="text-2xl leading-snug tracking-tight text-ink">
                <span className="font-medium">{project.name}</span> — <span className="font-normal">{project.tagline}</span>
              </h3>
              <p className="text-sm leading-relaxed text-ink-secondary">{project.summary}</p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {project.techStack.slice(0, 4).map((tech) => (
                  <Badge key={tech} variant="hairline">{tech}</Badge>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Button variant="primary" size="sm" onClick={() => onOpenCaseStudy(index)}>
                  View Case Study
                </Button>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1 rounded-full px-3 font-mono text-xs text-ink transition-colors hover:text-accent-mark"
                >
                  Live Demo
                  <ArrowUpRight className="size-3.5" strokeWidth={1.5} />
                </a>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-ink-muted">
                  <Lock className="size-3" strokeWidth={1.5} />
                  {project.repoStatus} Repository
                </span>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
