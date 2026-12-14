"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import type { ReactElement, RefObject } from "react";
import { getTransition } from "@/lib/motion";

export interface HeroPortraitProps {
  src: string;
  alt: string;
  maskCanvasRef: RefObject<HTMLCanvasElement | null>;
}

/**
 * Enlarged bottom-anchored portrait with entrance rise and synchronous 60fps
 * canvas overlay revealing the B&W cutout wherever liquid orbs overlap.
 */
export function HeroPortrait({
  src,
  alt,
  maskCanvasRef,
}: HeroPortraitProps): ReactElement {
  const reduced = useReducedMotion();

  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={getTransition(reduced, 0.85, 0.22)}
      className="relative aspect-[11/16] h-[48dvh] min-h-[340px] max-h-[480px] shrink-0 self-end select-none md:h-[74dvh] md:max-h-[720px] lg:h-[82dvh] lg:max-h-[820px] xl:h-[86dvh] xl:max-h-[880px]"
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority
        sizes="(max-width: 768px) 340px, (max-width: 1280px) 520px, 620px"
        className="object-cover object-bottom"
      />
      <canvas
        ref={maskCanvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />
    </motion.div>
  );
}
