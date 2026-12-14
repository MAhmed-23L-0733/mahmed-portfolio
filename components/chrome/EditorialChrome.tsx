"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactElement } from "react";
import { getTransition } from "@/lib/motion";
import { BottomChromeBar } from "./BottomChromeBar";
import { DesktopNav } from "./DesktopNav";
import { MobileNavDrawer } from "./MobileNavDrawer";
import { MonogramMark } from "./MonogramMark";
import { ThemeTogglePill } from "./ThemeTogglePill";

export interface EditorialChromeProps {
  onOpenContact: () => void;
  onSelectProject: (slug: string) => void;
}

/**
 * Fixed editorial chrome anchored to the top and bottom viewport edges.
 */
export function EditorialChrome({
  onOpenContact,
  onSelectProject,
}: EditorialChromeProps): ReactElement {
  const reduced = useReducedMotion();

  return (
    <>
      <motion.header
        initial={reduced ? false : { opacity: 0, y: -14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={getTransition(reduced, 0.65, 0.25)}
        className="pointer-events-none fixed inset-x-0 top-0 z-40 grid grid-cols-[1fr_auto_1fr] items-center px-4 py-3 md:px-10 md:py-5"
      >
        <div className="pointer-events-auto justify-self-start">
          <MonogramMark />
        </div>

        <div className="pointer-events-auto justify-self-center">
          <ThemeTogglePill />
        </div>

        <div className="pointer-events-auto justify-self-end">
          <DesktopNav
            onOpenContact={onOpenContact}
            onSelectProject={onSelectProject}
          />
          <MobileNavDrawer
            onOpenContact={onOpenContact}
            onSelectProject={onSelectProject}
          />
        </div>
      </motion.header>

      <BottomChromeBar />
    </>
  );
}
