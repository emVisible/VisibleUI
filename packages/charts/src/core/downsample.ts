export interface SamplePoint {
  /** Horizontal data-space position (already monotonic ascending). */
  x: number;
  /** Numeric value; non-finite values must be split out before downsampling. */
  y: number;
  /** Index in the original segment. */
  index: number;
}

/**
 * Largest-Triangle-Three-Buckets downsampling.
 * Keeps the first and last point and picks the point in each bucket that
 * preserves the visual shape of the series with the fewest samples.
 */
export function downsampleLTTB(
  points: readonly SamplePoint[],
  threshold: number
): SamplePoint[] {
  const n = points.length;
  const limit = Math.floor(threshold);
  if (limit <= 0) return [];
  if (limit >= n || n <= 2) return [...points];
  if (limit === 1) return [points[0]];
  if (limit === 2) return [points[0], points[n - 1]];

  const sampled: SamplePoint[] = [points[0]];
  const bucketSize = (n - 2) / (limit - 2);
  let anchor = points[0];

  for (let i = 0; i < limit - 2; i += 1) {
    // Average point of the next bucket.
    const avgStart = Math.floor((i + 1) * bucketSize) + 1;
    const avgEnd = Math.min(n, Math.floor((i + 2) * bucketSize) + 1);
    let avgX = 0;
    let avgY = 0;
    const avgCount = Math.max(1, avgEnd - avgStart);
    for (let j = avgStart; j < avgEnd; j += 1) {
      avgX += points[j].x;
      avgY += points[j].y;
    }
    avgX /= avgCount;
    avgY /= avgCount;

    const rangeStart = Math.floor(i * bucketSize) + 1;
    const rangeEnd = Math.min(n - 1, Math.floor((i + 1) * bucketSize) + 1);
    let best = points[rangeStart] ?? points[n - 2];
    let bestArea = -Infinity;
    for (let j = rangeStart; j < rangeEnd; j += 1) {
      const point = points[j];
      const area = Math.abs(
        (anchor.x - avgX) * (point.y - anchor.y) - (anchor.x - point.x) * (avgY - anchor.y)
      );
      if (area > bestArea) {
        bestArea = area;
        best = point;
      }
    }
    sampled.push(best);
    anchor = best;
  }
  sampled.push(points[n - 1]);
  return sampled;
}

/**
 * Pixel-bucket min/max downsampling for noisy series.
 * Emits two samples per bucket (ordered by original index) so spikes survive.
 */
export function downsampleMinMax(
  points: readonly SamplePoint[],
  buckets: number
): SamplePoint[] {
  const n = points.length;
  const count = Math.max(1, Math.floor(buckets));
  if (n <= count * 2 || n <= 2) return [...points];
  const bucketSize = n / count;
  const sampled: SamplePoint[] = [points[0]];

  for (let b = 0; b < count; b += 1) {
    const start = Math.floor(b * bucketSize);
    const end = Math.min(n, Math.floor((b + 1) * bucketSize));
    let min = points[start];
    let max = points[start];
    for (let i = start + 1; i < end; i += 1) {
      const p = points[i];
      if (p.y < min.y) min = p;
      if (p.y > max.y) max = p;
    }
    const pair = min.index <= max.index ? [min, max] : [max, min];
    for (const point of pair) {
      const last = sampled[sampled.length - 1];
      if (point.index !== last.index) sampled.push(point);
    }
  }
  const tail = points[n - 1];
  if (sampled[sampled.length - 1].index !== tail.index) sampled.push(tail);
  return sampled;
}

/**
 * Sample a contiguous series segment to at most `threshold` points.
 * Uses LTTB by default and min/max for noisy series when requested.
 */
export function sampleSegment(
  points: readonly SamplePoint[],
  threshold: number,
  strategy: "lttb" | "minmax" = "lttb"
): SamplePoint[] {
  if (threshold >= points.length) return [...points];
  if (strategy === "minmax") {
    return downsampleMinMax(points, Math.max(1, Math.floor(threshold / 2)));
  }
  return downsampleLTTB(points, threshold);
}
