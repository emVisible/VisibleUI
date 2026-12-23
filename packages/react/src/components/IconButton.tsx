"use client";

import { forwardRef } from "react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { LoaderCircle } from "@visible-ui/icons";
import { cx } from "../utils/cx";
import type { ButtonSize, ButtonVariant } from "./Button";

export interface IconButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  /** Icon element rendered inside the button. */
  icon: ReactNode;
  /** Required accessible name (becomes aria-label). */
  label: string;
  /** @default "ghost" */
  variant?: ButtonVariant;
  /** Square size: sm = 32px, md = 36px, lg = 40px. @default "md" */
  size?: ButtonSize;
  loading?: boolean;
}

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  {
    icon,
    label,
    variant = "ghost",
    size = "md",
    loading = false,
    disabled,
    type = "button",
    className,
    ...rest
  },
  ref
) {
  return (
    <button
      ref={ref}
      type={type}
      className={cx("vis-button", "vis-icon-button", className)}
      data-variant={variant}
      data-size={size}
      data-loading={loading ? "" : undefined}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      aria-label={label}
      {...rest}
    >
      {loading ? (
        <LoaderCircle className="vis-spin" size={size === "lg" ? 18 : 16} aria-hidden="true" />
      ) : (
        icon
      )}
    </button>
  );
});
