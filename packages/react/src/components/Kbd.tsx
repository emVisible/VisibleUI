"use client";

import type { HTMLAttributes } from "react";
import { cx } from "../utils/cx";

export interface KbdProps extends HTMLAttributes<HTMLElement> {
  /** @default "md" */
  size?: "sm" | "md";
}

/** A keyboard key cap for shortcuts and key sequences. */
export function Kbd({ size = "md", className, ...rest }: KbdProps) {
  return <kbd className={cx("vis-kbd", className)} data-size={size} {...rest} />;
}
