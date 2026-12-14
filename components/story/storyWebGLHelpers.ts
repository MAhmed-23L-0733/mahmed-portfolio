import {
  STORY_DARK_PALETTE,
  STORY_LIGHT_PALETTE,
  type StoryShaderPalette,
} from "@/components/story/storyShaderSource";
import type { ThemeMode } from "@/types/portfolio";

export interface PointerTrack {
  nx: number;
  ny: number;
  sx: number;
  sy: number;
}

/**
 * Returns the light or dark story metaball palette.
 */
export function getStoryPalette(theme: ThemeMode): StoryShaderPalette {
  return theme === "dark" ? STORY_DARK_PALETTE : STORY_LIGHT_PALETTE;
}

/**
 * Synchronizes canvas drawing-buffer dimensions with CSS layout size (DPR <= 2).
 */
export function syncStoryCanvasSize(canvas: HTMLCanvasElement): void {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.max(1, Math.floor((canvas.clientWidth || 1280) * dpr));
  const h = Math.max(1, Math.floor((canvas.clientHeight || 720) * dpr));
  if (canvas.width !== w || canvas.height !== h) {
    canvas.width = w;
    canvas.height = h;
  }
}

/**
 * Updates normalized target pointer coordinates relative to the canvas bounds.
 */
export function updateStoryPointer(
  canvas: HTMLCanvasElement,
  event: MouseEvent,
  pointer: PointerTrack
): void {
  const rect = canvas.getBoundingClientRect();
  if (rect.width > 0 && rect.height > 0) {
    pointer.nx = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
    pointer.ny = Math.max(0, Math.min(1, 1 - (event.clientY - rect.top) / rect.height));
  }
}
