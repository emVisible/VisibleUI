"use client";

import { forwardRef } from "react";
import type { AnchorHTMLAttributes, ReactNode } from "react";
import { ExternalLink } from "@visible-ui/icons";
import { cx } from "../utils/cx";
import { useMessages } from "../provider";

export interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Adds an external-link icon, a screen-reader hint and default target/rel. */
  external?: boolean;
  /** Screen-reader hint appended for external links. Overrides VisibleUIProvider messages. @default "(opens in a new tab)" */
  externalHint?: string;
  /** Visual weight. @default "default" */
  tone?: "default" | "subtle";
  children?: ReactNode;
}

export const Link = forwardRef<HTMLAnchorElement, LinkProps>(function Link(
  {
    external = false,
    externalHint,
    tone = "default",
    className,
    children,
    target,
    rel,
    "aria-label": ariaLabel,
    ...rest
  },
  ref
) {
  const messages = useMessages();
  const resolvedExternalHint = externalHint ?? messages.linkExternalHint;
  const text = typeof children === "string" || typeof children === "number" ? String(children) : undefined;
  const label = ariaLabel ?? (external && text ? `${text} ${resolvedExternalHint}` : undefined);
  return (
    <a
      ref={ref}
      className={cx("vis-link", className)}
      data-tone={tone}
      aria-label={label}
      {...(external
        ? { target: target ?? "_blank", rel: rel ?? "noopener noreferrer" }
        : { target, rel })}
      {...rest}
    >
      {children}
      {external && (
        <>
          <ExternalLink className="vis-link__external" size={12} aria-hidden="true" />
          <span className="vis-visually-hidden"> {resolvedExternalHint}</span>
        </>
      )}
    </a>
  );
});
