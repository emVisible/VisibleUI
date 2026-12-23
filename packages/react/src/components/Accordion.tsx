"use client";

import { forwardRef } from "react";
import type { ComponentProps, ComponentRef, ReactNode } from "react";
import { Accordion as AccordionPrimitive } from "@base-ui/react/accordion";
import type { AccordionRootProps } from "@base-ui/react/accordion";
import { ChevronDown } from "@visible-ui/icons";
import { cx } from "../utils/cx";

type Styled<T> = Omit<T, "className"> & { className?: string };

export type AccordionProps = Styled<AccordionRootProps>;

export const Accordion = forwardRef<HTMLDivElement, AccordionProps>(function Accordion(
  { className, onKeyDown, loopFocus = true, orientation = "vertical", ...props },
  ref
) {
  const handleKeyDown: NonNullable<AccordionProps["onKeyDown"]> = (event) => {
    onKeyDown?.(event);
    if (event.defaultPrevented) return;
    const target = event.target as HTMLElement | null;
    const trigger = target?.closest<HTMLButtonElement>(".vis-accordion__trigger");
    if (!trigger || !event.currentTarget.contains(trigger)) return;
    const triggers = Array.from(
      event.currentTarget.querySelectorAll<HTMLButtonElement>(
        ".vis-accordion__trigger:not(:disabled):not([data-disabled])"
      )
    ).filter((el) => el.closest(".vis-accordion") === event.currentTarget);
    const index = triggers.indexOf(trigger);
    if (index === -1 || triggers.length === 0) return;
    const nextKey = orientation === "horizontal" ? "ArrowRight" : "ArrowDown";
    const prevKey = orientation === "horizontal" ? "ArrowLeft" : "ArrowUp";
    let next: HTMLButtonElement | undefined;
    if (event.key === nextKey) {
      next =
        triggers[index + 1] ?? (loopFocus ? triggers[0] : undefined);
    } else if (event.key === prevKey) {
      next =
        triggers[index - 1] ?? (loopFocus ? triggers[triggers.length - 1] : undefined);
    } else if (event.key === "Home") {
      next = triggers[0];
    } else if (event.key === "End") {
      next = triggers[triggers.length - 1];
    } else {
      return;
    }
    if (!next) return;
    event.preventDefault();
    next.focus();
  };

  return (
    <AccordionPrimitive.Root
      ref={ref}
      className={cx("vis-accordion", className)}
      orientation={orientation}
      onKeyDown={handleKeyDown}
      {...props}
    />
  );
});

export const AccordionItem = forwardRef<
  HTMLDivElement,
  Styled<ComponentProps<typeof AccordionPrimitive.Item>>
>(function AccordionItem({ className, ...props }, ref) {
  return (
    <AccordionPrimitive.Item
      ref={ref}
      className={cx("vis-accordion__item", className)}
      {...props}
    />
  );
});

export const AccordionHeader = forwardRef<
  HTMLHeadingElement,
  Styled<ComponentProps<typeof AccordionPrimitive.Header>>
>(function AccordionHeader({ className, ...props }, ref) {
  return (
    <AccordionPrimitive.Header
      ref={ref}
      className={cx("vis-accordion__header", className)}
      {...props}
    />
  );
});

export interface AccordionTriggerProps
  extends Styled<ComponentProps<typeof AccordionPrimitive.Trigger>> {
  /** Decorative icon override; defaults to a chevron that rotates when open. */
  icon?: ReactNode;
}

export const AccordionTrigger = forwardRef<
  ComponentRef<typeof AccordionPrimitive.Trigger>,
  AccordionTriggerProps
>(function AccordionTrigger({ className, children, icon, ...props }, ref) {
  return (
    <AccordionPrimitive.Trigger
      ref={ref}
      className={cx("vis-accordion__trigger", className)}
      {...props}
    >
      <span className="vis-accordion__trigger-label">{children}</span>
      <span className="vis-accordion__icon" aria-hidden="true">
        {icon ?? <ChevronDown size={16} />}
      </span>
    </AccordionPrimitive.Trigger>
  );
});

export const AccordionPanel = forwardRef<
  HTMLDivElement,
  Styled<ComponentProps<typeof AccordionPrimitive.Panel>>
>(function AccordionPanel({ className, children, ...props }, ref) {
  return (
    <AccordionPrimitive.Panel
      ref={ref}
      className={cx("vis-accordion__panel", className)}
      {...props}
    >
      <div className="vis-accordion__panel-inner">{children}</div>
    </AccordionPrimitive.Panel>
  );
});
