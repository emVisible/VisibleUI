"use client";

import {
  createContext,
  forwardRef,
  useContext,
  useMemo,
  useRef,
  useState,
} from "react";
import type { ComponentProps, ComponentRef, RefObject } from "react";
import { Popover as PopoverPrimitive } from "@base-ui/react/popover";
import { cx } from "../utils/cx";
import { assignRef, usePortalAttributes } from "../utils/portalMode";
import type { PortalContainer } from "../utils/portalMode";

type Styled<T> = Omit<T, "className"> & { className?: string };

export type PopoverProps = ComponentProps<typeof PopoverPrimitive.Root>;
export type PopoverTriggerProps = ComponentProps<typeof PopoverPrimitive.Trigger>;
export type PopoverCloseProps = ComponentProps<typeof PopoverPrimitive.Close>;

interface PopoverContextValue {
  open: boolean;
  triggerRef: RefObject<HTMLElement | null>;
}

const PopoverContext = createContext<PopoverContextValue | null>(null);

/**
 * Root of the popover. Tracks open state and the trigger element so the
 * portaled panel can carry the nearest ancestor `data-mode`.
 */
export function Popover({ open: openProp, defaultOpen, onOpenChange, ...props }: PopoverProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen ?? false);
  const isControlled = openProp !== undefined;
  const open = isControlled ? openProp : uncontrolledOpen;
  const triggerRef = useRef<HTMLElement | null>(null);
  const context = useMemo(() => ({ open, triggerRef }), [open]);

  return (
    <PopoverContext.Provider value={context}>
      <PopoverPrimitive.Root
        open={openProp}
        defaultOpen={defaultOpen}
        onOpenChange={(nextOpen, details) => {
          if (!isControlled) setUncontrolledOpen(nextOpen);
          onOpenChange?.(nextOpen, details);
        }}
        {...props}
      />
    </PopoverContext.Provider>
  );
}

export const PopoverTrigger = forwardRef<
  ComponentRef<typeof PopoverPrimitive.Trigger>,
  PopoverTriggerProps
>(function PopoverTrigger(props, ref) {
  const context = useContext(PopoverContext);
  const setRef = (node: HTMLElement | null) => {
    if (context) context.triggerRef.current = node;
    assignRef(ref, node);
  };
  return <PopoverPrimitive.Trigger ref={setRef} {...props} />;
});

export const PopoverClose = PopoverPrimitive.Close;

export const PopoverTitle = forwardRef<
  ComponentRef<typeof PopoverPrimitive.Title>,
  Styled<ComponentProps<typeof PopoverPrimitive.Title>>
>(function PopoverTitle({ className, ...props }, ref) {
  return (
    <PopoverPrimitive.Title
      ref={ref}
      className={cx("vis-popover__title", className)}
      {...props}
    />
  );
});

export const PopoverDescription = forwardRef<
  ComponentRef<typeof PopoverPrimitive.Description>,
  Styled<ComponentProps<typeof PopoverPrimitive.Description>>
>(function PopoverDescription({ className, ...props }, ref) {
  return (
    <PopoverPrimitive.Description
      ref={ref}
      className={cx("vis-popover__description", className)}
      {...props}
    />
  );
});

export interface PopoverContentProps
  extends Styled<ComponentProps<typeof PopoverPrimitive.Popup>> {
  /** @default "bottom" */
  side?: "top" | "bottom" | "left" | "right";
  /** @default "center" */
  align?: "start" | "center" | "end";
  /** @default 6 */
  sideOffset?: number;
  /** @default 0 */
  alignOffset?: number;
  /** Optional mount element for the portal. Defaults to `document.body`. */
  portalContainer?: PortalContainer;
}

/**
 * Portal + positioner + raised sharp panel. Place PopoverTitle,
 * PopoverDescription, controls and PopoverClose inside.
 */
export const PopoverContent = forwardRef<
  ComponentRef<typeof PopoverPrimitive.Popup>,
  PopoverContentProps
>(function PopoverContent(
  {
    side = "bottom",
    align = "center",
    sideOffset = 6,
    alignOffset = 0,
    portalContainer,
    className,
    children,
    ...props
  },
  ref
) {
  const context = useContext(PopoverContext);
  const portalAttrs = usePortalAttributes(Boolean(context?.open), context?.triggerRef);

  return (
    <PopoverPrimitive.Portal container={portalContainer}>
      <PopoverPrimitive.Positioner
        side={side}
        align={align}
        sideOffset={sideOffset}
        alignOffset={alignOffset}
        className="vis-popover-positioner"
        {...portalAttrs}
      >
        <PopoverPrimitive.Popup
          ref={ref}
          className={cx("vis-popover", className)}
          {...props}
        >
          {children}
        </PopoverPrimitive.Popup>
      </PopoverPrimitive.Positioner>
    </PopoverPrimitive.Portal>
  );
});
