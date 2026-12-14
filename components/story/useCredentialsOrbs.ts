"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import type { ThemeMode } from "@/types/portfolio";
import {
  disposeCredentialsGl,
  initCredentialsGl,
  uploadCredentialsOrbFrame,
} from "./credentialsOrbGl";
import {
  CREDENTIALS_CURSOR_ORB_INDEX,
  CREDENTIALS_ORB_COUNT,
  createCredentialsOrbSim,
  getReducedMotionCredentialsOrbs,
  packCredentialsOrbs,
  stepCredentialsOrbSim,
  type CredentialsPointerSample,
} from "./credentialsOrbPhysics";
import {
  CREDENTIALS_THEME_TRANSITION_MS,
  easeOutCubic,
  getCredentialsTargetPalette,
  lerpCredentialsPalette,
  type CredentialsOrbPalette,
} from "./credentialsOrbShader";

export interface UseCredentialsOrbsResult {
  canvasRef: RefObject<HTMLCanvasElement | null>;
  isFallback: boolean;
}

interface PaletteAnimState {
  from: CredentialsOrbPalette;
  to: CredentialsOrbPalette;
  current: CredentialsOrbPalette;
  startTime: number;
  active: boolean;
}

export function useCredentialsOrbs(theme: ThemeMode): UseCredentialsOrbsResult {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isFallback, setIsFallback] = useState<boolean>(false);

  const initialThemeRef = useRef<ThemeMode>(theme);
  const paletteAnimRef = useRef<PaletteAnimState>({
    from: getCredentialsTargetPalette(theme),
    to: getCredentialsTargetPalette(theme),
    current: getCredentialsTargetPalette(theme),
    startTime: 0,
    active: false,
  });
  const drawStaticFrameRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const next = getCredentialsTargetPalette(theme);
    const anim = paletteAnimRef.current;
    anim.from = anim.current;
    anim.to = next;
    anim.startTime = performance.now();
    anim.active = true;
    drawStaticFrameRef.current?.();
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resources = initCredentialsGl(canvas);
    if (!resources) {
      queueMicrotask(() => setIsFallback(true));
      return;
    }

    const startPalette = getCredentialsTargetPalette(initialThemeRef.current);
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

    const simState = createCredentialsOrbSim(getAspect());
    const sphereBuffer = new Float32Array(CREDENTIALS_ORB_COUNT * 4);
    const pointer: CredentialsPointerSample = { x: 0, y: 0, active: false };

    let rafId: number | null = null;
    let isInViewport = false;
    let isTabVisible = !document.hidden;
    let lastFrameTs: number | null = null;
    let contextLost = false;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let prefersReducedMotion = motionQuery.matches;

    const syncCanvasSize = (): void => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cssW = Math.max(canvas.clientWidth || window.innerWidth, 1);
      const cssH = Math.max(canvas.clientHeight || window.innerHeight, 1);
      const w = Math.round(cssW * dpr);
      const h = Math.round(cssH * dpr);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
    };

    const resolvePalette = (now: number, snap: boolean): CredentialsOrbPalette => {
      const anim = paletteAnimRef.current;
      if (!anim.active) return anim.current;
      if (snap) {
        anim.current = anim.to;
        anim.active = false;
        return anim.current;
      }
      const raw = (now - anim.startTime) / CREDENTIALS_THEME_TRANSITION_MS;
      if (raw >= 1) {
        anim.current = anim.to;
        anim.active = false;
      } else {
        anim.current = lerpCredentialsPalette(anim.from, anim.to, easeOutCubic(raw));
      }
      return anim.current;
    };

    const drawStaticFrame = (): void => {
      if (contextLost) return;
      syncCanvasSize();
      const palette = resolvePalette(performance.now(), prefersReducedMotion);
      const spheres = prefersReducedMotion
        ? getReducedMotionCredentialsOrbs(getAspect())
        : packCredentialsOrbs(simState, sphereBuffer);
      uploadCredentialsOrbFrame(resources, canvas.width, canvas.height, spheres, palette);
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
      stepCredentialsOrbSim(simState, dt, aspect, pointer);

      const palette = resolvePalette(now, false);
      const spheres = packCredentialsOrbs(simState, sphereBuffer);
      uploadCredentialsOrbFrame(resources, canvas.width, canvas.height, spheres, palette);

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

    const updatePointer = (clientX: number, clientY: number): void => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const inside =
        clientX >= rect.left &&
        clientX <= rect.right &&
        clientY >= rect.top &&
        clientY <= rect.bottom;
      if (!inside) {
        pointer.active = false;
        return;
      }
      const aspect = rect.width / rect.height;
      const nx = ((clientX - rect.left) / rect.width - 0.5) * aspect;
      const ny = 0.5 - (clientY - rect.top) / rect.height;
      if (!pointer.active) {
        const cursorOrb = simState.orbs[CREDENTIALS_CURSOR_ORB_INDEX];
        cursorOrb.x = nx;
        cursorOrb.y = ny;
        simState.prevPointerX = nx;
        simState.prevPointerY = ny;
      }
      pointer.x = nx;
      pointer.y = ny;
      pointer.active = true;
    };

    const onPointerMove = (e: PointerEvent): void => {
      if (e.pointerType === "touch") return;
      updatePointer(e.clientX, e.clientY);
    };
    const onMouseMove = (e: MouseEvent): void => updatePointer(e.clientX, e.clientY);
    const onLeave = (): void => {
      pointer.active = false;
    };
    const onVisChange = (): void => {
      isTabVisible = !document.hidden;
      updatePlayback();
    };
    const onMotionChange = (e: MediaQueryListEvent): void => {
      prefersReducedMotion = e.matches;
      updatePlayback();
    };
    const onContextLost = (e: Event): void => {
      e.preventDefault();
      contextLost = true;
      stopLoop();
      setIsFallback(true);
    };

    const resizeObserver = new ResizeObserver(() => {
      syncCanvasSize();
      if (prefersReducedMotion || !isInViewport || !isTabVisible) drawStaticFrame();
    });
    resizeObserver.observe(canvas);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isInViewport = entries[0]?.isIntersecting ?? false;
        updatePlayback();
      },
      { threshold: 0.01 }
    );
    intersectionObserver.observe(canvas);

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    window.addEventListener("blur", onLeave);
    document.addEventListener("visibilitychange", onVisChange);
    motionQuery.addEventListener("change", onMotionChange);
    canvas.addEventListener("webglcontextlost", onContextLost);

    syncCanvasSize();
    drawStaticFrame();

    return () => {
      stopLoop();
      drawStaticFrameRef.current = null;
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("mousemove", onMouseMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("blur", onLeave);
      document.removeEventListener("visibilitychange", onVisChange);
      motionQuery.removeEventListener("change", onMotionChange);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      disposeCredentialsGl(resources, canvas);
    };
  }, []);

  return { canvasRef, isFallback };
}
