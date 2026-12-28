"use client";

import { forwardRef, useEffect, useId, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import { Combobox as ComboboxPrimitive } from "@base-ui/react/combobox";
import { Check, ChevronDown, LoaderCircle, X } from "@visible-ui/icons";
import { cx } from "../utils/cx";
import { assignRef, usePortalAttributes } from "../utils/portalMode";
import type { PortalContainer } from "../utils/portalMode";
import { useMessages } from "../provider";

export interface ComboboxOption {
  value: string;
  label: string;
  description?: ReactNode;
  disabled?: boolean;
}

export type ComboboxValue = string | string[] | null;

export interface ComboboxProps {
  options: ComboboxOption[];
  /** Allow multiple selections with removable chips. @default false */
  multiple?: boolean;
  /** Controlled selected value(s). `null` for single, `[]` for multiple. */
  value?: ComboboxValue;
  defaultValue?: ComboboxValue;
  onValueChange?: (value: ComboboxValue) => void;
  /** Called whenever the typed input value changes (useful for async search). */
  onInputValueChange?: (value: string) => void;
  /**
   * Client-side filtering. `true` (default) uses Base UI's case-insensitive
   * filter; `false` disables internal filtering for externally filtered async
   * options; a function filters source options by query.
   */
  filter?: boolean | ((option: ComboboxOption, query: string) => boolean);
  /** Async search pending state: shows a status row and sets aria-busy. */
  loading?: boolean;
  /** Async search error shown inside the popup. */
  loadError?: ReactNode;
  /** Field-level validation message. Sets aria-invalid and replaces description. */
  error?: ReactNode;
  label?: ReactNode;
  description?: ReactNode;
  placeholder?: ReactNode;
  emptyMessage?: ReactNode;
  loadingMessage?: ReactNode;
  disabled?: boolean;
  required?: boolean;
  name?: string;
  id?: string;
  /** @default "md" */
  size?: "sm" | "md";
  /** Class applied to the outer field wrapper. */
  className?: string;
  inputClassName?: string;
  /** Accessible label for the clear button. Overrides VisibleUIProvider messages. */
  clearLabel?: string;
  /** Accessible label for the popup trigger. Overrides VisibleUIProvider messages. */
  toggleLabel?: string;
  /** Controlled popup open state. */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** @default "bottom" */
  side?: "top" | "bottom";
  /** @default false */
  autoHighlight?: boolean;
  /** Optional mount element for the popup portal. Defaults to `document.body`. */
  portalContainer?: PortalContainer;
  "aria-label"?: string;
  "aria-labelledby"?: string;
}

/**
 * Filterable single/multiple combobox built on Base UI Combobox. The input
 * searches options, supports async option lists via `loading` / `loadError` /
 * `onInputValueChange`, and keeps focus and keyboard behavior from Base UI.
 */
export const Combobox = forwardRef<HTMLInputElement, ComboboxProps>(function Combobox(
  {
    options,
    multiple = false,
    value,
    defaultValue,
    onValueChange,
    onInputValueChange,
    filter = true,
    loading = false,
    loadError,
    error,
    label,
    description,
    placeholder,
    emptyMessage,
    loadingMessage,
    disabled = false,
    required = false,
    name,
    id,
    size = "md",
    className,
    inputClassName,
    clearLabel,
    toggleLabel,
    open: openProp,
    onOpenChange,
    side = "bottom",
    autoHighlight = false,
    portalContainer,
    "aria-label": ariaLabel,
    "aria-labelledby": ariaLabelledBy,
  },
  ref
) {
  const autoId = useId();
  const inputId = id ?? `vis-combobox-${autoId}`;
  const messages = useMessages();
  const resolvedClear = clearLabel ?? messages.comboboxClear;
  const resolvedToggle = toggleLabel ?? messages.comboboxToggle;
  const resolvedEmptyMessage = emptyMessage ?? messages.comboboxEmptyMessage;
  const resolvedLoadingMessage = loadingMessage ?? messages.comboboxLoadingMessage;
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [innerOpen, setInnerOpen] = useState(false);
  const isControlled = openProp !== undefined;
  const open = isControlled ? openProp : innerOpen;
  const portalAttrs = usePortalAttributes(open, inputRef);
  const descriptionId = description != null && !error ? `${inputId}-description` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;
  const describedBy = [descriptionId, errorId].filter(Boolean).join(" ") || undefined;

  const items = useMemo(
    () =>
      ComboboxPrimitive.createItems(options, {
        getValue: (option) => option.value,
        getLabel: (option) => option.label,
      }),
    [options],
  );

  const optionLabels = useMemo(() => {
    const map = new Map<string, string>();
    for (const option of options) map.set(option.value, option.label);
    return map;
  }, [options]);

  const setInputRef = (node: HTMLInputElement | null) => {
    inputRef.current = node;
    assignRef(ref, node);
  };

  // Base UI marks everything outside the typeable combobox popup as
  // aria-hidden while open. Mirror those regions with `inert` so elements
  // inside them are not focusable (also satisfies axe aria-hidden-focus).
  useEffect(() => {
    if (!open || typeof document === "undefined") return;
    const root = inputRef.current?.closest(".vis-field") ?? inputRef.current;
    const marked: HTMLElement[] = [];
    const applyInert = () => {
      document.querySelectorAll<HTMLElement>('[aria-hidden="true"]').forEach((element) => {
        if (element.hasAttribute("data-vis-combobox-inert")) return;
        if (element.hasAttribute("inert")) return;
        if (element.closest("[data-base-ui-portal]")) return;
        if (root && (root.contains(element) || element.contains(root))) return;
        element.setAttribute("inert", "");
        element.setAttribute("data-vis-combobox-inert", "");
        marked.push(element);
      });
    };
    let cancelled = false;
    let scheduled = false;
    const scheduleInert = () => {
      if (scheduled || cancelled) return;
      scheduled = true;
      queueMicrotask(() => {
        scheduled = false;
        if (!cancelled) applyInert();
      });
    };
    applyInert();
    const observer = new MutationObserver(scheduleInert);
    observer.observe(document.body, {
      attributes: true,
      subtree: true,
      attributeFilter: ["aria-hidden"],
    });
    return () => {
      cancelled = true;
      observer.disconnect();
      for (const element of marked) {
        element.removeAttribute("inert");
        element.removeAttribute("data-vis-combobox-inert");
      }
    };
  }, [open]);

  const handleOpenChange = (nextOpen: boolean) => {
    if (!isControlled) setInnerOpen(nextOpen);
    onOpenChange?.(nextOpen);
  };

  const handleValueChange = (nextValue: unknown) => {
    onValueChange?.(nextValue as ComboboxValue);
  };

  const filterProp =
    filter === false
      ? null
      : typeof filter === "function"
        ? (option: ComboboxOption, query: string) => filter(option, query)
        : undefined;

  const inputElement = (
    <ComboboxPrimitive.Input
      ref={setInputRef}
      id={inputId}
      name={name}
      placeholder={placeholder != null ? String(placeholder) : undefined}
      disabled={disabled}
      required={required}
      className={cx("vis-combobox__input", inputClassName)}
      aria-label={ariaLabel}
      aria-labelledby={ariaLabel ? undefined : ariaLabelledBy}
      aria-describedby={describedBy}
      aria-invalid={error ? true : undefined}
    />
  );

  const statusContent = loading ? (
    <span className="vis-combobox__loading">
      <LoaderCircle className="vis-spin" size={14} aria-hidden="true" />
      {resolvedLoadingMessage}
    </span>
  ) : loadError ? (
    <span className="vis-combobox__load-error">{loadError}</span>
  ) : null;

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

      <ComboboxPrimitive.Root
        items={items}
        multiple={multiple}
        value={value as never}
        defaultValue={defaultValue as never}
        onValueChange={handleValueChange}
        onInputValueChange={(nextInputValue) => onInputValueChange?.(nextInputValue)}
        filter={filterProp}
        open={open}
        onOpenChange={handleOpenChange}
        disabled={disabled}
        required={required}
        autoHighlight={autoHighlight}
      >
        <ComboboxPrimitive.InputGroup
          className="vis-combobox__control"
          data-size={size}
          data-multiple={multiple ? "" : undefined}
        >
          {multiple ? (
            <ComboboxPrimitive.Value>
              {(selected) => {
                const values = Array.isArray(selected) ? (selected as string[]) : [];
                return (
                  <ComboboxPrimitive.Chips className="vis-combobox__chips">
                    {values.map((selectedValue) => {
                      const text = optionLabels.get(selectedValue) ?? selectedValue;
                      return (
                        <ComboboxPrimitive.Chip
                          key={selectedValue}
                          className="vis-combobox__chip"
                          aria-label={text}
                        >
                          {text}
                          <ComboboxPrimitive.ChipRemove
                            className="vis-combobox__chip-remove"
                            aria-label={`${messages.comboboxRemove} ${text}`}
                          >
                            <X size={12} aria-hidden="true" />
                          </ComboboxPrimitive.ChipRemove>
                        </ComboboxPrimitive.Chip>
                      );
                    })}
                    {inputElement}
                  </ComboboxPrimitive.Chips>
                );
              }}
            </ComboboxPrimitive.Value>
          ) : (
            inputElement
          )}
          <span className="vis-combobox__actions">
            <ComboboxPrimitive.Clear
              className="vis-combobox__clear"
              aria-label={resolvedClear}
              disabled={disabled}
            >
              <X size={14} aria-hidden="true" />
            </ComboboxPrimitive.Clear>
            <ComboboxPrimitive.Trigger
              className="vis-combobox__trigger"
              aria-label={resolvedToggle}
              disabled={disabled}
            >
              <ChevronDown size={15} aria-hidden="true" />
            </ComboboxPrimitive.Trigger>
          </span>
        </ComboboxPrimitive.InputGroup>

        <ComboboxPrimitive.Portal container={portalContainer}>
          <ComboboxPrimitive.Positioner
            className="vis-combobox__positioner"
            side={side}
            sideOffset={4}
            {...portalAttrs}
          >
            <ComboboxPrimitive.Popup
              className="vis-combobox__popup"
              aria-busy={loading || undefined}
            >
              <ComboboxPrimitive.Status className="vis-combobox__status">
                {statusContent}
              </ComboboxPrimitive.Status>
              <ComboboxPrimitive.Empty className="vis-combobox__empty">
                {!loading && !loadError ? resolvedEmptyMessage : null}
              </ComboboxPrimitive.Empty>
              <ComboboxPrimitive.List className="vis-combobox__list">
                {(option: ComboboxOption) => (
                  <ComboboxPrimitive.Item
                    key={option.value}
                    value={option.value}
                    disabled={option.disabled}
                    className="vis-combobox__item"
                  >
                    <span className="vis-combobox__item-indicator">
                      <ComboboxPrimitive.ItemIndicator>
                        <Check size={14} aria-hidden="true" />
                      </ComboboxPrimitive.ItemIndicator>
                    </span>
                    <span className="vis-combobox__item-body">
                      <span className="vis-combobox__item-label">{option.label}</span>
                      {option.description != null ? (
                        <span className="vis-combobox__item-description">
                          {option.description}
                        </span>
                      ) : null}
                    </span>
                  </ComboboxPrimitive.Item>
                )}
              </ComboboxPrimitive.List>
            </ComboboxPrimitive.Popup>
          </ComboboxPrimitive.Positioner>
        </ComboboxPrimitive.Portal>
      </ComboboxPrimitive.Root>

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
