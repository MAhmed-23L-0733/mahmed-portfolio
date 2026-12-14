"use client";

import { useState, type ReactElement } from "react";
import { Menu, X } from "lucide-react";
import { MobileDrawerPanel } from "./MobileDrawerPanel";

export interface MobileNavDrawerProps {
  onOpenContact: () => void;
  onSelectProject: (slug: string) => void;
}

/**
 * Compact mobile navigation button (< 768px) toggling the editorial drawer.
 */
export function MobileNavDrawer({
  onOpenContact,
  onSelectProject,
}: MobileNavDrawerProps): ReactElement {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={isOpen}
        aria-controls="mobile-nav-drawer"
        className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full border border-hairline/70 bg-surface-elevated/85 text-ink backdrop-blur-md transition-colors hover:border-hairline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink/25"
      >
        {isOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
      </button>

      <MobileDrawerPanel
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        onOpenContact={onOpenContact}
        onSelectProject={onSelectProject}
      />
    </div>
  );
}
