/**
 * @visible-ui/charts/core — platform-neutral chart types.
 *
 * Core never imports React, DOM, React Native, Skia or tokens at runtime.
 * Web and native renderers both translate the same `SceneNode[]` produced here.
 */

export type Datum = Record<string, unknown>;
export type NumericValue = number | null | undefined;
export type ChartMode = "light" | "dark";
export type ChartLayout = "vertical" | "horizontal";
export type ValueFormatter = (value: number, datum?: Datum) => string;
export type TickFormatter = (value: unknown, index?: number) => string;

/** Declarative series definition shared by presets and advanced marks. */
export interface SeriesSpec {
  /** Key on each datum row. */
  key: string;
  /** Human label used in legends, tooltips and summaries. Defaults to `key`. */
  label?: string;
  /** Explicit color; defaults to the palette series ramp in declaration order. */
  color?: string;
}

export interface ResolvedSeries {
  key: string;
  label: string;
  color: string;
}

/**
 * Resolved chart palette. Renderers derive this from the same DTCG tokens
 * (`color.chart.*` + semantic surfaces) in the active Light / Dark mode.
 */
export interface ChartPalette {
  series: readonly string[];
  grid: string;
  axis: string;
  label: string;
  labelMuted: string;
  crosshair: string;
  selection: string;
  tooltipBg: string;
  tooltipBorder: string;
  tooltipText: string;
  tooltipTextMuted: string;
  background: string;
}

export interface ChartFonts {
  sans: string;
  serif: string;
  mono: string;
}

export interface Margins {
  top: number;
  right: number;
  bottom: number;
  left: number;
}

export interface PlotRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

/* -------------------------------------------------------------------------- */
/* Scene                                                                      */
/* -------------------------------------------------------------------------- */

export interface ScenePoint {
  x: number;
  y: number;
}

export interface SceneRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export type TextAnchor = "start" | "middle" | "end";
export type TextBaseline = "auto" | "middle" | "hanging";
export type SceneFont = "mono" | "sans" | "serif";

/**
 * Platform-neutral paint primitives. Angles are degrees clockwise from
 * 12 o'clock (0° = top, 90° = three o'clock).
 */
export type SceneNode =
  | {
      kind: "group";
      key?: string;
      clip?: SceneRect;
      opacity?: number;
      children: SceneNode[];
    }
  | {
      kind: "rect";
      key?: string;
      x: number;
      y: number;
      width: number;
      height: number;
      fill?: string;
      stroke?: string;
      strokeWidth?: number;
      opacity?: number;
    }
  | {
      kind: "line";
      key?: string;
      x1: number;
      y1: number;
      x2: number;
      y2: number;
      stroke: string;
      strokeWidth?: number;
      dash?: readonly number[];
      opacity?: number;
    }
  | {
      kind: "polyline";
      key?: string;
      points: readonly ScenePoint[];
      stroke: string;
      strokeWidth?: number;
      dash?: readonly number[];
      opacity?: number;
    }
  | {
      kind: "polygon";
      key?: string;
      points: readonly ScenePoint[];
      fill: string;
      stroke?: string;
      strokeWidth?: number;
      opacity?: number;
    }
  | {
      kind: "arc";
      key?: string;
      cx: number;
      cy: number;
      innerRadius: number;
      outerRadius: number;
      startAngle: number;
      endAngle: number;
      fill: string;
      stroke?: string;
      strokeWidth?: number;
      opacity?: number;
    }
  | {
      kind: "circle";
      key?: string;
      cx: number;
      cy: number;
      r: number;
      fill?: string;
      stroke?: string;
      strokeWidth?: number;
      opacity?: number;
    }
  | {
      kind: "text";
      key?: string;
      x: number;
      y: number;
      text: string;
      fill: string;
      font?: SceneFont;
      fontSize?: number;
      fontWeight?: number;
      anchor?: TextAnchor;
      baseline?: TextBaseline;
      opacity?: number;
    };

export interface SceneStats {
  nodes: number;
  points: number;
}

/* -------------------------------------------------------------------------- */
/* Models                                                                     */
/* -------------------------------------------------------------------------- */

export interface DataPoint {
  index: number;
  datum: Datum;
  /** Original value from the x key (or array index for value arrays). */
  x: unknown;
  /** Numeric value for this series, or null for gaps / non-finite values. */
  value: number | null;
}

export interface CartesianModelOptions {
  data: readonly Datum[];
  xKey: string;
  series: readonly SeriesSpec[];
  width: number;
  height: number;
  layout?: ChartLayout;
  /** Auto: dates and numbers are continuous, strings are categories. Bars force categories. */
  xType?: "auto" | "category" | "number" | "time";
  stacked?: boolean;
  /** Include zero in the value domain (defaults to true for bars and areas). */
  includeZero?: boolean;
  valueDomain?: readonly [number, number];
  margins?: Partial<Margins>;
  palette: ChartPalette;
  /** Tick budget used when computing nice domains. */
  tickCount?: number;
  /** Force a band scale for bars (defaults to auto for bars, false for line/area). */
  band?: boolean;
}

export interface NormalizedX {
  type: "band" | "linear" | "time";
  /** Raw values in input order (band) or sorted numeric values (continuous). */
  values: readonly unknown[];
}

export interface CartesianModel {
  kind: "cartesian";
  layout: ChartLayout;
  width: number;
  height: number;
  plot: PlotRect;
  margins: Margins;
  data: readonly Datum[];
  xKey: string;
  series: readonly ResolvedSeries[];
  /** Screen-space horizontal scale. */
  xScale: AxisScale;
  /** Screen-space vertical scale. */
  yScale: AxisScale;
  /** Value domain (y for vertical, x for horizontal), after nice(). */
  valueDomain: readonly [number, number];
  stacked: boolean;
  /** Normalized data-space values keyed by series key, aligned with `data`. */
  points: Record<string, DataPoint[]>;
  /** Stack extents for stacked area/bar: [lower, upper] per series per index. */
  stacks?: Record<string, Array<[number, number]>>;
  /** Raw x values keyed by data index. */
  xValues: readonly unknown[];
  /** Whether the category axis is horizontal (vertical bars) or vertical (horizontal bars). */
  orientation: ChartLayout;
  xType: NormalizedX["type"];
}

export interface BarLayoutModel extends CartesianModel {
  /** Series keys rendered as bars, in group order. */
  barKeys: readonly string[];
}

export interface RadialItem {
  index: number;
  datum: Datum;
  label: string;
  value: number;
  color: string;
}

export interface RadialModel {
  kind: "radial";
  width: number;
  height: number;
  plot: PlotRect;
  cx: number;
  cy: number;
  innerRadius: number;
  outerRadius: number;
  total: number;
  items: readonly RadialItem[];
  /** Absolute angles in degrees [start, end] clockwise from 12 o'clock. */
  angles: ReadonlyArray<{ start: number; end: number }>;
}

export interface ChartSummary {
  /** Short accessible name. */
  label: string;
  /** Longer text description of the series / values. */
  description: string;
  /** Data table model (columns + rows) for screen-reader / text fallback. */
  columns: string[];
  rows: string[][];
}

/* -------------------------------------------------------------------------- */
/* Scales                                                                     */
/* -------------------------------------------------------------------------- */

export interface LinearScale {
  type: "linear" | "time";
  domain: readonly [number, number];
  range: readonly [number, number];
  scale(value: number): number;
  invert(pixel: number): number;
  ticks(count?: number): number[];
}

export interface BandScale {
  type: "band";
  domain: readonly string[];
  range: readonly [number, number];
  step: number;
  bandwidth: number;
  /** Start (left/top) of the band for a domain value. */
  scale(value: string): number;
  /** Center of the band, used by line/area marks and hit testing. */
  center(value: string): number;
  ticks(): string[];
}

export type AxisScale = LinearScale | BandScale;

/** Information passed to `onPointClick` on pointer / keyboard activation. */
export interface ChartPointInfo {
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
