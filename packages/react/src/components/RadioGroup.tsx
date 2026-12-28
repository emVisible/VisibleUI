"use client";

import { forwardRef, useId, useRef } from "react";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { Radio as RadioPrimitive } from "@base-ui/react/radio";
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group";
import { cx } from "../utils/cx";

type RadioRootProps = ComponentPropsWithoutRef<typeof RadioPrimitive.Root>;
type RadioGroupPrimitiveProps = ComponentPropsWithoutRef<typeof RadioGroupPrimitive>;

export interface RadioGroupProps extends Omit<RadioGroupPrimitiveProps, "className"> {
  className?: string;
  label?: ReactNode;
  description?: ReactNode;
  error?: ReactNode;
  orientation?: "vertical" | "horizontal";
}

export const RadioGroup = forwardRef<HTMLDivElement, RadioGroupProps>(function RadioGroup(
  {
    className,
    label,
    description,
    error,
    orientation = "vertical",
    required,
    children,
    "aria-labelledby": ariaLabelledBy,
    "aria-describedby": ariaDescribedBy,
    ...rest
  },
  ref
) {
  const autoId = useId();
  const labelId = label != null ? `vis-radio-group-${autoId}-label` : undefined;
  const descriptionId = description != null && !error ? `vis-radio-group-${autoId}-description` : undefined;
  const errorId = error ? `vis-radio-group-${autoId}-error` : undefined;
  const describedBy =
    [descriptionId, errorId, ariaDescribedBy].filter(Boolean).join(" ") || undefined;

  const group = (
    <RadioGroupPrimitive
      ref={ref}
      className={cx("vis-radio-group", className)}
      data-orientation={orientation}
      required={required}
      {...rest}
      aria-labelledby={labelId ?? ariaLabelledBy}
      aria-describedby={describedBy}
    >
      {children}
    </RadioGroupPrimitive>
  );

  if (label == null && description == null && error == null) return group;

  return (
    <div
      className="vis-field vis-radio-field"
      data-invalid={error ? "" : undefined}
      data-disabled={rest.disabled ? "" : undefined}
    >
      {label != null ? (
        <span id={labelId} className="vis-field__label">
          {label}
          {required ? (
            <span className="vis-field__required" aria-hidden="true">
              {" *"}
            </span>
          ) : null}
        </span>
      ) : null}
      {group}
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

export interface RadioGroupItemProps
  extends Omit<RadioRootProps, "className" | "children"> {
  className?: string;
  /** Visible label; also used as the accessible name. */
  label?: ReactNode;
  /** Secondary helper text under the label. */
  description?: ReactNode;
}

export const RadioGroupItem = forwardRef<HTMLElement, RadioGroupItemProps>(
  function RadioGroupItem(
    { className, label, description, disabled, id, "aria-describedby": ariaDescribedBy, ...rest },
    ref
  ) {
    const autoId = useId();
    const labelId = label != null ? `vis-radio-${autoId}-label` : undefined;
    const descriptionId =
      description != null ? `vis-radio-${autoId}-description` : undefined;
    const rootRef = useRef<HTMLElement | null>(null);
    const setRef = (node: HTMLElement | null) => {
      rootRef.current = node;
      if (typeof ref === "function") ref(node);
      else if (ref) ref.current = node;
    };
    const describedBy = [descriptionId, ariaDescribedBy].filter(Boolean).join(" ") || undefined;

    return (
      <div className={cx("vis-choice", "vis-radio-choice", className)} data-disabled={disabled ? "" : undefined}>
        <RadioPrimitive.Root
          ref={setRef}
          id={id}
          className="vis-radio"
          disabled={disabled}
          aria-labelledby={label != null ? labelId : undefined}
          aria-describedby={describedBy}
          {...rest}
        >
          <RadioPrimitive.Indicator className="vis-radio__indicator" />
        </RadioPrimitive.Root>
        {label != null || description != null ? (
          <div className="vis-choice__body">
            {label != null ? (
              <span
                id={labelId}
                className="vis-choice__label"
                onClick={() => {
                  if (!disabled) rootRef.current?.click();
                }}
              >
                {label}
              </span>
            ) : null}
            {description != null ? (
              <span id={descriptionId} className="vis-choice__description">
                {description}
              </span>
            ) : null}
          </div>
        ) : null}
      </div>
    );
  }
);

export interface RadioCardProps extends Omit<RadioRootProps, "className" | "children"> {
  className?: string;
  label: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
}

/** Optional selectable card variant built on the same Radio primitive. */
export const RadioCard = forwardRef<HTMLElement, RadioCardProps>(function RadioCard(
  {
    className,
    label,
    description,
    children,
    disabled,
    id,
    "aria-labelledby": ariaLabelledBy,
    "aria-describedby": ariaDescribedBy,
    ...rest
  },
  ref
) {
  const autoId = useId();
  const labelId = `vis-radio-card-${autoId}-label`;
  const descriptionId = description != null ? `vis-radio-card-${autoId}-description` : undefined;
  const describedBy = [descriptionId, ariaDescribedBy].filter(Boolean).join(" ") || undefined;
  const rootRef = useRef<HTMLElement | null>(null);
  const setRef = (node: HTMLElement | null) => {
    rootRef.current = node;
    if (typeof ref === "function") ref(node);
    else if (ref) ref.current = node;
  };
  return (
    <div
      className={cx("vis-radio-card", className)}
      data-disabled={disabled ? "" : undefined}
    >
      <RadioPrimitive.Root
        ref={setRef}
        id={id}
        className="vis-radio"
        disabled={disabled}
        {...rest}
        aria-labelledby={ariaLabelledBy ?? labelId}
        aria-describedby={describedBy}
      >
        <RadioPrimitive.Indicator className="vis-radio__indicator" />
      </RadioPrimitive.Root>
      <div className="vis-radio-card__body">
        <span
          id={labelId}
          className="vis-radio-card__label"
          onClick={() => {
            if (!disabled) rootRef.current?.click();
          }}
        >
          {label}
        </span>
        {description != null ? (
          <span id={descriptionId} className="vis-radio-card__description">
            {description}
          </span>
        ) : null}
        {children}
      </div>
    </div>
  );
});
