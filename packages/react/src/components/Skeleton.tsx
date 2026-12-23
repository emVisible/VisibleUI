"use client";

import type { CSSProperties, HTMLAttributes } from "react";
import { cx } from "../utils/cx";

export interface SkeletonProps extends Omit<HTMLAttributes<HTMLSpanElement>, "children"> {
  /** CSS width (number = px). @default "100%" for lines, "100%" for blocks */
  width?: number | string;
  /** CSS height (number = px). Blocks default to 16px; lines to 12px. */
  height?: number | string;
  /** Render stacked text lines instead of a single block. */
  lines?: number;
  /** Width of the last line when `lines` > 1. @default "62%" */
  lastLineWidth?: number | string;
}

const toCss = (value: number | string) => (typeof value === "number" ? `${value}px` : value);

/**
 * Quiet loading placeholder. Purely decorative (aria-hidden); mark the
 * surrounding region with aria-busy and a visually hidden status label.
 */
export function Skeleton({
  width = "100%",
  height,
  lines = 0,
  lastLineWidth = "62%",
  className,
  style,
  ...rest
}: SkeletonProps) {
  if (lines > 0) {
    return (
      <span
        className={cx("vis-skeleton-group", className)}
        aria-hidden="true"
        style={style}
        {...rest}
      >
        {Array.from({ length: lines }, (_, index) => (
          <span
            key={index}
            className="vis-skeleton vis-skeleton--line"
            style={
              {
                width:
                  index === lines - 1 && lines > 1 ? toCss(lastLineWidth) : "100%",
                height: height === undefined ? undefined : toCss(height),
              } satisfies CSSProperties
            }
          />
        ))}
      </span>
    );
  }

  return (
    <span
      className={cx("vis-skeleton", className)}
      aria-hidden="true"
      style={{ width: toCss(width), height: toCss(height ?? 16), ...style }}
      {...rest}
    />
  );
}
