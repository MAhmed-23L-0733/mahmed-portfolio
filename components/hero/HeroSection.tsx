"use client";

import { useRef, type ReactElement } from "react";
import { portfolioData } from "@/data/portfolio";
import { HeroBioBlock } from "./HeroBioBlock";
import { HeroMobileBanner } from "./HeroMobileBanner";
import { HeroPortrait } from "./HeroPortrait";
import { HeroSplitStatement } from "./HeroSplitStatement";
import { MetaballCanvas } from "./MetaballCanvas";

export interface HeroSectionProps {
  onExploreWork: () => void;
}

export function HeroSection({ onExploreWork }: HeroSectionProps): ReactElement {
  const { hero, identity, story } = portfolioData;
  const portraitMaskCanvasRef = useRef<HTMLCanvasElement | null>(null);

  return (
    <section
      id="hero"
      aria-label="Introduction"
      className="relative isolate flex min-h-dvh w-full items-stretch overflow-hidden bg-canvas px-5 pt-20 pb-0 sm:px-8 md:px-12 md:pt-24"
    >
      <MetaballCanvas
        overlayCanvasRef={portraitMaskCanvasRef}
        overlayBwSrc={identity.portraitCutoutBw}
      />

      <div className="relative mx-auto flex w-full max-w-[1600px] min-w-0 flex-col justify-end md:justify-between">
        <div className="relative z-10 lg:hidden">
          <HeroMobileBanner
            leftWords={hero.leftWords}
            rightWords={hero.rightWords}
          />
        </div>

        <div className="grid flex-1 grid-cols-1 items-stretch gap-4 lg:grid-cols-[auto_minmax(0,1fr)_auto] lg:gap-6 xl:gap-10">
          <HeroSplitStatement words={hero.leftWords} align="left" />

          <div className="relative z-10 flex min-w-0 flex-1 flex-col items-center justify-end gap-4 md:flex-row md:items-stretch md:justify-center md:gap-4 lg:gap-6 xl:gap-10">
            <div className="self-center py-4 text-center md:py-16 md:text-left">
              <HeroBioBlock
                leadPrefix={hero.leadPrefix}
                leadItalicRole={hero.leadItalicRole}
                leadSuffix={hero.leadSuffix}
                secondarySummary={hero.secondarySummary}
                certificationUrl={story.certification.credentialUrl}
                onExploreWork={onExploreWork}
              />
            </div>

            <HeroPortrait
              src={identity.portraitCutout}
              alt={`${identity.fullName} studio portrait`}
              maskCanvasRef={portraitMaskCanvasRef}
            />
          </div>

          <HeroSplitStatement
            words={hero.rightWords}
            align="right"
            italicLast
          />
        </div>
      </div>
    </section>
  );
}
