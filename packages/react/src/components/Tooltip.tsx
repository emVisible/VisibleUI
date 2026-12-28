"use client";

import { cloneElement, isValidElement, useId, useRef, useState } from "react";
import type { ReactElement, ReactNode } from "react";
import { Tooltip as TooltipPrimitive } from "@base-ui/react/tooltip";
import type { ComponentProps } from "react";
import { usePortalAttributes } from "../utils/portalMode";
import type { PortalContainer } from "../utils/portalMode";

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
  /** Optional mount element for the portal. Defaults to `document.body`. */
  portalContainer?: PortalContainer;
}

/**
 * Convenience wrapper around Base UI Tooltip: hover or keyboard focus on the
 * trigger shows `content`; Escape dismisses it. While open, the trigger points
 * at the tooltip through aria-describedby (merged with any existing value on
 * the trigger), and the tooltip carries the nearest ancestor `data-mode`.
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
  portalContainer,
}: TooltipProps) {
  const tooltipId = useId();
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen ?? false);
  const isControlled = open !== undefined;
  const isOpen = isControlled ? open : uncontrolledOpen;
  const triggerRef = useRef<HTMLElement | null>(null);
  const portalAttrs = usePortalAttributes(isOpen, triggerRef);

  const childDescribedBy = isValidElement(children)
    ? (children.props as { "aria-describedby"?: string })["aria-describedby"]
    : undefined;
  const describedBy = isOpen
    ? [childDescribedBy, tooltipId].filter(Boolean).join(" ")
    : childDescribedBy;
  // Base UI's render merging lets the trigger's own props win, so write the
  // merged description onto the child element itself.
  const trigger = cloneElement(
    children as ReactElement<{ "aria-describedby"?: string }>,
    { "aria-describedby": describedBy }
  );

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
        ref={(node: HTMLElement | null) => {
          triggerRef.current = node;
        }}
        delay={delay}
        render={trigger}
        aria-describedby={describedBy}
      />
      <TooltipPrimitive.Portal container={portalContainer}>
        <TooltipPrimitive.Positioner
          side={side}
          align={align}
          sideOffset={sideOffset}
          className="vis-tooltip__positioner"
          {...portalAttrs}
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
