import type { ChartPalette } from "../src/core/types";

export type BenchPalette = ChartPalette;

export const defaultsForBench: BenchPalette = {
  series: ["#696179", "#476341", "#6E4F28", "#833630", "#5C5852"],
  grid: "#DCD9D2",
  axis: "#878178",
  label: "#5C5852",
  labelMuted: "#6B665D",
  crosshair: "#5C5852",
  selection: "#E9E6F1",
  tooltipBg: "#FFFFFF",
  tooltipBorder: "#878178",
  tooltipText: "#1A1917",
  tooltipTextMuted: "#5C5852",
  background: "#F7F6F4",
};
