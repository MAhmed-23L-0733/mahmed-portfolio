"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Lock } from "lucide-react";
import type { ReactElement } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { getTransition } from "@/lib/motion";
import { cn } from "@/lib/utils";
import type { PortfolioProject } from "@/types/portfolio";

export interface ProjectRowItemProps {
  project: PortfolioProject;
  isActive: boolean;
  onOpenCaseStudy: () => void;
}

/**
 * Scroll-driven editorial project row with smooth expand/collapse transitions.
 */
export function ProjectRowItem({
  project,
  isActive,
  onOpenCaseStudy,
}: ProjectRowItemProps): ReactElement {
  const reduced = useReducedMotion();

  return (
    <article
      aria-current={isActive ? "step" : undefined}
      className={cn(
        "border-b border-hairline py-7 transition-opacity duration-500 md:py-8",
        isActive ? "opacity-100" : "opacity-35"
      )}
    >
      <div className="flex items-start gap-2.5">
        <span className="mt-1.5 shrink-0 font-mono text-xs text-accent-mark">
          **
        </span>
        <div className="min-w-0 flex-1 space-y-2.5">
          <h3
            className={cn(
              "text-xl leading-snug tracking-tight transition-colors duration-300 md:text-2xl",
              isActive ? "text-ink" : "text-ink-muted"
            )}
          >
            <span className="font-medium">{project.name}</span> —{" "}
            <span className="font-normal">{project.tagline}</span>
          </h3>

          <AnimatePresence initial={false}>
            {isActive && (
              <motion.div
                key="details"
                initial={reduced ? false : { opacity: 0, height: 0, y: 8 }}
                animate={{ opacity: 1, height: "auto", y: 0 }}
                exit={reduced ? { opacity: 0 } : { opacity: 0, height: 0, y: -6 }}
                transition={getTransition(reduced, 0.38)}
                className="overflow-hidden"
              >
                <div className="space-y-4 pt-1">
                  <p className="text-sm leading-relaxed text-ink-secondary">
                    {project.summary}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.slice(0, 4).map((tech) => (
                      <Badge key={tech} variant="hairline">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <Button variant="primary" size="sm" onClick={onOpenCaseStudy}>
                      View Case Study
                    </Button>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-1 rounded-full px-3 font-mono text-xs text-ink transition-colors hover:text-accent-mark md:min-h-0 md:h-9"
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
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </article>
  );
}
