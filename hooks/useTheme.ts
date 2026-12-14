"use client";

import {
  useThemeContext,
  type ThemeContextValue,
} from "@/components/providers/ThemeProvider";

export function useTheme(): ThemeContextValue {
  return useThemeContext();
}
