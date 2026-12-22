import { forwardRef } from "react";
import type { ComponentProps, ComponentRef, HTMLAttributes } from "react";
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import { X } from "@visible-ui/icons";
import { cx } from "../utils/cx";

type Styled<T> = Omit<T, "className"> & { className?: string };

export type DialogProps = ComponentProps<typeof DialogPrimitive.Root>;
export type DialogTriggerProps = ComponentProps<typeof DialogPrimitive.Trigger>;
export type DialogCloseProps = ComponentProps<typeof DialogPrimitive.Close>;

export const Dialog = DialogPrimitive.Root;
export const DialogTrigger = DialogPrimitive.Trigger;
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
  /** Accessible label for the built-in close button. @default "Close" */
  closeLabel?: string;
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
    closeLabel = "Close",
    className,
    children,
    "aria-modal": ariaModal = "true",
    ...props
  },
  ref
) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Backdrop className="vis-dialog__backdrop" />
      <DialogPrimitive.Viewport className="vis-dialog__viewport">
        <DialogPrimitive.Popup
          ref={ref}
          className={cx("vis-dialog__popup", className)}
          data-size={size}
          aria-modal={ariaModal}
          {...props}
        >
          {children}
          {showClose && (
            <DialogPrimitive.Close className="vis-dialog__close" aria-label={closeLabel}>
              <X size={16} aria-hidden="true" />
            </DialogPrimitive.Close>
          )}
        </DialogPrimitive.Popup>
      </DialogPrimitive.Viewport>
    </DialogPrimitive.Portal>
  );
});
