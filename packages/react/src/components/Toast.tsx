"use client";

import { forwardRef } from "react";
import type { ComponentProps, ComponentRef, ReactNode } from "react";
import { Toast as ToastPrimitive } from "@base-ui/react/toast";
import type { ToastManager as BaseToastManager } from "@base-ui/react/toast";
import { CircleAlert, CircleCheck, Info, TriangleAlert, X } from "@visible-ui/icons";
import { cx } from "../utils/cx";
import { useMessages } from "../provider";
import type { PortalContainer } from "../utils/portalMode";

type Styled<T> = Omit<T, "className"> & { className?: string };

export type ToastManager = ReturnType<typeof ToastPrimitive.useToastManager>;

export const Toast = forwardRef<
  ComponentRef<typeof ToastPrimitive.Root>,
  Styled<ComponentProps<typeof ToastPrimitive.Root>>
>(function Toast({ className, ...props }, ref) {
  return <ToastPrimitive.Root ref={ref} className={cx("vis-toast", className)} {...props} />;
});

export const ToastContent = forwardRef<
  ComponentRef<typeof ToastPrimitive.Content>,
  Styled<ComponentProps<typeof ToastPrimitive.Content>>
>(function ToastContent({ className, ...props }, ref) {
  return (
    <ToastPrimitive.Content
      ref={ref}
      className={cx("vis-toast__content", className)}
      {...props}
    />
  );
});

export const ToastTitle = forwardRef<
  ComponentRef<typeof ToastPrimitive.Title>,
  Styled<ComponentProps<typeof ToastPrimitive.Title>>
>(function ToastTitle({ className, ...props }, ref) {
  return (
    <ToastPrimitive.Title ref={ref} className={cx("vis-toast__title", className)} {...props} />
  );
});

export const ToastDescription = forwardRef<
  ComponentRef<typeof ToastPrimitive.Description>,
  Styled<ComponentProps<typeof ToastPrimitive.Description>>
>(function ToastDescription({ className, ...props }, ref) {
  return (
    <ToastPrimitive.Description
      ref={ref}
      className={cx("vis-toast__description", className)}
      {...props}
    />
  );
});

export const ToastAction = forwardRef<
  ComponentRef<typeof ToastPrimitive.Action>,
  Styled<ComponentProps<typeof ToastPrimitive.Action>>
>(function ToastAction({ className, ...props }, ref) {
  return (
    <ToastPrimitive.Action
      ref={ref}
      className={cx("vis-toast__action", className)}
      {...props}
    />
  );
});

export const ToastClose = forwardRef<
  ComponentRef<typeof ToastPrimitive.Close>,
  Styled<ComponentProps<typeof ToastPrimitive.Close>>
>(function ToastClose({ className, ...props }, ref) {
  return (
    <ToastPrimitive.Close
      ref={ref}
      className={cx("vis-toast__close", className)}
      {...props}
    />
  );
});

export const ToastViewport = forwardRef<
  ComponentRef<typeof ToastPrimitive.Viewport>,
  Styled<ComponentProps<typeof ToastPrimitive.Viewport>>
>(function ToastViewport({ className, ...props }, ref) {
  return (
    <ToastPrimitive.Viewport
      ref={ref}
      className={cx("vis-toast__viewport", className)}
      {...props}
    />
  );
});

const TONE_ICONS: Record<string, ReactNode> = {
  success: <CircleCheck size={16} aria-hidden="true" />,
  danger: <CircleAlert size={16} aria-hidden="true" />,
  error: <CircleAlert size={16} aria-hidden="true" />,
  warning: <TriangleAlert size={16} aria-hidden="true" />,
  info: <Info size={16} aria-hidden="true" />,
};

function ToastList({ toastClassName }: { toastClassName?: string }) {
  const { toasts } = ToastPrimitive.useToastManager();
  const messages = useMessages();

  return (
    <>
      {toasts.map((toast) => {
        const tone = toast.type ?? "info";
        return (
          <Toast
            key={toast.id}
            toast={toast}
            className={toastClassName}
            data-tone={tone}
          >
            <ToastContent>
              <span className="vis-toast__icon" aria-hidden="true">
                {TONE_ICONS[tone] ?? TONE_ICONS.info}
              </span>
              <span className="vis-toast__body">
                {toast.title != null ? <ToastTitle /> : null}
                {toast.description != null ? <ToastDescription /> : null}
              </span>
              {toast.actionProps ? <ToastAction /> : null}
              <ToastClose aria-label={messages.toastDismiss} aria-hidden={false}>
                <X size={14} aria-hidden="true" />
              </ToastClose>
            </ToastContent>
          </Toast>
        );
      })}
    </>
  );
}

export type ToastPosition =
  | "bottom-right"
  | "bottom-left"
  | "top-right"
  | "top-left"
  | "bottom-center";

export interface ToastProviderProps {
  children?: ReactNode;
  /** Default auto-dismiss duration in ms; 0 disables auto-dismiss. @default 5000 */
  timeout?: number;
  /** Maximum toasts displayed at once. @default 3 */
  limit?: number;
  /** Optional external toast manager. */
  toastManager?: BaseToastManager;
  /** @default "bottom-right" */
  position?: ToastPosition;
  viewportClassName?: string;
  toastClassName?: string;
  /** Optional mount element for the toast viewport portal. Defaults to `document.body`. */
  portalContainer?: PortalContainer;
}

/**
 * Wraps the app with Base UI Toast state, a single portal viewport and the
 * default VisibleUI toast renderer. Use `useToast()` to add, update, close or
 * promise-track toasts from anywhere inside.
 */
export function ToastProvider({
  children,
  timeout = 5000,
  limit = 3,
  toastManager,
  position = "bottom-right",
  viewportClassName,
  toastClassName,
  portalContainer,
}: ToastProviderProps) {
  const messages = useMessages();
  return (
    <ToastPrimitive.Provider timeout={timeout} limit={limit} toastManager={toastManager}>
      {children}
      <ToastPrimitive.Portal container={portalContainer}>
        <ToastViewport
          className={viewportClassName}
          data-position={position}
          aria-label={messages.toastRegion}
        >
          <div className="vis-toast__stack">
            <ToastList toastClassName={toastClassName} />
          </div>
        </ToastViewport>
      </ToastPrimitive.Portal>
    </ToastPrimitive.Provider>
  );
}

export function useToast(): ToastManager {
  return ToastPrimitive.useToastManager();
}
