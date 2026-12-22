import type { MutableRefObject, Ref } from "react";

/**
 * Portal content mounts under <body>, so it cannot inherit CSS variables from a
 * `data-mode` set on an arbitrary subtree. Reading the nearest explicit mode
 * from the trigger lets portaled layers carry the same mode with them.
 */
export function modeFromElement(element: Element | null | undefined): string | undefined {
  return element?.closest("[data-mode]")?.getAttribute("data-mode") ?? undefined;
}

export function assignRef<T>(ref: Ref<T> | undefined, value: T | null): void {
  if (typeof ref === "function") ref(value);
  else if (ref) (ref as MutableRefObject<T | null>).current = value;
}
