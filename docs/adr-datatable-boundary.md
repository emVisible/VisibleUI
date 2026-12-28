# ADR — DataTable boundary (v0.7)

- Status: accepted (2026-12-25, owner decision 5A)
- Scope: `@visible-ui/react` `DataTable`, `Table`, docs Patterns recipe `tanstack-grid`
- Related: `docs/internal/blueprint-v0.7.md` V7-T19–T20

## Context

`DataTable` is a composition layer over semantic `Table` plus `TextField` (search), `Select` (filters / page size), `Checkbox` (row selection), `Button` and `Skeleton`. It covers lightweight task tables in product back-offices. It is not, and should not become, a full data grid: virtualization, column resizing/pinning/ordering, tree/grouped rows, column settings, export and spreadsheet-style keyboard navigation are unbounded scope that belongs to dedicated grid engines.

## Decision

**Keep `DataTable` task-level and light.** Supported in v0.7:

- Client-side search, predicate filters, column sorting, pagination (reusing `Pagination` since v0.7), row selection (controlled `selectedKeys` / uncontrolled), page-size options, comfortable/compact density (prop overrides an ancestor `data-density`), loading / error / retry / empty states, clear-filters and toolbar actions.
- Accessible semantic table, sortable headers with `aria-sort`, labelled pagination and checkbox states, localized copy through `VisibleUIProps` messages / local props.

**Delegate heavy grid capabilities to a headless engine** (`@tanstack/react-table` in the documented recipe): column resizing, column visibility, column pinning/ordering, grouping/tree rows, virtualization, large data sets, cell editing/export. The recipe is docs-only (`apps/docs` devDependency) and composes VisibleUI `Table` primitives; nothing from TanStack is added to the published packages.

## Consequences

- `DataTable` stays small, predictable and covered by the existing visual/accessibility gates; no virtualization or column-resize APIs are promised.
- Teams needing a heavy grid have an official, runnable recipe (`/patterns/tanstack-grid`) instead of a half-built DataGrid in core.
- Revisit only when a real product requires a capability that can be cleanly composed with existing primitives without expanding the contract.

## Docs

- `DataTable` page links to the Patterns recipe and states the boundary.
- Patterns → `TanStack grid` demonstrates sorting, column visibility and pinned columns with `@tanstack/react-table` + VisibleUI `Table`.
