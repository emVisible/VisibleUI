"use client";

import {
  createContext,
  forwardRef,
  useContext,
  useMemo,
  useRef,
  useState,
} from "react";
import type { HTMLAttributes, RefObject } from "react";
import { Drawer as DrawerPrimitive } from "@base-ui/react/drawer";
import type {
  DrawerCloseProps,
  DrawerDescriptionProps,
  DrawerPopupProps,
  DrawerRootProps,
  DrawerTitleProps,
  DrawerTriggerProps,
} from "@base-ui/react/drawer";
import { X } from "@visible-ui/icons";
import { cx } from "../utils/cx";
import { assignRef, usePortalAttributes } from "../utils/portalMode";
import type { PortalContainer } from "../utils/portalMode";
import { useMessages } from "../provider";

type Styled<T> = Omit<T, "className"> & { className?: string };

export type DrawerPlacement = "right" | "left" | "top" | "bottom";
export type DrawerSize = "sm" | "md" | "lg";

export type DrawerProps = DrawerRootProps;

interface DrawerContextValue {
  open: boolean;
  triggerRef: RefObject<HTMLElement | null>;
}

const DrawerContext = createContext<DrawerContextValue | null>(null);

/**
 * Root of the drawer. Tracks open state so portaled content can carry the
 * nearest ancestor `data-mode` from the trigger into the portal.
 */
export function Drawer({ open: openProp, defaultOpen, onOpenChange, ...props }: DrawerProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen ?? false);
  const isControlled = openProp !== undefined;
  const open = isControlled ? openProp : uncontrolledOpen;
  const triggerRef = useRef<HTMLElement | null>(null);
  const context = useMemo(() => ({ open, triggerRef }), [open]);

  return (
    <DrawerContext.Provider value={context}>
      <DrawerPrimitive.Root
        open={openProp}
        defaultOpen={defaultOpen}
        onOpenChange={(nextOpen, details) => {
          if (!isControlled) setUncontrolledOpen(nextOpen);
          onOpenChange?.(nextOpen, details);
        }}
        {...props}
      />
    </DrawerContext.Provider>
  );
}

export const DrawerTrigger = forwardRef<HTMLElement, DrawerTriggerProps>(function DrawerTrigger(
  props,
  ref
) {
  const context = useContext(DrawerContext);
  const setRef = (node: HTMLElement | null) => {
    if (context) context.triggerRef.current = node;
    assignRef(ref, node);
  };
  return <DrawerPrimitive.Trigger ref={setRef} {...props} />;
});

export const DrawerClose = DrawerPrimitive.Close;

export const DrawerTitle = forwardRef<HTMLHeadingElement, Styled<DrawerTitleProps>>(
  function DrawerTitle({ className, ...props }, ref) {
    return (
      <DrawerPrimitive.Title
        ref={ref}
        className={cx("vis-drawer__title", className)}
        {...props}
      />
    );
  },
);

export const DrawerDescription = forwardRef<HTMLParagraphElement, Styled<DrawerDescriptionProps>>(
  function DrawerDescription({ className, ...props }, ref) {
    return (
      <DrawerPrimitive.Description
        ref={ref}
        className={cx("vis-drawer__description", className)}
        {...props}
      />
    );
  },
);

export function DrawerHeader({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cx("vis-drawer__header", className)} {...rest} />;
}

export function DrawerBody({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cx("vis-drawer__body", className)} {...rest} />;
}

export function DrawerFooter({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cx("vis-drawer__footer", className)} {...rest} />;
}

export interface DrawerContentProps extends Styled<DrawerPopupProps> {
  /** Edge the panel slides from. `bottom` is the Sheet pattern. @default "right" */
  placement?: DrawerPlacement;
  /** Panel size preset. @default "md" */
  size?: DrawerSize;
  /** Renders the built-in close button. @default true */
  showClose?: boolean;
  /** Accessible label for the built-in close button. Overrides VisibleUIProvider messages. @default "Close" */
  closeLabel?: string;
  /** Optional mount element for the portal. Defaults to `document.body`. */
  portalContainer?: PortalContainer;
}

/**
 * Portal + backdrop + viewport + panel. Place DrawerHeader (with DrawerTitle
 * and optional DrawerDescription), DrawerBody and DrawerFooter inside.
 * `placement="bottom"` creates a Sheet.
 */
export const DrawerContent = forwardRef<HTMLDivElement, DrawerContentProps>(
  function DrawerContent(
    {
      placement = "right",
      size = "md",
      showClose = true,
      closeLabel,
      portalContainer,
      className,
      children,
      "aria-modal": ariaModal = "true",
      ...props
    },
    ref
  ) {
    const context = useContext(DrawerContext);
    const messages = useMessages();
    const resolvedCloseLabel = closeLabel ?? messages.dialogClose;
    const portalAttrs = usePortalAttributes(Boolean(context?.open), context?.triggerRef);

    return (
      <DrawerPrimitive.Portal container={portalContainer}>
        <DrawerPrimitive.Backdrop
          className="vis-drawer__backdrop"
          {...portalAttrs}
        />
        <DrawerPrimitive.Viewport
          className="vis-drawer__viewport"
          {...portalAttrs}
          data-placement={placement}
        >
          <DrawerPrimitive.Popup
            ref={ref}
            className={cx("vis-drawer__panel", className)}
            data-placement={placement}
            data-size={size}
            aria-modal={ariaModal}
            {...props}
          >
            {children}
            {showClose ? (
              <DrawerPrimitive.Close
                className="vis-drawer__close"
                aria-label={resolvedCloseLabel}
              >
                <X size={16} aria-hidden="true" />
              </DrawerPrimitive.Close>
            ) : null}
          </DrawerPrimitive.Popup>
        </DrawerPrimitive.Viewport>
      </DrawerPrimitive.Portal>
    );
  }
);

