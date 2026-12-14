"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import type { ReactElement } from "react";
import { VIEWPORT_ONCE, getTransition } from "@/lib/motion";

/**
 * Organic liquid-masked visual showcase displaying the Xavinex company logo.
 */
export function StoryCraftVisual(): ReactElement {
  const prefersReducedMotion = useReducedMotion() ?? false;

  return (
    <motion.figure
      initial={prefersReducedMotion ? false : { opacity: 0, y: 20, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={VIEWPORT_ONCE}
      transition={getTransition(prefersReducedMotion, 0.75, 0.16)}
      className="relative w-full max-w-[340px]"
    >
      <div className="relative">
        <motion.svg
          aria-hidden="true"
          viewBox="0 0 220 180"
          className="pointer-events-none absolute -inset-3 -z-10 h-[calc(100%+24px)] w-[calc(100%+24px)] text-hairline"
          animate={
            prefersReducedMotion
              ? undefined
              : { scale: [1, 1.03, 1], rotate: [0, 1.5, 0] }
          }
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        >
          <path
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            d="M44,24 C86,4 156,12 188,48 C218,82 212,138 168,162 C124,184 54,174 24,136 C-4,98 4,44 44,24 Z"
          />
        </motion.svg>

        <div className="rounded-[58%_42%_38%_62%/44%_55%_45%_56%] border border-hairline bg-canvas/90 p-1.5">
          <div className="flex h-36 w-full items-center justify-center overflow-hidden rounded-[56%_44%_40%_60%/46%_54%_46%_54%] bg-white p-6 sm:h-44 sm:p-8 lg:h-40 xl:h-48">
            <div className="relative h-full w-full">
              <Image
                src="/xavinex logo.jpeg"
                alt="Xavinex company logo"
                fill
                sizes="(max-width: 1024px) 280px, 300px"
                className="object-contain object-center"
              />
            </div>
          </div>
        </div>
      </div>

      <figcaption className="mt-3 flex items-center justify-between font-mono text-[11px] tracking-[0.02em] text-ink-muted">
        <span>fig. 01 — Xavinex</span>
        <span>Lahore · Next.js &amp; AI</span>
      </figcaption>
    </motion.figure>
  );
}
