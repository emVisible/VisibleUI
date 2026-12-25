import type { ReactNode } from "react";
import type { StyleProp, ViewStyle } from "react-native";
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

export interface NativeChartVisualProps {
  width?: number;
  height?: number;
  style?: StyleProp<ViewStyle>;
  testID?: string;
  /** Accessible name for the chart. Defaults to a generated summary label. */
  ariaLabel?: string;
  description?: string;
  locale?: string;
  mode?: ChartMode;
}

export interface NativeChartStateProps extends NativeChartVisualProps {
  loading?: boolean;
  loadingLabel?: string;
  error?: ReactNode;
  empty?: ReactNode;
  legend?: boolean;
  tooltip?: boolean;
  grid?: boolean;
  xAxis?: boolean;
  yAxis?: boolean;
  xFormat?: TickFormatter;
  yFormat?: ValueFormatter;
  margins?: Partial<Margins>;
  onPointClick?: (info: ChartPointInfo) => void;
}

export interface NativeCartesianBaseProps extends NativeChartStateProps {
  data: readonly Datum[];
  xKey: string;
  series: readonly SeriesSpec[];
  xType?: "auto" | "category" | "number" | "time";
  valueDomain?: readonly [number, number];
  tickCount?: number;
}

export interface NativeLineChartProps extends NativeCartesianBaseProps {
  dots?: boolean | "auto";
  strokeWidth?: number;
}

export interface NativeAreaChartProps extends NativeCartesianBaseProps {
  stacked?: boolean;
  dots?: boolean | "auto";
  fillOpacity?: number;
  strokeWidth?: number;
}

export interface NativeBarChartProps extends NativeCartesianBaseProps {
  stacked?: boolean;
  layout?: ChartLayout;
  groupGap?: number;
}

export interface NativeSparklineProps extends NativeChartVisualProps {
  values: readonly NumericValue[];
  height?: number;
  fill?: boolean;
  loading?: boolean;
  loadingLabel?: string;
  error?: ReactNode;
  empty?: ReactNode;
}

export interface NativeDonutChartProps extends NativeChartStateProps {
  data: readonly Datum[];
  labelKey: string;
  valueKey: string;
  innerRadiusRatio?: number;
  centerLabel?: ReactNode;
  centerValue?: ReactNode;
  showCenter?: boolean;
  padAngle?: number;
  height?: number;
}

export interface NativeChartProps
  extends Omit<
    NativeCartesianBaseProps,
    | "legend"
    | "tooltip"
    | "grid"
    | "xAxis"
    | "yAxis"
    | "onPointClick"
  > {
  layout?: ChartLayout;
  stacked?: boolean;
  includeZero?: boolean;
  overlay?: "points" | "band";
  onPointClick?: (info: ChartPointInfo) => void;
  children?: ReactNode;
}

export interface NativeChartPlotProps {
  children?: ReactNode;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}

export interface NativeRadialChartProps {
  data: readonly Datum[];
  labelKey: string;
  valueKey: string;
  width?: number;
  height?: number;
  innerRadiusRatio?: number;
  margins?: Partial<Margins>;
  style?: StyleProp<ViewStyle>;
  testID?: string;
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

export interface NativeCartesianGridProps {
  value?: boolean;
  category?: boolean;
  tickCount?: number;
}

export interface NativeAxisProps {
  tickCount?: number;
  format?: TickFormatter;
}

export interface NativeLineMarkProps {
  seriesKey?: string;
  color?: string;
  strokeWidth?: number;
  showPoints?: boolean | "auto";
  downsampling?: boolean;
}

export interface NativeAreaMarkProps {
  seriesKey?: string;
  color?: string;
  fillOpacity?: number;
  strokeWidth?: number;
  showLine?: boolean;
  downsampling?: boolean;
}

export interface NativeBarMarkProps {
  seriesKeys?: readonly string[];
  colors?: Record<string, string>;
  color?: string;
  groupGap?: number;
}

export interface NativeArcMarkProps {
  padAngle?: number;
}

export interface NativeChartTooltipProps {
  formatLabel?: TickFormatter;
  formatValue?: ValueFormatter;
}

export interface NativeCustomMarkProps {
  render: (context: import("../shared/context").ChartRenderContext) =>
    | import("../core/types").SceneNode
    | readonly import("../core/types").SceneNode[]
    | null;
}
