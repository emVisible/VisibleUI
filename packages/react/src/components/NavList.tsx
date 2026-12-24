"use client";

import { forwardRef, useId } from "react";
import type { AnchorHTMLAttributes, HTMLAttributes, ReactNode } from "react";
import { cx } from "../utils/cx";

export type NavListProps = HTMLAttributes<HTMLElement>;

/** Vertical navigation list; pass an accessible name with aria-label or aria-labelledby. */
export const NavList = forwardRef<HTMLElement, NavListProps>(function NavList(
  { className, ...rest },
  ref
) {
  return <nav ref={ref} className={cx("vis-nav-list", className)} {...rest} />;
});

export interface NavListGroupProps extends HTMLAttributes<HTMLDivElement> {
  /** Group heading. Rendered in mono uppercase micro type; also names the list for assistive tech. */
  label?: ReactNode;
  /** Optional index shown before the label, e.g. "02". */
  index?: string;
  /** Items per row. @default 1 */
  columns?: 1 | 2;
  children?: ReactNode;
}

export function NavListGroup({
  label,
  index,
  columns = 1,
  className,
  children,
  ...rest
}: NavListGroupProps) {
  const labelId = useId();
  const labelTextId = `${labelId}-text`;
  return (
    <div
      className={cx("vis-nav-list__group", className)}
      data-columns={columns}
      {...rest}
    >
      {label ? (
        <p className="vis-nav-list__label" id={labelId}>
          {index ? <span className="vis-nav-list__index">{index}</span> : null}
          <span className="vis-nav-list__label-text" id={labelTextId}>
            {label}
          </span>
        </p>
      ) : null}
      <ul className="vis-nav-list__items" aria-labelledby={label ? labelTextId : undefined}>
        {children}
      </ul>
    </div>
  );
}

export interface NavListLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Marks the current page; sets aria-current="page" and the active rule. */
  current?: boolean;
  /** Optional right-aligned metadata (shortcut, count, badge). */
  meta?: ReactNode;
}

export const NavListLink = forwardRef<HTMLAnchorElement, NavListLinkProps>(function NavListLink(
  {
    current = false,
    meta,
    className,
    children,
    "aria-current": ariaCurrent,
    ...rest
  },
  ref
) {
  return (
    <li className="vis-nav-list__item">
      <a
        ref={ref}
        className={cx("vis-nav-list__link", className)}
        aria-current={current ? "page" : ariaCurrent}
        {...rest}
      >
        <span className="vis-nav-list__link-label">{children}</span>
        {meta ? <span className="vis-nav-list__meta">{meta}</span> : null}
      </a>
    </li>
  );
});
