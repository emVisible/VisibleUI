import { createContext, useContext } from "react";

export interface OverlayContextValue {
  open: boolean;
  setOpen: (open: boolean) => void;
}

export const OverlayContext = createContext<OverlayContextValue | null>(null);

export function useOverlay(component: string): OverlayContextValue {
  const ctx = useContext(OverlayContext);
  if (!ctx) {
    throw new Error(`${component} must be used inside its root component.`);
  }
  return ctx;
}
