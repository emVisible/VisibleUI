"use client";

import { forwardRef, useId, useRef } from "react";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { Switch as SwitchPrimitive } from "@base-ui/react/switch";
import { cx } from "../utils/cx";

type PrimitiveSwitchProps = ComponentPropsWithoutRef<typeof SwitchPrimitive.Root>;

export interface SwitchProps
  extends Omit<PrimitiveSwitchProps, "className" | "children" | "id"> {
  id?: string;
  /** Visible label; also used as the accessible name. */
  label?: ReactNode;
  /** Secondary helper text rendered under the label. */
  description?: ReactNode;
  /** Class applied to the outer wrapper. */
  className?: string;
}

export const Switch = forwardRef<HTMLElement, SwitchProps>(function Switch(
  {
    id,
    label,
    description,
    className,
    disabled,
    "aria-describedby": ariaDescribedBy,
    ...rest
  },
  ref
) {
  const autoId = useId();
  const labelId = label != null ? `vis-switch-${autoId}-label` : undefined;
  const descriptionId = description != null ? `vis-switch-${autoId}-description` : undefined;
  const rootRef = useRef<HTMLElement | null>(null);
  const setRef = (node: HTMLElement | null) => {
    rootRef.current = node;
    if (typeof ref === "function") ref(node);
    else if (ref) ref.current = node;
  };
  const describedBy = [descriptionId, ariaDescribedBy].filter(Boolean).join(" ") || undefined;

  return (
    <div className={cx("vis-choice", className)} data-disabled={disabled ? "" : undefined}>
      <SwitchPrimitive.Root
        ref={setRef}
        id={id}
        className="vis-switch"
        disabled={disabled}
        aria-labelledby={label != null ? labelId : undefined}
        aria-describedby={describedBy}
        {...rest}
      >
        <SwitchPrimitive.Thumb className="vis-switch__thumb" />
      </SwitchPrimitive.Root>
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
