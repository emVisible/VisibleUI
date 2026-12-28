"use client";

import { useState } from "react";
import type { HTMLAttributes } from "react";
import { ChevronLeft, ChevronRight } from "@visible-ui/icons";
import { cx } from "../utils/cx";
import { useMessages } from "../provider";

type PageItem = number | "ellipsis-start" | "ellipsis-end";

function buildPages(current: number, total: number, siblings: number): PageItem[] {
  if (total <= 1) return total === 1 ? [1] : [];
  const pages = new Set<number>([1, total, current]);
  for (let offset = 1; offset <= siblings; offset++) {
    if (current - offset >= 1) pages.add(current - offset);
    if (current + offset <= total) pages.add(current + offset);
  }
  // Keep one page adjacent to the first/last boundary so ellipses never replace a single gap.
  if (!pages.has(2) && current - siblings <= 3) pages.add(2);
  if (!pages.has(total - 1) && current + siblings >= total - 2) pages.add(total - 1);
  const sorted = [...pages].sort((a, b) => a - b);
  const out: PageItem[] = [];
  for (const page of sorted) {
    const previous = out[out.length - 1];
    if (typeof previous === "number") {
      if (page - previous === 2) out.push(previous + 1);
      else if (page - previous > 2) {
        // Two gaps can appear (e.g. 1 … 4 5 6 … 10); key each ellipsis distinctly.
        out.push(previous === 1 ? "ellipsis-start" : "ellipsis-end");
      }
    }
    out.push(page);
  }
  return out;
}

export interface PaginationProps extends Omit<HTMLAttributes<HTMLElement>, "onChange"> {
  /** Controlled current page (1-based). */
  page?: number;
  /** Initial page for uncontrolled usage. @default 1 */
  defaultPage?: number;
  totalPages: number;
  onPageChange?: (page: number) => void;
  /** Number of pages shown on each side of the current page. @default 1 */
  siblingCount?: number;
  label?: string;
  previousLabel?: string;
  nextLabel?: string;
  getPageLabel?: (page: number) => string;
}

export function Pagination({
  page: pageProp,
  defaultPage = 1,
  totalPages,
  onPageChange,
  siblingCount = 1,
  label,
  previousLabel,
  nextLabel,
  getPageLabel,
  className,
  ...rest
}: PaginationProps) {
  const messages = useMessages();
  const [innerPage, setInnerPage] = useState(defaultPage);
  const total = Math.max(0, Math.floor(totalPages));
  const raw = pageProp ?? innerPage;
  const current = total === 0 ? 0 : Math.min(Math.max(1, raw), total);
  const pageLabel = getPageLabel ?? messages.paginationPage;

  const go = (next: number) => {
    const clamped = Math.min(Math.max(1, next), Math.max(1, total));
    if (clamped === current) return;
    if (pageProp === undefined) setInnerPage(clamped);
    onPageChange?.(clamped);
  };

  if (total === 0) return null;
  const pages = buildPages(current, total, siblingCount);

  return (
    <nav aria-label={label ?? messages.paginationLabel} className={cx("vis-pagination", className)} {...rest}>
      <button
        type="button"
        className="vis-pagination__control"
        aria-label={previousLabel ?? messages.paginationPrevious}
        disabled={current <= 1}
        onClick={() => go(current - 1)}
      >
        <ChevronLeft size={15} aria-hidden="true" />
      </button>
      <div className="vis-pagination__pages">
        {pages.map((item) =>
          typeof item === "number" ? (
            <button
              key={item}
              type="button"
              className="vis-pagination__button"
              aria-label={pageLabel(item)}
              aria-current={item === current ? "page" : undefined}
              data-active={item === current ? "" : undefined}
              onClick={() => go(item)}
            >
              {item}
            </button>
          ) : (
            <span key={item} className="vis-pagination__ellipsis" aria-hidden="true">
              …
            </span>
          )
        )}
      </div>
      <button
        type="button"
        className="vis-pagination__control"
        aria-label={nextLabel ?? messages.paginationNext}
        disabled={current >= total}
        onClick={() => go(current + 1)}
      >
        <ChevronRight size={15} aria-hidden="true" />
      </button>
    </nav>
  );
}
