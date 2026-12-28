"use client";

import { forwardRef, useId } from "react";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { Slider as SliderPrimitive } from "@base-ui/react/slider";
import { cx } from "../utils/cx";

type SliderRootProps = ComponentPropsWithoutRef<typeof SliderPrimitive.Root>;

export interface SliderProps
  extends Omit<SliderRootProps, "className" | "children" | "value" | "defaultValue"> {
  className?: string;
  label?: ReactNode;
  description?: ReactNode;
  error?: ReactNode;
  /** Controlled value: a number for single, `[start, end]` for range. */
  value?: number | readonly number[];
  defaultValue?: number | readonly number[];
  /** Render two thumbs even before a range value is supplied. */
  range?: boolean;
  /** Show the formatted current value next to the label. */
  showValue?: boolean;
}

export const Slider = forwardRef<HTMLDivElement, SliderProps>(function Slider(
  {
    className,
    label,
    description,
    error,
    value,
    defaultValue,
    range,
    showValue = false,
    min = 0,
    max = 100,
    step = 1,
    orientation = "horizontal",
    disabled,
    id,
    "aria-label": ariaLabel,
    "aria-describedby": ariaDescribedBy,
    ...rest
  },
  ref
) {
  const autoId = useId();
  const descriptionId = description != null && !error ? `vis-slider-${autoId}-description` : undefined;
  const errorId = error ? `vis-slider-${autoId}-error` : undefined;
  const describedBy =
    [descriptionId, errorId, ariaDescribedBy].filter(Boolean).join(" ") || undefined;
  const isRange = range === true || Array.isArray(value) || Array.isArray(defaultValue);
  const thumbs = isRange ? [0, 1] : [0];

  return (
    <div
      className={cx("vis-field vis-slider-field", className)}
      data-invalid={error ? "" : undefined}
      data-disabled={disabled ? "" : undefined}
    >
      <SliderPrimitive.Root
        ref={ref}
        id={id}
        className="vis-slider"
        value={value}
        defaultValue={defaultValue}
        min={min}
        max={max}
        step={step}
        orientation={orientation}
        disabled={disabled}
        {...rest}
        aria-label={label == null ? ariaLabel : undefined}
        aria-describedby={describedBy}
      >
        {label != null && ariaLabel == null ? null : null}
        {label != null || showValue ? (
          <div className="vis-slider__header">
            {label != null ? (
              <SliderPrimitive.Label className="vis-field__label">
                {label}
              </SliderPrimitive.Label>
            ) : (
              <span />
            )}
            {showValue ? <SliderPrimitive.Value className="vis-slider__value" /> : null}
          </div>
        ) : null}
        {label == null && ariaLabel != null ? (
          <SliderPrimitive.Label className="vis-visually-hidden">{ariaLabel}</SliderPrimitive.Label>
        ) : null}
        <SliderPrimitive.Control className="vis-slider__control">
          <SliderPrimitive.Track className="vis-slider__track">
            <SliderPrimitive.Indicator className="vis-slider__indicator" />
          </SliderPrimitive.Track>
          {thumbs.map((index) => (
            <SliderPrimitive.Thumb key={index} index={index} className="vis-slider__thumb" />
          ))}
        </SliderPrimitive.Control>
      </SliderPrimitive.Root>
      {description != null && !error ? (
        <p id={descriptionId} className="vis-field__description">
          {description}
        </p>
      ) : null}
      {error != null ? (
        <p id={errorId} className="vis-field__error">
          {error}
        </p>
      ) : null}
    </div>
  );
});
