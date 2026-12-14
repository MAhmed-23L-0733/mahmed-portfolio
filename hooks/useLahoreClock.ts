"use client";

import { useEffect, useState } from "react";

export interface LahoreClockState {
  time: string;
  city: string;
}

function formatLahoreTime(): string {
  return new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "Asia/Karachi",
  }).format(new Date());
}

/**
 * Provides the live Lahore (Asia/Karachi) clock safely inside useEffect
 * so SSR prerendering with Next.js 16 cacheComponents stays deterministic.
 */
export function useLahoreClock(): LahoreClockState {
  const [time, setTime] = useState<string>("--:--");

  useEffect(() => {
    const update = (): void => {
      setTime(formatLahoreTime());
    };
    update();
    const intervalId = window.setInterval(update, 15_000);
    return () => window.clearInterval(intervalId);
  }, []);

  return { time, city: "Lahore" };
}
