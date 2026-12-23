"use client";

import { forwardRef } from "react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { LoaderCircle } from "@visible-ui/icons";
import { cx } from "../utils/cx";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual weight of the action. @default "primary" */
  variant?: ButtonVariant;
  /** Control height: sm = 32px, md = 36px, lg = 40px. @default "md" */
  size?: ButtonSize;
  /** Shows a spinner, disables the button and sets aria-busy. */
  loading?: boolean;
  /** Decorative icon rendered before the label. */
  iconStart?: ReactNode;
  /** Decorative icon rendered after the label. */
  iconEnd?: ReactNode;
  fullWidth?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = "primary",
    size = "md",
    loading = false,
    iconStart,
    iconEnd,
    fullWidth = false,
    disabled,
    type = "button",
    className,
    children,
    ...rest
  },
  ref
) {
  return (
    <button
      ref={ref}
      type={type}
      className={cx("vis-button", className)}
      data-variant={variant}
      data-size={size}
      data-full-width={fullWidth ? "" : undefined}
      data-loading={loading ? "" : undefined}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...rest}
    >
      {loading ? (
        <LoaderCircle
          className="vis-spin vis-button__icon"
          size={size === "lg" ? 16 : 14}
          aria-hidden="true"
        />
      ) : iconStart != null ? (
        <span className="vis-button__icon" aria-hidden="true">
          {iconStart}
        </span>
      ) : null}
      {children != null && children !== false ? (
        <span className="vis-button__label">{children}</span>
      ) : null}
      {!loading && iconEnd != null ? (
        <span className="vis-button__icon" aria-hidden="true">
          {iconEnd}
        </span>
      ) : null}
    </button>
  );
});
