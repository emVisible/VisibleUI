"use client";

import { useMemo, useState } from "react";
import type { ReactNode } from "react";
import { ChevronDown, ChevronUp, RotateCcw, Search, X } from "@visible-ui/icons";
import { cx } from "../utils/cx";
import { Button } from "./Button";
import { Checkbox } from "./Checkbox";
import { Select } from "./Select";
import { Skeleton } from "./Skeleton";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./Table";
import { TextField } from "./TextField";
import { useMessages } from "../provider";

export interface DataTableColumn<Row> {
  id: string;
  header: ReactNode;
  cell: (row: Row) => ReactNode;
  /** Value used for client-side sorting and text search. Omit to disable both. */
  value?: (row: Row) => string | number | null | undefined;
  sortable?: boolean;
  numeric?: boolean;
  width?: string;
}

export interface DataTableFilter<Row> {
  id: string;
  label: string;
  options: { value: string; label: string }[];
  predicate: (row: Row, value: string) => boolean;
  /** Label for the "no filter" option. @default "All" */
  allLabel?: string;
}

export interface DataTableSort {
  id: string;
  direction: "asc" | "desc";
}

export interface DataTableProps<Row> {
  columns: DataTableColumn<Row>[];
  rows: Row[];
  rowKey: (row: Row) => string;
  caption?: ReactNode;
  /** Accessible name for the scrollable table region. @default "Data table" */
  label?: string;
  searchable?: boolean;
  searchPlaceholder?: string;
  searchLabel?: string;
  clearSearchLabel?: string;
  filters?: DataTableFilter<Row>[];
  /** @default [5, 10, 20] */
  pageSizeOptions?: number[];
  defaultPageSize?: number;
  /** @default "comfortable" */
  density?: "comfortable" | "compact";
  loading?: boolean;
  loadingLabel?: string;
  error?: ReactNode;
  retryLabel?: string;
  onRetry?: () => void;
  emptyMessage?: ReactNode;
  clearFiltersLabel?: string;
  actions?: ReactNode;
  selectable?: boolean;
  selectedKeys?: string[];
  defaultSelectedKeys?: string[];
  onSelectionChange?: (keys: string[]) => void;
  selectAllLabel?: string;
  selectRowLabel?: (row: Row) => string;
  initialSort?: DataTableSort | null;
  previousPageLabel?: string;
  nextPageLabel?: string;
  pageSizeLabel?: string;
  className?: string;
  toolbarClassName?: string;
}

interface DataTableState<Row> {
  search: string;
  filterValues: Record<string, string>;
  sort: DataTableSort | null;
  page: number;
  pageSize: number;
  selected: Set<string>;
}

/**
 * Composable data table built on the semantic Table primitives and VisibleUI
 * controls: client-side sorting, search, predicate filters, pagination, row
 * selection, density variants and empty/loading/error states. For very large
 * datasets pair it with external filtering or add virtualization at the
 * consumer layer; the semantic Table stays untouched.
 */
export function DataTable<Row>({
  columns,
  rows,
  rowKey,
  caption,
  label,
  searchable = true,
  searchPlaceholder,
  searchLabel,
  clearSearchLabel,
  filters,
  pageSizeOptions = [5, 10, 20],
  defaultPageSize,
  density = "comfortable",
  loading = false,
  loadingLabel,
  error,
  retryLabel,
  onRetry,
  emptyMessage,
  clearFiltersLabel,
  actions,
  selectable = false,
  selectedKeys,
  defaultSelectedKeys,
  onSelectionChange,
  selectAllLabel,
  selectRowLabel,
  initialSort = null,
  previousPageLabel,
  nextPageLabel,
  pageSizeLabel,
  className,
  toolbarClassName,
}: DataTableProps<Row>) {
  const messages = useMessages();
  const resolvedLabel = label ?? messages.dataTableLabel;
  const resolvedSearchPlaceholder = searchPlaceholder ?? messages.dataTableSearchPlaceholder;
  const resolvedSearchLabel = searchLabel ?? messages.dataTableSearchLabel;
  const resolvedClearSearchLabel = clearSearchLabel ?? messages.dataTableClearSearchLabel;
  const resolvedLoadingLabel = loadingLabel ?? messages.dataTableLoadingLabel;
  const resolvedRetryLabel = retryLabel ?? messages.dataTableRetryLabel;
  const resolvedEmptyMessage = emptyMessage ?? messages.dataTableEmptyMessage;
  const resolvedClearFiltersLabel = clearFiltersLabel ?? messages.dataTableClearFiltersLabel;
  const resolvedSelectAllLabel = selectAllLabel ?? messages.dataTableSelectAllLabel;
  const resolvedSelectRowLabel = selectRowLabel ?? messages.dataTableSelectRowLabel;
  const resolvedPreviousPageLabel = previousPageLabel ?? messages.dataTablePreviousPageLabel;
  const resolvedNextPageLabel = nextPageLabel ?? messages.dataTableNextPageLabel;
  const resolvedPageSizeLabel = pageSizeLabel ?? messages.dataTablePageSizeLabel;
  const [state, setState] = useState<DataTableState<Row>>(() => ({
    search: "",
    filterValues: Object.fromEntries((filters ?? []).map((filter) => [filter.id, ""])),
    sort: initialSort,
    page: 1,
    pageSize: defaultPageSize ?? pageSizeOptions[0] ?? 10,
    selected: new Set(defaultSelectedKeys ?? []),
  }));

  const selected = selectedKeys ? new Set(selectedKeys) : state.selected;
  const updateSelected = (next: Set<string>) => {
    if (selectedKeys === undefined) {
      setState((prev) => ({ ...prev, selected: next }));
    }
    onSelectionChange?.([...next]);
  };

  const updateSearch = (search: string) => setState((prev) => ({ ...prev, search, page: 1 }));

  const updateFilter = (id: string, value: string) =>
    setState((prev) => ({
      ...prev,
      filterValues: { ...prev.filterValues, [id]: value },
      page: 1,
    }));

  const toggleSort = (column: DataTableColumn<Row>) => {
    if (!column.sortable || !column.value) return;
    setState((prev) => {
      const nextDirection =
        prev.sort?.id === column.id && prev.sort.direction === "asc" ? "desc" : "asc";
      return { ...prev, sort: { id: column.id, direction: nextDirection }, page: 1 };
    });
  };

  const filteredRows = useMemo(() => {
    const query = state.search.trim().toLowerCase();
    return rows.filter((row) => {
      if (searchable && query) {
        const haystack = columns
          .map((column) => column.value?.(row))
          .filter((value) => value != null)
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      for (const filter of filters ?? []) {
        const active = state.filterValues[filter.id] ?? "";
        if (active && !filter.predicate(row, active)) return false;
      }
      return true;
    });
  }, [rows, columns, searchable, state.search, filters, state.filterValues]);

  const sortedRows = useMemo(() => {
    if (!state.sort) return filteredRows;
    const column = columns.find((item) => item.id === state.sort?.id);
    if (!column?.value) return filteredRows;
    const direction = state.sort.direction === "asc" ? 1 : -1;
    const getValue = column.value;
    return [...filteredRows].sort((left, right) => {
      const a = getValue(left);
      const b = getValue(right);
      if (a == null && b == null) return 0;
      if (a == null) return 1;
      if (b == null) return -1;
      if (typeof a === "number" && typeof b === "number") return (a - b) * direction;
      return (
        String(a).localeCompare(String(b), undefined, {
          numeric: true,
          sensitivity: "base",
        }) * direction
      );
    });
  }, [filteredRows, columns, state.sort]);

  const total = sortedRows.length;
  const pageSize = state.pageSize;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const page = Math.min(state.page, totalPages);
  const startIndex = (page - 1) * pageSize;
  const pageRows = sortedRows.slice(startIndex, startIndex + pageSize);
  const from = total === 0 ? 0 : startIndex + 1;
  const to = Math.min(total, startIndex + pageSize);

  const hasActiveFilters =
    state.search.trim() !== "" ||
    Object.values(state.filterValues).some((value) => value !== "");

  const clearFilters = () =>
    setState((prev) => ({
      ...prev,
      search: "",
      filterValues: Object.fromEntries((filters ?? []).map((filter) => [filter.id, ""])),
      page: 1,
    }));

  const pageKeys = pageRows.map((row) => rowKey(row));
  const selectedOnPage = pageKeys.filter((key) => selected.has(key));
  const allPageSelected = pageKeys.length > 0 && selectedOnPage.length === pageKeys.length;
  const somePageSelected = selectedOnPage.length > 0 && !allPageSelected;

  const toggleAllOnPage = (checked: boolean) => {
    const next = new Set(selected);
    for (const key of pageKeys) {
      if (checked) next.add(key);
      else next.delete(key);
    }
    updateSelected(next);
  };

  const toggleRow = (key: string, checked: boolean) => {
    const next = new Set(selected);
    if (checked) next.add(key);
    else next.delete(key);
    updateSelected(next);
  };

  return (
    <div
      className={cx("vis-data-table", className)}
      data-density={density}
      aria-busy={loading || undefined}
    >
      <div className={cx("vis-data-table__toolbar", toolbarClassName)}>
        {searchable ? (
          <TextField
            size="sm"
            aria-label={resolvedSearchLabel}
            placeholder={resolvedSearchPlaceholder}
            value={state.search}
            onChange={(event) => updateSearch(event.target.value)}
            leading={<Search size={14} aria-hidden="true" />}
            trailing={
              state.search ? (
                <button
                  type="button"
                  className="vis-data-table__clear-search"
                  aria-label={resolvedClearSearchLabel}
                  onClick={() => updateSearch("")}
                >
                  <X size={13} aria-hidden="true" />
                </button>
              ) : undefined
            }
            containerClassName="vis-data-table__search"
          />
        ) : null}
        {filters?.map((filter) => (
          <Select
            key={filter.id}
            size="sm"
            label={filter.label}
            options={[
              { value: "", label: filter.allLabel ?? messages.dataTableAllLabel },
              ...filter.options,
            ]}
            value={state.filterValues[filter.id] ?? ""}
            onValueChange={(value) => updateFilter(filter.id, value ?? "")}
            className="vis-data-table__filter"
          />
        ))}
        {actions != null ? <div className="vis-data-table__actions">{actions}</div> : null}
      </div>

      {loading ? (
        <div className="vis-data-table__state" role="status" aria-live="polite">
          <Skeleton lines={3} />
          <span className="vis-visually-hidden">{resolvedLoadingLabel}</span>
        </div>
      ) : error ? (
        <div className="vis-data-table__state vis-data-table__state--error" role="alert">
          <p className="vis-data-table__state-text">{error}</p>
          {onRetry ? (
            <Button
              variant="secondary"
              size="sm"
              iconStart={<RotateCcw size={14} aria-hidden="true" />}
              onClick={onRetry}
            >
              {resolvedRetryLabel}
            </Button>
          ) : null}
        </div>
      ) : filteredRows.length === 0 ? (
        <div className="vis-data-table__state">
          <p className="vis-data-table__state-text">{resolvedEmptyMessage}</p>
          {hasActiveFilters ? (
            <Button variant="secondary" size="sm" onClick={clearFilters}>
              {resolvedClearFiltersLabel}
            </Button>
          ) : null}
        </div>
      ) : (
        <>
          <Table wrapperLabel={resolvedLabel} aria-label={resolvedLabel}>
            {caption ? <TableCaption>{caption}</TableCaption> : null}
            <TableHeader>
              <TableRow>
                {selectable ? (
                  <TableHead
                    className="vis-data-table__select"
                    scope="col"
                    aria-label={resolvedSelectAllLabel}
                  >
                    <Checkbox
                      checked={allPageSelected}
                      indeterminate={somePageSelected}
                      onCheckedChange={(checked) => toggleAllOnPage(Boolean(checked))}
                      aria-label={resolvedSelectAllLabel}
                    />
                  </TableHead>
                ) : null}
                {columns.map((column) => {
                  const sortable = Boolean(column.sortable && column.value);
                  const active = state.sort?.id === column.id;
                  const direction = active ? state.sort?.direction : undefined;
                  return (
                    <TableHead
                      key={column.id}
                      scope="col"
                      numeric={column.numeric}
                      style={column.width ? { width: column.width } : undefined}
                      {...(sortable
                        ? {
                            "aria-sort": active
                              ? direction === "asc"
                                ? "ascending"
                                : "descending"
                              : "none",
                          }
                        : {})}
                    >
                      {sortable ? (
                        <button
                          type="button"
                          className="vis-data-table__sort"
                          data-direction={direction ?? "none"}
                          onClick={() => toggleSort(column)}
                        >
                          <span>{column.header}</span>
                          <span className="vis-data-table__sort-icon" aria-hidden="true">
                            {direction === "asc" ? (
                              <ChevronUp size={13} />
                            ) : (
                              <ChevronDown size={13} />
                            )}
                          </span>
                        </button>
                      ) : (
                        column.header
                      )}
                    </TableHead>
                  );
                })}
              </TableRow>
            </TableHeader>
            <TableBody>
              {pageRows.map((row) => {
                const key = rowKey(row);
                const isSelected = selected.has(key);
                return (
                  <TableRow key={key} data-selected={isSelected ? "" : undefined}>
                    {selectable ? (
                      <TableCell className="vis-data-table__select">
                        <Checkbox
                          checked={isSelected}
                          onCheckedChange={(checked) => toggleRow(key, Boolean(checked))}
                          aria-label={resolvedSelectRowLabel(row)}
                        />
                      </TableCell>
                    ) : null}
                    {columns.map((column) => (
                      <TableCell key={column.id} numeric={column.numeric}>
                        {column.cell(row)}
                      </TableCell>
                    ))}
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>

          <div className="vis-data-table__footer">
            <p className="vis-data-table__summary" aria-live="polite">
              {`${from}–${to} / ${total}`}
            </p>
            <div className="vis-data-table__pager">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setState((prev) => ({ ...prev, page: Math.max(1, page - 1) }))}
                disabled={page <= 1}
              >
                {resolvedPreviousPageLabel}
              </Button>
              <span className="vis-data-table__page-count" aria-label={messages.dataTablePageStatus(page, totalPages)}>
                {`${page} / ${totalPages}`}
              </span>
              <Button
                variant="secondary"
                size="sm"
                onClick={() =>
                  setState((prev) => ({ ...prev, page: Math.min(totalPages, page + 1) }))
                }
                disabled={page >= totalPages}
              >
                {resolvedNextPageLabel}
              </Button>
              <div className="vis-data-table__page-size">
                <span className="vis-data-table__page-size-label">{resolvedPageSizeLabel}</span>
                <Select
                  size="sm"
                  aria-label={resolvedPageSizeLabel}
                  options={pageSizeOptions.map((option) => ({
                    value: String(option),
                    label: String(option),
                  }))}
                  value={String(pageSize)}
                  onValueChange={(value) => {
                    const nextSize = Number(value);
                    if (!Number.isFinite(nextSize) || nextSize <= 0) return;
                    setState((prev) => ({ ...prev, pageSize: nextSize, page: 1 }));
                  }}
                />
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
