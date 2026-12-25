"use client";

import { forwardRef, useEffect, useState } from "react";
import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "../utils/cx";

export interface AvatarProps extends Omit<HTMLAttributes<HTMLSpanElement>, "children"> {
  /** Image URL. Falls back to initials or `fallback` when missing or broken. */
  src?: string;
  /** Accessible name for the image; pass an empty string to mark it decorative. */
  alt?: string;
  /** Person or entity name used for initials and the default accessible name. */
  name?: string;
  /** Custom fallback content (rendered instead of initials). */
  fallback?: ReactNode;
  /** @default "md" */
  size?: "sm" | "md" | "lg";
}

function initialsOf(name: string | undefined): string {
  if (!name) return "";
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] ?? ""}${parts[parts.length - 1][0] ?? ""}`.toUpperCase();
}

export const Avatar = forwardRef<HTMLSpanElement, AvatarProps>(function Avatar(
  { className, src, alt, name, fallback, size = "md", ...rest },
  ref
) {
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    setFailed(false);
  }, [src]);

  const label = alt !== undefined ? alt : name;
  const decorative = !label;
  const baseProps = {
    ref,
    className: cx("vis-avatar", className),
    "data-size": size,
    ...rest,
  };

  if (src && !failed) {
    return (
      <span {...baseProps}>
        <img
          className="vis-avatar__img"
          src={src}
          alt={label ?? ""}
          onError={() => setFailed(true)}
        />
      </span>
    );
  }

  return (
    <span
      {...baseProps}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : label}
      aria-hidden={decorative ? true : undefined}
    >
      {fallback ?? initialsOf(name)}
    </span>
  );
});
