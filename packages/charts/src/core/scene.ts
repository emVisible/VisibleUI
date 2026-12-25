import { downsampleLTTB } from "./downsample";
import {
  defaultXLabel,
  formatNumber,
  formatPercent,
  formatTimeValue,
  formatTickValue,
} from "./format";
import {
  nearestIndexAt,
  pointPosition,
  valueTickStep,
  xAxisTicks,
  xPosition,
  yAxisTicks,
} from "./model";
import type {
  CartesianModel,
  ChartPalette,
  ChartSummary,
  Datum,
  RadialModel,
  SceneNode,
  ScenePoint,
  SceneStats,
  TextAnchor,
  ValueFormatter,
} from "./types";

const AXIS_FONT_SIZE = 11;
const DEFAULT_HALF_PIXEL = 0.5;

function crisp(value: number): number {
  return Math.round(value) + DEFAULT_HALF_PIXEL;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

function estimateTextWidth(text: string, fontSize: number): number {
  return text.length * fontSize * 0.62;
}

function fitXLabel(
  x: number,
  text: string,
  chartWidth: number,
  fontSize = AXIS_FONT_SIZE
): { x: number; anchor: TextAnchor } {
  const half = estimateTextWidth(text, fontSize) / 2;
  if (x - half < 2) return { x: 2, anchor: "start" };
  if (x + half > chartWidth - 2) return { x: chartWidth - 2, anchor: "end" };
  return { x, anchor: "middle" };
}

function truncateText(text: string, maxWidth: number, fontSize = AXIS_FONT_SIZE): string {
  if (estimateTextWidth(text, fontSize) <= maxWidth) return text;
  const maxChars = Math.max(1, Math.floor(maxWidth / (fontSize * 0.62)));
  if (maxChars <= 1) return "…";
  return `${text.slice(0, Math.max(1, maxChars - 1))}…`;
}

function clampZero(model: CartesianModel): number {
  const [min, max] = model.valueDomain;
  if (min > 0) return min;
  if (max < 0) return max;
  return 0;
}

function formatXValue(
  model: CartesianModel,
  value: unknown,
  format?: (value: unknown, index?: number) => string,
  index?: number,
  locale = "en-US"
): string {
  if (format) return format(value, index);
  if (model.xType === "time") {
    const numeric = value instanceof Date ? value.getTime() : typeof value === "number" ? value : Number(value);
    return formatTimeValue(numeric, model.xScale.type === "band" ? 86_400_000 : (model.xScale.domain[1] - model.xScale.domain[0]), locale);
  }
  return defaultXLabel(value);
}

/* -------------------------------------------------------------------------- */
/* Grid                                                                       */
/* -------------------------------------------------------------------------- */

export interface GridSceneOptions {
  /** Lines crossing the value axis (default true). */
  value?: boolean;
  /** Lines crossing the category / continuous x axis (default false). */
  category?: boolean;
  tickCount?: number;
}

/** Hairline grid lines inside the plot rect. */
export function buildGridScene(
  model: CartesianModel,
  palette: ChartPalette,
  options: GridSceneOptions = {}
): SceneNode[] {
  const showValue = options.value ?? true;
  const showCategory = options.category ?? false;
  const nodes: SceneNode[] = [];
  const { plot } = model;

  if (model.layout === "vertical") {
    if (showValue) {
      const ticks = yAxisTicks(model, options.tickCount);
      ticks.forEach((tick, index) => {
        const y = model.yScale.type === "band" ? model.yScale.center(String(tick)) : model.yScale.scale(tick as number);
        if (y < plot.y - 1 || y > plot.y + plot.height + 1) return;
        nodes.push({
          kind: "line",
          key: `grid-y-${index}`,
          x1: plot.x,
          y1: crisp(y),
          x2: plot.x + plot.width,
          y2: crisp(y),
          stroke: palette.grid,
          strokeWidth: 1,
        });
      });
    }
    if (showCategory) {
      const ticks = xAxisTicks(model, options.tickCount);
      ticks.forEach((tick, index) => {
        const x =
          model.xScale.type === "band"
            ? model.xScale.center(String(tick ?? ""))
            : model.xScale.scale(typeof tick === "number" ? tick : Number(tick));
        if (x < plot.x - 1 || x > plot.x + plot.width + 1) return;
        nodes.push({
          kind: "line",
          key: `grid-x-${index}`,
          x1: crisp(x),
          y1: plot.y,
          x2: crisp(x),
          y2: plot.y + plot.height,
          stroke: palette.grid,
          strokeWidth: 1,
        });
      });
    }
    return nodes;
  }

  // Horizontal bar layout: values live on x, categories on y.
  if (showValue) {
    const ticks = xAxisTicks(model, options.tickCount);
    ticks.forEach((tick, index) => {
      if (typeof tick !== "number") return;
      const x = model.xScale.type === "band" ? model.xScale.center(String(tick)) : model.xScale.scale(tick);
      if (x < plot.x - 1 || x > plot.x + plot.width + 1) return;
      nodes.push({
        kind: "line",
        key: `grid-x-${index}`,
        x1: crisp(x),
        y1: plot.y,
        x2: crisp(x),
        y2: plot.y + plot.height,
        stroke: palette.grid,
        strokeWidth: 1,
      });
    });
  }
  if (showCategory) {
    const ticks = yAxisTicks(model, options.tickCount);
    ticks.forEach((tick, index) => {
      const y = model.yScale.type === "band" ? model.yScale.center(String(tick)) : model.yScale.scale(tick as number);
      nodes.push({
        kind: "line",
        key: `grid-y-${index}`,
        x1: plot.x,
        y1: crisp(y),
        x2: plot.x + plot.width,
        y2: crisp(y),
        stroke: palette.grid,
        strokeWidth: 1,
      });
    });
  }
  return nodes;
}

/* -------------------------------------------------------------------------- */
/* Axes                                                                       */
/* -------------------------------------------------------------------------- */

export interface XAxisSceneOptions {
  tickCount?: number;
  format?: (value: unknown, index?: number) => string;
  locale?: string;
  /** Draw the axis baseline (default true). */
  line?: boolean;
  /** Hide tick labels but keep ticks/line. */
  hideLabels?: boolean;
}

export function buildXAxisScene(
  model: CartesianModel,
  palette: ChartPalette,
  options: XAxisSceneOptions = {}
): SceneNode[] {
  const { plot } = model;
  const nodes: SceneNode[] = [];
  const axisY = plot.y + plot.height;
  const locale = options.locale ?? "en-US";
  if (options.line !== false) {
    nodes.push({
      kind: "line",
      key: "axis-x",
      x1: plot.x,
      y1: crisp(axisY),
      x2: plot.x + plot.width,
      y2: crisp(axisY),
      stroke: palette.axis,
      strokeWidth: 1,
    });
  }
  if (options.hideLabels) return nodes;
  const ticks = xAxisTicks(model, options.tickCount);

  if (model.xScale.type === "band") {
    ticks.forEach((tick, index) => {
      const label = formatXValue(model, tick, options.format, index, locale);
      if (!label) return;
      const x = model.xScale.type === "band" ? model.xScale.center(String(tick ?? "")) : 0;
      nodes.push({
        kind: "line",
        key: `tick-x-${index}`,
        x1: crisp(x),
        y1: axisY,
        x2: crisp(x),
        y2: axisY + 4,
        stroke: palette.axis,
        strokeWidth: 1,
      });
      const fitted = fitXLabel(x, label, model.width);
      nodes.push({
        kind: "text",
        key: `label-x-${index}`,
        x: fitted.x,
        y: axisY + 7,
        text: label,
        fill: palette.label,
        font: "mono",
        fontSize: AXIS_FONT_SIZE,
        anchor: fitted.anchor,
        baseline: "hanging",
      });
    });
    return nodes;
  }

  const step = valueTickStep(ticks);
  ticks.forEach((tick, index) => {
    if (typeof tick !== "number") return;
    const x = model.xScale.type === "band" ? 0 : model.xScale.scale(tick);
    if (x < plot.x - 0.5 || x > plot.x + plot.width + 0.5) return;
    nodes.push({
      kind: "line",
      key: `tick-x-${index}`,
      x1: crisp(x),
      y1: axisY,
      x2: crisp(x),
      y2: axisY + 4,
      stroke: palette.axis,
      strokeWidth: 1,
    });
    const label = options.format
      ? options.format(tick, index)
      : model.xType === "time"
        ? formatXValue(model, tick, undefined, index, locale)
        : formatTickValue(tick, step || valueTickStep(model.xScale.ticks(6)), locale);
    if (!label) return;
    const fitted = fitXLabel(x, label, model.width);
    nodes.push({
      kind: "text",
      key: `label-x-${index}`,
      x: fitted.x,
      y: axisY + 7,
      text: label,
      fill: palette.label,
      font: "mono",
      fontSize: AXIS_FONT_SIZE,
      anchor: fitted.anchor,
      baseline: "hanging",
    });
  });
  return nodes;
}

export interface YAxisSceneOptions {
  tickCount?: number;
  format?: (value: unknown, index?: number) => string;
  locale?: string;
  line?: boolean;
  hideLabels?: boolean;
}

export function buildYAxisScene(
  model: CartesianModel,
  palette: ChartPalette,
  options: YAxisSceneOptions = {}
): SceneNode[] {
  const { plot } = model;
  const nodes: SceneNode[] = [];
  const axisX = plot.x;
  const locale = options.locale ?? "en-US";
  if (options.line !== false) {
    nodes.push({
      kind: "line",
      key: "axis-y",
      x1: crisp(axisX),
      y1: plot.y,
      x2: crisp(axisX),
      y2: plot.y + plot.height,
      stroke: palette.axis,
      strokeWidth: 1,
    });
  }
  if (options.hideLabels) return nodes;
  const ticks = yAxisTicks(model, options.tickCount);

  if (model.yScale.type === "band") {
    const maxWidth = Math.max(20, plot.x - 14);
    ticks.forEach((tick, index) => {
      const label = options.format ? options.format(tick, index) : String(tick ?? "");
      if (!label) return;
      const key = String(tick ?? "");
      const y = model.yScale.type === "band" ? model.yScale.center(key) : 0;
      nodes.push({
        kind: "line",
        key: `tick-y-${index}`,
        x1: axisX - 4,
        y1: crisp(y),
        x2: axisX,
        y2: crisp(y),
        stroke: palette.axis,
        strokeWidth: 1,
      });
      nodes.push({
        kind: "text",
        key: `label-y-${index}`,
        x: axisX - 8,
        y,
        text: truncateText(label, maxWidth),
        fill: palette.label,
        font: "mono",
        fontSize: AXIS_FONT_SIZE,
        anchor: "end",
        baseline: "middle",
      });
    });
    return nodes;
  }

  const numericTicks = ticks.filter((tick): tick is number => typeof tick === "number");
  const step = valueTickStep(numericTicks);
  numericTicks.forEach((tick, index) => {
    const y = model.yScale.type === "band" ? 0 : model.yScale.scale(tick);
    if (y < plot.y - 0.5 || y > plot.y + plot.height + 0.5) return;
    nodes.push({
      kind: "line",
      key: `tick-y-${index}`,
      x1: axisX - 4,
      y1: crisp(y),
      x2: axisX,
      y2: crisp(y),
      stroke: palette.axis,
      strokeWidth: 1,
    });
    const label = options.format ? options.format(tick, index) : formatTickValue(tick, step, locale);
    if (!label) return;
    nodes.push({
      kind: "text",
      key: `label-y-${index}`,
      x: axisX - 8,
      y,
      text: label,
      fill: palette.label,
      font: "mono",
      fontSize: AXIS_FONT_SIZE,
      anchor: "end",
      baseline: "middle",
    });
  });
  return nodes;
}

/* -------------------------------------------------------------------------- */
/* Marks                                                                      */
/* -------------------------------------------------------------------------- */

export interface LineMarkSceneOptions {
  seriesKey: string;
  color?: string;
  strokeWidth?: number;
  /** Show point markers. `"auto"` shows them for short series. */
  showPoints?: boolean | "auto";
  /** Downsample long segments to about 2 samples per pixel. */
  downsampling?: boolean;
}

interface SegmentPoint {
  original: number;
  x: number;
  y: number;
  lower?: number;
}

function seriesColor(model: CartesianModel, seriesKey: string, fallback: string): string {
  return model.series.find((series) => series.key === seriesKey)?.color ?? fallback;
}

function buildLineSegments(model: CartesianModel, seriesKey: string): SegmentPoint[][] {
  const points = model.points[seriesKey];
  if (!points) return [];
  const entries: Array<{ original: number; x: number; y: number }> = [];
  points.forEach((point) => {
    if (point.value == null) return;
    const pos = pointPosition(model, point.index, point.value);
    entries.push({ original: point.index, x: pos.x, y: pos.y });
  });
  // Continuous x must be ordered by screen x for line geometry.
  if (model.layout === "vertical" && model.xType !== "band") {
    entries.sort((a, b) => a.x - b.x || a.original - b.original);
  }
  const segments: Array<Array<{ original: number; x: number; y: number }>> = [];
  let current: Array<{ original: number; x: number; y: number }> = [];
  let previousIndex = -2;
  for (const entry of entries) {
    // Preserve null gaps as separate line segments.
    if (current.length > 0 && hasNullGap(model, seriesKey, previousIndex, entry.original)) {
      segments.push(current);
      current = [];
    }
    current.push(entry);
    previousIndex = entry.original;
  }
  if (current.length > 0) segments.push(current);
  return segments.map((segment) =>
    segment.map((entry) => ({ original: entry.original, x: entry.x, y: entry.y }))
  );
}

function hasNullGap(
  model: CartesianModel,
  seriesKey: string,
  previousIndex: number,
  nextIndex: number
): boolean {
  const points = model.points[seriesKey];
  if (!points) return false;
  if (model.xType === "band" && model.layout === "vertical") {
    // On a category axis, nulls only break the line if consecutive rows are nullable.
    const lo = Math.min(previousIndex, nextIndex);
    const hi = Math.max(previousIndex, nextIndex);
    if (hi - lo <= 1) return false;
    for (let i = lo + 1; i < hi; i += 1) if (points[i]?.value == null) return true;
    return false;
  }
  const lo = Math.min(previousIndex, nextIndex);
  const hi = Math.max(previousIndex, nextIndex);
  for (let i = lo + 1; i < hi; i += 1) {
    if (points[i]?.value == null) return true;
  }
  return false;
}

function sampleSegmentPoints(
  segment: SegmentPoint[],
  threshold: number
): SegmentPoint[] {
  if (threshold <= 0 || segment.length <= threshold || threshold < 3) {
    return threshold === 2 && segment.length > 2
      ? [segment[0], segment[segment.length - 1]]
      : segment;
  }
  const sampled = downsampleLTTB(
    segment.map((point, index) => ({ x: point.x, y: point.y, index })),
    threshold
  );
  return sampled.map((sample) => segment[sample.index]);
}

export function buildLineMarkScene(
  model: CartesianModel,
  palette: ChartPalette,
  options: LineMarkSceneOptions
): SceneNode[] {
  const color = options.color ?? seriesColor(model, options.seriesKey, palette.series[0] ?? palette.axis);
  const strokeWidth = options.strokeWidth ?? 1.75;
  const nodes: SceneNode[] = [];
  const segments = buildLineSegments(model, options.seriesKey);
  const totalPoints = model.points[options.seriesKey]?.length ?? 0;
  const showPoints =
    options.showPoints === true || (options.showPoints === "auto" && totalPoints > 0 && totalPoints <= 24);
  const threshold = options.downsampling === false ? 0 : Math.max(64, Math.floor(model.plot.width * 2));

  segments.forEach((segment, segmentIndex) => {
    const points = options.downsampling === false ? segment : sampleSegmentPoints(segment, threshold);
    if (points.length >= 2) {
      nodes.push({
        kind: "polyline",
        key: `line-${options.seriesKey}-${segmentIndex}`,
        points: points.map((point) => ({ x: point.x, y: point.y })),
        stroke: color,
        strokeWidth,
      });
    }
    if (showPoints || points.length === 1) {
      points.forEach((point, index) => {
        nodes.push({
          kind: "circle",
          key: `dot-${options.seriesKey}-${segmentIndex}-${index}`,
          cx: point.x,
          cy: point.y,
          r: points.length === 1 ? 2.25 : 2.5,
          fill: color,
          stroke: palette.background,
          strokeWidth: 1,
        });
      });
    }
  });
  return nodes;
}

export interface AreaMarkSceneOptions {
  seriesKey: string;
  color?: string;
  fillOpacity?: number;
  strokeWidth?: number;
  showLine?: boolean;
  downsampling?: boolean;
}

export function buildAreaMarkScene(
  model: CartesianModel,
  palette: ChartPalette,
  options: AreaMarkSceneOptions
): SceneNode[] {
  const color = options.color ?? seriesColor(model, options.seriesKey, palette.series[0] ?? palette.axis);
  const fillOpacity = options.fillOpacity ?? 0.16;
  const strokeWidth = options.strokeWidth ?? 1.75;
  const nodes: SceneNode[] = [];
  const points = model.points[options.seriesKey];
  if (!points) return nodes;
  const stacks = model.stacks?.[options.seriesKey];
  const threshold = options.downsampling === false ? 0 : Math.max(64, Math.floor(model.plot.width * 2));
  const zeroValue = clampZero(model);

  // Build contiguous segments (null values create gaps).
  let segment: SegmentPoint[] = [];
  const flush = (segmentIndex: number) => {
    if (segment.length === 0) return;
    const sampled =
      options.downsampling === false ? segment : sampleSegmentPoints(segment, threshold);
    if (sampled.length >= 2) {
      const upper = sampled.map((p) => ({ x: p.x, y: p.y }));
      const lower = [...sampled].reverse().map((p) => ({ x: p.x, y: p.lower ?? p.y }));
      nodes.push({
        kind: "polygon",
        key: `area-${options.seriesKey}-${segmentIndex}`,
        points: [...upper, ...lower],
        fill: color,
        opacity: fillOpacity,
      });
      if (options.showLine !== false) {
        nodes.push({
          kind: "polyline",
          key: `area-line-${options.seriesKey}-${segmentIndex}`,
          points: upper,
          stroke: color,
          strokeWidth,
        });
      }
    } else if (sampled.length === 1) {
      nodes.push({
        kind: "circle",
        key: `area-dot-${options.seriesKey}-${segmentIndex}`,
        cx: sampled[0].x,
        cy: sampled[0].y,
        r: 2.25,
        fill: color,
      });
    }
    segment = [];
  };

  points.forEach((point) => {
    if (point.value == null) {
      flush(segment.length > 0 ? point.index : -1);
      return;
    }
    const upper = pointPosition(model, point.index, stacks ? stacks[point.index]?.[1] ?? point.value : point.value);
    let lowerValue = zeroValue;
    if (stacks) {
      const lower = stacks[point.index]?.[0] ?? 0;
      lowerValue = clamp(lower, model.valueDomain[0], model.valueDomain[1]);
    }
    const lowerY =
      model.layout === "horizontal"
        ? pointPosition(model, point.index, lowerValue).x
        : model.yScale.type === "band"
          ? upper.y
          : model.yScale.scale(lowerValue);
    segment.push({
      original: point.index,
      x: upper.x,
      y: upper.y,
      lower: model.layout === "horizontal" ? lowerY : lowerY,
    });
  });
  flush(points.length);
  return nodes;
}

export interface BarMarkSceneOptions {
  seriesKeys?: readonly string[];
  color?: string;
  colors?: Record<string, string>;
  /** Inner gap between grouped bars, as a ratio of the band width (0–0.3). */
  groupGap?: number;
}

export function buildBarMarkScene(
  model: CartesianModel,
  palette: ChartPalette,
  options: BarMarkSceneOptions = {}
): SceneNode[] {
  const nodes: SceneNode[] = [];
  const barKeys = (options.seriesKeys ?? model.series.map((series) => series.key)).filter(
    (key) => Boolean(model.points[key])
  );
  if (barKeys.length === 0) return nodes;
  const colors: Record<string, string> = {};
  model.series.forEach((series) => {
    colors[series.key] = series.color;
  });
  if (options.colors) Object.assign(colors, options.colors);
  if (options.color) for (const key of barKeys) colors[key] = options.color;

  const stacked = model.stacked && model.stacks != null;
  const gapRatio = clamp(options.groupGap ?? 0.14, 0, 0.3);
  const { plot } = model;

  model.data.forEach((_, dataIndex) => {
    if (model.layout === "vertical") {
      const bandKey = String(model.xValues[dataIndex] ?? "");
      if (model.xScale.type !== "band") return;
      const bandX = model.xScale.scale(bandKey);
      const bandWidth = model.xScale.bandwidth;
      const zeroY = model.yScale.type === "band" ? plot.y + plot.height : model.yScale.scale(clampZero(model));

      if (stacked && model.stacks) {
        for (const key of barKeys) {
          const stack = model.stacks[key]?.[dataIndex];
          const value = model.points[key]?.[dataIndex]?.value;
          if (!stack || value == null || value === 0) continue;
          const top = model.yScale.type === "band" ? zeroY : model.yScale.scale(stack[1]);
          const bottom = model.yScale.type === "band" ? zeroY : model.yScale.scale(stack[0]);
          const y = Math.min(top, bottom);
          const height = Math.abs(bottom - top);
          if (height <= 0) continue;
          nodes.push({
            kind: "rect",
            key: `bar-${key}-${dataIndex}`,
            x: bandX,
            y,
            width: bandWidth,
            height,
            fill: colors[key] ?? palette.series[0],
          });
        }
      } else {
        const count = barKeys.length;
        const gap = bandWidth * gapRatio;
        const barWidth = Math.max(1, (bandWidth - gap * (count - 1)) / count);
        barKeys.forEach((key, barIndex) => {
          const value = model.points[key]?.[dataIndex]?.value;
          if (value == null || value === 0) return;
          const valueY = model.yScale.type === "band" ? zeroY : model.yScale.scale(value);
          const y = Math.min(zeroY, valueY);
          const height = Math.abs(valueY - zeroY);
          if (height <= 0) return;
          nodes.push({
            kind: "rect",
            key: `bar-${key}-${dataIndex}`,
            x: bandX + barIndex * (barWidth + gap),
            y,
            width: barWidth,
            height,
            fill: colors[key] ?? palette.series[0],
          });
        });
      }
      return;
    }

    // Horizontal bars: categories on y, values on x.
    if (model.yScale.type !== "band") return;
    const bandKey = String(model.xValues[dataIndex] ?? "");
    const bandY = model.yScale.scale(bandKey);
    const bandHeight = model.yScale.bandwidth;
    const zeroX = model.xScale.type === "band" ? plot.x : model.xScale.scale(clampZero(model));

    if (stacked && model.stacks) {
      for (const key of barKeys) {
        const stack = model.stacks[key]?.[dataIndex];
        const value = model.points[key]?.[dataIndex]?.value;
        if (!stack || value == null || value === 0) continue;
        const startX = model.xScale.type === "band" ? zeroX : model.xScale.scale(stack[0]);
        const endX = model.xScale.type === "band" ? zeroX : model.xScale.scale(stack[1]);
        const x = Math.min(startX, endX);
        const width = Math.abs(endX - startX);
        if (width <= 0) continue;
        nodes.push({
          kind: "rect",
          key: `bar-${key}-${dataIndex}`,
          x,
          y: bandY,
          width,
          height: bandHeight,
          fill: colors[key] ?? palette.series[0],
        });
      }
    } else {
      const count = barKeys.length;
      const gap = bandHeight * gapRatio;
      const barHeight = Math.max(1, (bandHeight - gap * (count - 1)) / count);
      barKeys.forEach((key, barIndex) => {
        const value = model.points[key]?.[dataIndex]?.value;
        if (value == null || value === 0) return;
        const valueX = model.xScale.type === "band" ? zeroX : model.xScale.scale(value);
        const x = Math.min(zeroX, valueX);
        const width = Math.abs(valueX - zeroX);
        if (width <= 0) return;
        nodes.push({
          kind: "rect",
          key: `bar-${key}-${dataIndex}`,
          x,
          y: bandY + barIndex * (barHeight + gap),
          width,
          height: barHeight,
          fill: colors[key] ?? palette.series[0],
        });
      });
    }
  });
  return nodes;
}

/* -------------------------------------------------------------------------- */
/* Radial (donut) marks                                                       */
/* -------------------------------------------------------------------------- */

export interface DonutMarkSceneOptions {
  /** Gap between slices in degrees. @default 1.2 */
  padAngle?: number;
}

export function buildDonutMarkScene(
  model: RadialModel,
  options: DonutMarkSceneOptions = {}
): SceneNode[] {
  const pad = Math.max(0, options.padAngle ?? 1.2);
  const nodes: SceneNode[] = [];
  model.items.forEach((item, index) => {
    const angle = model.angles[index];
    const sweep = angle.end - angle.start;
    if (!(sweep > 0) || !(item.value > 0)) return;
    const gap = Math.min(pad, sweep * 0.4);
    nodes.push({
      kind: "arc",
      key: `arc-${index}`,
      cx: model.cx,
      cy: model.cy,
      innerRadius: model.innerRadius,
      outerRadius: model.outerRadius,
      startAngle: angle.start + gap / 2,
      endAngle: angle.end - gap / 2,
      fill: item.color,
    });
  });
  return nodes;
}

export function buildRadialOverlayScene(
  model: RadialModel,
  palette: ChartPalette,
  activeIndex: number | null
): SceneNode[] {
  if (activeIndex == null) return [];
  const item = model.items[activeIndex];
  const angle = model.angles[activeIndex];
  if (!item || !angle || angle.end <= angle.start) return [];
  const gap = Math.min(1.2, (angle.end - angle.start) * 0.4);
  return [
    {
      kind: "arc",
      key: `arc-active-${activeIndex}`,
      cx: model.cx,
      cy: model.cy,
      innerRadius: model.innerRadius,
      outerRadius: model.outerRadius,
      startAngle: angle.start + gap / 2,
      endAngle: angle.end - gap / 2,
      fill: item.color,
      stroke: palette.crosshair,
      strokeWidth: 1.5,
    },
  ];
}

export interface DonutCenterSceneOptions {
  value?: string;
  label?: string;
  locale?: string;
}

export function buildDonutCenterScene(
  model: RadialModel,
  palette: ChartPalette,
  options: DonutCenterSceneOptions = {}
): SceneNode[] {
  const valueText = options.value ?? formatNumber(model.total, { locale: options.locale ?? "en-US" });
  const nodes: SceneNode[] = [
    {
      kind: "text",
      key: "donut-center-value",
      x: model.cx,
      y: options.label ? model.cy - 5 : model.cy,
      text: valueText,
      fill: palette.label,
      font: "serif",
      fontSize: Math.max(16, Math.min(28, model.innerRadius * 0.62)),
      fontWeight: 500,
      anchor: "middle",
      baseline: "middle",
    },
  ];
  if (options.label) {
    nodes.push({
      kind: "text",
      key: "donut-center-label",
      x: model.cx,
      y: model.cy + 15,
      text: options.label,
      fill: palette.labelMuted,
      font: "sans",
      fontSize: 11,
      anchor: "middle",
      baseline: "middle",
    });
  }
  return nodes;
}

/* -------------------------------------------------------------------------- */
/* Interaction overlay                                                        */
/* -------------------------------------------------------------------------- */

export interface CartesianOverlaySceneOptions {
  /** Draw active markers at each line/area point (default true for vertical). */
  points?: boolean;
  /** Tint the active category band (bar charts). */
  band?: boolean;
  dash?: readonly number[];
}

export function buildCartesianOverlayScene(
  model: CartesianModel,
  palette: ChartPalette,
  activeIndex: number | null,
  options: CartesianOverlaySceneOptions = {}
): SceneNode[] {
  if (activeIndex == null || activeIndex < 0 || activeIndex >= model.data.length) return [];
  const nodes: SceneNode[] = [];
  const { plot } = model;

  if (model.layout === "horizontal") {
    const bandKey = String(model.xValues[activeIndex] ?? "");
    const y = model.yScale.type === "band" ? model.yScale.center(bandKey) : plot.y + plot.height / 2;
    if (options.band !== false && model.yScale.type === "band") {
      nodes.push({
        kind: "rect",
        key: "active-band",
        x: plot.x,
        y: model.yScale.scale(bandKey),
        width: plot.width,
        height: model.yScale.bandwidth,
        fill: palette.selection,
        opacity: 0.7,
      });
    }
    nodes.push({
      kind: "line",
      key: "crosshair-x",
      x1: plot.x,
      y1: crisp(y),
      x2: plot.x + plot.width,
      y2: crisp(y),
      stroke: palette.crosshair,
      strokeWidth: 1,
      dash: options.dash ?? [3, 3],
    });
    return nodes;
  }

  const x = xPosition(model, activeIndex);
  if (options.band) {
    if (model.xScale.type === "band") {
      nodes.push({
        kind: "rect",
        key: "active-band",
        x: model.xScale.scale(String(model.xValues[activeIndex] ?? "")),
        y: plot.y,
        width: model.xScale.bandwidth,
        height: plot.height,
        fill: palette.selection,
        opacity: 0.7,
      });
    }
  }
  nodes.push({
    kind: "line",
    key: "crosshair-x",
    x1: crisp(x),
    y1: plot.y,
    x2: crisp(x),
    y2: plot.y + plot.height,
    stroke: palette.crosshair,
    strokeWidth: 1,
    dash: options.dash ?? [3, 3],
  });

  if (options.points !== false) {
    model.series.forEach((series) => {
      const point = model.points[series.key]?.[activeIndex];
      if (!point || point.value == null) return;
      const stack = model.stacked ? model.stacks?.[series.key]?.[activeIndex] : undefined;
      const activeValue = stack ? stack[1] : point.value;
      const position = pointPosition(model, activeIndex, activeValue);
      nodes.push({
        kind: "circle",
        key: `active-dot-${series.key}`,
        cx: position.x,
        cy: position.y,
        r: 3.5,
        fill: palette.background,
        stroke: series.color,
        strokeWidth: 2,
      });
    });
  }
  return nodes;
}

/* -------------------------------------------------------------------------- */
/* Sparkline                                                                  */
/* -------------------------------------------------------------------------- */

export interface SparklineSceneOptions {
  width: number;
  height: number;
  stroke?: string;
  /** Subtle area fill under the line; defaults to false. */
  fill?: boolean;
  downsampling?: boolean;
  padding?: number;
}

export interface SparklineSceneResult {
  scene: SceneNode[];
  min: number | null;
  max: number | null;
  latest: number | null;
}

/** Normalize nullable values into a compact sparkline scene. */
export function buildSparklineScene(
  values: ReadonlyArray<number | null | undefined>,
  palette: ChartPalette,
  options: SparklineSceneOptions
): SparklineSceneResult {
  const numbers = values.map((value) => (typeof value === "number" && Number.isFinite(value) ? value : null));
  const valid = numbers.filter((value): value is number => value != null);
  if (valid.length === 0) return { scene: [], min: null, max: null, latest: null };
  const min = Math.min(...valid);
  const max = Math.max(...valid);
  const latest = [...numbers].reverse().find((value): value is number => value != null) ?? null;
  const pad = options.padding ?? 3;
  const stroke = options.stroke ?? palette.series[0] ?? palette.axis;
  const left = pad;
  const right = options.width - pad;
  const top = pad;
  const bottom = options.height - pad;
  const span = max - min || 1;
  const xAt = (index: number) =>
    numbers.length <= 1 ? (left + right) / 2 : left + ((right - left) * index) / (numbers.length - 1);
  const yAt = (value: number) =>
    min === max ? (top + bottom) / 2 : bottom - ((value - min) / span) * (bottom - top);

  // Build contiguous segments and apply optional downsampling.
  const segments: Array<Array<{ x: number; y: number; original: number }>> = [];
  let segment: Array<{ x: number; y: number; original: number }> = [];
  numbers.forEach((value, index) => {
    if (value == null) {
      if (segment.length > 0) segments.push(segment);
      segment = [];
      return;
    }
    segment.push({ x: xAt(index), y: yAt(value), original: index });
  });
  if (segment.length > 0) segments.push(segment);

  const threshold = options.downsampling === false ? 0 : Math.max(16, Math.floor(options.width * 2));
  const scene: SceneNode[] = [];
  segments.forEach((raw, segmentIndex) => {
    const sampled =
      threshold > 0 && raw.length > threshold
        ? downsampleLTTB(
            raw.map((point, index) => ({ x: point.x, y: point.y, index })),
            threshold
          ).map((sample) => raw[sample.index])
        : raw;
    if (options.fill && sampled.length >= 2) {
      scene.push({
        kind: "polygon",
        key: `spark-fill-${segmentIndex}`,
        points: [
          ...sampled.map((p) => ({ x: p.x, y: p.y })),
          { x: sampled[sampled.length - 1].x, y: options.height - pad },
          { x: sampled[0].x, y: options.height - pad },
        ],
        fill: stroke,
        opacity: 0.1,
      });
    }
    if (sampled.length >= 2) {
      scene.push({
        kind: "polyline",
        key: `spark-line-${segmentIndex}`,
        points: sampled.map((p) => ({ x: p.x, y: p.y })),
        stroke,
        strokeWidth: 1.5,
      });
    } else if (sampled.length === 1) {
      scene.push({
        kind: "circle",
        key: `spark-dot-${segmentIndex}`,
        cx: sampled[0].x,
        cy: sampled[0].y,
        r: 1.75,
        fill: stroke,
      });
    }
  });
  if (latest != null) {
    const lastIndex = numbers.length - 1 - [...numbers].reverse().findIndex((value) => value != null);
    scene.push({
      kind: "circle",
      key: "spark-latest",
      cx: xAt(lastIndex),
      cy: yAt(latest),
      r: 2.25,
      fill: stroke,
    });
  }
  return { scene, min, max, latest };
}

/* -------------------------------------------------------------------------- */
/* Accessibility summary & stats                                              */
/* -------------------------------------------------------------------------- */

export interface CartesianSummaryOptions {
  kind?: string;
  title?: string;
  xLabel?: string;
  xFormat?: (value: unknown, index?: number) => string;
  valueFormat?: ValueFormatter;
  locale?: string;
}

export function buildCartesianSummary(
  model: CartesianModel,
  options: CartesianSummaryOptions = {}
): ChartSummary {
  const locale = options.locale ?? "en-US";
  const kind = options.kind ?? "Chart";
  const format = options.valueFormat ?? ((value: number) => formatNumber(value, { locale }));
  const seriesLabels = model.series.map((series) => series.label);
  const label = `${options.title ?? kind}: ${seriesLabels.join(", ")} (${model.data.length} points)`;
  const rangeParts = model.series.map((series) => {
    const values = (model.points[series.key] ?? [])
      .map((point) => point.value)
      .filter((value): value is number => value != null);
    if (values.length === 0) return `${series.label}: no data`;
    const min = Math.min(...values);
    const max = Math.max(...values);
    const latest = values[values.length - 1];
    return `${series.label} from ${format(min)} to ${format(max)}, latest ${format(latest)}`;
  });
  const description = `${label}. ${rangeParts.join("; ")}.`;
  const columns = [options.xLabel ?? "Category", ...seriesLabels];
  const rows = model.data.map((_, index) => [
    formatXValue(model, model.xValues[index], options.xFormat, index, locale),
    ...model.series.map((series) => {
      const value = model.points[series.key]?.[index]?.value;
      return value == null ? "—" : format(value);
    }),
  ]);
  return { label, description, columns, rows };
}

export function buildSparklineSummary(
  values: ReadonlyArray<number | null | undefined>,
  options: { title?: string; locale?: string; valueFormat?: ValueFormatter } = {}
): ChartSummary {
  const locale = options.locale ?? "en-US";
  const format = options.valueFormat ?? ((value: number) => formatNumber(value, { locale }));
  const numbers = values.map((value) => (typeof value === "number" && Number.isFinite(value) ? value : null));
  const valid = numbers.filter((value): value is number => value != null);
  const name = options.title ?? "Sparkline";
  if (valid.length === 0) {
    return { label: name, description: `${name}: no data.`, columns: ["Point", "Value"], rows: [] };
  }
  const min = Math.min(...valid);
  const max = Math.max(...valid);
  const latest = [...numbers].reverse().find((value): value is number => value != null) ?? valid[valid.length - 1];
  const description = `${name}: ${numbers.length} points, minimum ${format(min)}, maximum ${format(max)}, latest ${format(latest)}.`;
  const rows = numbers.map((value, index) => [String(index + 1), value == null ? "—" : format(value)]);
  return { label: name, description, columns: ["Point", "Value"], rows };
}

export function buildRadialSummary(
  model: RadialModel,
  options: { kind?: string; title?: string; locale?: string; valueFormat?: ValueFormatter } = {}
): ChartSummary {
  const locale = options.locale ?? "en-US";
  const format = options.valueFormat ?? ((value: number) => formatNumber(value, { locale }));
  const kind = options.kind ?? "Donut chart";
  const label = `${options.title ?? kind}: ${model.items.length} slices, total ${format(model.total)}`;
  const description = `${label}. ${model.items
    .map((item) => `${item.label} ${format(item.value)} (${formatPercent(model.total > 0 ? item.value / model.total : 0, locale)})`)
    .join("; ")}.`;
  const columns = ["Slice", "Value", "Share"];
  const rows = model.items.map((item) => [
    item.label,
    format(item.value),
    formatPercent(model.total > 0 ? item.value / model.total : 0, locale),
  ]);
  return { label, description, columns, rows };
}

/** Count scene primitives and polyline/polygon points for renderer selection. */
export function buildSceneStats(nodes: readonly SceneNode[]): SceneStats {
  let nodeCount = 0;
  let pointCount = 0;
  const visit = (node: SceneNode) => {
    nodeCount += 1;
    if (node.kind === "group") node.children.forEach(visit);
    else if (node.kind === "polyline" || node.kind === "polygon") pointCount += node.points.length;
  };
  nodes.forEach(visit);
  return { nodes: nodeCount, points: pointCount };
}

/** Convenience re-export for tooltip builders that need pointer mapping. */
export function nearestIndexForPointer(
  model: CartesianModel,
  px: number,
  py: number
): number | null {
  return nearestIndexAt(model, px, py);
}

/** Export for tests and custom marks. */
export { formatXValue as formatModelXValue, type ScenePoint, type Datum };
