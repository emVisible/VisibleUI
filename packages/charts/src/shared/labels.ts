import type { ChartPalette, ChartSummary, ValueFormatter } from "../core/types";
import { formatNumber, formatModelXValue, formatPercent } from "../core";
import type { CartesianModel, RadialModel } from "../core/types";

export interface ChartStrings {
  loading: string;
  noData: string;
  error: string;
  legend: string;
  valueLabel: string;
  plotHint: string;
  unsupported: string;
  tableCaption: string;
}

const EN: ChartStrings = {
  loading: "Loading chart…",
  noData: "No data",
  error: "Chart failed to load",
  legend: "Legend",
  valueLabel: "Value",
  plotHint: "Chart. Use arrow keys to inspect data points.",
  unsupported: "Chart unavailable: Skia v3 needs a Development Build (Expo Go is not supported).",
  tableCaption: "Chart data",
};

const ZH: ChartStrings = {
  loading: "图表加载中…",
  noData: "暂无数据",
  error: "图表加载失败",
  legend: "图例",
  valueLabel: "数值",
  plotHint: "图表。使用方向键查看数据点。",
  unsupported: "图表不可用：Skia v3 需要 Development Build（不支持 Expo Go）。",
  tableCaption: "图表数据",
};

export function chartStrings(locale = "en-US"): ChartStrings {
  return locale.toLowerCase().startsWith("zh") ? ZH : EN;
}

export function defaultValueFormatter(locale = "en-US"): ValueFormatter {
  return (value) => formatNumber(value, { locale });
}

export interface TooltipInfo {
  label: string;
  rows: Array<{
    key: string;
    label: string;
    color: string;
    value: number | null;
    formatted: string;
  }>;
}

export function tooltipInfoFromIndex(
  model: CartesianModel,
  index: number,
  xFormat: ((value: unknown, index?: number) => string) | undefined,
  valueFormat: ValueFormatter | undefined,
  locale: string
): TooltipInfo | null {
  if (index < 0 || index >= model.data.length) return null;
  const datum = model.data[index];
  const formatValue = valueFormat ?? ((value: number) => formatNumber(value, { locale }));
  return {
    label: formatModelXValue(model, model.xValues[index], xFormat, index, locale),
    rows: model.series.map((series) => {
      const value = model.points[series.key]?.[index]?.value ?? null;
      return {
        key: series.key,
        label: series.label,
        color: series.color,
        value,
        formatted: value == null ? "—" : formatValue(value, datum),
      };
    }),
  };
}

export function tooltipText(info: TooltipInfo): string {
  return `${info.label}: ${info.rows.map((row) => `${row.label} ${row.formatted}`).join(", ")}`;
}

export interface LegendItem {
  key: string;
  label: string;
  color: string;
}

export function radialTooltipInfo(
  model: RadialModel,
  index: number,
  locale: string,
  valueLabel: string,
  valueFormat?: ValueFormatter
): TooltipInfo | null {
  const item = model.items[index];
  if (!item) return null;
  const share = model.total > 0 ? item.value / model.total : 0;
  const formatted = valueFormat
    ? valueFormat(item.value, item.datum)
    : formatNumber(item.value, { locale });
  return {
    label: item.label,
    rows: [
      {
        key: "value",
        label: valueLabel,
        color: item.color,
        value: item.value,
        formatted: `${formatted} · ${formatPercent(share, locale)}`,
      },
    ],
  };
}

/** Keep the palette referenced for callers that build custom legends/tooltips. */
export type { ChartPalette };
