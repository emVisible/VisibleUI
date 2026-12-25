import { nativeTheme } from "@visible-ui/tokens/native";
import type { ChartPalette, ChartMode } from "../core/types";

/**
 * Resolve the chart palette from the DTCG-generated React Native theme.
 * No second color table: every value comes from the shared token source.
 */
export function paletteFromNativeMode(mode: ChartMode): ChartPalette {
  const theme = nativeTheme[mode];
  const colors = theme.colors;
  return {
    series: [
      colors.chartSeries1,
      colors.chartSeries2,
      colors.chartSeries3,
      colors.chartSeries4,
      colors.chartSeries5,
    ],
    grid: colors.chartGrid,
    axis: colors.chartAxis,
    label: colors.chartLabel,
    labelMuted: colors.chartLabelMuted,
    crosshair: colors.chartCrosshair,
    selection: colors.chartSelection,
    tooltipBg: colors.chartSurface,
    tooltipBorder: colors.chartBorder,
    tooltipText: colors.fgPrimary,
    tooltipTextMuted: colors.fgSecondary,
    background: colors.bgCanvas,
  };
}

export { nativeTheme as chartNativeTheme };
