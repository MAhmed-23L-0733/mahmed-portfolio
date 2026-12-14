"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useState, type ReactElement } from "react";
import { portfolioData } from "@/data/portfolio";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useTheme } from "@/hooks/useTheme";
import { DesktopScrollProjects } from "./DesktopScrollProjects";
import { MobileProjectsStack } from "./MobileProjectsStack";
import { scrollToRequestedProject } from "./projectStyles";

const ProjectCaseStudyModal = dynamic(
  () => import("./ProjectCaseStudyModal").then((mod) => mod.ProjectCaseStudyModal),
  { ssr: false }
);

export interface SelectedProjectsSectionProps {
  requestedProjectSlug: string | null;
  onConsumeRequestedProject: () => void;
}

/**
 * Scroll-driven sequential projects showcase (desktop sticky split-screen,
 * mobile stacked cards) with case-study detail modal.
 */
export function SelectedProjectsSection({
  requestedProjectSlug,
  onConsumeRequestedProject,
}: SelectedProjectsSectionProps): ReactElement {
  const { theme } = useTheme();
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const projects = portfolioData.projects;

  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [modalIndex, setModalIndex] = useState<number>(0);
  const [screenshotIndex, setScreenshotIndex] = useState<number>(0);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  useEffect(() => {
    if (!requestedProjectSlug) return;
    const idx = projects.findIndex((p) => p.slug === requestedProjectSlug);
    if (idx >= 0) scrollToRequestedProject(requestedProjectSlug, idx, isDesktop);
    onConsumeRequestedProject();
  }, [requestedProjectSlug, isDesktop, projects, onConsumeRequestedProject]);

  const handleActiveIndexChange = useCallback((nextIndex: number): void => {
    setActiveIndex(nextIndex);
    setScreenshotIndex(0);
  }, []);

  const handleOpenCaseStudy = useCallback((index: number): void => {
    setModalIndex(index);
    setScreenshotIndex(0);
    setIsModalOpen(true);
  }, []);

  const modalProject = projects[modalIndex] ?? projects[0];
  const safeShotIndex =
    screenshotIndex < modalProject.screenshots.length ? screenshotIndex : 0;

  return (
    <>
      {isDesktop ? (
        <DesktopScrollProjects
          projects={projects}
          activeIndex={activeIndex}
          screenshotIndex={screenshotIndex}
          theme={theme}
          onActiveIndexChange={handleActiveIndexChange}
          onSelectScreenshot={setScreenshotIndex}
          onOpenCaseStudy={handleOpenCaseStudy}
        />
      ) : (
        <MobileProjectsStack
          projects={projects}
          theme={theme}
          onOpenCaseStudy={handleOpenCaseStudy}
        />
      )}

      <ProjectCaseStudyModal
        project={modalProject}
        open={isModalOpen}
        shotIndex={safeShotIndex}
        onSelectShot={setScreenshotIndex}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}
