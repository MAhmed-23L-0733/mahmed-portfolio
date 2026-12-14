import type { Transition } from "framer-motion";

export const EDITORIAL_EASE: readonly [number, number, number, number] = [
  0.22, 1, 0.36, 1,
];

export const VIEWPORT_ONCE = { once: true, amount: "some" } as const;

/**
 * Returns a consistent editorial Framer Motion transition or instant snap
 * when the user prefers reduced motion.
 */
export function getTransition(
  reduced: boolean | null,
  duration: number,
  delay = 0
): Transition {
  if (reduced) {
    return { duration: 0, delay: 0 };
  }
  return {
    duration,
    delay,
    ease: EDITORIAL_EASE,
  };
}
