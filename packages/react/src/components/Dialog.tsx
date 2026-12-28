"use client";

import {
  createContext,
  forwardRef,
  useContext,
  useMemo,
  useRef,
  useState,
} from "react";
import type { ComponentProps, ComponentRef, HTMLAttributes, RefObject } from "react";
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import { X } from "@visible-ui/icons";
import { cx } from "../utils/cx";
import { assignRef, usePortalAttributes } from "../utils/portalMode";
import type { PortalContainer } from "../utils/portalMode";
import { useMessages } from "../provider";

type Styled<T> = Omit<T, "className"> & { className?: string };

export type DialogProps = ComponentProps<typeof DialogPrimitive.Root>;
export type DialogTriggerProps = ComponentProps<typeof DialogPrimitive.Trigger>;
export type DialogCloseProps = ComponentProps<typeof DialogPrimitive.Close>;

interface DialogContextValue {
  open: boolean;
  triggerRef: RefObject<HTMLElement | null>;
}

const DialogContext = createContext<DialogContextValue | null>(null);

/**
 * Root of the dialog. Tracks open state so portaled content can carry the
 * nearest ancestor `data-mode` from the trigger into the portal.
 */
export function Dialog({ open: openProp, defaultOpen, onOpenChange, ...props }: DialogProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen ?? false);
  const isControlled = openProp !== undefined;
  const open = isControlled ? openProp : uncontrolledOpen;
  const triggerRef = useRef<HTMLElement | null>(null);
  const context = useMemo(() => ({ open, triggerRef }), [open]);

  return (
    <DialogContext.Provider value={context}>
      <DialogPrimitive.Root
        open={openProp}
        defaultOpen={defaultOpen}
        onOpenChange={(nextOpen, details) => {
          if (!isControlled) setUncontrolledOpen(nextOpen);
          onOpenChange?.(nextOpen, details);
        }}
        {...props}
      />
    </DialogContext.Provider>
  );
}

export const DialogTrigger = forwardRef<
  ComponentRef<typeof DialogPrimitive.Trigger>,
  DialogTriggerProps
>(function DialogTrigger(props, ref) {
  const context = useContext(DialogContext);
  const setRef = (node: HTMLElement | null) => {
    if (context) context.triggerRef.current = node;
    assignRef(ref, node);
  };
  return <DialogPrimitive.Trigger ref={setRef} {...props} />;
});

export const DialogClose = DialogPrimitive.Close;

export const DialogTitle = forwardRef<
  ComponentRef<typeof DialogPrimitive.Title>,
  Styled<ComponentProps<typeof DialogPrimitive.Title>>
>(function DialogTitle({ className, ...props }, ref) {
  return (
    <DialogPrimitive.Title ref={ref} className={cx("vis-dialog__title", className)} {...props} />
  );
});

export const DialogDescription = forwardRef<
  ComponentRef<typeof DialogPrimitive.Description>,
  Styled<ComponentProps<typeof DialogPrimitive.Description>>
>(function DialogDescription({ className, ...props }, ref) {
  return (
    <DialogPrimitive.Description
      ref={ref}
      className={cx("vis-dialog__description", className)}
      {...props}
    />
  );
});

export function DialogHeader({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cx("vis-dialog__header", className)} {...rest} />;
}

export function DialogBody({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cx("vis-dialog__body", className)} {...rest} />;
}

export function DialogFooter({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cx("vis-dialog__footer", className)} {...rest} />;
}

export interface DialogContentProps
  extends Styled<ComponentProps<typeof DialogPrimitive.Popup>> {
  /** Max width of the dialog surface. @default "md" */
  size?: "sm" | "md" | "lg";
  /** Renders the built-in top-right close button. @default true */
  showClose?: boolean;
  /** Accessible label for the built-in close button. Overrides VisibleUIProvider messages. @default "Close" */
  closeLabel?: string;
  /** Optional mount element for the portal. Defaults to `document.body`. */
  portalContainer?: PortalContainer;
}

/**
 * Portal + backdrop + viewport + popup. Place DialogHeader (with DialogTitle and
 * optional DialogDescription), DialogBody and DialogFooter inside.
 */
export const DialogContent = forwardRef<
  ComponentRef<typeof DialogPrimitive.Popup>,
  DialogContentProps
>(function DialogContent(
  {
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
  const context = useContext(DialogContext);
  const messages = useMessages();
  const resolvedCloseLabel = closeLabel ?? messages.dialogClose;
  const portalAttrs = usePortalAttributes(Boolean(context?.open), context?.triggerRef);

  return (
    <DialogPrimitive.Portal container={portalContainer}>
      <DialogPrimitive.Backdrop className="vis-dialog__backdrop" {...portalAttrs} />
      <DialogPrimitive.Viewport className="vis-dialog__viewport" {...portalAttrs}>
        <DialogPrimitive.Popup
          ref={ref}
          className={cx("vis-dialog__popup", className)}
          data-size={size}
          aria-modal={ariaModal}
          {...props}
        >
          {children}
          {showClose && (
            <DialogPrimitive.Close className="vis-dialog__close" aria-label={resolvedCloseLabel}>
              <X size={16} aria-hidden="true" />
            </DialogPrimitive.Close>
          )}
        </DialogPrimitive.Popup>
      </DialogPrimitive.Viewport>
    </DialogPrimitive.Portal>
  );
});
