import { useCallback, useState } from "react";
import type { LayoutChangeEvent } from "react-native";
import type { ChartMode } from "../core/types";
import { useNativeChartTheme } from "./theme";

export const FALLBACK_CHART_WIDTH = 320;

/**
 * Measure the available width with `onLayout` (React Native has no
 * ResizeObserver) and resolve the DTCG-backed palette/fonts.
 */
export function useNativeChartFrame(widthProp: number | undefined, modeOverride?: ChartMode) {
  const theme = useNativeChartTheme(modeOverride);
  const [measured, setMeasured] = useState<number | null>(null);
  const onLayout = useCallback(
    (event: LayoutChangeEvent) => {
      if (widthProp != null) return;
      const next = Math.round(event.nativeEvent.layout.width || 0);
      if (next > 0) setMeasured((previous) => (previous === next ? previous : next));
    },
    [widthProp]
  );
  const width = widthProp ?? measured ?? FALLBACK_CHART_WIDTH;
  return { width, onLayout, ...theme };
}
