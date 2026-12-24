import { useMemo, useState } from "react";
import { Badge, Button, DataTable, Select, Switch } from "@visible-ui/react";
import type { DataTableColumn, DataTableFilter } from "@visible-ui/react";
import {
  A11y,
  Control,
  Demo,
  DoDont,
  PageHeader,
  PropsTable,
  Section,
  StateGrid,
} from "../../components/PageBlocks";
import {
  MEMBERS,
  type WorkspaceMember,
} from "../../demos/workspaceData";
import { pickCopy, useDocsLocale } from "../../i18n/DocsI18n";
import { dataTableCopy } from "../../content/components/data-table";

export function DataTablePage() {
  const copy = pickCopy(useDocsLocale(), dataTableCopy);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [density, setDensity] = useState<"comfortable" | "compact">("comfortable");
  const [selected, setSelected] = useState<string[]>([]);

  const columns = useMemo<DataTableColumn<WorkspaceMember>[]>(
    () => [
      {
        id: "name",
        header: copy.colName,
        sortable: true,
        value: (row) => row.name,
        cell: (row) => (
          <span className="docs-cell-primary">
            <span>{row.name}</span>
            <span className="docs-cell-secondary">{row.email}</span>
          </span>
        ),
      },
      {
        id: "role",
        header: copy.colRole,
        value: (row) => copy.roleLabels[row.role],
        cell: (row) => copy.roleLabels[row.role],
      },
      {
        id: "status",
        header: copy.colStatus,
        value: (row) => copy.statusLabels[row.status],
        cell: (row) => (
          <Badge tone={row.status === "suspended" ? "danger" : row.status === "invited" ? "warning" : "success"}>
            {copy.statusLabels[row.status]}
          </Badge>
        ),
      },
      {
        id: "seats",
        header: copy.colSeats,
        sortable: true,
        numeric: true,
        value: (row) => row.seats,
        cell: (row) => row.seats,
      },
      {
        id: "lastActive",
        header: copy.colLastActive,
        value: (row) => row.lastActive,
        numeric: true,
        cell: (row) => row.lastActive,
      },
    ],
    [copy]
  );

  const filters = useMemo<DataTableFilter<WorkspaceMember>[]>(
    () => [
      {
        id: "role",
        label: copy.filterRoleLabel,
        allLabel: copy.filterRoleAll,
        options: Object.entries(copy.roleLabels).map(([value, label]) => ({ value, label })),
        predicate: (row, value) => row.role === value,
      },
      {
        id: "status",
        label: copy.filterStatusLabel,
        allLabel: copy.filterStatusAll,
        options: Object.entries(copy.statusLabels).map(([value, label]) => ({ value, label })),
        predicate: (row, value) => row.status === value,
      },
    ],
    [copy]
  );

  return (
    <>
      <PageHeader
        eyebrow={copy.eyebrow}
        title={copy.title}
        lead={copy.lead}
      />

      <Section
        title={copy.demoTitle}
        description={copy.demoDescription}
      >
        <Demo
          layout="column"
          code={copy.code}
          controls={
            <>
              <Control label={copy.controlTableState}>
                <Switch
                  label={copy.switchLoading}
                  checked={loading}
                  onCheckedChange={(checked) => {
                    setLoading(checked);
                    if (checked) setError(false);
                  }}
                />
              </Control>
              <Control label={copy.controlError}>
                <Switch
                  label={copy.switchLoadError}
                  checked={error}
                  onCheckedChange={(checked) => {
                    setError(checked);
                    if (checked) setLoading(false);
                  }}
                />
              </Control>
              <Control label={copy.controlDensity}>
                <Select
                  size="sm"
                  aria-label={copy.densityAria}
                  options={[
                    { value: "comfortable", label: copy.densityComfortable },
                    { value: "compact", label: copy.densityCompact },
                  ]}
                  value={density}
                  onValueChange={(value) => {
                    if (value) setDensity(value as "comfortable" | "compact");
                  }}
                />
              </Control>
            </>
          }
        >
          <div className="docs-full-width">
            <DataTable
              label={copy.tableLabel}
              columns={columns}
              rows={MEMBERS}
              rowKey={(row) => row.id}
              filters={filters}
              searchPlaceholder={copy.searchPlaceholder}
              searchLabel={copy.searchLabel}
              clearSearchLabel={copy.clearSearchLabel}
              selectable
              selectedKeys={selected}
              onSelectionChange={setSelected}
              selectAllLabel={copy.selectAllLabel}
              selectRowLabel={(row) => copy.selectRowLabel(row.name)}
              pageSizeOptions={[3, 5]}
              defaultPageSize={3}
              density={density}
              loading={loading}
              loadingLabel={copy.loadingLabel}
              error={error ? copy.errorMessage : undefined}
              retryLabel={copy.retryLabel}
              onRetry={() => setError(false)}
              emptyMessage={copy.emptyMessage}
              clearFiltersLabel={copy.clearFiltersLabel}
              previousPageLabel={copy.previousPageLabel}
              nextPageLabel={copy.nextPageLabel}
              pageSizeLabel={copy.pageSizeLabel}
              actions={
                selected.length > 0 ? (
                  <span className="docs-inline-flex">
                    <Badge tone="accent">{copy.selectedCount(selected.length)}</Badge>
                    <Button variant="ghost" size="sm" onClick={() => setSelected([])}>
                      {copy.clearSelection}
                    </Button>
                  </span>
                ) : null
              }
            />
          </div>
        </Demo>
      </Section>

      <Section
        title={copy.statesTitle}
        description={copy.statesDescription}
      >
        <div className="docs-state-stack">
          <div className="docs-state">
            <span className="docs-state__label">{copy.stateEmptyLabel}</span>
            <DataTable
              label={copy.stateEmptyTableLabel}
              columns={columns.slice(0, 3)}
              rows={[]}
              rowKey={(row) => row.id}
              emptyMessage={copy.emptyMembersMessage}
              searchable={false}
              pageSizeOptions={[3]}
            />
          </div>
          <div className="docs-state">
            <span className="docs-state__label">{copy.stateLoadingLabel}</span>
            <DataTable
              label={copy.stateLoadingTableLabel}
              columns={columns.slice(0, 3)}
              rows={[]}
              rowKey={(row) => row.id}
              loading
              loadingLabel={copy.loadingLabel}
              searchable={false}
              pageSizeOptions={[3]}
            />
          </div>
          <div className="docs-state">
            <span className="docs-state__label">{copy.stateErrorRetryLabel}</span>
            <DataTable
              label={copy.stateErrorTableLabel}
              columns={columns.slice(0, 3)}
              rows={[]}
              rowKey={(row) => row.id}
              error={copy.stateErrorMessage}
              retryLabel={copy.retryLabel}
              onRetry={() => undefined}
              searchable={false}
              pageSizeOptions={[3]}
            />
          </div>
        </div>
        <StateGrid
          items={[
            {
              label: copy.stateComfortableLabel,
              children: (
                <DataTable
                  label={copy.stateComfortableTableLabel}
                  columns={columns.slice(0, 2)}
                  rows={MEMBERS.slice(0, 2)}
                  rowKey={(row) => row.id}
                  searchable={false}
                  pageSizeOptions={[3]}
                  density="comfortable"
                />
              ),
            },
            {
              label: copy.stateCompactLabel,
              children: (
                <DataTable
                  label={copy.stateCompactTableLabel}
                  columns={columns.slice(0, 2)}
                  rows={MEMBERS.slice(0, 2)}
                  rowKey={(row) => row.id}
                  searchable={false}
                  pageSizeOptions={[3]}
                  density="compact"
                />
              ),
            },
          ]}
        />
      </Section>

      <Section title={copy.propsTitle}>
        <PropsTable
          caption={copy.propsCaption}
          rows={[
            {
              name: "columns",
              type: "DataTableColumn<Row>[]",
              description: copy.propsColumnsDesc,
            },
            {
              name: "rows / rowKey",
              type: "Row[] / (row) => string",
              description: copy.propsRowsDesc,
            },
            {
              name: "label / caption",
              type: "string / ReactNode",
              description: copy.propsLabelDesc,
            },
            {
              name: "searchable / searchPlaceholder / searchLabel / clearSearchLabel",
              type: "boolean / string",
              default: "true",
              description: copy.propsSearchDesc,
            },
            {
              name: "filters",
              type: "DataTableFilter<Row>[]",
              description: copy.propsFiltersDesc,
            },
            {
              name: "initialSort",
              type: "{ id, direction: 'asc' | 'desc' } | null",
              description: copy.propsInitialSortDesc,
            },
            {
              name: "pageSizeOptions / defaultPageSize",
              type: "number[] / number",
              default: copy.propsPageSizeDefault,
              description: copy.propsPageSizeDesc,
            },
            {
              name: "loading / loadingLabel",
              type: "boolean / string",
              default: 'false / "Loading…"',
              description: copy.propsLoadingDesc,
            },
            {
              name: "error / onRetry / retryLabel",
              type: "ReactNode / () => void / string",
              description: copy.propsErrorDesc,
            },
            {
              name: "emptyMessage / clearFiltersLabel",
              type: "ReactNode / string",
              default: '"No results." / "Clear filters"',
              description: copy.propsEmptyDesc,
            },
            {
              name: "selectable / selectedKeys / defaultSelectedKeys / onSelectionChange",
              type: "boolean / string[] / string[] / (keys) => void",
              description: copy.propsSelectionDesc,
            },
            {
              name: "selectAllLabel / selectRowLabel",
              type: "string / (row) => string",
              description: copy.propsSelectionLabelsDesc,
            },
            {
              name: "density",
              type: '"comfortable" | "compact"',
              default: '"comfortable"',
              description: copy.propsDensityDesc,
            },
            {
              name: "actions",
              type: "ReactNode",
              description: copy.propsActionsDesc,
            },
            {
              name: "previousPageLabel / nextPageLabel / pageSizeLabel",
              type: "string",
              description: copy.propsPaginationCopyDesc,
            },
            {
              name: "className / toolbarClassName",
              type: "string",
              description: copy.propsClassNamesDesc,
            },
          ]}
        />
      </Section>

      <Section title={copy.a11yTitle}>
        <A11y
          items={copy.a11yItems}
          keys={copy.a11yKeys}
        />
      </Section>

      <Section title="Do / Don't">
        <DoDont
          dos={copy.dos}
          donts={copy.donts}
        />
      </Section>
    </>
  );
}
