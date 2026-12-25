import { useLayoutEffect, useMemo, useRef, useState } from "react";
import type { RefObject } from "react";
import { semanticColors } from "@visible-ui/tokens";
import type { ChartFonts, ChartMode, ChartPalette } from "../core/types";

/** Font fallbacks mirror the DTCG stacks; Canvas needs concrete family strings. */
export const CHART_FONT_FALLBACKS: ChartFonts = {
  sans: '"Source Sans 3", "PingFang SC", ui-sans-serif, system-ui, sans-serif',
  serif: '"Noto Serif SC", "Songti SC", "STSong", serif',
  mono: '"JetBrains Mono", "SF Mono", ui-monospace, "Menlo", monospace',
};

/**
 * Build a resolved chart palette from the generated DTCG semantic tokens.
 * Values are generated — never hand-copied — so Light / Dark stay in sync
 * with `--vis-color-chart-*` CSS variables and the native theme.
 */
export function paletteFromMode(mode: ChartMode): ChartPalette {
  const semantic = semanticColors[mode];
  const chart = semantic.chart;
  return {
    series: [chart.series["1"], chart.series["2"], chart.series["3"], chart.series["4"], chart.series["5"]],
    grid: chart.grid,
    axis: chart.axis,
    label: chart.label,
    labelMuted: chart.labelMuted,
    crosshair: chart.crosshair,
    selection: chart.selection,
    tooltipBg: chart.surface,
    tooltipBorder: chart.border,
    tooltipText: semantic.fg.primary,
    tooltipTextMuted: semantic.fg.secondary,
    background: semantic.bg.canvas,
  };
}

function readModeElement(element: Element | null): ChartMode {
  const host = element?.closest?.("[data-mode]");
  const nested = host?.getAttribute("data-mode");
  const root =
    typeof document !== "undefined"
      ? document.documentElement.getAttribute("data-mode")
      : null;
  return (nested ?? root) === "dark" ? "dark" : "light";
}

/**
 * Resolve Light / Dark from the nearest `[data-mode]` ancestor and keep in
 * sync with runtime theme toggles (the docs site toggles `data-mode` on html).
 */
export function useChartMode(
  override: ChartMode | undefined,
  ref: RefObject<HTMLElement | null>
): ChartMode {
  const [detected, setDetected] = useState<ChartMode>(() => override ?? "light");

  useLayoutEffect(() => {
    if (override) {
      setDetected(override);
      return;
    }
    if (typeof MutationObserver === "undefined") return;
    const read = () => setDetected(readModeElement(ref.current));
    read();
    const observer = new MutationObserver(read);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-mode"],
      subtree: true,
    });
    return () => observer.disconnect();
  }, [override, ref]);

  return override ?? detected;
}

function readFonts(element: HTMLElement | null): ChartFonts {
  if (!element || typeof getComputedStyle === "undefined") return CHART_FONT_FALLBACKS;
  const style = getComputedStyle(element);
  return {
    sans: style.getPropertyValue("--vis-font-family-sans").trim() || CHART_FONT_FALLBACKS.sans,
    serif: style.getPropertyValue("--vis-font-family-serif").trim() || CHART_FONT_FALLBACKS.serif,
    mono: style.getPropertyValue("--vis-font-family-mono").trim() || CHART_FONT_FALLBACKS.mono,
  };
}

export interface ChartFrameOptions {
  width?: number;
  height: number;
  mode?: ChartMode;
  fallbackWidth?: number;
}

/**
 * Shared frame state for every web chart: measured width, resolved mode,
 * token palette and concrete font stacks (used by the Canvas painter).
 */
export function useChartFrame(options: ChartFrameOptions) {
  const { width: explicitWidth, mode: modeOverride, fallbackWidth = 640 } = options;
  const ref = useRef<HTMLDivElement>(null);
  const [measuredWidth, setMeasuredWidth] = useState<number | null>(null);
  const mode = useChartMode(modeOverride, ref);
  const [fonts, setFonts] = useState<ChartFonts>(CHART_FONT_FALLBACKS);
  const palette = useMemo(() => paletteFromMode(mode), [mode]);

  useLayoutEffect(() => {
    if (explicitWidth != null) return;
    const element = ref.current;
    if (!element || typeof ResizeObserver === "undefined") return;
    const measure = () => {
      const next = Math.round(element.getBoundingClientRect().width);
      if (next > 0) setMeasuredWidth((previous) => (previous === next ? previous : next));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, [explicitWidth]);

  useLayoutEffect(() => {
    setFonts(readFonts(ref.current));
  }, [mode]);

  const width = explicitWidth ?? (measuredWidth && measuredWidth > 0 ? measuredWidth : fallbackWidth);
  return { ref, width, mode, palette, fonts };
}
