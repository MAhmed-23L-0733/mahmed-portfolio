import type { MutableRefObject } from "react";
import { lerpPalette } from "@/components/story/storyShaderSource";
import {
  getStoryPalette,
  syncStoryCanvasSize,
  updateStoryPointer,
  type PointerTrack,
} from "@/components/story/storyWebGLHelpers";
import { initStoryWebGL } from "@/components/story/storyWebGLProgram";
import {
  disposeStoryWebGL,
  drawStoryFrame,
} from "@/components/story/storyWebGLRenderer";
import type { ThemeMode } from "@/types/portfolio";

/**
 * Mounts the WebGL backdrop loop, observers, and pointer tracking; returns cleanup.
 */
export function mountStoryWebGL(
  canvas: HTMLCanvasElement,
  themeRef: MutableRefObject<ThemeMode>,
  redrawRef: MutableRefObject<(() => void) | null>
): () => void {
  const res = initStoryWebGL(canvas);
  if (!res) {
    canvas.style.display = "none";
    return (): void => {};
  }
  const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  let palette = getStoryPalette(themeRef.current);
  const ptr: PointerTrack = { nx: 0.5, ny: 0.5, sx: 0.5, sy: 0.5 };
  let rafId = 0;
  let lastTime = 0;
  let isVisible = true;

  const drawStatic = (): void => {
    syncStoryCanvasSize(canvas);
    palette = getStoryPalette(themeRef.current);
    drawStoryFrame(res, 1.2, canvas.width, canvas.height, canvas.width * 0.5, canvas.height * 0.5, palette);
  };
  const tick = (nowMs: number): void => {
    if (!isVisible || document.hidden || reducedQuery.matches) {
      rafId = 0;
      return;
    }
    const dt = lastTime > 0 ? Math.min(0.1, (nowMs - lastTime) * 0.001) : 0.016;
    lastTime = nowMs;
    palette = lerpPalette(palette, getStoryPalette(themeRef.current), 1 - Math.exp(-dt * 7.5));
    ptr.sx += (ptr.nx - ptr.sx) * 0.05;
    ptr.sy += (ptr.ny - ptr.sy) * 0.05;
    drawStoryFrame(res, nowMs * 0.001, canvas.width, canvas.height, ptr.sx * canvas.width, ptr.sy * canvas.height, palette);
    rafId = window.requestAnimationFrame(tick);
  };
  const stop = (): void => {
    if (rafId) { window.cancelAnimationFrame(rafId); rafId = 0; }
  };
  const start = (): void => {
    if (reducedQuery.matches) return drawStatic();
    if (!rafId && isVisible && !document.hidden) { lastTime = 0; rafId = window.requestAnimationFrame(tick); }
  };
  const onMouse = (e: MouseEvent): void => updateStoryPointer(canvas, e, ptr);
  const onVis = (): void => (document.hidden ? stop() : start());
  const onMotion = (): void => {
    redrawRef.current = reducedQuery.matches ? drawStatic : null;
    if (reducedQuery.matches) stop();
    start();
  };
  const ro = new ResizeObserver(() => { syncStoryCanvasSize(canvas); if (reducedQuery.matches) drawStatic(); });
  const io = new IntersectionObserver((entries) => {
    isVisible = entries[0]?.isIntersecting ?? true;
    if (isVisible) start(); else stop();
  });

  redrawRef.current = reducedQuery.matches ? drawStatic : null;
  syncStoryCanvasSize(canvas);
  ro.observe(canvas);
  io.observe(canvas);
  window.addEventListener("mousemove", onMouse, { passive: true });
  document.addEventListener("visibilitychange", onVis);
  reducedQuery.addEventListener("change", onMotion);
  start();

  return (): void => {
    redrawRef.current = null;
    stop();
    ro.disconnect();
    io.disconnect();
    window.removeEventListener("mousemove", onMouse);
    document.removeEventListener("visibilitychange", onVis);
    reducedQuery.removeEventListener("change", onMotion);
    disposeStoryWebGL(res);
  };
}
