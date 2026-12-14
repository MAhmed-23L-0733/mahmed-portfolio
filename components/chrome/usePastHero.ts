"use client";

import { useEffect, useState } from "react";

/**
 * Tracks whether the viewport has scrolled past 65% of the initial hero height.
 * Guards window access and initial sync inside useEffect for cacheComponents safety.
 */
export function usePastHero(): boolean {
  const [isPastHero, setIsPastHero] = useState<boolean>(false);

  useEffect(() => {
    const syncScroll = (): void => {
      setIsPastHero(window.scrollY >= window.innerHeight * 0.65);
    };

    const rafId = window.requestAnimationFrame(syncScroll);
    window.addEventListener("scroll", syncScroll, { passive: true });
    window.addEventListener("resize", syncScroll, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", syncScroll);
      window.removeEventListener("resize", syncScroll);
    };
  }, []);

  return isPastHero;
}

/**
 * Tracks whether the footer (#contact) is prominently visible so the fixed
 * bottom chrome hands off cleanly to FooterBottomBar without duplicate links.
 */
export function useFooterVisible(): boolean {
  const [isFooterVisible, setIsFooterVisible] = useState<boolean>(false);

  useEffect(() => {
    const footer = document.getElementById("contact");
    if (!footer || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setIsFooterVisible(entry.isIntersecting);
      },
      { threshold: 0.4 }
    );

    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  return isFooterVisible;
}
