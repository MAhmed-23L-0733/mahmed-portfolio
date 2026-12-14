"use client";

import { useEffect, useRef, type RefObject } from "react";
import { mountStoryWebGL } from "@/components/story/storyWebGLController";
import type { ThemeMode } from "@/types/portfolio";

/**
 * Manages the WebGL2 pearlescent metaball loop, DPR scaling, theme lerping,
 * visibility pausing, and prefers-reduced-motion static rendering.
 */
export function useStoryWebGL(
  canvasRef: RefObject<HTMLCanvasElement | null>,
  theme: ThemeMode
): void {
  const themeRef = useRef<ThemeMode>(theme);
  const redrawRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    themeRef.current = theme;
    redrawRef.current?.();
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    return mountStoryWebGL(canvas, themeRef, redrawRef);
  }, [canvasRef]);
}
