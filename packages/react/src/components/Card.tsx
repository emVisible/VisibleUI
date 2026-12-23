"use client";

import { forwardRef } from "react";
import type { HTMLAttributes } from "react";
import { cx } from "../utils/cx";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  /** Inner padding. @default "md" */
  padding?: "none" | "sm" | "md" | "lg";
}

export const Card = forwardRef<HTMLDivElement, CardProps>(function Card(
  { padding = "md", className, ...rest },
  ref
) {
  return (
    <div ref={ref} className={cx("vis-card", className)} data-padding={padding} {...rest} />
  );
});

export function CardHeader({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cx("vis-card__header", className)} {...rest} />;
}

export interface CardTitleProps extends HTMLAttributes<HTMLHeadingElement> {
  /** Heading level. @default "h3" */
  as?: "h2" | "h3" | "h4" | "div";
}

export function CardTitle({ as: Tag = "h3", className, ...rest }: CardTitleProps) {
  return <Tag className={cx("vis-card__title", className)} {...rest} />;
}

export function CardDescription({ className, ...rest }: HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cx("vis-card__description", className)} {...rest} />;
}

export function CardContent({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cx("vis-card__content", className)} {...rest} />;
}

export function CardFooter({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cx("vis-card__footer", className)} {...rest} />;
}
