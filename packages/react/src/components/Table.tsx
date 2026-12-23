"use client";

import { forwardRef } from "react";
import type {
  HTMLAttributes,
  TableHTMLAttributes,
  TdHTMLAttributes,
  ThHTMLAttributes,
} from "react";
import { cx } from "../utils/cx";

export interface TableProps extends TableHTMLAttributes<HTMLTableElement> {
  /** Class applied to the scroll wrapper around the table. */
  wrapperClassName?: string;
  /**
   * When provided, the scroll wrapper becomes a focusable region with this
   * accessible name so keyboard users can scroll wide tables horizontally.
   */
  wrapperLabel?: string;
}

/** Semantic table inside a horizontal scroll wrapper. */
export const Table = forwardRef<HTMLTableElement, TableProps>(function Table(
  { className, wrapperClassName, wrapperLabel, ...rest },
  ref
) {
  return (
    <div
      className={cx("vis-table-wrap", wrapperClassName)}
      {...(wrapperLabel
        ? { role: "region", "aria-label": wrapperLabel, tabIndex: 0 }
        : {})}
    >
      <table ref={ref} className={cx("vis-table", className)} {...rest} />
    </div>
  );
});

export const TableHeader = forwardRef<
  HTMLTableSectionElement,
  HTMLAttributes<HTMLTableSectionElement>
>(function TableHeader({ className, ...rest }, ref) {
  return <thead ref={ref} className={cx("vis-table__head", className)} {...rest} />;
});

export const TableBody = forwardRef<
  HTMLTableSectionElement,
  HTMLAttributes<HTMLTableSectionElement>
>(function TableBody({ className, ...rest }, ref) {
  return <tbody ref={ref} className={cx("vis-table__body", className)} {...rest} />;
});

export const TableFooter = forwardRef<
  HTMLTableSectionElement,
  HTMLAttributes<HTMLTableSectionElement>
>(function TableFooter({ className, ...rest }, ref) {
  return <tfoot ref={ref} className={cx("vis-table__footer", className)} {...rest} />;
});

export const TableRow = forwardRef<HTMLTableRowElement, HTMLAttributes<HTMLTableRowElement>>(
  function TableRow({ className, ...rest }, ref) {
    return <tr ref={ref} className={cx("vis-table__row", className)} {...rest} />;
  }
);

export interface TableHeadProps extends ThHTMLAttributes<HTMLTableCellElement> {
  /** Right-align and render with tabular mono numerals. */
  numeric?: boolean;
}

export const TableHead = forwardRef<HTMLTableCellElement, TableHeadProps>(function TableHead(
  { className, numeric = false, ...rest },
  ref
) {
  return (
    <th
      ref={ref}
      className={cx("vis-table__th", className)}
      data-numeric={numeric ? "" : undefined}
      {...rest}
    />
  );
});

export interface TableCellProps extends TdHTMLAttributes<HTMLTableCellElement> {
  /** Right-align and render with tabular mono numerals. */
  numeric?: boolean;
}

export const TableCell = forwardRef<HTMLTableCellElement, TableCellProps>(function TableCell(
  { className, numeric = false, ...rest },
  ref
) {
  return (
    <td
      ref={ref}
      className={cx("vis-table__td", className)}
      data-numeric={numeric ? "" : undefined}
      {...rest}
    />
  );
});

export const TableCaption = forwardRef<
  HTMLTableCaptionElement,
  HTMLAttributes<HTMLTableCaptionElement>
>(function TableCaption({ className, ...rest }, ref) {
  return <caption ref={ref} className={cx("vis-table__caption", className)} {...rest} />;
});
