"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useEffect, type ReactElement, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
  variant?: "center" | "drawer";
  className?: string;
}

export function Modal({
  open,
  onClose,
  title,
  children,
  variant = "center",
  className,
}: ModalProps): ReactElement {
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent): void => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  const isDrawer = variant === "drawer";
  const initialPos = isDrawer ? { x: "100%", opacity: 0.8 } : { y: 24, opacity: 0 };
  const activePos = isDrawer ? { x: 0, opacity: 1 } : { y: 0, opacity: 1 };

  return (
    <AnimatePresence>
      {open && (
        <div
          className={cn(
            "fixed inset-0 z-50 flex",
            isDrawer ? "items-end justify-end md:items-stretch" : "items-end justify-center md:items-center md:p-6"
          )}
          role="dialog"
          aria-modal="true"
          aria-label={title ?? "Dialog"}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-xs"
          />
          <motion.div
            initial={initialPos}
            animate={activePos}
            exit={initialPos}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              "relative z-10 w-full bg-surface-elevated text-ink border-hairline shadow-2xl overflow-y-auto pb-[env(safe-area-inset-bottom)]",
              isDrawer
                ? "max-h-[90dvh] md:max-h-none md:h-full md:max-w-lg rounded-t-3xl md:rounded-none md:border-l"
                : "max-h-[90dvh] max-w-4xl rounded-t-3xl md:rounded-2xl border",
              className
            )}
          >
            <div className="sticky top-0 z-20 flex items-center justify-between border-b border-hairline bg-surface-elevated/90 backdrop-blur-md px-6 py-4">
              {title ? <h2 className="font-sans text-sm font-medium tracking-tight text-ink">{title}</h2> : <span />}
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="inline-flex min-h-[44px] min-w-[44px] md:min-h-0 md:min-w-0 md:h-9 md:w-9 items-center justify-center rounded-full border border-hairline text-ink-secondary hover:text-ink hover:bg-surface transition-colors cursor-pointer"
              >
                <X className="size-4" strokeWidth={1.5} />
              </button>
            </div>
            <div className="p-6 md:p-8">{children}</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
