"use client";

import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "../utils/cx";

export type BadgeTone = "neutral" | "accent" | "success" | "warning" | "danger" | "info";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  /** @default "neutral" */
  tone?: BadgeTone;
  /** @default "sm" */
  size?: "sm" | "md";
  /** Leading status dot in the current text color. */
  dot?: boolean;
  icon?: ReactNode;
}

export function Badge({
  tone = "neutral",
  size = "sm",
  dot = false,
  icon,
  className,
  children,
  ...rest
}: BadgeProps) {
  return (
    <span className={cx("vis-badge", className)} data-tone={tone} data-size={size} {...rest}>
      {dot && <span className="vis-badge__dot" aria-hidden="true" />}
      {icon != null && (
        <span className="vis-badge__icon" aria-hidden="true">
          {icon}
        </span>
      )}
      {children}
    </span>
  );
}
