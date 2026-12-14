"use client";

import { Fragment, useEffect, type ReactElement } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { ProjectMenuItem } from "./ProjectMenuItem";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export interface MobileDrawerPanelProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenContact: () => void;
  onSelectProject: (slug: string) => void;
}

/**
 * Floating mobile navigation sheet (< 768px) with About, Projects, Contact, and socials.
 */
export function MobileDrawerPanel({
  isOpen,
  onClose,
  onOpenContact,
  onSelectProject,
}: MobileDrawerPanelProps): ReactElement {
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent): void => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.button
            type="button"
            aria-label="Dismiss navigation menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0 : 0.2 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-ink/15 backdrop-blur-[2px]"
          />
          <motion.nav
            id="mobile-nav-drawer"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: reduced ? 0 : 0.22, ease: EASE }}
            className="shadow-ink/[0.08] fixed inset-x-4 top-[72px] z-50 rounded-2xl border border-hairline bg-surface-elevated/95 p-3 shadow-xl backdrop-blur-xl"
          >
            <a href="#about" onClick={onClose} className="flex min-h-[44px] items-center rounded-xl px-2.5 font-sans text-sm font-medium text-ink transition-colors hover:bg-surface">
              About
            </a>
            <div className="my-1.5 border-t border-hairline pt-2">
              <span className="block px-2.5 pb-1 font-serif text-xs italic text-ink-muted">Projects</span>
              {portfolioData.projects.map((project, index) => (
                <ProjectMenuItem
                  key={project.slug}
                  project={project}
                  index={index}
                  onSelect={(slug) => { onClose(); onSelectProject(slug); }}
                />
              ))}
            </div>
            <div className="mt-1.5 flex items-center justify-between border-t border-hairline pt-2">
              <button
                type="button"
                onClick={() => { onClose(); onOpenContact(); }}
                className="flex min-h-[44px] cursor-pointer items-center rounded-xl px-2.5 font-sans text-sm font-medium text-ink transition-colors hover:bg-surface"
              >
                Contact
              </button>
              <div className="flex items-center gap-1 pr-1 text-xs text-ink-secondary">
                {portfolioData.socials.map((s, idx) => (
                  <Fragment key={s.label}>
                    {idx > 0 && <span aria-hidden="true" className="text-accent-mark">*</span>}
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center px-1.5 hover:text-ink">
                      {s.shortLabel}
                    </a>
                  </Fragment>
                ))}
              </div>
            </div>
          </motion.nav>
        </>
      )}
    </AnimatePresence>
  );
}
