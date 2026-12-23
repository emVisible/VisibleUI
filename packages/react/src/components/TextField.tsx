"use client";

import { forwardRef, useId } from "react";
import type { InputHTMLAttributes, ReactNode } from "react";
import { cx } from "../utils/cx";

export interface TextFieldProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "size" | "prefix"> {
  label?: ReactNode;
  description?: ReactNode;
  /** Error message. When present it replaces the description and sets aria-invalid. */
  error?: ReactNode;
  /** @default "md" */
  size?: "sm" | "md";
  /** Decorative leading icon or prefix inside the control. */
  leading?: ReactNode;
  /** Trailing adornment inside the control (e.g. a unit or a clear button). */
  trailing?: ReactNode;
  /** Class applied to the outer field wrapper. */
  containerClassName?: string;
}

export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(function TextField(
  {
    id,
    label,
    description,
    error,
    size = "md",
    leading,
    trailing,
    disabled,
    required,
    className,
    containerClassName,
    "aria-describedby": ariaDescribedBy,
    ...rest
  },
  ref
) {
  const autoId = useId();
  const inputId = id ?? `vis-field-${autoId}`;
  const descriptionId = description != null && !error ? `${inputId}-description` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;
  const describedBy = [descriptionId, errorId, ariaDescribedBy].filter(Boolean).join(" ") || undefined;

  return (
    <div
      className={cx("vis-field", containerClassName)}
      data-invalid={error ? "" : undefined}
      data-disabled={disabled ? "" : undefined}
    >
      {label != null && (
        <label className="vis-field__label" htmlFor={inputId}>
          {label}
          {required && (
            <span className="vis-field__required" aria-hidden="true">
              {" "}
              *
            </span>
          )}
        </label>
      )}
      <div className="vis-input-wrap" data-size={size}>
        {leading != null && (
          <span className="vis-input-wrap__affix" aria-hidden="true">
            {leading}
          </span>
        )}
        <input
          ref={ref}
          id={inputId}
          className={cx("vis-input", className)}
          disabled={disabled}
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          {...rest}
        />
        {trailing != null && <span className="vis-input-wrap__affix">{trailing}</span>}
      </div>
      {descriptionId && (
        <p id={descriptionId} className="vis-field__description">
          {description}
        </p>
      )}
      {errorId && (
        <p id={errorId} className="vis-field__error">
          {error}
        </p>
      )}
    </div>
  );
});
