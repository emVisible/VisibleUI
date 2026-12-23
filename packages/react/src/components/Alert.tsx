"use client";

import type { HTMLAttributes, MouseEvent, ReactNode } from "react";
import { CircleAlert, CircleCheck, Info, TriangleAlert, X } from "@visible-ui/icons";
import { cx } from "../utils/cx";
import { useMessages } from "../provider";

export type AlertTone = "info" | "success" | "warning" | "danger";

export interface AlertProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  /** @default "info" */
  tone?: AlertTone;
  title?: ReactNode;
  /** Decorative icon override. Pass null to hide the icon. */
  icon?: ReactNode | null;
  /** Trailing action area (links, buttons). */
  action?: ReactNode;
  onDismiss?: () => void;
  /** Accessible label for the close button. Overrides VisibleUIProvider messages. */
  dismissLabel?: string;
}

const defaultIcons: Record<AlertTone, ReactNode> = {
  info: <Info size={16} aria-hidden="true" />,
  success: <CircleCheck size={16} aria-hidden="true" />,
  warning: <TriangleAlert size={16} aria-hidden="true" />,
  danger: <CircleAlert size={16} aria-hidden="true" />,
};

export function Alert({
  tone = "info",
  title,
  icon,
  action,
  onDismiss,
  dismissLabel,
  className,
  children,
  role,
  ...rest
}: AlertProps) {
  const messages = useMessages();
  const resolvedRole = role ?? (tone === "warning" || tone === "danger" ? "alert" : "status");
  const resolvedIcon = icon === undefined ? defaultIcons[tone] : icon;
  const resolvedDismissLabel = dismissLabel ?? messages.alertDismiss;

  const handleDismiss = (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    onDismiss?.();
  };

  return (
    <div className={cx("vis-alert", className)} data-tone={tone} role={resolvedRole} {...rest}>
      {resolvedIcon != null && (
        <span className="vis-alert__icon" aria-hidden="true">
          {resolvedIcon}
        </span>
      )}
      <div className="vis-alert__body">
        {title != null && <div className="vis-alert__title">{title}</div>}
        {children != null && <div className="vis-alert__description">{children}</div>}
      </div>
      {action != null && <div className="vis-alert__action">{action}</div>}
      {onDismiss && (
        <button
          type="button"
          className="vis-alert__dismiss"
          onClick={handleDismiss}
          aria-label={resolvedDismissLabel}
        >
          <X size={14} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
