"use client";

import type { HTMLAttributes } from "react";
import { cx } from "../utils/cx";

export interface SeparatorProps extends HTMLAttributes<HTMLDivElement> {
  /** @default "horizontal" */
  orientation?: "horizontal" | "vertical";
  /** Decorative rules are hidden from assistive technology. @default false */
  decorative?: boolean;
}

/** A sharp 1px hairline rule for dividing content or toolbar groups. */
export function Separator({
  orientation = "horizontal",
  decorative = false,
  className,
  ...rest
}: SeparatorProps) {
  return (
    <div
      className={cx("vis-separator", className)}
      data-orientation={orientation}
      {...(decorative
        ? { role: "none", "aria-hidden": true }
        : { role: "separator", "aria-orientation": orientation })}
      {...rest}
    />
  );
}
