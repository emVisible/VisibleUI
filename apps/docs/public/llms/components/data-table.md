# DataTable

A table layer composing Table with existing controls: search, filter, sort, pagination, selection and density.

## Live demo

Search, filter, click headers to sort, page through and select rows; toggle loading, error and density to verify states and layout.

```
<DataTable
  label="Workspace members"
  columns={columns}
  rows={members}
  rowKey={(row) => row.id}
  filters={[
    { id: "role", label: "Role", options: roleOptions, predicate: (row, value) => row.role === value },
  ]}
  selectable
  selectedKeys={selected}
  onSelectionChange={setSelected}
  pageSizeOptions={[3, 5, 10]}
  defaultPageSize={3}
  loading={loading}
  error={error}
  onRetry={reload}
  actions={<Button size="sm">Add member</Button>}
  density={density}
/>
```

## States and specs

Empty, loading and error states all keep the toolbar and accessible feedback; loading uses skeletons and errors offer a retry action.

- **Empty result**
- **Loading**
- **Error + retry**

- **Comfortable density**
- **Compact density**

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| columns | DataTableColumn<Row>[] | — | Per column: id, header, cell(row), value?(row) (used for sorting and search; numbers sort numerically), sortable?, numeric?, width?. |
| rows / rowKey | Row[] / (row) => string | — | Data rows and a stable key; row selection and React keys share rowKey. |
| label / caption | string / ReactNode | — | label is the accessible name for the region and table; caption renders a note below the table. |
| searchable / searchPlaceholder / searchLabel / clearSearchLabel | boolean / string | true | Built-in search input (searches all column value()), with localizable clear button and accessible labels. |
| filters | DataTableFilter<Row>[] | — | Per filter: id, label, options, predicate(row, value), allLabel?; renders a Select and resets the page on change. |
| initialSort | { id, direction: 'asc' \| 'desc' } \| null | — | Initial sort column; sortable column headers toggle ascending/descending via a button and sync aria-sort. |
| pageSizeOptions / defaultPageSize | number[] / number | [5,10,20] / first option | Page size options and initial value; the footer shows the range, current/total pages and previous/next buttons. |
| loading / loadingLabel | boolean / string | false / "Loading…" | Skeleton loading area with role="status" + aria-live; root element sets aria-busy. |
| error / onRetry / retryLabel | ReactNode / () => void / string | — | Error state uses role="alert"; a retry button appears when onRetry is provided. |
| emptyMessage / clearFiltersLabel | ReactNode / string | "No results." / "Clear filters" | Shows the empty state when no rows match; a clear button appears when search or filters are active. |
| selectable / selectedKeys / defaultSelectedKeys / onSelectionChange | boolean / string[] / string[] / (keys) => void | — | Row selection supports controlled and uncontrolled modes; the header checkbox selects the current page and shows an indeterminate state when partially selected. |
| selectAllLabel / selectRowLabel | string / (row) => string | — | Accessible names for checkboxes; the row label is generated per row (for example "Select Ada Lovelace"). |
| density | "comfortable" \| "compact" | inherited (comfortable) | Cell padding density: compact or comfortable; writes data-density. Omit it to inherit an ancestor data-density; an explicit value overrides the ancestor. Also exposes --vis-data-table-* variables. |
| actions | ReactNode | — | Action area on the right of the toolbar; can hold buttons, badges or custom filter actions. |
| previousPageLabel / nextPageLabel / pageSizeLabel | string | — | Localization props for pagination copy; defaults are English. |
| className / toolbarClassName | string | — | Merged into.vis-data-table and.vis-data-table__toolbar respectively. |

## Boundary: light table vs heavy grid

DataTable covers lightweight task tables only; column resizing/pinning/visibility, grouping/tree rows, virtualization and export are delegated to the @tanstack/react-table recipe.

[Open the TanStack grid recipe in Patterns (TanStack grid tab) →](/patterns)

## Accessibility and keyboard

### Accessibility

- The table keeps native table/thead/tbody/th/td semantics; the scroll wrapper has role="region", an accessible name and tabIndex=0 for keyboard horizontal scrolling.
- Sortable columns expose aria-sort="ascending|descending|none" on th, with a real button inside the header that is Tab-reachable and toggles sorting with Enter/Space.
- The search input has an accessible name; filters use VisibleUI Select's keyboard and screen-reader behavior; clear filters, paging and page size are real buttons or selectors.
- Row selection uses a Checkbox with role="checkbox"; the header select-all exposes a mixed state when partially selected, and each row label comes from selectRowLabel.
- Loading uses role="status" + aria-live and errors use role="alert", so status is never conveyed by color alone.

### Keyboard

- **`Tab`**: Move between search, filters, sortable headers, row checkboxes and pagination
- **`Enter` + `Space`**: Toggle sort, select a row or trigger pagination buttons
- **`ArrowDown`**: Move through Select filter options (when open)
- **`Esc`**: Close the Select popover

## Do / Don't

### Recommended

- Use DataTable when a list needs search, filtering, sorting or pagination; keep minimal static displays on Table.
- Map async loading, error and retry states to loading / error / onRetry, and keep contextual actions in the toolbar.
- Provide sort/search values explicitly via columns[].value; keep a single source when display copy and sort values differ.

### Avoid

- Don't pile column resizing, tree expansion, aggregation or virtual scrolling into DataTable — evaluate those as patterns or separate requests first.
- Don't rely on color alone for selection or status; row selection syncs checkbox aria-checked and status includes text or a badge.
- Don't mark every column sortable without value(); sortable flags must rest on an explicit value.

---

[Back to docs index](/llms.txt)
