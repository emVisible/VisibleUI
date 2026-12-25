import { toNumericX } from "./format";
import {
  axisTickBudget,
  createBandScale,
  createLinearScale,
  createTimeScale,
  niceDomain,
  niceTimeDomain,
} from "./scale";
import type {
  BandScale,
  CartesianModel,
  CartesianModelOptions,
  ChartLayout,
  ChartPalette,
  Datum,
  DataPoint,
  Margins,
  NumericValue,
  PlotRect,
  RadialItem,
  RadialModel,
  ResolvedSeries,
  SeriesSpec,
} from "./types";

/* -------------------------------------------------------------------------- */
/* Series & data normalization                                                */
/* -------------------------------------------------------------------------- */

const FALLBACK_SERIES = ["#696179", "#476341", "#6E4F28", "#833630", "#5C5852"];

function paletteSeries(palette: ChartPalette): readonly string[] {
  return palette.series.length > 0 ? palette.series : FALLBACK_SERIES;
}

/** Resolve labels and token-derived colors for declared series. */
export function resolveSeries(
  specs: readonly SeriesSpec[],
  palette: ChartPalette
): ResolvedSeries[] {
  const colors = paletteSeries(palette);
  const seen = new Set<string>();
  const resolved: ResolvedSeries[] = [];
  for (const spec of specs) {
    if (!spec || typeof spec.key !== "string" || spec.key.length === 0 || seen.has(spec.key)) {
      continue;
    }
    seen.add(spec.key);
    resolved.push({
      key: spec.key,
      label: spec.label ?? spec.key,
      color: spec.color ?? colors[resolved.length % colors.length],
    });
  }
  return resolved;
}

export function toNumericValue(value: unknown): number | null {
  if (typeof value === "number") return Number.isFinite(value) ? value : null;
  if (typeof value === "string" && value.trim() !== "") {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : null;
  }
  return null;
}

export function normalizeNumericValues(values: readonly NumericValue[]): Array<number | null> {
  return values.map((value) => (typeof value === "number" && Number.isFinite(value) ? value : null));
}

export function defaultMargins(layout: ChartLayout): Margins {
  return layout === "horizontal"
    ? { top: 12, right: 18, bottom: 30, left: 72 }
    : { top: 12, right: 16, bottom: 30, left: 44 };
}

export function computePlot(
  width: number,
  height: number,
  margins: Partial<Margins> | undefined,
  layout: ChartLayout
): { plot: PlotRect; margins: Margins } {
  const base = defaultMargins(layout);
  const resolved: Margins = {
    top: Math.max(0, margins?.top ?? base.top),
    right: Math.max(0, margins?.right ?? base.right),
    bottom: Math.max(0, margins?.bottom ?? base.bottom),
    left: Math.max(0, margins?.left ?? base.left),
  };
  const plotWidth = Math.max(1, width - resolved.left - resolved.right);
  const plotHeight = Math.max(1, height - resolved.top - resolved.bottom);
  return {
    margins: resolved,
    plot: { x: resolved.left, y: resolved.top, width: plotWidth, height: plotHeight },
  };
}

function inferXKind(
  data: readonly Datum[],
  xKey: string,
  xType: CartesianModelOptions["xType"],
  band: boolean
): "band" | "linear" | "time" {
  if (band) return "band";
  if (xType === "category") return "band";
  if (xType === "time") return "time";
  if (xType === "number") return "linear";
  let hasNumber = false;
  let hasString = false;
  let hasDate = false;
  for (const datum of data) {
    const value = datum?.[xKey];
    if (value instanceof Date) hasDate = true;
    else if (typeof value === "number" && Number.isFinite(value)) hasNumber = true;
    else if (typeof value === "string" && value !== "") hasString = true;
  }
  if (hasDate) return "time";
  if (hasNumber && !hasString) return "linear";
  return "band";
}

/** Compute the value domain (optionally stacked) before nice(). */
function rawValueExtent(
  series: readonly ResolvedSeries[],
  points: Record<string, DataPoint[]>,
  count: number,
  stacked: boolean,
  includeZero: boolean,
  explicit?: readonly [number, number]
): [number, number] {
  if (explicit) {
    const [a, b] = explicit;
    return a <= b ? [a, b] : [b, a];
  }
  let min = Infinity;
  let max = -Infinity;
  if (stacked) {
    for (let i = 0; i < count; i += 1) {
      let positive = 0;
      let negative = 0;
      for (const s of series) {
        const value = points[s.key]?.[i]?.value ?? null;
        if (value == null) continue;
        if (value >= 0) positive += value;
        else negative += value;
      }
      min = Math.min(min, negative);
      max = Math.max(max, positive);
    }
  } else {
    for (const s of series) {
      for (const point of points[s.key] ?? []) {
        if (point.value == null) continue;
        if (point.value < min) min = point.value;
        if (point.value > max) max = point.value;
      }
    }
  }
  if (!Number.isFinite(min) || !Number.isFinite(max)) return [0, 1];
  if (includeZero) {
    min = Math.min(min, 0);
    max = Math.max(max, 0);
  }
  if (min === max) {
    if (min === 0) return [0, 1];
    const pad = Math.abs(min) * 0.1;
    return [min - pad, max + pad];
  }
  return [min, max];
}

function computeStacks(
  series: readonly ResolvedSeries[],
  points: Record<string, DataPoint[]>,
  count: number
): Record<string, Array<[number, number]>> {
  const stacks: Record<string, Array<[number, number]>> = {};
  for (const s of series) stacks[s.key] = [];
  for (let i = 0; i < count; i += 1) {
    let positive = 0;
    let negative = 0;
    for (const s of series) {
      const value = points[s.key]?.[i]?.value ?? null;
      if (value == null) {
        stacks[s.key][i] = [0, 0];
      } else if (value >= 0) {
        stacks[s.key][i] = [positive, positive + value];
        positive += value;
      } else {
        stacks[s.key][i] = [negative + value, negative];
        negative += value;
      }
    }
  }
  return stacks;
}

/* -------------------------------------------------------------------------- */
/* Cartesian model                                                            */
/* -------------------------------------------------------------------------- */

export function buildCartesianModel(options: CartesianModelOptions): CartesianModel {
  const {
    data,
    xKey,
    width,
    height,
    layout = "vertical",
    palette,
    tickCount = 5,
  } = options;
  const series = resolveSeries(options.series, palette);
  const stacked = Boolean(options.stacked);
  const includeZero = Boolean(options.includeZero);
  const band = options.band ?? layout === "horizontal";
  const xKind = layout === "horizontal" ? "band" : inferXKind(data, xKey, options.xType, band);
  const { plot, margins } = computePlot(width, height, options.margins, layout);

  const rawX = data.map((datum) => datum?.[xKey]);
  // Series-independent points (values only).
  const points: Record<string, DataPoint[]> = {};
  for (const s of series) {
    points[s.key] = data.map((datum, index) => ({
      index,
      datum,
      x: rawX[index],
      value: toNumericValue(datum?.[s.key]),
    }));
  }

  let xScale: CartesianModel["xScale"];
  let yScale: CartesianModel["yScale"];
  let xValues: unknown[] = [...rawX];

  // Value extent first so both orientations can build their scales.
  const extent = rawValueExtent(
    series,
    points,
    data.length,
    stacked,
    includeZero,
    options.valueDomain
  );

  if (layout === "horizontal") {
    const keys = Array.from(new Set(rawX.map((value) => String(value ?? ""))));
    const validKeys = keys.length > 0 ? keys : [""];
    yScale = createBandScale(validKeys, [plot.y, plot.y + plot.height], {
      paddingInner: 0.24,
      paddingOuter: 0.12,
    });
    const valueDomain: [number, number] = options.valueDomain
      ? [extent[0], extent[1]]
      : niceDomain(extent[0], extent[1], tickCount);
    xScale = createLinearScale(valueDomain, [plot.x, plot.x + plot.width]);
    xValues = rawX;
  } else {
    // Horizontal (x) scale.
    if (xKind === "band") {
      const keys = Array.from(new Set(rawX.map((value) => String(value ?? ""))));
      xScale = createBandScale(keys.length > 0 ? keys : [""], [plot.x, plot.x + plot.width], {
        paddingInner: 0.24,
        paddingOuter: 0.12,
      });
    } else if (xKind === "time") {
      const numeric = rawX.map((value) => toNumericX(value)).filter((v): v is number => v != null);
      const lo = numeric.length ? Math.min(...numeric) : 0;
      const hi = numeric.length ? Math.max(...numeric) : 1;
      const [d0, d1] = niceTimeDomain(lo, hi, tickCount);
      xScale = createTimeScale([d0, d1], [plot.x, plot.x + plot.width]);
    } else {
      const numeric = rawX.map((value) => toNumericX(value)).filter((v): v is number => v != null);
      const lo = numeric.length ? Math.min(...numeric) : 0;
      const hi = numeric.length ? Math.max(...numeric) : 1;
      const [d0, d1] = niceDomain(lo, hi, axisTickBudget(plot.width, 72));
      xScale = createLinearScale([d0, d1], [plot.x, plot.x + plot.width]);
    }

    // Vertical (y) value scale, top-down range.
    let valueDomain: [number, number];
    if (options.valueDomain) {
      valueDomain = [extent[0], extent[1]];
    } else {
      valueDomain = niceDomain(extent[0], extent[1], tickCount);
    }
    yScale = createLinearScale(valueDomain, [plot.y + plot.height, plot.y]);
  }

  const valueScale = layout === "horizontal" ? xScale : yScale;
  const valueDomain: readonly [number, number] =
    valueScale.type === "band" ? [0, 1] : valueScale.domain;

  const model: CartesianModel = {
    kind: "cartesian",
    layout,
    width,
    height,
    plot,
    margins,
    data,
    xKey,
    series,
    xScale,
    yScale,
    valueDomain,
    stacked,
    points,
    stacks: stacked ? computeStacks(series, points, data.length) : undefined,
    xValues,
    orientation: layout,
    xType: xKind,
  };
  return model;
}

/* -------------------------------------------------------------------------- */
/* Geometry helpers                                                           */
/* -------------------------------------------------------------------------- */

/** Screen-space x position for a datum row on the category/x axis. */
export function xPosition(model: CartesianModel, index: number): number {
  const raw = model.xValues[index];
  if (model.xScale.type === "band") return model.xScale.center(String(raw ?? ""));
  const numeric = toNumericX(raw);
  return model.xScale.scale(numeric ?? index);
}

/** Screen-space y position for a datum row on the category/y axis. */
export function yPosition(model: CartesianModel, index: number, value: number): number {
  if (model.yScale.type === "band") {
    return model.yScale.center(String(model.xValues[index] ?? ""));
  }
  return model.yScale.scale(value);
}

/** Screen position for a cartesian point (value for vertical, category key for horizontal). */
export function pointPosition(
  model: CartesianModel,
  index: number,
  value: number
): { x: number; y: number } {
  if (model.layout === "horizontal") {
    const key = String(model.xValues[index] ?? "");
    const y = model.yScale.type === "band" ? model.yScale.center(key) : model.yScale.scale(index);
    const x = model.xScale.type === "band" ? model.xScale.center(String(value)) : model.xScale.scale(value);
    return { x, y };
  }
  return { x: xPosition(model, index), y: yPosition(model, index, value) };
}

/** Ordered tick values for the screen x axis. */
export function xAxisTicks(model: CartesianModel, count?: number): unknown[] {
  const budget = count ?? axisTickBudget(model.plot.width, model.xType === "band" ? 76 : 72);
  const scale = model.xScale;
  if (scale.type === "band") {
    const rawDomain = scale.domain;
    if (rawDomain.length <= budget) {
      // Return the raw values (preserving Date/number types when possible).
      const firstByKey = new Map<string, unknown>();
      model.xValues.forEach((value) => {
        const key = String(value ?? "");
        if (!firstByKey.has(key)) firstByKey.set(key, value);
      });
      return rawDomain.map((key) => firstByKey.get(key) ?? key);
    }
    const step = Math.ceil(rawDomain.length / budget);
    const firstByKey = new Map<string, unknown>();
    model.xValues.forEach((value) => {
      const key = String(value ?? "");
      if (!firstByKey.has(key)) firstByKey.set(key, value);
    });
    return rawDomain.filter((_, i) => i % step === 0).map((key) => firstByKey.get(key) ?? key);
  }
  const ticks = scale.ticks(budget);
  // Hide ticks outside the scale domain (time/nice domain may be wider).
  return ticks.filter((value) => value >= scale.domain[0] - 1e-9 && value <= scale.domain[1] + 1e-9);
}

/** Ordered tick values for the screen y axis. */
export function yAxisTicks(model: CartesianModel, count?: number): unknown[] {
  const budget = count ?? axisTickBudget(model.plot.height, 34);
  const scale = model.yScale;
  if (scale.type === "band") {
    const domain = scale.domain;
    if (domain.length <= budget) return [...domain];
    const step = Math.ceil(domain.length / budget);
    return domain.filter((_, i) => i % step === 0);
  }
  return scale
    .ticks(budget)
    .filter((value) => value >= scale.domain[0] - 1e-9 && value <= scale.domain[1] + 1e-9);
}

export function valueTickStep(values: readonly unknown[]): number {
  const numeric = values.filter((v): v is number => typeof v === "number" && Number.isFinite(v));
  if (numeric.length < 2) return 0;
  for (let i = 1; i < numeric.length; i += 1) {
    const diff = Math.abs(numeric[i] - numeric[i - 1]);
    if (diff > 0) return diff;
  }
  return 0;
}

/* -------------------------------------------------------------------------- */
/* Radial model                                                               */
/* -------------------------------------------------------------------------- */

export interface RadialModelOptions {
  data: readonly Datum[];
  labelKey: string;
  valueKey: string;
  width: number;
  height: number;
  palette: ChartPalette;
  innerRadiusRatio?: number;
  margins?: Partial<Margins>;
}

export function buildRadialModel(options: RadialModelOptions): RadialModel {
  const { data, labelKey, valueKey, width, height, palette } = options;
  const colors = paletteSeries(palette);
  const top = options.margins?.top ?? 8;
  const right = options.margins?.right ?? 8;
  const bottom = options.margins?.bottom ?? 8;
  const left = options.margins?.left ?? 8;
  const availableWidth = Math.max(16, width - left - right);
  const availableHeight = Math.max(16, height - top - bottom);
  const ring = Math.max(16, Math.min(availableWidth, availableHeight));
  const outerRadius = ring / 2;
  const ratio = Math.min(0.9, Math.max(0, options.innerRadiusRatio ?? 0.62));
  const innerRadius = Math.max(0, Math.min(outerRadius * ratio, outerRadius - 1));
  const plot: PlotRect = {
    x: left + (availableWidth - ring) / 2,
    y: top + (availableHeight - ring) / 2,
    width: ring,
    height: ring,
  };
  const items: RadialItem[] = data.map((datum, index) => {
    const raw = toNumericValue(datum?.[valueKey]);
    const color = typeof datum?.color === "string" && datum.color.length > 0
      ? datum.color
      : colors[index % colors.length];
    return {
      index,
      datum,
      label: String(datum?.[labelKey] ?? ""),
      value: raw != null && raw > 0 ? raw : 0,
      color,
    };
  });
  const total = items.reduce((sum, item) => sum + item.value, 0);
  let cursor = 0;
  const angles = items.map((item) => {
    const sweep = total > 0 ? (item.value / total) * 360 : 0;
    const start = cursor;
    cursor += sweep;
    return { start, end: cursor };
  });
  return {
    kind: "radial",
    width,
    height,
    plot,
    cx: plot.x + plot.width / 2,
    cy: plot.y + plot.height / 2,
    innerRadius,
    outerRadius,
    total,
    items,
    angles,
  };
}

/** Convert a polar angle (degrees clockwise from 12 o'clock) to coordinates. */
export function polarPoint(cx: number, cy: number, radius: number, angle: number) {
  const rad = ((angle - 90) * Math.PI) / 180;
  return { x: cx + radius * Math.cos(rad), y: cy + radius * Math.sin(rad) };
}

/** Which slice is under a point (px, py), or null outside the ring. */
export function radialIndexAt(model: RadialModel, px: number, py: number): number | null {
  if (model.total <= 0 || model.items.length === 0) return null;
  const dx = px - model.cx;
  const dy = py - model.cy;
  const distance = Math.hypot(dx, dy);
  if (distance > model.outerRadius + 4 || distance < Math.max(0, model.innerRadius - 4)) {
    return null;
  }
  // atan2 from 12 o'clock, clockwise, normalized to [0, 360).
  let angle = (Math.atan2(dx, -dy) * 180) / Math.PI;
  angle = ((angle % 360) + 360) % 360;
  for (let i = 0; i < model.items.length; i += 1) {
    const a = model.angles[i];
    if (angle >= a.start && angle < a.end) return i;
  }
  return model.items.length - 1;
}

/* -------------------------------------------------------------------------- */
/* Hit testing                                                                */
/* -------------------------------------------------------------------------- */

function nearestBandIndex(scale: BandScale, position: number): number {
  const domain = scale.domain;
  if (domain.length === 0) return -1;
  let best = 0;
  let bestDistance = Infinity;
  for (let i = 0; i < domain.length; i += 1) {
    const center = scale.center(domain[i]);
    const distance = Math.abs(center - position);
    if (distance < bestDistance) {
      bestDistance = distance;
      best = i;
    }
  }
  return best;
}

/**
 * Nearest datum row for a pointer position in chart-local pixels.
 * Vertical charts resolve along x; horizontal bars resolve along y.
 */
export function nearestIndexAt(
  model: CartesianModel,
  px: number,
  py: number
): number | null {
  const count = model.data.length;
  if (count === 0) return null;

  if (model.layout === "horizontal") {
    if (model.yScale.type === "band") {
      const domainIndex = nearestBandIndex(model.yScale, py);
      // Map the band domain index back to the first datum with that key.
      const key = model.yScale.domain[domainIndex];
      const found = model.xValues.findIndex((value) => String(value ?? "") === key);
      return found >= 0 ? found : null;
    }
    return null;
  }

  if (model.xScale.type === "band") {
    const domainIndex = nearestBandIndex(model.xScale, px);
    const key = model.xScale.domain[domainIndex];
    const found = model.xValues.findIndex((value) => String(value ?? "") === key);
    return found >= 0 ? found : null;
  }

  // Continuous x: compare against scaled numeric positions.
  const target = model.xScale.invert(px);
  let bestIndex = -1;
  let bestDistance = Infinity;
  for (let i = 0; i < count; i += 1) {
    const numeric = toNumericX(model.xValues[i]);
    if (numeric == null) continue;
    const distance = Math.abs(numeric - target);
    if (distance < bestDistance) {
      bestDistance = distance;
      bestIndex = i;
    }
  }
  return bestIndex >= 0 ? bestIndex : null;
}

/** Whether the pointer is inside the plot rect (with a small tolerance). */
export function isInsidePlot(model: CartesianModel, px: number, py: number): boolean {
  const { plot } = model;
  const pad = 12;
  return (
    px >= plot.x - pad &&
    px <= plot.x + plot.width + pad &&
    py >= plot.y - pad &&
    py <= plot.y + plot.height + pad
  );
}

export { axisTickBudget };
