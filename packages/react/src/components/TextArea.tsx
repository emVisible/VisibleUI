"use client";

import { forwardRef, useId } from "react";
import type { ReactNode, TextareaHTMLAttributes } from "react";
import { cx } from "../utils/cx";

export interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: ReactNode;
  description?: ReactNode;
  /** Error message. When present it replaces the description and sets aria-invalid. */
  error?: ReactNode;
  /** Class applied to the outer field wrapper. */
  containerClassName?: string;
}

export const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(function TextArea(
  {
    id,
    label,
    description,
    error,
    disabled,
    required,
    rows = 4,
    className,
    containerClassName,
    "aria-describedby": ariaDescribedBy,
    ...rest
  },
  ref
) {
  const autoId = useId();
  const textareaId = id ?? `vis-textarea-${autoId}`;
  const descriptionId = description != null && !error ? `${textareaId}-description` : undefined;
  const errorId = error ? `${textareaId}-error` : undefined;
  const describedBy = [descriptionId, errorId, ariaDescribedBy].filter(Boolean).join(" ") || undefined;

  return (
    <div
      className={cx("vis-field", containerClassName)}
      data-invalid={error ? "" : undefined}
      data-disabled={disabled ? "" : undefined}
    >
      {label != null && (
        <label className="vis-field__label" htmlFor={textareaId}>
          {label}
          {required && (
            <span className="vis-field__required" aria-hidden="true">
              {" "}
              *
            </span>
          )}
        </label>
      )}
      <div className="vis-input-wrap vis-textarea-wrap">
        <textarea
          ref={ref}
          id={textareaId}
          rows={rows}
          className={cx("vis-textarea", className)}
          disabled={disabled}
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          {...rest}
        />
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
