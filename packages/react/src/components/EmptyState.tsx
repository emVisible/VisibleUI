"use client";

import { forwardRef } from "react";
import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "../utils/cx";

export interface EmptyStateProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  title: ReactNode;
  description?: ReactNode;
  /** Decorative icon or mark shown above the title. */
  icon?: ReactNode;
  /** Primary/secondary action area (buttons or links). */
  action?: ReactNode;
  /** Heading element level for document outline. @default 2 */
  headingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
}

export const EmptyState = forwardRef<HTMLDivElement, EmptyStateProps>(function EmptyState(
  { className, title, description, icon, action, headingLevel = 2, children, ...rest },
  ref
) {
  const Heading = `h${headingLevel}` as const;
  return (
    <div ref={ref} className={cx("vis-empty-state", className)} {...rest}>
      {icon != null ? (
        <span className="vis-empty-state__icon" aria-hidden="true">
          {icon}
        </span>
      ) : null}
      <Heading className="vis-empty-state__title">{title}</Heading>
      {description != null ? (
        <p className="vis-empty-state__description">{description}</p>
      ) : null}
      {action != null || children != null ? (
        <div className="vis-empty-state__actions">
          {action}
          {children}
        </div>
      ) : null}
    </div>
  );
});
