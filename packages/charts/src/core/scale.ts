import type { AxisScale, BandScale, LinearScale } from "./types";

function cleanFloat(value: number, precision: number): number {
  const factor = 10 ** precision;
  const rounded = Math.round(value * factor) / factor;
  return Object.is(rounded, -0) ? 0 : rounded;
}

function precisionForStep(step: number): number {
  if (!(step > 0) || !Number.isFinite(step)) return 0;
  return Math.min(12, Math.max(0, -Math.floor(Math.log10(step)) + 1));
}

/** A 1 / 2 / 5 × 10^n tick step for a span and target tick count. */
export function niceStep(span: number, count = 5): number {
  if (!(span > 0) || !Number.isFinite(span)) return 1;
  const rough = span / Math.max(1, count);
  const power = 10 ** Math.floor(Math.log10(rough));
  const error = rough / power;
  const factor = error >= 7.5 ? 10 : error >= 3.5 ? 5 : error >= 1.5 ? 2 : 1;
  return factor * power;
}

/** Expand [min, max] outward to a clean 1/2/5 tick domain. */
export function niceDomain(min: number, max: number, count = 5): [number, number] {
  let lo = min;
  let hi = max;
  if (!Number.isFinite(lo) || !Number.isFinite(hi)) return [0, 1];
  if (lo > hi) [lo, hi] = [hi, lo];
  if (lo === hi) {
    if (lo === 0) return [0, 1];
    const pad = Math.abs(lo) * 0.1;
    lo -= pad;
    hi += pad;
  }
  const step = niceStep(hi - lo, count);
  const precision = precisionForStep(step);
  let start = cleanFloat(Math.floor(lo / step) * step, precision);
  let end = cleanFloat(Math.ceil(hi / step) * step, precision);
  if (start === end) {
    end = cleanFloat(start + step, precision);
  }
  // Include zero when the domain already touches / crosses it, avoiding
  // spurious "nice" padding below zero for strictly positive data.
  if (min > 0 && start < 0) start = 0;
  if (max < 0 && end > 0) end = 0;
  return [start, end];
}

export function linearTicks(min: number, max: number, count = 5): number[] {
  if (!Number.isFinite(min) || !Number.isFinite(max)) return [];
  const [lo, hi] = min <= max ? [min, max] : [max, min];
  if (lo === hi) return [cleanFloat(lo, 6)];
  const step = niceStep(hi - lo, count) || (hi - lo) / Math.max(1, count);
  const precision = precisionForStep(step);
  const first = Math.ceil(lo / step - 1e-9) * step;
  const ticks: number[] = [];
  for (let value = first, guard = 0; value <= hi + step * 1e-9 && guard < 512; value += step, guard += 1) {
    ticks.push(cleanFloat(value, precision));
  }
  if (ticks.length === 0) ticks.push(cleanFloat(lo, precision), cleanFloat(hi, precision));
  return ticks;
}

export function createLinearScale(
  domain: readonly [number, number],
  range: readonly [number, number],
  type: "linear" | "time" = "linear"
): LinearScale {
  const [d0, d1] = domain;
  const [r0, r1] = range;
  const span = d1 - d0 || 1;
  const scale = (value: number) => r0 + ((value - d0) / span) * (r1 - r0);
  const invert = (pixel: number) => d0 + ((pixel - r0) / (r1 - r0 || 1)) * span;
  return {
    type,
    domain: [d0, d1],
    range: [r0, r1],
    scale,
    invert,
    ticks: (count = 5) => linearTicks(d0, d1, count),
  };
}

const SECOND = 1000;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;
const TIME_STEPS = [
  SECOND,
  2 * SECOND,
  5 * SECOND,
  10 * SECOND,
  15 * SECOND,
  30 * SECOND,
  MINUTE,
  2 * MINUTE,
  5 * MINUTE,
  10 * MINUTE,
  15 * MINUTE,
  30 * MINUTE,
  HOUR,
  2 * HOUR,
  3 * HOUR,
  6 * HOUR,
  12 * HOUR,
  DAY,
  2 * DAY,
  7 * DAY,
  14 * DAY,
  30 * DAY,
  90 * DAY,
  180 * DAY,
  365 * DAY,
];

export function chooseTimeStep(span: number, count = 5): number {
  if (!(span > 0) || !Number.isFinite(span)) return DAY;
  const target = span / Math.max(1, count);
  let best = TIME_STEPS[TIME_STEPS.length - 1];
  for (const step of TIME_STEPS) {
    if (step >= target) {
      best = step;
      break;
    }
  }
  return best;
}

export function niceTimeDomain(min: number, max: number, count = 5): [number, number] {
  let lo = min;
  let hi = max;
  if (!Number.isFinite(lo) || !Number.isFinite(hi)) return [0, DAY];
  if (lo > hi) [lo, hi] = [hi, lo];
  if (lo === hi) {
    lo -= DAY / 2;
    hi += DAY / 2;
  }
  const step = chooseTimeStep(hi - lo, count);
  let start = Math.floor(lo / step) * step;
  let end = Math.ceil(hi / step) * step;
  if (start === end) end = start + step;
  return [start, end];
}

export function timeTicks(min: number, max: number, count = 5): number[] {
  if (!Number.isFinite(min) || !Number.isFinite(max)) return [];
  const [lo, hi] = min <= max ? [min, max] : [max, min];
  if (lo === hi) return [lo];
  const step = chooseTimeStep(hi - lo, count);
  const ticks: number[] = [];
  for (let value = Math.ceil(lo / step) * step, guard = 0; value <= hi + step * 1e-9 && guard < 512; value += step, guard += 1) {
    ticks.push(value);
  }
  if (ticks.length === 0) ticks.push(lo, hi);
  return ticks;
}

export function createTimeScale(
  domain: readonly [number, number],
  range: readonly [number, number]
): LinearScale {
  const base = createLinearScale(domain, range, "time");
  return { ...base, ticks: (count = 5) => timeTicks(domain[0], domain[1], count) };
}

export interface BandScaleOptions {
  /** Inner padding ratio (0–1). @default 0.2 */
  paddingInner?: number;
  /** Outer padding ratio relative to step (0–1+). @default 0.1 */
  paddingOuter?: number;
}

export function createBandScale(
  domain: readonly string[],
  range: readonly [number, number],
  options: BandScaleOptions = {}
): BandScale {
  const [raw0, raw1] = range;
  const start = Math.min(raw0, raw1);
  const end = Math.max(raw0, raw1);
  const paddingInner = Math.min(0.95, Math.max(0, options.paddingInner ?? 0.2));
  const paddingOuter = Math.max(0, options.paddingOuter ?? 0.1);
  const n = Math.max(1, domain.length);
  const span = end - start;
  const step = span / Math.max(0.0001, n - paddingInner + 2 * paddingOuter);
  const bandwidth = step * (1 - paddingInner);
  const origin = start + step * paddingOuter;
  const index = new Map<string, number>();
  domain.forEach((value, i) => {
    if (!index.has(value)) index.set(value, i);
  });
  const scale = (value: string) => {
    const i = index.get(value) ?? 0;
    return origin + i * step;
  };
  return {
    type: "band",
    domain,
    range: [start, end],
    step,
    bandwidth,
    scale,
    center: (value: string) => scale(value) + bandwidth / 2,
    ticks: () => [...domain],
  };
}

/** Return the tick budget for an axis from its pixel length. */
export function axisTickBudget(pixels: number, minSpacing = 56): number {
  return Math.max(2, Math.min(12, Math.floor(pixels / minSpacing) + 1));
}

export function scaleTickCount(scale: AxisScale, pixels: number): number {
  return scale.type === "band" ? Math.max(1, scale.domain.length) : axisTickBudget(pixels);
}
