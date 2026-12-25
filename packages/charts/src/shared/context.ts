import { createContext, useContext, useMemo } from "react";
import type {
  CartesianModel,
  ChartFonts,
  ChartMode,
  ChartPalette,
  ChartSummary,
  Datum,
  PlotRect,
  RadialModel,
  ChartPointInfo,
} from "../core/types";

/** Static chart context: changes only when data, size, palette or marks change. */
export interface ChartStaticBase {
  width: number;
  height: number;
  mode: ChartMode;
  locale: string;
  palette: ChartPalette;
  fonts: ChartFonts;
  summary: ChartSummary;
  description?: string;
  onPointClick?: (info: ChartPointInfo) => void;
}

export interface CartesianStaticContext extends ChartStaticBase {
  kind: "cartesian";
  model: CartesianModel;
  xFormat?: (value: unknown, index?: number) => string;
  yFormat?: (value: number, datum?: Datum) => string;
  overlay: "points" | "band";
}

export interface RadialStaticContext extends ChartStaticBase {
  kind: "radial";
  model: RadialModel;
  valueFormat?: (value: number, datum?: Datum) => string;
}

export type ChartStaticContextValue = CartesianStaticContext | RadialStaticContext;

export interface ChartInteraction {
  activeIndex: number | null;
  setActiveIndex: (index: number | null) => void;
}

const ChartStaticContext = createContext<ChartStaticContextValue | null>(null);
const ChartInteractionContext = createContext<ChartInteraction>({
  activeIndex: null,
  setActiveIndex: () => {},
});
export const ChartContextProvider = ChartStaticContext.Provider;
export const ChartInteractionProvider = ChartInteractionContext.Provider;

/** Internal: marks read only the static context so hover never re-renders them. */
export function useChartStatic(): ChartStaticContextValue {
  const ctx = useContext(ChartStaticContext);
  if (!ctx) {
    throw new Error("Chart hooks and marks must be rendered inside <Chart> or <RadialChart>.");
  }
  return ctx;
}

export function useChartInteraction(): ChartInteraction {
  return useContext(ChartInteractionContext);
}

export type ChartContextValue = ChartStaticContextValue & ChartInteraction;

/** Public hook: static chart model + active interaction state. */
export function useChart(): ChartContextValue {
  const ctx = useChartStatic();
  const interaction = useChartInteraction();
  return useMemo(() => ({ ...ctx, ...interaction }) as ChartContextValue, [ctx, interaction]);
}

/** Screen scales and plot rect for custom cartesian marks. */
export function useScales() {
  const ctx = useChartStatic();
  if (ctx.kind !== "cartesian") {
    throw new Error("useScales() is only available inside a cartesian <Chart>.");
  }
  return {
    x: ctx.model.xScale,
    y: ctx.model.yScale,
    plot: ctx.model.plot,
    layout: ctx.model.layout,
    model: ctx.model,
  };
}

export interface NearestPointInfo {
  index: number;
  datum: Datum;
  x: unknown;
  values: Array<{
    key: string;
    label: string;
    color: string;
    value: number | null;
  }>;
}

/** Active datum selected by pointer or keyboard, or null when idle. */
export function useNearestPoint(): NearestPointInfo | null {
  const ctx = useChartStatic();
  const { activeIndex } = useChartInteraction();
  if (activeIndex == null) return null;
  if (ctx.kind === "radial") {
    const item = ctx.model.items[activeIndex];
    if (!item) return null;
    return {
      index: activeIndex,
      datum: item.datum,
      x: item.label,
      values: [{ key: "value", label: item.label, color: item.color, value: item.value }],
    };
  }
  const datum = ctx.model.data[activeIndex];
  if (!datum) return null;
  return {
    index: activeIndex,
    datum,
    x: ctx.model.xValues[activeIndex],
    values: ctx.model.series.map((series) => ({
      key: series.key,
      label: series.label,
      color: series.color,
      value: ctx.model.points[series.key]?.[activeIndex]?.value ?? null,
    })),
  };
}

/** Context passed to `CustomMark` render functions (platform-neutral). */
export type ChartRenderContext =
  | {
      kind: "cartesian";
      model: CartesianModel;
      palette: ChartPalette;
      plot: PlotRect;
      activeIndex: number | null;
    }
  | {
      kind: "radial";
      model: RadialModel;
      palette: ChartPalette;
      plot: PlotRect;
      activeIndex: number | null;
    };

/** Build point-click info for an active datum (shared by basic / advanced web). */
export function pointInfoForIndex(
  ctx: ChartStaticContextValue,
  index: number
): ChartPointInfo | null {
  if (ctx.kind === "radial") {
    const item = ctx.model.items[index];
    if (!item) return null;
    return {
      index,
      datum: item.datum,
      x: item.label,
      values: [{ key: "value", label: item.label, color: item.color, value: item.value }],
    };
  }
  const datum = ctx.model.data[index];
  if (!datum) return null;
  return {
    index,
    datum,
    x: ctx.model.xValues[index],
    values: ctx.model.series.map((series) => ({
      key: series.key,
      label: series.label,
      color: series.color,
      value: ctx.model.points[series.key]?.[index]?.value ?? null,
    })),
  };
}
