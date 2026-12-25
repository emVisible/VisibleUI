import { useLayoutEffect, useState } from "react";
import type { Ref, RefObject } from "react";

/**
 * Portal content mounts under <body>, so it cannot inherit CSS variables from a
 * `data-mode` set on an arbitrary subtree. Reading the nearest explicit mode
 * from the trigger lets portaled layers carry the same mode with them.
 */
/** Where a portaled layer mounts. Defaults to `document.body` when omitted. */
export type PortalContainer =
  | HTMLElement
  | ShadowRoot
  | RefObject<HTMLElement | ShadowRoot | null>
  | null;

export function modeFromElement(element: Element | null | undefined): string | undefined {
  return element?.closest("[data-mode]")?.getAttribute("data-mode") ?? undefined;
}

/**
 * Track the nearest ancestor `data-mode` while a portaled layer is open.
 * Uses a layout effect + attribute observer so theme changes reach the portal
 * without a wrong-mode flash.
 */
export function usePortalMode(
  open: boolean,
  triggerRef: RefObject<HTMLElement | null> | undefined
): string | undefined {
  const [mode, setMode] = useState<string | undefined>(undefined);

  useLayoutEffect(() => {
    if (!open) return;
    const trigger = triggerRef?.current;
    if (!trigger) {
      setMode(undefined);
      return;
    }
    const read = () => setMode(modeFromElement(trigger));
    read();
    const ancestor = trigger.closest("[data-mode]");
    if (!ancestor || typeof MutationObserver === "undefined") return;
    const observer = new MutationObserver(read);
    observer.observe(ancestor, { attributes: true, attributeFilter: ["data-mode"] });
    return () => observer.disconnect();
  }, [open, triggerRef]);

  if (!open) return undefined;
  return mode ?? modeFromElement(triggerRef?.current);
}

export function assignRef<T>(ref: Ref<T> | undefined, value: T | null): void {
  if (typeof ref === "function") ref(value);
  else if (ref) (ref as { current: T | null }).current = value;
}
