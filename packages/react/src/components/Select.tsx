"use client";

import { forwardRef, useId, useRef, useState } from "react";
import type { ReactNode } from "react";
import { Select as SelectPrimitive } from "@base-ui/react/select";
import { Check, ChevronDown } from "@visible-ui/icons";
import { cx } from "../utils/cx";
import { assignRef, usePortalAttributes } from "../utils/portalMode";
import type { PortalContainer } from "../utils/portalMode";
import { useMessages } from "../provider";

export interface SelectOption {
  value: string;
  label: ReactNode;
  disabled?: boolean;
}

export interface SelectProps {
  options: SelectOption[];
  /** Controlled value. `null` shows the placeholder. */
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (value: string | null) => void;
  placeholder?: ReactNode;
  label?: ReactNode;
  description?: ReactNode;
  /** Error message. When present it replaces the description and sets aria-invalid. */
  error?: ReactNode;
  disabled?: boolean;
  required?: boolean;
  /** @default "md" */
  size?: "sm" | "md";
  name?: string;
  /** Id applied to the trigger button (linked to the label). */
  id?: string;
  /** Accessible name when no visible `label` is rendered. */
  "aria-label"?: string;
  "aria-labelledby"?: string;
  /** Class applied to the outer field wrapper. */
  className?: string;
  triggerClassName?: string;
  /** @default "bottom" */
  side?: "top" | "bottom";
  /** Align the selected item over the trigger. @default false */
  alignItemWithTrigger?: boolean;
  /** Message shown when `options` is empty. @default "No options" */
  emptyMessage?: ReactNode;
  /** Optional mount element for the listbox portal. Defaults to `document.body`. */
  portalContainer?: PortalContainer;
  /** Controlled popup open state. */
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export const Select = forwardRef<HTMLButtonElement, SelectProps>(function Select(
  {
    options,
    value,
    defaultValue,
    onValueChange,
    placeholder,
    label,
    description,
    error,
    disabled,
    required,
    size = "md",
    name,
    id,
    className,
    triggerClassName,
    side = "bottom",
    alignItemWithTrigger = false,
    emptyMessage,
    portalContainer,
    open: openProp,
    defaultOpen = false,
    onOpenChange,
    "aria-label": ariaLabel,
    "aria-labelledby": ariaLabelledBy,
  },
  ref
) {
  const autoId = useId();
  const messages = useMessages();
  const resolvedEmptyMessage = emptyMessage ?? messages.selectEmptyMessage;
  const triggerId = id ?? `vis-select-${autoId}`;
  const descriptionId = description != null && !error ? `${triggerId}-description` : undefined;
  const errorId = error ? `${triggerId}-error` : undefined;
  const describedBy = [descriptionId, errorId].filter(Boolean).join(" ") || undefined;

  // Portaled listbox must keep the mode of the subtree that opened it.
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const [innerOpen, setInnerOpen] = useState(defaultOpen);
  const isControlled = openProp !== undefined;
  const open = isControlled ? openProp : innerOpen;
  const setOpen = (nextOpen: boolean) => {
    if (!isControlled) setInnerOpen(nextOpen);
    onOpenChange?.(nextOpen);
  };
  const portalAttrs = usePortalAttributes(open, triggerRef);
  const setTriggerRef = (node: HTMLButtonElement | null) => {
    triggerRef.current = node;
    assignRef(ref, node);
  };

  return (
    <div
      className={cx("vis-field", className)}
      data-invalid={error ? "" : undefined}
      data-disabled={disabled ? "" : undefined}
    >
      {label != null && (
        <label className="vis-field__label" htmlFor={triggerId}>
          {label}
          {required && (
            <span className="vis-field__required" aria-hidden="true">
              {" "}
              *
            </span>
          )}
        </label>
      )}
      <SelectPrimitive.Root
        open={open}
        items={options}
        value={value}
        defaultValue={defaultValue}
        onValueChange={
          onValueChange ? (nextValue) => onValueChange(nextValue as string | null) : undefined
        }
        onOpenChange={(nextOpen) => setOpen(nextOpen)}
        disabled={disabled}
        required={required}
        name={name}
      >
        <SelectPrimitive.Trigger
          ref={setTriggerRef}
          id={triggerId}
          className={cx("vis-select-trigger", triggerClassName)}
          data-size={size}
          aria-label={ariaLabel}
          aria-labelledby={ariaLabelledBy}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
        >
          <SelectPrimitive.Value placeholder={placeholder} />
          <SelectPrimitive.Icon className="vis-select-trigger__icon">
            <ChevronDown size={16} aria-hidden="true" />
          </SelectPrimitive.Icon>
        </SelectPrimitive.Trigger>
        <SelectPrimitive.Portal container={portalContainer}>
          <SelectPrimitive.Positioner
            side={side}
            sideOffset={4}
            alignItemWithTrigger={alignItemWithTrigger}
            className="vis-select-positioner"
            {...portalAttrs}
          >
            <SelectPrimitive.Popup className="vis-select-popup">
              {options.length === 0 ? (
                <div className="vis-select-empty">{resolvedEmptyMessage}</div>
              ) : (
                <SelectPrimitive.List className="vis-select-list">
                  {options.map((option) => (
                    <SelectPrimitive.Item
                      key={option.value}
                      value={option.value}
                      disabled={option.disabled}
                      className="vis-select-item"
                    >
                      <SelectPrimitive.ItemText className="vis-select-item__text">
                        {option.label}
                      </SelectPrimitive.ItemText>
                      <SelectPrimitive.ItemIndicator className="vis-select-item__indicator">
                        <Check size={14} aria-hidden="true" />
                      </SelectPrimitive.ItemIndicator>
                    </SelectPrimitive.Item>
                  ))}
                </SelectPrimitive.List>
              )}
            </SelectPrimitive.Popup>
          </SelectPrimitive.Positioner>
        </SelectPrimitive.Portal>
      </SelectPrimitive.Root>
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
