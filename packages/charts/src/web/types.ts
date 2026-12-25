import type { CSSProperties, ReactNode } from "react";
import type {
  ChartLayout,
  ChartMode,
  ChartPointInfo,
  Datum,
  Margins,
  NumericValue,
  SeriesSpec,
  TickFormatter,
  ValueFormatter,
} from "../core/types";
import type { ChartRenderer } from "./renderer";

export type { ChartPointInfo } from "../core/types";

export interface ChartVisualProps {
  /** Fixed width in px; otherwise the chart fills its container (recommended). */
  width?: number;
  /** Chart height in px. */
  height?: number;
  className?: string;
  style?: CSSProperties;
  /** Accessible name for the chart group. Defaults to a generated summary label. */
  ariaLabel?: string;
  /** Accessible description; defaults to a generated summary of series and values. */
  description?: string;
  /** BCP 47 locale for default number/date formatting and chart labels. @default "en-US" */
  locale?: string;
  /** Force Light / Dark; by default follows the nearest `[data-mode]` ancestor. */
  mode?: ChartMode;
}

export interface ChartStateProps extends ChartVisualProps {
  /** Shows a quiet loading state instead of the chart. */
  loading?: boolean;
  loadingLabel?: string;
  /** Error node or text; when set, renders an alert state instead of the chart. */
  error?: ReactNode;
  /** Empty-state node; defaults to a localized "No data" line. */
  empty?: ReactNode;
  /** Force renderer. `auto` uses SVG for small scenes and Canvas for dense ones. */
  renderer?: ChartRenderer;
  /** Downsample long series before rendering (visual-preserving). @default true */
  downsampling?: boolean;
  /** Show legend. Cartesian defaults to true when more than one series. */
  legend?: boolean;
  /** Show hover/focus tooltip. @default true */
  tooltip?: boolean;
  /** Show value/category grid hairlines. @default true */
  grid?: boolean;
  /** Show the x axis (screen horizontal). @default true */
  xAxis?: boolean;
  /** Show the y axis (screen vertical). @default true */
  yAxis?: boolean;
  xFormat?: TickFormatter;
  yFormat?: ValueFormatter;
  margins?: Partial<Margins>;
  /** Called when a datum is clicked/pressed (after pointer/keyboard selection). */
  onPointClick?: (info: ChartPointInfo) => void;
}

export interface CartesianChartBaseProps extends ChartStateProps {
  data: readonly Datum[];
  xKey: string;
  series: readonly SeriesSpec[];
  /** Auto treats numbers/dates as continuous and strings as categories. */
  xType?: "auto" | "category" | "number" | "time";
  /** Explicit value domain (before nice padding). */
  valueDomain?: readonly [number, number];
  /** Target value-axis tick count. @default 5 */
  tickCount?: number;
}

export interface LineChartProps extends CartesianChartBaseProps {
  /** Point markers: `auto` shows them for series with ≤24 points. @default "auto" */
  dots?: boolean | "auto";
  strokeWidth?: number;
}

export interface AreaChartProps extends CartesianChartBaseProps {
  /** Stack series on a shared baseline. Area charts include zero by default. */
  stacked?: boolean;
  /** Point markers: `auto` shows them for series with ≤24 points. @default "auto" */
  dots?: boolean | "auto";
  /** Fill opacity per series. @default 0.16 */
  fillOpacity?: number;
  strokeWidth?: number;
}

export interface BarChartProps extends CartesianChartBaseProps {
  /** Stack series instead of grouping them side by side. */
  stacked?: boolean;
  /** Vertical bars grow up; horizontal bars grow right with categories on y. @default "vertical" */
  layout?: ChartLayout;
  /** Gap between grouped bars as a ratio of the band width. @default 0.14 */
  groupGap?: number;
}

export interface SparklineProps extends Omit<ChartVisualProps, "description"> {
  values: readonly NumericValue[];
  /** Chart height in px. @default 36 */
  height?: number;
  /** Subtle area fill under the sparkline. @default false */
  fill?: boolean;
  downsampling?: boolean;
  loading?: boolean;
  loadingLabel?: string;
  error?: ReactNode;
  empty?: ReactNode;
  description?: string;
  /** Accessible label; defaults to a generated sparkline summary. */
  ariaLabel?: string;
}

export interface DonutChartProps extends ChartStateProps {
  data: readonly Datum[];
  labelKey: string;
  valueKey: string;
  /** Ring hole radius as a ratio of the outer radius (0–0.9). @default 0.62 */
  innerRadiusRatio?: number;
  /** Optional center caption rendered under the total. */
  centerLabel?: ReactNode;
  /** Override the center value text; defaults to the formatted total. */
  centerValue?: ReactNode;
  /** Show the center total/label. @default true */
  showCenter?: boolean;
  /** Gap between slices in degrees. @default 1.2 */
  padAngle?: number;
  /** Chart height in px. @default 260 */
  height?: number;
}

/* -------------------------------------------------------------------------- */
/* Advanced composition API                                                   */
/* -------------------------------------------------------------------------- */

export interface ChartProps
  extends Omit<
    CartesianChartBaseProps,
    | "legend"
    | "tooltip"
    | "grid"
    | "xAxis"
    | "yAxis"
    | "renderer"
    | "downsampling"
    | "onPointClick"
  > {
  /** Bar layout; `horizontal` puts categories on the y axis. @default "vertical" */
  layout?: ChartLayout;
  /** Stack bar/area marks on a shared baseline. @default false */
  stacked?: boolean;
  /** Include zero in the value domain. Defaults to true for horizontal bars. */
  includeZero?: boolean;
  /** Active inspection overlay style. @default "points" */
  overlay?: "points" | "band";
  onPointClick?: (info: ChartPointInfo) => void;
  /** ChartPlot plus optional Legend and ChartTooltip siblings. */
  children?: ReactNode;
}

export interface ChartPlotProps {
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
}

export interface RadialChartProps {
  data: readonly Datum[];
  labelKey: string;
  valueKey: string;
  width?: number;
  height?: number;
  innerRadiusRatio?: number;
  margins?: Partial<Margins>;
  className?: string;
  style?: CSSProperties;
  ariaLabel?: string;
  description?: string;
  locale?: string;
  mode?: ChartMode;
  loading?: boolean;
  loadingLabel?: string;
  error?: ReactNode;
  empty?: ReactNode;
  valueFormat?: ValueFormatter;
  onPointClick?: (info: ChartPointInfo) => void;
  children?: ReactNode;
}

export interface CartesianGridMarkProps {
  /** Lines perpendicular to the value axis. @default true */
  value?: boolean;
  /** Lines perpendicular to the category / x axis. @default false */
  category?: boolean;
  tickCount?: number;
}

export interface AxisMarkProps {
  tickCount?: number;
  format?: TickFormatter;
}

export interface LineMarkProps {
  /** Series to draw; omit to draw every declared series. */
  seriesKey?: string;
  color?: string;
  strokeWidth?: number;
  showPoints?: boolean | "auto";
  downsampling?: boolean;
}

export interface AreaMarkProps {
  /** Series to draw; omit to draw every declared series. */
  seriesKey?: string;
  color?: string;
  fillOpacity?: number;
  strokeWidth?: number;
  /** Draw the top line above the area. @default true */
  showLine?: boolean;
  downsampling?: boolean;
}

export interface BarMarkProps {
  /** Subset of series keys to draw; defaults to all declared series. */
  seriesKeys?: readonly string[];
  colors?: Record<string, string>;
  color?: string;
  /** Gap between grouped bars as a ratio of the band width. @default 0.14 */
  groupGap?: number;
}

export interface ArcMarkProps {
  /** Gap between slices in degrees. @default 1.2 */
  padAngle?: number;
}

export interface ChartTooltipProps {
  /** Override the x / category label formatter. */
  formatLabel?: TickFormatter;
  /** Override the value formatter. */
  formatValue?: ValueFormatter;
}
