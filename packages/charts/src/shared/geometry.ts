/** Polar point in degrees clockwise from 12 o'clock. */
export function polar(cx: number, cy: number, radius: number, degrees: number) {
  const radians = ((degrees - 90) * Math.PI) / 180;
  return { x: cx + radius * Math.cos(radians), y: cy + radius * Math.sin(radians) };
}

/**
 * SVG path for a ring sector (donut slice). Angles are degrees clockwise from
 * 12 o'clock. Splits arcs into ≤90° pieces so full rings and small slices both
 * render deterministically in every engine (browsers and test environments).
 */
export function arcPath(
  cx: number,
  cy: number,
  innerRadius: number,
  outerRadius: number,
  startAngle: number,
  endAngle: number
): string {
  const sweep = Math.max(0, Math.min(360, endAngle - startAngle));
  if (sweep <= 0 || outerRadius <= 0) return "";
  const segments = Math.max(1, Math.ceil(sweep / 90));
  const step = sweep / segments;
  const outerStart = polar(cx, cy, outerRadius, startAngle);
  let d = `M ${outerStart.x} ${outerStart.y}`;
  for (let i = 1; i <= segments; i += 1) {
    const point = polar(cx, cy, outerRadius, startAngle + i * step);
    d += ` A ${outerRadius} ${outerRadius} 0 0 1 ${point.x} ${point.y}`;
  }
  if (innerRadius <= 0) {
    return `${d} L ${cx} ${cy} Z`;
  }
  const innerEnd = polar(cx, cy, innerRadius, endAngle);
  d += ` L ${innerEnd.x} ${innerEnd.y}`;
  for (let i = segments - 1; i >= 0; i -= 1) {
    const point = polar(cx, cy, innerRadius, startAngle + i * step);
    d += ` A ${innerRadius} ${innerRadius} 0 0 0 ${point.x} ${point.y}`;
  }
  return `${d} Z`;
}

/** Convert clock angles to canvas radians (0° = top, clockwise positive). */
export function toCanvasRadians(degrees: number): number {
  return ((degrees - 90) * Math.PI) / 180;
}
