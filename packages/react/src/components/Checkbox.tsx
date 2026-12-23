"use client";

import { forwardRef, useId, useRef } from "react";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox";
import { Check, Minus } from "@visible-ui/icons";
import { cx } from "../utils/cx";

type PrimitiveCheckboxProps = ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root>;

export interface CheckboxProps
  extends Omit<PrimitiveCheckboxProps, "className" | "children" | "id"> {
  id?: string;
  /** Visible label; also used as the accessible name. */
  label?: ReactNode;
  /** Secondary helper text rendered under the label. */
  description?: ReactNode;
  /** Class applied to the outer wrapper. */
  className?: string;
}

export const Checkbox = forwardRef<HTMLElement, CheckboxProps>(function Checkbox(
  {
    id,
    label,
    description,
    className,
    disabled,
    indeterminate,
    "aria-describedby": ariaDescribedBy,
    ...rest
  },
  ref
) {
  const autoId = useId();
  const labelId = label != null ? `vis-checkbox-${autoId}-label` : undefined;
  const descriptionId =
    description != null ? `vis-checkbox-${autoId}-description` : undefined;
  const rootRef = useRef<HTMLElement | null>(null);
  const setRef = (node: HTMLElement | null) => {
    rootRef.current = node;
    if (typeof ref === "function") ref(node);
    else if (ref) ref.current = node;
  };
  const describedBy = [descriptionId, ariaDescribedBy].filter(Boolean).join(" ") || undefined;

  return (
    <div className={cx("vis-choice", className)} data-disabled={disabled ? "" : undefined}>
      <CheckboxPrimitive.Root
        ref={setRef}
        id={id}
        className="vis-checkbox"
        disabled={disabled}
        indeterminate={indeterminate}
        aria-labelledby={label != null ? labelId : undefined}
        aria-describedby={describedBy}
        {...rest}
      >
        <CheckboxPrimitive.Indicator className="vis-checkbox__indicator">
          {indeterminate ? (
            <Minus size={12} strokeWidth={2.5} aria-hidden="true" />
          ) : (
            <Check size={12} strokeWidth={2.5} aria-hidden="true" />
          )}
        </CheckboxPrimitive.Indicator>
      </CheckboxPrimitive.Root>
      {(label != null || description != null) && (
        <div className="vis-choice__body">
          {label != null && (
            <span
              id={labelId}
              className="vis-choice__label"
              onClick={() => {
                if (!disabled) rootRef.current?.click();
              }}
            >
              {label}
            </span>
          )}
          {description != null && (
            <span id={descriptionId} className="vis-choice__description">
              {description}
            </span>
          )}
        </div>
      )}
    </div>
  );
});
