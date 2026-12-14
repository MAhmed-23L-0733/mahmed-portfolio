"use client";

import type { ReactElement } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useTheme } from "@/hooks/useTheme";

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Top-center floating theme toggle pill displaying "dark — ◐" in Light Mode
 * and "light — ◐" in Dark Mode with a smoothly rotating half-moon indicator.
 */
export function ThemeTogglePill(): ReactElement {
  const { theme, toggleTheme } = useTheme();
  const prefersReducedMotion = useReducedMotion();
  const isDark = theme === "dark";
  const label = isDark ? "light" : "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${label} mode`}
      aria-pressed={isDark}
      className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-hairline/70 bg-surface-elevated/85 px-3.5 font-mono text-[11px] tracking-[0.02em] whitespace-nowrap text-ink-muted backdrop-blur-md transition-colors duration-200 hover:border-hairline hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink/25 md:min-h-[36px] md:px-4 md:text-xs"
    >
      <span>{label}</span>
      <span aria-hidden="true" className="opacity-60">
        —
      </span>
      <motion.span
        aria-hidden="true"
        animate={{ rotate: isDark ? 180 : 0 }}
        transition={{
          duration: prefersReducedMotion ? 0 : 0.45,
          ease: EDITORIAL_EASE,
        }}
        className="inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center text-ink"
      >
        <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none">
          <circle
            cx="8"
            cy="8"
            r="6.5"
            stroke="currentColor"
            strokeWidth="1.25"
          />
          <path d="M8 1.5A6.5 6.5 0 0 0 8 14.5Z" fill="currentColor" />
        </svg>
      </motion.span>
    </button>
  );
}
