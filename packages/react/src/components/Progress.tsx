"use client";

import { forwardRef, useId } from "react";
import type { CSSProperties, HTMLAttributes, ReactNode } from "react";
import { cx } from "../utils/cx";
import { useMessages } from "../provider";

export interface ProgressProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "role" | "children"> {
  /** Current value, or `null` for an indeterminate progress bar. */
  value: number | null;
  /** @default 100 */
  max?: number;
  /** @default 0 */
  min?: number;
  label?: ReactNode;
  /** Show the percentage beside the label when determinate. @default true */
  showValue?: boolean;
  /** Semantic tone for the bar. @default "accent" */
  tone?: "accent" | "success" | "warning" | "danger";
  /** Accessible label used when no visible `label` is rendered. */
  "aria-label"?: string;
  /** Format the displayed value (does not affect the ARIA numeric value). */
  formatValue?: (value: number, percent: number) => string;
  /** Human-readable text for `aria-valuetext`. */
  getAriaValueText?: (value: number, percent: number) => string;
}

export const Progress = forwardRef<HTMLDivElement, ProgressProps>(function Progress(
  {
    value,
    max = 100,
    min = 0,
    label,
    showValue = true,
    tone = "accent",
    className,
    formatValue,
    getAriaValueText,
    "aria-label": ariaLabel,
    "aria-labelledby": ariaLabelledBy,
    ...rest
  },
  ref
) {
  const messages = useMessages();
  const autoId = useId();
  const labelId = label != null ? `vis-progress-${autoId}-label` : undefined;
  const range = max - min || 1;
  const percent = value == null ? 0 : Math.min(100, Math.max(0, ((value - min) / range) * 100));
  const indeterminate = value == null;
  const display = value == null ? null : formatValue ? formatValue(value, percent) : `${Math.round(percent)}%`;
  const valueText = value == null ? undefined : getAriaValueText ? getAriaValueText(value, percent) : undefined;

  return (
    <div
      ref={ref}
      className={cx("vis-progress", className)}
      data-tone={tone}
      data-indeterminate={indeterminate ? "" : undefined}
      role="progressbar"
      aria-valuemin={indeterminate ? undefined : min}
      aria-valuemax={indeterminate ? undefined : max}
      aria-valuenow={indeterminate ? undefined : Math.min(max, Math.max(min, value))}
      aria-valuetext={valueText}
      aria-labelledby={labelId ?? ariaLabelledBy}
      aria-label={label == null && !ariaLabelledBy ? (ariaLabel ?? messages.progressLabel) : undefined}
      {...rest}
    >
      {label != null || (showValue && display != null) ? (
        <div className="vis-progress__header">
          {label != null ? (
            <span id={labelId} className="vis-progress__label">
              {label}
            </span>
          ) : (
            <span />
          )}
          {showValue && display != null ? (
            <span className="vis-progress__value" aria-hidden="true">
              {display}
            </span>
          ) : null}
        </div>
      ) : null}
      <div className="vis-progress__track">
        <div
          className="vis-progress__bar"
          style={indeterminate ? undefined : ({ width: `${percent}%` } satisfies CSSProperties)}
        />
      </div>
    </div>
  );
});
