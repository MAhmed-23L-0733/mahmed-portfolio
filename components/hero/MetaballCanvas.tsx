"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactElement, RefObject } from "react";
import { useTheme } from "@/hooks/useTheme";
import { getTransition } from "@/lib/motion";
import { useMetaballShader } from "./useMetaballShader";

export interface MetaballCanvasProps {
  overlayCanvasRef?: RefObject<HTMLCanvasElement | null>;
  overlayBwSrc?: string;
}

const LIGHT_FALLBACK_STYLE = {
  background:
    "radial-gradient(circle at 30% 42%, rgba(201,142,146,0.42) 0%, transparent 45%), radial-gradient(circle at 68% 38%, rgba(217,195,143,0.40) 0%, transparent 46%), radial-gradient(circle at 50% 62%, rgba(140,60,42,0.24) 0%, transparent 48%), #FFFFFF",
};

const DARK_FALLBACK_STYLE = {
  background:
    "radial-gradient(circle at 30% 42%, rgba(188,200,223,0.28) 0%, transparent 46%), radial-gradient(circle at 68% 38%, rgba(100,93,53,0.28) 0%, transparent 46%), radial-gradient(circle at 50% 62%, rgba(94,100,112,0.26) 0%, transparent 48%), #000000",
};

export function MetaballCanvas({
  overlayCanvasRef,
  overlayBwSrc,
}: MetaballCanvasProps): ReactElement {
  const { theme } = useTheme();
  const reduced = useReducedMotion();
  const { canvasRef, isFallback } = useMetaballShader(theme, {
    overlayCanvasRef,
    overlayBwSrc,
  });

  return (
    <motion.div
      aria-hidden="true"
      initial={reduced ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={getTransition(reduced, 0.9)}
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {isFallback ? (
        <div
          className="h-full w-full blur-2xl transition-all duration-500"
          style={theme === "dark" ? DARK_FALLBACK_STYLE : LIGHT_FALLBACK_STYLE}
        />
      ) : (
        <canvas ref={canvasRef} className="block h-full w-full" />
      )}
    </motion.div>
  );
}
