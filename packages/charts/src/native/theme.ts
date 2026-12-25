import { useMemo } from "react";
import { Platform, useColorScheme } from "react-native";
import type { ChartFonts, ChartMode } from "../core/types";
import { paletteFromNativeMode } from "./palette";

/** Platform-safe font stacks for Skia text; sizes/weights still come from tokens. */
export const NATIVE_CHART_FONTS: ChartFonts = {
  sans: Platform.select({ ios: "System", android: "sans-serif", default: "sans-serif" }) ?? "sans-serif",
  serif: Platform.select({ ios: "Georgia", android: "serif", default: "serif" }) ?? "serif",
  mono: Platform.select({ ios: "Menlo", android: "monospace", default: "monospace" }) ?? "monospace",
};

/** Follow the system appearance unless an explicit chart mode is provided. */
export function useNativeChartTheme(modeOverride?: ChartMode) {
  const scheme = useColorScheme();
  const mode: ChartMode = modeOverride ?? (scheme === "dark" ? "dark" : "light");
  const palette = useMemo(() => paletteFromNativeMode(mode), [mode]);
  return { mode, palette, fonts: NATIVE_CHART_FONTS };
}
