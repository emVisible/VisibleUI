import type { ValueFormatter } from "./types";

const numberFormatCache = new Map<string, Intl.NumberFormat>();
const dateFormatCache = new Map<string, Intl.DateTimeFormat>();

function getNumberFormat(locale: string, options: Intl.NumberFormatOptions): Intl.NumberFormat {
  const key = `${locale}:${JSON.stringify(options)}`;
  let formatter = numberFormatCache.get(key);
  if (!formatter) {
    formatter = new Intl.NumberFormat(locale, options);
    numberFormatCache.set(key, formatter);
  }
  return formatter;
}

function getDateFormat(locale: string, options: Intl.DateTimeFormatOptions): Intl.DateTimeFormat {
  const key = `${locale}:${JSON.stringify(options)}`;
  let formatter = dateFormatCache.get(key);
  if (!formatter) {
    formatter = new Intl.DateTimeFormat(locale, options);
    dateFormatCache.set(key, formatter);
  }
  return formatter;
}

export interface NumberFormatOptions {
  locale?: string;
  maximumFractionDigits?: number;
  minimumFractionDigits?: number;
  compact?: boolean;
}

/** Locale-aware number formatting used for tooltips, tables and summaries. */
export function formatNumber(value: number, options: NumberFormatOptions = {}): string {
  if (!Number.isFinite(value)) return "—";
  const locale = options.locale ?? "en-US";
  const formatter = getNumberFormat(locale, {
    maximumFractionDigits: options.compact ? 1 : options.maximumFractionDigits ?? 2,
    minimumFractionDigits: options.minimumFractionDigits ?? 0,
    notation: options.compact ? "compact" : "standard",
  });
  return formatter.format(value);
}

/** Default value formatter: plain grouped numbers with at most 2 decimals. */
export function defaultValueFormatter(locale = "en-US"): ValueFormatter {
  return (value) => formatNumber(value, { locale });
}

/** Choose a precision that matches the spacing of axis ticks. */
export function formatTickValue(value: number, step: number, locale = "en-US"): string {
  if (!Number.isFinite(value)) return "";
  const digits =
    step > 0 && Number.isFinite(step) ? Math.min(6, Math.max(0, Math.ceil(-Math.log10(step)))) : 2;
  return formatNumber(value, {
    locale,
    maximumFractionDigits: digits,
    minimumFractionDigits: 0,
  });
}

export function formatPercent(ratio: number, locale = "en-US"): string {
  if (!Number.isFinite(ratio)) return "—";
  return getNumberFormat(locale, {
    style: "percent",
    maximumFractionDigits: 1,
  }).format(ratio);
}

/** Time formatter adapted to the visible span (seconds → years). */
export function formatTimeValue(
  value: number | Date,
  spanMs: number,
  locale = "en-US"
): string {
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  if (spanMs <= 2 * 60_000) {
    return getDateFormat(locale, {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    }).format(date);
  }
  if (spanMs <= 2 * 86_400_000) {
    return getDateFormat(locale, { hour: "2-digit", minute: "2-digit" }).format(date);
  }
  if (spanMs <= 400 * 86_400_000) {
    return getDateFormat(locale, { month: "short", day: "numeric" }).format(date);
  }
  if (spanMs <= 5 * 365 * 86_400_000) {
    return getDateFormat(locale, { year: "numeric", month: "short" }).format(date);
  }
  return getDateFormat(locale, { year: "numeric" }).format(date);
}

/** Convert unknown x values to their display label. */
export function defaultXLabel(value: unknown): string {
  if (value == null) return "";
  if (value instanceof Date) return formatTimeValue(value, 86_400_000);
  if (typeof value === "number") return formatNumber(value);
  return String(value);
}

/** Convert unknown x values to numeric positions for continuous scales. */
export function toNumericX(value: unknown): number | null {
  if (value instanceof Date) {
    const time = value.getTime();
    return Number.isFinite(time) ? time : null;
  }
  if (typeof value === "number") return Number.isFinite(value) ? value : null;
  if (typeof value === "string" && value.trim() !== "") {
    const numeric = Number(value);
    if (Number.isFinite(numeric)) return numeric;
    const parsed = Date.parse(value);
    if (Number.isFinite(parsed)) return parsed;
  }
  return null;
}
