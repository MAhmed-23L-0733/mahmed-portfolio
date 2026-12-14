"use client";

import { motion, useTransform, type MotionValue } from "framer-motion";
import type { ReactElement } from "react";
import { cn } from "@/lib/utils";

export interface ManifestoWordProps {
  word: string;
  index: number;
  totalWords: number;
  progress: MotionValue<number> | null;
  isItalic: boolean;
  isLitStatic: boolean;
}

interface AnimatedWordProps {
  word: string;
  index: number;
  totalWords: number;
  progress: MotionValue<number>;
  italicClass: string;
}

function AnimatedManifestoWord({
  word,
  index,
  totalWords,
  progress,
  italicClass,
}: AnimatedWordProps): ReactElement {
  const startBase = 0.20;
  const endMax = 0.50;
  const span = endMax - startBase;
  const step = span / Math.max(totalWords, 1);
  const start = startBase + index * step * 0.85;
  const end = Math.min(endMax, start + step * 1.45);
  const opacity = useTransform(progress, [start, end], [0, 1]);

  return (
    <span className={cn("relative inline-block", italicClass)}>
      <span className="text-ink-unlit">{word}</span>
      <motion.span
        aria-hidden="true"
        style={{ opacity }}
        className="pointer-events-none absolute inset-0 text-ink"
      >
        {word}
      </motion.span>
    </span>
  );
}

/**
 * Renders a single manifesto word that illuminates on scroll (desktop)
 * or remains crisp and fully legible statically (mobile / reduced-motion).
 */
export function ManifestoWord({
  word,
  index,
  totalWords,
  progress,
  isItalic,
  isLitStatic,
}: ManifestoWordProps): ReactElement {
  const italicClass = isItalic
    ? "font-serif italic font-normal lowercase tracking-normal"
    : "uppercase";

  if (isLitStatic || progress === null) {
    return (
      <span className={cn("inline-block text-ink", italicClass)}>{word}</span>
    );
  }

  return (
    <AnimatedManifestoWord
      word={word}
      index={index}
      totalWords={totalWords}
      progress={progress}
      italicClass={italicClass}
    />
  );
}
