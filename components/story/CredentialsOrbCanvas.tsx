"use client";

import type { ReactElement } from "react";
import { useTheme } from "@/hooks/useTheme";
import { useCredentialsOrbs } from "./useCredentialsOrbs";

const LIGHT_FALLBACK = {
  background:
    "radial-gradient(circle at 22% 28%, rgba(161,189,171,0.45) 0%, transparent 44%), radial-gradient(circle at 75% 32%, rgba(163,191,212,0.42) 0%, transparent 45%), radial-gradient(circle at 52% 72%, rgba(199,166,184,0.38) 0%, transparent 46%)",
};

const DARK_FALLBACK = {
  background:
    "radial-gradient(circle at 22% 28%, rgba(74,107,99,0.40) 0%, transparent 45%), radial-gradient(circle at 75% 32%, rgba(69,105,128,0.38) 0%, transparent 45%), radial-gradient(circle at 52% 72%, rgba(112,89,125,0.34) 0%, transparent 46%)",
};

/**
 * Opaque 3D satin-clay mineral orbs rendered behind the Education & Technical Stack spread.
 */
export function CredentialsOrbCanvas(): ReactElement {
  const { theme } = useTheme();
  const { canvasRef, isFallback } = useCredentialsOrbs(theme);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      {isFallback ? (
        <div
          className="h-full w-full blur-2xl transition-all duration-500"
          style={theme === "dark" ? DARK_FALLBACK : LIGHT_FALLBACK}
        />
      ) : (
        <canvas ref={canvasRef} className="block h-full w-full" />
      )}
    </div>
  );
}
