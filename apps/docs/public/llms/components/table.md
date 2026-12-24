# Table

Semantic data table with hairline grid lines and tabular numeric columns.

## Live demo

Switch the status filter and the table rows and footer status update together; when the table scrolls horizontally, wrapperLabel makes it a focusable region.

```
<Table wrapperLabel="Build artifacts">
  <TableCaption>Sample data, not a real build output.</TableCaption>
  <TableHeader>
    <TableRow>
      <TableHead scope="col">Artifact</TableHead>
      <TableHead scope="col">Type</TableHead>
      <TableHead scope="col" numeric>Size</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell>tokens.css</TableCell>
      <TableCell>CSS</TableCell>
      <TableCell numeric>4.0 kB</TableCell>
    </TableRow>
  </TableBody>
</Table>
```

## States

Basic · Header and three rows

| Token | Type | Count |
| --- | --- | --- |
| font.size | dimension | 11 |
| layer | number | 5 |
| shadow | shadow | 1 |

Empty state · colSpan hint

| Artifact | Status |
| --- | --- |
| No records matching "Archived" |  |

With caption and row headers

| Zero-radius tokens | 6 |
| --- | --- |
| Status colors | 4 |

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| Table · wrapperClassName | string | — | Style class for the horizontal-scroll wrapper. |
| Table · wrapperLabel | string | — | When provided, the wrapper becomes a focusable region (role="region", aria-label, tabIndex=0) so wide tables can be scrolled horizontally by keyboard. |
| Table · …rest | TableHTMLAttributes<HTMLTableElement> | — | Native table attributes are forwarded to <table>. |
| TableHeader / TableBody / TableFooter | HTMLAttributes<HTMLTableSectionElement> | — | Map to thead / tbody / tfoot. |
| TableRow | HTMLAttributes<HTMLTableRowElement> | — | Maps to tr. |
| TableHead · numeric | boolean | false | Right-aligns and uses tabular numerals; other th attributes (scope, etc.) are forwarded unchanged. |
| TableCell · numeric | boolean | false | Right-aligns tabular numerals; supports native td attributes such as colSpan. |
| TableCaption | HTMLAttributes<HTMLTableCaptionElement> | — | Bottom caption (caption-side: bottom) that also serves as the table's accessible name. |

## Accessibility and keyboard

### Accessibility

- Renders native table / thead / tbody / tfoot / tr / th / td, giving screen readers table, row, columnheader and cell roles with row/column relationships.
- TableCaption sits at the bottom to explain the data and also acts as the table's accessible name (taking precedence over aria-label).
- Pass scope="col" on column headers and scope="row" on row headers to keep row/column semantics clear even in complex tables.
- numeric only changes alignment and tabular numerals without altering text; numbers are still read as-is.
- With wrapperLabel, the horizontal scroll container becomes a focusable region so keyboard users can focus it and scroll wide tables with arrow keys; the table has no sorting or pagination, so no extra buttons or tabIndex are added.

### Keyboard

- **`Tab`**: Focus the scrollable table region (when wrapperLabel is provided)
- **`←` + `→`**: Scroll a wide table horizontally within the focusable region

## Do / Don't

### Recommended

- Use caption to state the data source or scope, and scope to mark column and row headers.
- Use numeric for values, sizes and counts so decimals and digits align vertically.
- Pass wrapperLabel on wide tables so keyboard users can scroll horizontally too.

### Avoid

- Don't use Table for page layout or card grids — that's the job of layout containers.
- Don't stack full paragraphs or action menus inside cells; put key info in the first two columns and give secondary actions their own entry point.
- Don't force a static table onto large datasets; leave sorting, pagination and virtual scrolling to future versions or dedicated components.

---

[Back to docs index](/llms.txt)
