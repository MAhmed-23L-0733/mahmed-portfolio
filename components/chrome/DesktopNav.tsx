"use client";

import { useEffect, useRef, useState, type ReactElement } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ProjectsDropdown } from "./ProjectsDropdown";

type NavId = "about" | "projects" | "contact";
const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const PILL = "absolute inset-0 -z-10 rounded-full border border-hairline/70 bg-surface-elevated/85 backdrop-blur-md";
const ITEM = "relative cursor-pointer rounded-full px-3.5 py-1.5 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink/25";

export interface DesktopNavProps {
  onOpenContact: () => void;
  onSelectProject: (slug: string) => void;
}

/**
 * Desktop top-right navigation ("About + Projects × Contact") with frosted pill highlight.
 */
export function DesktopNav({ onOpenContact, onSelectProject }: DesktopNavProps): ReactElement {
  const [isProjectsOpen, setIsProjectsOpen] = useState<boolean>(false);
  const [hoveredId, setHoveredId] = useState<NavId | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const activeId: NavId | null = hoveredId ?? (isProjectsOpen ? "projects" : null);

  useEffect(() => {
    if (!isProjectsOpen) return;
    const onPointerDown = (e: PointerEvent): void => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) setIsProjectsOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent): void => {
      if (e.key === "Escape") setIsProjectsOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isProjectsOpen]);

  const pill = (id: NavId): ReactElement | null =>
    activeId === id ? (
      <motion.span layoutId="desktop-nav-pill" transition={{ duration: reduced ? 0 : 0.24, ease: EASE }} className={PILL} />
    ) : null;

  return (
    <div ref={containerRef} className="relative hidden md:block">
      <nav aria-label="Primary Navigation" onMouseLeave={() => setHoveredId(null)} className="flex items-center gap-0.5 text-[13px] font-medium tracking-[0.01em] text-ink">
        <a href="#about" onMouseEnter={() => setHoveredId("about")} onFocus={() => setHoveredId("about")} onClick={() => setIsProjectsOpen(false)} className={ITEM}>
          {pill("about")}About
        </a>
        <span aria-hidden="true" className="px-1 text-accent-mark select-none">+</span>
        <button
          type="button"
          aria-expanded={isProjectsOpen}
          aria-haspopup="menu"
          aria-controls="desktop-projects-menu"
          onMouseEnter={() => setHoveredId("projects")}
          onFocus={() => setHoveredId("projects")}
          onClick={() => setIsProjectsOpen((prev) => !prev)}
          className={ITEM}
        >
          {pill("projects")}Projects
        </button>
        <span aria-hidden="true" className="px-1 text-accent-mark select-none">×</span>
        <button
          type="button"
          onMouseEnter={() => setHoveredId("contact")}
          onFocus={() => setHoveredId("contact")}
          onClick={() => { setIsProjectsOpen(false); onOpenContact(); }}
          className={ITEM}
        >
          {pill("contact")}Contact
        </button>
      </nav>
      <ProjectsDropdown isOpen={isProjectsOpen} onSelectProject={onSelectProject} onClose={() => setIsProjectsOpen(false)} />
    </div>
  );
}
