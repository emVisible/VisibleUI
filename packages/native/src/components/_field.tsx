import { createContext, useContext } from "react";
import type { ReactNode } from "react";
import { textOf } from "../internal";

export interface FieldContextValue {
  label?: ReactNode;
  description?: ReactNode;
  error?: ReactNode;
  required?: boolean;
  disabled?: boolean;
  invalid?: boolean;
}

export const FieldContext = createContext<FieldContextValue | null>(null);

export interface FieldControlOptions {
  label?: ReactNode;
  description?: ReactNode;
  error?: ReactNode;
  required?: boolean;
  disabled?: boolean;
  invalid?: boolean;
}

export interface ResolvedFieldControl {
  label?: ReactNode;
  description?: ReactNode;
  error?: ReactNode;
  required: boolean;
  disabled: boolean;
  invalid: boolean;
  labelText?: string;
  hint?: string;
  /** True when a parent <Field> already renders label / description / error. */
  insideField: boolean;
}

/** Merge local TextField/TextArea props with the surrounding `<Field>`. */
export function useFieldControl(options: FieldControlOptions): ResolvedFieldControl {
  const field = useContext(FieldContext);
  const label = options.label ?? field?.label;
  const description = options.description ?? field?.description;
  const error = options.error ?? field?.error;
  const required = options.required ?? field?.required ?? false;
  const disabled = options.disabled ?? field?.disabled ?? false;
  const invalid = options.invalid ?? field?.invalid ?? Boolean(error);
  return {
    label,
    description,
    error,
    required,
    disabled,
    invalid,
    labelText: textOf(label),
    hint: textOf(error ?? description),
    insideField: field != null,
  };
}
