import { useCallback, useEffect, useState } from "react";
import type { ReactNode } from "react";
import { AccessibilityInfo } from "react-native";

/** Flatten text-like children into one accessible string. */
export function textOf(node: ReactNode): string | undefined {
  if (node == null || typeof node === "boolean") return undefined;
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) {
    const parts = node.map(textOf).filter((part): part is string => Boolean(part));
    return parts.length > 0 ? parts.join(" ") : undefined;
  }
  if (typeof node === "object" && "props" in node) {
    const props = (node as { props?: { children?: ReactNode } }).props;
    return textOf(props?.children);
  }
  return undefined;
}

export interface ControllableOptions<T> {
  value?: T;
  defaultValue: T;
  onChange?: (value: T) => void;
}

/** Controlled / uncontrolled state helper shared by native forms and overlays. */
export function useControllableState<T>({
  value,
  defaultValue,
  onChange,
}: ControllableOptions<T>): [T, (next: T) => void] {
  const [inner, setInner] = useState<T>(defaultValue);
  const controlled = value !== undefined;
  const current = controlled ? (value as T) : inner;
  const set = useCallback(
    (next: T) => {
      if (!controlled) setInner(next);
      if (next !== current) onChange?.(next);
    },
    [controlled, current, onChange]
  );
  return [current, set];
}

/** Track the OS reduce-motion setting; overlays use it to skip transitions. */
export function useReduceMotion(): boolean {
  const [reduce, setReduce] = useState(false);
  useEffect(() => {
    let alive = true;
    const query = AccessibilityInfo.isReduceMotionEnabled?.();
    if (query && typeof query.then === "function") {
      query.then((value) => {
        if (alive) setReduce(Boolean(value));
      });
    }
    const subscription = AccessibilityInfo.addEventListener?.(
      "reduceMotionChanged",
      (value: boolean) => setReduce(Boolean(value))
    );
    return () => {
      alive = false;
      subscription?.remove?.();
    };
  }, []);
  return reduce;
}

/** Compose a clamp helper for dialog/sheet offsets. */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}
