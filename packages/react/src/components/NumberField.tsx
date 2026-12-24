"use client";

import { forwardRef, useId } from "react";
import type { FocusEventHandler, ReactNode } from "react";
import { NumberField as NumberFieldPrimitive } from "@base-ui/react/number-field";
import { Minus, Plus } from "@visible-ui/icons";
import { cx } from "../utils/cx";
import { useLocale, useMessages } from "../provider";

export interface NumberFieldProps {
  /** Visible label. Omit when composing inside Field/FieldLabel. */
  label?: ReactNode;
  /** Helper text under the control. */
  description?: ReactNode;
  /** Validation message. Sets aria-invalid and replaces description while present. */
  error?: ReactNode;
  value?: number | null;
  defaultValue?: number;
  onValueChange?: (value: number | null) => void;
  onValueCommitted?: (value: number | null) => void;
  onBlur?: FocusEventHandler<HTMLInputElement>;
  min?: number;
  max?: number;
  /** @default 1 */
  step?: number;
  smallStep?: number;
  largeStep?: number;
  locale?: Intl.LocalesArgument;
  format?: Intl.NumberFormatOptions;
  disabled?: boolean;
  readOnly?: boolean;
  required?: boolean;
  name?: string;
  id?: string;
  /** @default "md" */
  size?: "sm" | "md";
  /** Class applied to the outer field wrapper (or root when no own chrome is rendered). */
  className?: string;
  inputClassName?: string;
  /** Accessible label for the decrement button. Overrides VisibleUIProvider messages. */
  decrementLabel?: string;
  /** Accessible label for the increment button. Overrides VisibleUIProvider messages. */
  incrementLabel?: string;
  "aria-label"?: string;
  "aria-labelledby"?: string;
  "aria-describedby"?: string;
}

/**
 * Numeric input with stepper buttons built on Base UI NumberField. Pass label /
 * description / error for the built-in field shell, or omit them and compose
 * with `Field` / `FieldLabel` / `FieldDescription` / `FieldError`.
 */
export const NumberField = forwardRef<HTMLInputElement, NumberFieldProps>(function NumberField(
  {
    label,
    description,
    error,
    value,
    defaultValue,
    onValueChange,
    onValueCommitted,
    onBlur,
    min,
    max,
    step = 1,
    smallStep,
    largeStep,
    locale: localeProp,
    format,
    disabled = false,
    readOnly = false,
    required = false,
    name,
    id,
    size = "md",
    className,
    inputClassName,
    decrementLabel,
    incrementLabel,
    "aria-label": ariaLabel,
    "aria-labelledby": ariaLabelledBy,
    "aria-describedby": ariaDescribedBy,
  },
  ref
) {
  const autoId = useId();
  const inputId = id ?? `vis-number-field-${autoId}`;
  const messages = useMessages();
  const contextLocale = useLocale();
  const locale = localeProp ?? contextLocale;
  const hasOwnChrome = label != null || description != null || error != null;
  const descriptionId =
    description != null && !error ? `${inputId}-description` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;
  const describedBy =
    [descriptionId, errorId, ariaDescribedBy].filter(Boolean).join(" ") || undefined;
  const resolvedDecrement = decrementLabel ?? messages.numberFieldDecrement;
  const resolvedIncrement = incrementLabel ?? messages.numberFieldIncrement;

  const control = (
    <NumberFieldPrimitive.Root
      id={inputId}
      name={name}
      value={value}
      defaultValue={defaultValue}
      onValueChange={
        onValueChange
          ? (nextValue) => onValueChange(nextValue)
          : undefined
      }
      onValueCommitted={
        onValueCommitted
          ? (nextValue) => onValueCommitted(nextValue)
          : undefined
      }
      min={min}
      max={max}
      step={step}
      smallStep={smallStep}
      largeStep={largeStep}
      locale={locale}
      format={format}
      disabled={disabled}
      readOnly={readOnly}
      required={required}
      className={cx("vis-number-field", !hasOwnChrome && className)}
      data-size={size}
      data-invalid={error ? "" : undefined}
    >
      <NumberFieldPrimitive.Group className="vis-number-field__group">
        <NumberFieldPrimitive.Decrement
          className="vis-number-field__step vis-number-field__step--decrement"
          aria-label={resolvedDecrement}
        >
          <Minus size={14} aria-hidden="true" />
        </NumberFieldPrimitive.Decrement>
        <NumberFieldPrimitive.Input
          ref={ref}
          className={cx("vis-number-field__input", inputClassName)}
          aria-label={ariaLabel}
          aria-labelledby={ariaLabel ? undefined : ariaLabelledBy}
          aria-describedby={describedBy}
          aria-invalid={error ? true : undefined}
          onBlur={onBlur}
        />
        <NumberFieldPrimitive.Increment
          className="vis-number-field__step vis-number-field__step--increment"
          aria-label={resolvedIncrement}
        >
          <Plus size={14} aria-hidden="true" />
        </NumberFieldPrimitive.Increment>
      </NumberFieldPrimitive.Group>
    </NumberFieldPrimitive.Root>
  );

  if (!hasOwnChrome) return control;

  return (
    <div
      className={cx("vis-field", className)}
      data-invalid={error ? "" : undefined}
      data-disabled={disabled ? "" : undefined}
    >
      {label != null ? (
        <label className="vis-field__label" htmlFor={inputId}>
          {label}
          {required ? (
            <span className="vis-field__required" aria-hidden="true">
              {" "}
              *
            </span>
          ) : null}
        </label>
      ) : null}
      {control}
      {descriptionId ? (
        <p id={descriptionId} className="vis-field__description">
          {description}
        </p>
      ) : null}
      {errorId ? (
        <p id={errorId} className="vis-field__error">
          {error}
        </p>
      ) : null}
    </div>
  );
});
