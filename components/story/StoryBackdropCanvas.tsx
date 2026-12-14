"use client";

import { useRef, type ReactElement } from "react";
import { useStoryWebGL } from "@/components/story/useStoryWebGL";
import { useTheme } from "@/hooks/useTheme";

/**
 * Renders the pearlescent frosted liquid metaball canvas behind the story spreads,
 * with a soft CSS radial-gradient fallback when WebGL is unavailable.
 */
export function StoryBackdropCanvas(): ReactElement {
  const { theme } = useTheme();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useStoryWebGL(canvasRef, theme);

  const fallbackStyle =
    theme === "dark"
      ? {
          backgroundImage:
            "radial-gradient(circle at 24% 32%, rgba(38, 38, 46, 0.85), transparent 52%), radial-gradient(circle at 76% 68%, rgba(26, 26, 32, 0.9), transparent 56%)",
        }
      : {
          backgroundImage:
            "radial-gradient(circle at 24% 32%, rgba(235, 233, 227, 0.85), transparent 52%), radial-gradient(circle at 76% 68%, rgba(222, 219, 210, 0.78), transparent 56%)",
        };

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-canvas"
    >
      <div className="absolute inset-0 transition-opacity duration-500" style={fallbackStyle} />
      <canvas ref={canvasRef} className="relative block h-full w-full" />
    </div>
  );
}
