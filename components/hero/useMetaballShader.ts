"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import type { ThemeMode } from "@/types/portfolio";
import {
  CURSOR_ORB_INDEX,
  ORB_COUNT,
  createOrbSimulation,
  getReducedMotionOrbArray,
  packOrbUniforms,
  stepOrbSimulation,
  type PointerSample,
} from "./metaballPhysics";
import {
  THEME_TRANSITION_MS,
  easeOutCubic,
  getTargetPalette,
  lerpPalette,
  type OrbPalette,
} from "./orbShader";
import {
  clearBwOverlapMask,
  drawBwOverlapMask,
  type PortraitOverlapMetrics,
} from "./portraitMaskSync";
import {
  disposeMetaballGl,
  initMetaballGl,
  uploadMetaballFrame,
} from "./webglHelpers";

export interface UseMetaballShaderOptions {
  overlayCanvasRef?: RefObject<HTMLCanvasElement | null>;
  overlayBwSrc?: string;
}

export interface UseMetaballShaderResult {
  canvasRef: RefObject<HTMLCanvasElement | null>;
  isFallback: boolean;
}

interface PaletteAnimState {
  from: OrbPalette;
  to: OrbPalette;
  current: OrbPalette;
  startTime: number;
  active: boolean;
}

export function useMetaballShader(
  theme: ThemeMode,
  options?: UseMetaballShaderOptions
): UseMetaballShaderResult {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isFallback, setIsFallback] = useState<boolean>(false);

  const initialThemeRef = useRef<ThemeMode>(theme);
  const overlayRefHolder = useRef<RefObject<HTMLCanvasElement | null> | undefined>(
    options?.overlayCanvasRef
  );
  const bwImageRef = useRef<HTMLImageElement | null>(null);

  const paletteAnimRef = useRef<PaletteAnimState>({
    from: getTargetPalette(theme),
    to: getTargetPalette(theme),
    current: getTargetPalette(theme),
    startTime: 0,
    active: false,
  });
  const drawStaticFrameRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    overlayRefHolder.current = options?.overlayCanvasRef;
  }, [options?.overlayCanvasRef]);

  useEffect(() => {
    const src = options?.overlayBwSrc;
    if (!src) {
      bwImageRef.current = null;
      return;
    }

    let cancelled = false;
    const img = new window.Image();
    img.decoding = "async";
    img.onload = () => {
      if (cancelled) return;
      bwImageRef.current = img;
      drawStaticFrameRef.current?.();
    };
    img.src = encodeURI(src);

    return () => {
      cancelled = true;
      img.onload = null;
    };
  }, [options?.overlayBwSrc]);

  useEffect(() => {
    const nextPalette = getTargetPalette(theme);
    const anim = paletteAnimRef.current;
    anim.from = anim.current;
    anim.to = nextPalette;
    anim.startTime = performance.now();
    anim.active = true;
    drawStaticFrameRef.current?.();
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resources = initMetaballGl(canvas);
    if (!resources) {
      queueMicrotask(() => setIsFallback(true));
      return;
    }

    const startPalette = getTargetPalette(initialThemeRef.current);
    paletteAnimRef.current = {
      from: startPalette,
      to: startPalette,
      current: startPalette,
      startTime: performance.now(),
      active: false,
    };

    const getAspect = (): number => {
      const w = Math.max(canvas.clientWidth || window.innerWidth, 1);
      const h = Math.max(canvas.clientHeight || window.innerHeight, 1);
      return w / h;
    };

    const simState = createOrbSimulation(getAspect());
    const sphereBuffer = new Float32Array(ORB_COUNT * 4);
    const pointer: PointerSample = { x: 0, y: 0, active: false };

    let rafId: number | null = null;
    let isInViewport = true;
    let isTabVisible = !document.hidden;
    let lastFrameTs: number | null = null;
    let contextLost = false;
    let cachedMetrics: PortraitOverlapMetrics | null = null;
    const mountTs = performance.now();

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let prefersReducedMotion = motionQuery.matches;

    const syncCachedMetrics = (): void => {
      const overlayCanvas = overlayRefHolder.current?.current;
      if (!overlayCanvas) {
        cachedMetrics = null;
        return;
      }
      const webglRect = canvas.getBoundingClientRect();
      const overlayRect = overlayCanvas.getBoundingClientRect();
      cachedMetrics = {
        offsetX: overlayRect.left - webglRect.left,
        offsetY: overlayRect.top - webglRect.top,
        webglWidth: webglRect.width,
        webglHeight: webglRect.height,
        overlayWidth: overlayRect.width,
        overlayHeight: overlayRect.height,
      };
    };

    const syncCanvasSize = (): void => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cssWidth = Math.max(canvas.clientWidth || window.innerWidth, 1);
      const cssHeight = Math.max(canvas.clientHeight || window.innerHeight, 1);
      const targetWidth = Math.round(cssWidth * dpr);
      const targetHeight = Math.round(cssHeight * dpr);

      if (canvas.width !== targetWidth || canvas.height !== targetHeight) {
        canvas.width = targetWidth;
        canvas.height = targetHeight;
      }
    };

    const syncOverlapOverlay = (): void => {
      const overlayCanvas = overlayRefHolder.current?.current;
      const bwImage = bwImageRef.current;
      if (!overlayCanvas || !bwImage) return;
      if (!cachedMetrics || performance.now() - mountTs < 1300) {
        syncCachedMetrics();
      }
      if (cachedMetrics) {
        drawBwOverlapMask(canvas, overlayCanvas, bwImage, cachedMetrics);
      }
    };

    const resolveCurrentPalette = (now: number, snap: boolean): OrbPalette => {
      const anim = paletteAnimRef.current;
      if (!anim.active) return anim.current;
      if (snap) {
        anim.current = anim.to;
        anim.active = false;
        return anim.current;
      }
      const raw = (now - anim.startTime) / THEME_TRANSITION_MS;
      if (raw >= 1) {
        anim.current = anim.to;
        anim.active = false;
      } else {
        anim.current = lerpPalette(anim.from, anim.to, easeOutCubic(raw));
      }
      return anim.current;
    };

    const drawStaticFrame = (): void => {
      if (contextLost) return;
      syncCanvasSize();
      const palette = resolveCurrentPalette(performance.now(), prefersReducedMotion);
      const spheres = prefersReducedMotion
        ? getReducedMotionOrbArray(getAspect())
        : packOrbUniforms(simState, sphereBuffer);
      uploadMetaballFrame(resources, canvas.width, canvas.height, spheres, palette);
      syncOverlapOverlay();
    };

    drawStaticFrameRef.current = drawStaticFrame;

    const stopLoop = (): void => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      lastFrameTs = null;
    };

    const tick = (now: number): void => {
      rafId = null;
      if (contextLost || prefersReducedMotion || !isInViewport || !isTabVisible) {
        return;
      }

      const dt = lastFrameTs !== null ? (now - lastFrameTs) / 1000 : 1 / 60;
      lastFrameTs = now;

      syncCanvasSize();
      const aspect = canvas.width / Math.max(canvas.height, 1);
      stepOrbSimulation(simState, dt, aspect, pointer);

      const palette = resolveCurrentPalette(now, false);
      const spheres = packOrbUniforms(simState, sphereBuffer);
      uploadMetaballFrame(resources, canvas.width, canvas.height, spheres, palette);
      syncOverlapOverlay();

      rafId = window.requestAnimationFrame(tick);
    };

    const updatePlayback = (): void => {
      if (contextLost) {
        stopLoop();
        return;
      }
      if (prefersReducedMotion) {
        stopLoop();
        drawStaticFrame();
        return;
      }
      if (isInViewport && isTabVisible) {
        if (rafId === null) {
          lastFrameTs = null;
          rafId = window.requestAnimationFrame(tick);
        }
      } else {
        stopLoop();
      }
    };

    const updatePointerFromClient = (clientX: number, clientY: number): void => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      const insideX = clientX >= rect.left && clientX <= rect.right;
      const insideY = clientY >= rect.top && clientY <= rect.bottom;
      if (!insideX || !insideY) {
        pointer.active = false;
        return;
      }

      const aspect = rect.width / rect.height;
      const nx = ((clientX - rect.left) / rect.width - 0.5) * aspect;
      const ny = 0.5 - (clientY - rect.top) / rect.height;

      if (!pointer.active) {
        const cursorOrb = simState.orbs[CURSOR_ORB_INDEX];
        cursorOrb.x = nx;
        cursorOrb.y = ny;
        simState.prevPointerX = nx;
        simState.prevPointerY = ny;
      }

      pointer.x = nx;
      pointer.y = ny;
      pointer.active = true;
    };

    const handlePointerMove = (event: PointerEvent): void => {
      if (event.pointerType === "touch") return;
      updatePointerFromClient(event.clientX, event.clientY);
    };

    const handleMouseMove = (event: MouseEvent): void => {
      updatePointerFromClient(event.clientX, event.clientY);
    };

    const handlePointerLeave = (): void => {
      pointer.active = false;
    };

    const handleVisibilityChange = (): void => {
      isTabVisible = !document.hidden;
      updatePlayback();
    };

    const handleMotionChange = (event: MediaQueryListEvent): void => {
      prefersReducedMotion = event.matches;
      updatePlayback();
    };

    const handleContextLost = (event: Event): void => {
      event.preventDefault();
      contextLost = true;
      stopLoop();
      const overlayCanvas = overlayRefHolder.current?.current;
      if (overlayCanvas) clearBwOverlapMask(overlayCanvas);
      setIsFallback(true);
    };

    const resizeObserver = new ResizeObserver(() => {
      syncCanvasSize();
      syncCachedMetrics();
      if (prefersReducedMotion || !isInViewport || !isTabVisible) {
        drawStaticFrame();
      }
    });
    resizeObserver.observe(canvas);
    const overlayEl = overlayRefHolder.current?.current;
    if (overlayEl) resizeObserver.observe(overlayEl);

    const handleWindowResize = (): void => {
      syncCachedMetrics();
    };

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isInViewport = entries[0]?.isIntersecting ?? true;
        updatePlayback();
      },
      { threshold: 0.01 }
    );
    intersectionObserver.observe(canvas);

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("resize", handleWindowResize, { passive: true });
    document.documentElement.addEventListener("mouseleave", handlePointerLeave);
    window.addEventListener("blur", handlePointerLeave);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    motionQuery.addEventListener("change", handleMotionChange);
    canvas.addEventListener("webglcontextlost", handleContextLost);

    syncCanvasSize();
    syncCachedMetrics();
    updatePlayback();

    return () => {
      stopLoop();
      drawStaticFrameRef.current = null;
      const overlayOnCleanup = overlayRefHolder.current?.current;
      if (overlayOnCleanup) clearBwOverlapMask(overlayOnCleanup);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleWindowResize);
      document.documentElement.removeEventListener("mouseleave", handlePointerLeave);
      window.removeEventListener("blur", handlePointerLeave);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      motionQuery.removeEventListener("change", handleMotionChange);
      canvas.removeEventListener("webglcontextlost", handleContextLost);
      disposeMetaballGl(resources, canvas);
    };
  }, []);

  return { canvasRef, isFallback };
}
