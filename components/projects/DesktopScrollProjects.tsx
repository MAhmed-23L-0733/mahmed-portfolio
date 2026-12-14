"use client";

import { useMotionValueEvent, useScroll } from "framer-motion";
import { useRef, type ReactElement } from "react";
import type { PortfolioProject, ThemeMode } from "@/types/portfolio";
import { ProjectAmbientBackdrop } from "./ProjectAmbientBackdrop";
import { ProjectListPanel } from "./ProjectListPanel";
import { ProjectPreviewFrame } from "./ProjectPreviewFrame";

export interface DesktopScrollProjectsProps {
  projects: PortfolioProject[];
  activeIndex: number;
  screenshotIndex: number;
  theme: ThemeMode;
  onActiveIndexChange: (index: number) => void;
  onSelectScreenshot: (index: number) => void;
  onOpenCaseStudy: (index: number) => void;
}

/**
 * Desktop (>= 1024px) sticky split-screen showcase that steps through each
 * project sequentially as the user scrolls vertically.
 */
export function DesktopScrollProjects({
  projects,
  activeIndex,
  screenshotIndex,
  theme,
  onActiveIndexChange,
  onSelectScreenshot,
  onOpenCaseStudy,
}: DesktopScrollProjectsProps): ReactElement {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    const next = Math.min(
      projects.length - 1,
      Math.max(0, Math.floor(progress * projects.length))
    );
    if (next !== activeIndex) {
      onActiveIndexChange(next);
    }
  });

  const activeProject = projects[activeIndex] ?? projects[0];
  const safeShotIndex =
    screenshotIndex < activeProject.screenshots.length ? screenshotIndex : 0;

  return (
    <section
      id="projects"
      ref={sectionRef}
      aria-label="Projects"
      className="relative h-[260vh] border-t border-hairline bg-surface"
    >
      <div className="sticky top-0 grid h-dvh grid-cols-2">
        <div className="relative z-20 h-dvh">
          <ProjectAmbientBackdrop
            projects={projects}
            activeIndex={activeIndex}
            theme={theme}
          />
          <div className="absolute top-1/2 right-0 z-20 w-[320px] translate-x-1/2 -translate-y-1/2 xl:w-[410px] 2xl:w-[460px]">
            <ProjectPreviewFrame
              project={activeProject}
              screenshotIndex={safeShotIndex}
              onSelectScreenshot={onSelectScreenshot}
              onOpenCaseStudy={() => onOpenCaseStudy(activeIndex)}
            />
          </div>
        </div>

        <ProjectListPanel
          projects={projects}
          activeIndex={activeIndex}
          onOpenCaseStudy={onOpenCaseStudy}
        />
      </div>
    </section>
  );
}
