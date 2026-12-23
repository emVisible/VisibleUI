"use client";

import { forwardRef } from "react";
import type { ComponentProps, ComponentRef } from "react";
import { Field as FieldPrimitive } from "@base-ui/react/field";
import { Fieldset as FieldsetPrimitive } from "@base-ui/react/fieldset";
import { cx } from "../utils/cx";

type Styled<T> = Omit<T, "className"> & { className?: string };

export type FieldProps = Styled<ComponentProps<typeof FieldPrimitive.Root>>;

/** Groups a label, control, description and error message with Base UI field state. */
export const Field = forwardRef<ComponentRef<typeof FieldPrimitive.Root>, FieldProps>(
  function Field({ className, ...props }, ref) {
    return <FieldPrimitive.Root ref={ref} className={cx("vis-field", className)} {...props} />;
  },
);

export type FieldLabelProps = Styled<ComponentProps<typeof FieldPrimitive.Label>> & {
  /** Visual required marker; pair with `required` on the control for semantics. */
  required?: boolean;
};

export const FieldLabel = forwardRef<ComponentRef<typeof FieldPrimitive.Label>, FieldLabelProps>(
  function FieldLabel({ className, children, required = false, ...props }, ref) {
    return (
      <FieldPrimitive.Label
        ref={ref}
        className={cx("vis-field__label", className)}
        {...props}
      >
        {children}
        {required && (
          <span className="vis-field__required" aria-hidden="true">
            {" "}
            *
          </span>
        )}
      </FieldPrimitive.Label>
    );
  },
);

export type FieldDescriptionProps = Styled<ComponentProps<typeof FieldPrimitive.Description>>;

export const FieldDescription = forwardRef<
  ComponentRef<typeof FieldPrimitive.Description>,
  FieldDescriptionProps
>(function FieldDescription({ className, ...props }, ref) {
  return (
    <FieldPrimitive.Description
      ref={ref}
      className={cx("vis-field__description", className)}
      {...props}
    />
  );
});

export type FieldErrorProps = Styled<ComponentProps<typeof FieldPrimitive.Error>>;

export const FieldError = forwardRef<ComponentRef<typeof FieldPrimitive.Error>, FieldErrorProps>(
  function FieldError({ className, ...props }, ref) {
    return (
      <FieldPrimitive.Error
        ref={ref}
        role="alert"
        className={cx("vis-field__error", className)}
        {...props}
      />
    );
  },
);

export type FieldControlProps = Styled<ComponentProps<typeof FieldPrimitive.Control>>;

/** Native input (or `render={<textarea />}`) wired to Field label/description/error. */
export const FieldControl = forwardRef<
  ComponentRef<typeof FieldPrimitive.Control>,
  FieldControlProps
>(function FieldControl({ className, ...props }, ref) {
  return (
    <FieldPrimitive.Control
      ref={ref}
      className={cx("vis-field__control", className)}
      {...props}
    />
  );
});

export type FieldsetProps = Styled<ComponentProps<typeof FieldsetPrimitive.Root>>;

/** Semantic fieldset with a shared legend and disabled-state propagation. */
export const Fieldset = forwardRef<ComponentRef<typeof FieldsetPrimitive.Root>, FieldsetProps>(
  function Fieldset({ className, ...props }, ref) {
    return (
      <FieldsetPrimitive.Root
        ref={ref}
        className={cx("vis-fieldset", className)}
        {...props}
      />
    );
  },
);

export type FieldsetLegendProps = Styled<ComponentProps<typeof FieldsetPrimitive.Legend>>;

export const FieldsetLegend = forwardRef<
  ComponentRef<typeof FieldsetPrimitive.Legend>,
  FieldsetLegendProps
>(function FieldsetLegend({ className, ...props }, ref) {
  return (
    <FieldsetPrimitive.Legend
      ref={ref}
      className={cx("vis-fieldset__legend", className)}
      {...props}
    />
  );
});
