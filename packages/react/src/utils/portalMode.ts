import { useLayoutEffect, useState } from "react";
import type { Ref, RefObject } from "react";

/** Where a portaled layer mounts. Defaults to `document.body` when omitted. */
export type PortalContainer =
  | HTMLElement
  | ShadowRoot
  | RefObject<HTMLElement | ShadowRoot | null>
  | null;

export interface PortalAttributes {
  "data-mode"?: string;
  "data-density"?: string;
  "data-shape"?: string;
}

const PORTAL_ATTRIBUTE_NAMES = ["data-mode", "data-density", "data-shape"] as const;

/**
 * Portal content mounts under <body>, so it cannot inherit `data-mode`,
 * `data-density` or `data-shape` from an arbitrary subtree. Reading the nearest
 * explicit values from the trigger lets portaled layers carry the same
 * theme context with them.
 */
export function portalAttributesFromElement(element: Element | null | undefined): PortalAttributes {
  const attributes: PortalAttributes = {};
  if (!element) return attributes;
  for (const name of PORTAL_ATTRIBUTE_NAMES) {
    const value = element.closest(`[${name}]`)?.getAttribute(name);
    if (value != null) attributes[name] = value;
  }
  return attributes;
}

/**
 * Track the nearest trigger-subtree theme attributes while a portaled layer is
 * open. Uses a layout effect + attribute observers so theme changes reach the
 * portal without a wrong-theme flash.
 */
export function usePortalAttributes(
  open: boolean,
  triggerRef: RefObject<HTMLElement | null> | undefined
): PortalAttributes {
  const [attributes, setAttributes] = useState<PortalAttributes>({});

  useLayoutEffect(() => {
    if (!open) return;
    const trigger = triggerRef?.current;
    if (!trigger) {
      setAttributes({});
      return;
    }
    const read = () => {
      const next = portalAttributesFromElement(trigger);
      setAttributes((previous) => {
        const previousKeys = Object.keys(previous) as (keyof PortalAttributes)[];
        const nextKeys = Object.keys(next) as (keyof PortalAttributes)[];
        const unchanged =
          previousKeys.length === nextKeys.length &&
          nextKeys.every((key) => previous[key] === next[key]);
        return unchanged ? previous : next;
      });
    };
    read();
    const ancestors = new Set<Element>();
    for (const name of PORTAL_ATTRIBUTE_NAMES) {
      const ancestor = trigger.closest(`[${name}]`);
      if (ancestor) ancestors.add(ancestor);
    }
    if (!ancestors.size || typeof MutationObserver === "undefined") return;
    const observers = [...ancestors].map((ancestor) => {
      const observer = new MutationObserver(read);
      observer.observe(ancestor, {
        attributes: true,
        attributeFilter: [...PORTAL_ATTRIBUTE_NAMES],
      });
      return observer;
    });
    return () => observers.forEach((observer) => observer.disconnect());
  }, [open, triggerRef]);

  if (!open) return {};
  const live = portalAttributesFromElement(triggerRef?.current);
  return Object.keys(attributes).length ? attributes : live;
}

export function assignRef<T>(ref: Ref<T> | undefined, value: T | null): void {
  if (typeof ref === "function") ref(value);
  else if (ref) (ref as { current: T | null }).current = value;
}
