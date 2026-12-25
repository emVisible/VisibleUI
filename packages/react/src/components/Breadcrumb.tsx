"use client";

import { cloneElement, forwardRef } from "react";
import type { AnchorHTMLAttributes, HTMLAttributes, LiHTMLAttributes, ReactElement, ReactNode } from "react";
import { cx } from "../utils/cx";
import { useMessages } from "../provider";

export interface BreadcrumbProps extends HTMLAttributes<HTMLElement> {
  /** Accessible name for the navigation landmark; defaults to provider copy. */
  label?: string;
}

export const Breadcrumb = forwardRef<HTMLElement, BreadcrumbProps>(function Breadcrumb(
  { className, label, children, ...rest },
  ref
) {
  const messages = useMessages();
  return (
    <nav
      ref={ref}
      aria-label={label ?? messages.breadcrumbLabel}
      className={cx("vis-breadcrumb", className)}
      {...rest}
    >
      <ol className="vis-breadcrumb__list">{children}</ol>
    </nav>
  );
});

export const BreadcrumbItem = forwardRef<HTMLLIElement, LiHTMLAttributes<HTMLLIElement>>(
  function BreadcrumbItem({ className, ...rest }, ref) {
    return <li ref={ref} className={cx("vis-breadcrumb__item", className)} {...rest} />;
  }
);

export interface BreadcrumbLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Marks the current page with aria-current="page". */
  current?: boolean;
  /** Custom link element (for example a router link); receives merged props. */
  render?: ReactElement<{ className?: string; href?: string; children?: ReactNode }>;
}

export const BreadcrumbLink = forwardRef<HTMLAnchorElement, BreadcrumbLinkProps>(
  function BreadcrumbLink({ className, current = false, render, children, ...rest }, ref) {
    if (current) {
      return (
        <span className={cx("vis-breadcrumb__current", className)} aria-current="page">
          {children}
        </span>
      );
    }
    const classes = cx("vis-breadcrumb__link", className);
    if (render) {
      return cloneElement(render, {
        ...rest,
        className: cx(classes, render.props.className),
        children: children ?? render.props.children,
      });
    }
    return (
      <a ref={ref} className={classes} {...rest}>
        {children}
      </a>
    );
  }
);

export const BreadcrumbSeparator = forwardRef<HTMLLIElement, LiHTMLAttributes<HTMLLIElement>>(
  function BreadcrumbSeparator({ className, children = "/", ...rest }, ref) {
    return (
      <li
        ref={ref}
        className={cx("vis-breadcrumb__separator", className)}
        role="presentation"
        aria-hidden="true"
        {...rest}
      >
        {children}
      </li>
    );
  }
);
