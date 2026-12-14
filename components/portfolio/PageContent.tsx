"use client";

import { useCallback, useState, type ReactElement } from "react";
import { EditorialChrome } from "@/components/chrome/EditorialChrome";
import { EditorialFooterSection } from "@/components/footer/EditorialFooterSection";
import { HeroSection } from "@/components/hero/HeroSection";
import { SelectedProjectsSection } from "@/components/projects/SelectedProjectsSection";
import { HorizontalStorySection } from "@/components/story/HorizontalStorySection";

export default function PageContent(): ReactElement {
  const [isContactOpen, setIsContactOpen] = useState<boolean>(false);
  const [requestedProjectSlug, setRequestedProjectSlug] = useState<string | null>(
    null
  );

  const handleExploreWork = useCallback((): void => {
    const el = document.getElementById("projects");
    el?.scrollIntoView({ behavior: "smooth" });
  }, []);

  const handleSelectProject = useCallback((slug: string): void => {
    setRequestedProjectSlug(slug);
    const el = document.getElementById("projects");
    el?.scrollIntoView({ behavior: "smooth" });
  }, []);

  const handleConsumeRequestedProject = useCallback((): void => {
    setRequestedProjectSlug(null);
  }, []);

  return (
    <div className="relative min-h-dvh bg-canvas text-ink">
      <EditorialChrome
        onOpenContact={() => setIsContactOpen(true)}
        onSelectProject={handleSelectProject}
      />
      <HeroSection onExploreWork={handleExploreWork} />
      <HorizontalStorySection />
      <SelectedProjectsSection
        requestedProjectSlug={requestedProjectSlug}
        onConsumeRequestedProject={handleConsumeRequestedProject}
      />
      <EditorialFooterSection
        isContactOpen={isContactOpen}
        onOpenContact={() => setIsContactOpen(true)}
        onCloseContact={() => setIsContactOpen(false)}
      />
    </div>
  );
}
