"use client";

import type { ReactElement } from "react";
import { DesktopHorizontalTrack } from "@/components/story/DesktopHorizontalTrack";
import { StoryBackdropCanvas } from "@/components/story/StoryBackdropCanvas";
import { StoryCredentialsPanel } from "@/components/story/StoryCredentialsPanel";
import { StoryEthosPanel } from "@/components/story/StoryEthosPanel";
import { StoryManifestoPanel } from "@/components/story/StoryManifestoPanel";
import { useMediaQuery } from "@/hooks/useMediaQuery";

/**
 * Adaptive story section: renders a sticky horizontal 3-spread scroll track on
 * desktop (>= 1024px) and a crisp vertical stack on mobile/tablet (< 1024px).
 */
export function HorizontalStorySection(): ReactElement {
  const isDesktop = useMediaQuery("(min-width: 1024px)");

  if (isDesktop) {
    return <DesktopHorizontalTrack />;
  }

  return (
    <section
      id="about"
      aria-label="About M Ahmed"
      className="relative w-full overflow-x-clip bg-canvas text-ink"
    >
      <StoryBackdropCanvas />
      <div className="relative z-10 flex flex-col">
        <StoryEthosPanel isDesktop={false} />
        <StoryManifestoPanel
          progress={null}
          isDesktop={false}
          reducedMotion
        />
        <StoryCredentialsPanel isDesktop={false} />
      </div>
    </section>
  );
}
