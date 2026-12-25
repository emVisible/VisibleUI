import { useMemo, useState } from "react";
import {
  columnPinningFeature,
  columnVisibilityFeature,
  createSortedRowModel,
  flexRender,
  rowSortingFeature,
  sortFns,
  tableFeatures,
  useTable,
} from "@tanstack/react-table";
import { Button, Checkbox, Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@visible-ui/react";
import { pickCopy, useDocsLocale } from "../../i18n/DocsI18n";
import { recipesCopy } from "../../content/recipes";

interface GridMember {
  id: string;
  name: string;
  role: string;
  seats: number;
  status: string;
}

const features = tableFeatures({
  rowSortingFeature,
  columnVisibilityFeature,
  columnPinningFeature,
  sortedRowModel: createSortedRowModel(),
  sortFns,
});

const ROWS: GridMember[] = [
  { id: "m1", name: "Ada Lovelace", role: "Admin", seats: 8, status: "Active" },
  { id: "m2", name: "Grace Hopper", role: "Editor", seats: 4, status: "Active" },
  { id: "m3", name: "Alan Turing", role: "Editor", seats: 2, status: "Invited" },
  { id: "m4", name: "Margaret Hamilton", role: "Viewer", seats: 1, status: "Suspended" },
  { id: "m5", name: "Katherine Johnson", role: "Viewer", seats: 3, status: "Active" },
];

export function TanStackGridRecipe() {
  const copy = pickCopy(useDocsLocale(), recipesCopy);
  const [sorting, setSorting] = useState<{ id: string; desc: boolean }[]>([]);
  const [columnVisibility, setColumnVisibility] = useState<Record<string, boolean>>({ seats: false });
  const [columnPinning, setColumnPinning] = useState<{ start: string[]; end: string[] }>({ start: [], end: [] });

  const data = useMemo(
    () =>
      ROWS.map((row) => ({
        ...row,
        role: row.role === "Admin" ? copy.roleAdmin : row.role === "Editor" ? copy.roleEditor : copy.roleViewer,
        status: row.status === "Active" ? copy.gridStatusActive : row.status === "Invited" ? copy.gridStatusInvited : copy.gridStatusSuspended,
      })),
    [copy]
  );

  const columns = useMemo(
    () => [
      { id: "name", accessorKey: "name", header: copy.gridMember },
      { id: "role", accessorKey: "role", header: copy.gridRole },
      { id: "seats", accessorKey: "seats", header: copy.gridSeats },
      { id: "status", accessorKey: "status", header: copy.gridStatus },
    ],
    [copy]
  );

  const table = useTable({
    features,
    data,
    columns,
    state: { sorting, columnVisibility, columnPinning },
    onSortingChange: setSorting,
    onColumnVisibilityChange: setColumnVisibility,
    onColumnPinningChange: setColumnPinning,
  });

  const leafColumns = table.getAllLeafColumns();
  const reset = () => {
    setSorting([]);
    setColumnVisibility({ seats: false });
    setColumnPinning({ start: [], end: [] });
  };

  return (
    <div className="docs-recipe-stack">
      <p className="docs-caption">{copy.gridDescription}</p>
      <div className="docs-grid-toolbar">
        <div className="docs-grid-control">
          <span className="docs-control__label">{copy.gridColumns}</span>
          <div className="docs-row">
            {leafColumns.map((column) => (
              <Checkbox
                key={column.id}
                label={String(column.columnDef.header)}
                checked={column.getIsVisible()}
                onCheckedChange={(checked) => column.toggleVisibility(Boolean(checked))}
              />
            ))}
          </div>
        </div>
        <Button size="sm" variant="secondary" onClick={reset}>
          {copy.gridReset}
        </Button>
      </div>

      <div className="docs-grid-wrap">
        <Table wrapperLabel={copy.gridTitle}>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  const sorted = header.column.getIsSorted();
                  const pinned = header.column.getIsPinned();
                  return (
                    <TableHead
                      key={header.id}
                      aria-sort={sorted === "asc" ? "ascending" : sorted === "desc" ? "descending" : "none"}
                      className={pinned === "start" ? "docs-grid__pinned" : undefined}
                    >
                      <div className="docs-grid__head">
                        <button
                          type="button"
                          className="docs-grid__sort"
                          onClick={header.column.getToggleSortingHandler()}
                          aria-label={sorted ? `${String(header.column.columnDef.header)} — ${sorted === "asc" ? copy.gridSortedAsc : copy.gridSortedDesc}` : String(header.column.columnDef.header)}
                        >
                          {flexRender(header.column.columnDef.header, header.getContext())}
                          {sorted === "asc" ? " ↑" : sorted === "desc" ? " ↓" : ""}
                        </button>
                        <button
                          type="button"
                          className="docs-grid__pin"
                          aria-pressed={pinned === "start"}
                          onClick={() => header.column.pin(pinned === "start" ? false : "start")}
                        >
                          {pinned === "start" ? copy.gridUnpin : copy.gridPin}
                        </button>
                      </div>
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows.length === 0 ? (
              <TableRow>
                <TableCell colSpan={Math.max(1, leafColumns.filter((c) => c.getIsVisible()).length)}>
                  {copy.gridEmpty}
                </TableCell>
              </TableRow>
            ) : (
              table.getRowModel().rows.map((row) => (
                <TableRow key={row.id}>
                  {row.getVisibleCells().map((cell) => (
                    <TableCell
                      key={cell.id}
                      numeric={cell.column.id === "seats"}
                      className={cell.column.getIsPinned() === "start" ? "docs-grid__pinned" : undefined}
                    >
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
      <p className="docs-caption">{copy.gridNote}</p>
    </div>
  );
}
