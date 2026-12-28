import { forwardRef } from "react";
import type { IconProps } from "./types";

/**
 * VisibleUI brand mark — a sharp layered "V": four chevron bands stacked from
 * the longest top wing down to a short slanted base stroke. The valley of each
 * band drifts slightly right as the bands descend, giving the static glyph a
 * quiet forward motion. Pure glyph (no container), single color, currentColor.
 *
 * Geometry: viewBox "0 0 48 24" (2:1). `size` sets the height; width defaults
 * to twice the numeric size so the mark keeps its 2:1 proportions.
 */
const VISIBLE_MARK_PATH =
  "M0 0.02L11.92 0.02L13.81 0.33L15.39 1.02L16.21 1.59L20.37 5.5L20.94 5.82L21.95 6.07L27.69 6.07L28.51 5.88L29.52 5.31L33.56 1.47L34.38 0.9L36.08 0.2L37.47 0.02L48 0.08L45.1 3.55L35.45 3.55L33.87 3.8L32.23 4.49L31.41 5.06L28.83 7.58L27.37 8.78L25.99 9.29L23.84 9.29L22.39 8.72L18.61 5.19L16.71 4.05L14.51 3.55L2.96 3.61ZM4.67 5.76L14.7 5.76L16.21 6.01L17.98 7.02L21.76 10.68L22.71 11.18L24.16 11.5L26.05 11.43L27.56 10.86L28.83 9.86L31.92 6.83L33.49 6.01L34.38 5.82L43.27 5.82L43.27 5.94L40.49 9.35L34.31 9.35L32.04 9.79L30.34 10.8L26.68 14.59L26.05 14.9L25.23 14.96L24.28 14.52L21.7 12.06L19.99 10.68L18.99 10.11L17.79 9.67L16.02 9.35L14.57 9.29L7.51 9.35ZM9.34 11.56L16.97 11.56L18.42 11.87L19.87 12.69L23.84 16.54L24.91 17.11L26.05 17.11L27.12 16.54L30.78 12.69L32.17 11.81L33.18 11.56L38.66 11.62L36.02 14.9L32.67 14.96L31.92 15.15L31.03 15.6L29.83 16.73L27.06 20.07L26.74 20.14L25.67 19.44L22.45 16.54L20.75 15.6L19.36 15.22L17.98 15.09L12.24 15.15ZM14.7 17.36L20.12 17.36L21.13 17.61L22.01 18.12L22.64 18.69L25.61 21.65L25.61 21.84L23.84 23.98L20.06 23.98Z";

export const VisibleMark = forwardRef<SVGSVGElement, IconProps>(function VisibleMark(
  { size = 24, width, height, ...props },
  ref
) {
  const numeric = typeof size === "number";
  const w = width ?? (numeric ? Number(size) * 2 : undefined);
  const h = height ?? size;
  const accessible = Boolean(props["aria-label"] || props["aria-labelledby"]);
  return (
    <svg
      ref={ref}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 48 24"
      width={w}
      height={h}
      fill="currentColor"
      role={accessible ? "img" : undefined}
      aria-hidden={accessible ? undefined : true}
      {...props}
    >
      <path d={VISIBLE_MARK_PATH} />
    </svg>
  );
});

VisibleMark.displayName = "VisibleMark";
