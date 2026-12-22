import { useId, useState } from "react";
import type { ReactElement, ReactNode } from "react";
import { Tooltip as TooltipPrimitive } from "@base-ui/react/tooltip";
import type { ComponentProps } from "react";

export type TooltipProviderProps = ComponentProps<typeof TooltipPrimitive.Provider>;

/** Optional shared delay group for many tooltips. */
export const TooltipProvider = TooltipPrimitive.Provider;

export interface TooltipProps {
  /** Tooltip text or content. */
  content: ReactNode;
  /** Exactly one trigger element; trigger props are merged into it. */
  children: ReactElement;
  /** @default "top" */
  side?: "top" | "bottom" | "left" | "right";
  /** @default "center" */
  align?: "start" | "center" | "end";
  /** @default 6 */
  sideOffset?: number;
  /** Delay before opening on hover, in ms. @default 300 */
  delay?: number;
  disabled?: boolean;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

/**
 * Convenience wrapper around Base UI Tooltip: hover or keyboard focus on the
 * trigger shows `content`; Escape dismisses it. While open, the trigger points
 * at the tooltip through aria-describedby.
 */
export function Tooltip({
  content,
  children,
  side = "top",
  align = "center",
  sideOffset = 6,
  delay = 300,
  disabled,
  open,
  defaultOpen,
  onOpenChange,
}: TooltipProps) {
  const tooltipId = useId();
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen ?? false);
  const isControlled = open !== undefined;
  const isOpen = isControlled ? open : uncontrolledOpen;

  return (
    <TooltipPrimitive.Root
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={(nextOpen) => {
        if (!isControlled) setUncontrolledOpen(nextOpen);
        onOpenChange?.(nextOpen);
      }}
      disabled={disabled}
    >
      <TooltipPrimitive.Trigger
        delay={delay}
        render={children}
        aria-describedby={isOpen ? tooltipId : undefined}
      />
      <TooltipPrimitive.Portal>
        <TooltipPrimitive.Positioner
          side={side}
          align={align}
          sideOffset={sideOffset}
          className="vis-tooltip__positioner"
        >
          <TooltipPrimitive.Popup
            id={tooltipId}
            role="tooltip"
            className="vis-tooltip__popup"
          >
            {content}
          </TooltipPrimitive.Popup>
        </TooltipPrimitive.Positioner>
      </TooltipPrimitive.Portal>
    </TooltipPrimitive.Root>
  );
}
