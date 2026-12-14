import type { CSSProperties } from "react";
import type { PortfolioProject, ThemeMode } from "@/types/portfolio";

/**
 * Converts a 6-digit hex color into an rgba() CSS string.
 */
export function hexToRgba(hex: string, alpha: number): string {
  const clean = hex.replace("#", "");
  const r = Number.parseInt(clean.slice(0, 2), 16);
  const g = Number.parseInt(clean.slice(2, 4), 16);
  const b = Number.parseInt(clean.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

/**
 * Builds the layered multi-radial CSS gradient for a project's ambient backdrop.
 */
export function buildAmbientGradientStyle(
  project: PortfolioProject,
  theme: ThemeMode
): CSSProperties {
  const [c0, c1, c2] = project.accentGradient[theme];
  const isDark = theme === "dark";
  const mistStop = isDark
    ? "rgba(0, 0, 0, 0.28)"
    : "rgba(255, 255, 255, 0.85)";

  return {
    backgroundColor: "var(--color-surface)",
    backgroundImage: [
      `radial-gradient(circle at 22% 28%, ${hexToRgba(c1, isDark ? 0.42 : 0.58)} 0%, ${hexToRgba(c1, 0)} 52%)`,
      `radial-gradient(circle at 76% 32%, ${hexToRgba(c0, isDark ? 0.36 : 0.42)} 0%, ${hexToRgba(c0, 0)} 48%)`,
      `radial-gradient(circle at 48% 78%, ${hexToRgba(c2, isDark ? 0.28 : 0.34)} 0%, ${hexToRgba(c2, 0)} 55%)`,
      `radial-gradient(circle at 85% 85%, ${mistStop} 0%, rgba(0, 0, 0, 0) 60%)`,
    ].join(", "),
  };
}

/**
 * Strips protocol and trailing slash for compact browser bezel display.
 */
export function formatDisplayUrl(liveUrl: string): string {
  return liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

/**
 * Formats project count as a zero-padded parenthetical index, e.g. "(02)".
 */
export function formatProjectCount(count: number): string {
  return `(${String(count).padStart(2, "0")})`;
}

/**
 * Scrolls smoothly to the requested project card (mobile) or scroll band (desktop).
 */
export function scrollToRequestedProject(
  slug: string,
  index: number,
  isDesktop: boolean
): void {
  if (!isDesktop) {
    document
      .getElementById(`project-${slug}`)
      ?.scrollIntoView({ behavior: "smooth" });
    return;
  }
  const el = document.getElementById("projects");
  if (!el) return;
  const scrollable = Math.max(el.offsetHeight - window.innerHeight, 1);
  const ratio = index === 0 ? 0.12 : 0.72;
  window.scrollTo({
    top: el.offsetTop + scrollable * ratio,
    behavior: "smooth",
  });
}
