import { Fragment, useState } from "react";
import { Badge, Button, DataTable, Select, Switch } from "@visible-ui/react";
import type { DataTableColumn, DataTableFilter } from "@visible-ui/react";
import {
  A11y,
  Control,
  Demo,
  DoDont,
  Section,
} from "../../components/PageBlocks";
import { pickCopy, useDocsLocale } from "../../i18n/DocsI18n";
import { patternsCopy, type PatternsCopy, type RichText } from "../../content/patterns";
import {
  getRoleLabels,
  getStatusLabels,
  MEMBERS,
  type WorkspaceMember,
} from "../../demos/workspaceData";

function RichLine({ parts }: { parts: RichText }) {
  return (
    <>
      {parts.map((part, index) =>
        typeof part === "string" ? (
          <Fragment key={index}>{part}</Fragment>
        ) : (
          <code key={index}>{part.code}</code>
        ),
      )}
    </>
  );
}

function createColumns(
  copy: PatternsCopy["tableToolbar"],
  roleLabels: Record<WorkspaceMember["role"], string>,
  statusLabels: Record<WorkspaceMember["status"], string>,
): DataTableColumn<WorkspaceMember>[] {
  return [
    {
      id: "name",
      header: copy.columns.name,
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
      header: copy.columns.role,
      value: (row) => roleLabels[row.role],
      cell: (row) => roleLabels[row.role],
    },
    {
      id: "status",
      header: copy.columns.status,
      value: (row) => statusLabels[row.status],
      cell: (row) => (
        <Badge
          tone={
            row.status === "suspended"
              ? "danger"
              : row.status === "invited"
                ? "warning"
                : "success"
          }
        >
          {statusLabels[row.status]}
        </Badge>
      ),
    },
    {
      id: "seats",
      header: copy.columns.seats,
      sortable: true,
      numeric: true,
      value: (row) => row.seats,
      cell: (row) => row.seats,
    },
    {
      id: "lastActive",
      header: copy.columns.lastActive,
      value: (row) => row.lastActive,
      numeric: true,
      cell: (row) => row.lastActive,
    },
  ];
}

function createFilters(
  copy: PatternsCopy["tableToolbar"],
  roleLabels: Record<WorkspaceMember["role"], string>,
  statusLabels: Record<WorkspaceMember["status"], string>,
): DataTableFilter<WorkspaceMember>[] {
  return [
    {
      id: "role",
      label: copy.filters.roleLabel,
      allLabel: copy.filters.roleAll,
      options: Object.entries(roleLabels).map(([value, label]) => ({ value, label })),
      predicate: (row, value) => row.role === value,
    },
    {
      id: "status",
      label: copy.filters.statusLabel,
      allLabel: copy.filters.statusAll,
      options: Object.entries(statusLabels).map(([value, label]) => ({ value, label })),
      predicate: (row, value) => row.status === value,
    },
  ];
}

export function TableToolbarPatternContent() {
  const locale = useDocsLocale();
  const copy = pickCopy(locale, patternsCopy).tableToolbar;
  const roleLabels = getRoleLabels(locale);
  const statusLabels = getStatusLabels(locale);
  const columns = createColumns(copy, roleLabels, statusLabels);
  const filters = createFilters(copy, roleLabels, statusLabels);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [density, setDensity] = useState<"comfortable" | "compact">("comfortable");
  const [selected, setSelected] = useState<string[]>([]);

  return (
    <>
      <Section title={copy.demoTitle} description={copy.demoDescription}>
        <Demo
          layout="column"
          code={copy.code}
          controls={
            <>
              <Control label={copy.controls.tableState}>
                <Switch
                  label={copy.controls.loading}
                  checked={loading}
                  onCheckedChange={(checked) => {
                    setLoading(checked);
                    if (checked) setError(false);
                  }}
                />
              </Control>
              <Control label={copy.controls.error}>
                <Switch
                  label={copy.controls.loadError}
                  checked={error}
                  onCheckedChange={(checked) => {
                    setError(checked);
                    if (checked) setLoading(false);
                  }}
                />
              </Control>
              <Control label={copy.controls.density}>
                <Select
                  size="sm"
                  aria-label={copy.controls.densityAriaLabel}
                  options={[
                    { value: "comfortable", label: copy.controls.densityComfortable },
                    { value: "compact", label: copy.controls.densityCompact },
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
              label={copy.table.label}
              columns={columns}
              rows={MEMBERS}
              rowKey={(row) => row.id}
              filters={filters}
              searchable
              searchPlaceholder={copy.table.searchPlaceholder}
              searchLabel={copy.table.searchLabel}
              clearSearchLabel={copy.table.clearSearchLabel}
              selectable
              selectedKeys={selected}
              onSelectionChange={setSelected}
              selectAllLabel={copy.table.selectAllLabel}
              selectRowLabel={(row) => copy.table.selectRowLabel(row.name)}
              pageSizeOptions={[3, 5]}
              defaultPageSize={3}
              density={density}
              loading={loading}
              loadingLabel={copy.table.loadingLabel}
              error={error ? copy.table.error : undefined}
              retryLabel={copy.table.retryLabel}
              onRetry={() => setError(false)}
              emptyMessage={copy.table.emptyMessage}
              clearFiltersLabel={copy.table.clearFiltersLabel}
              previousPageLabel={copy.table.previousPageLabel}
              nextPageLabel={copy.table.nextPageLabel}
              pageSizeLabel={copy.table.pageSizeLabel}
              actions={
                selected.length > 0 ? (
                  <span className="docs-inline-flex">
                    <Badge tone="accent">
                      {copy.table.selectedCount(selected.length)}
                    </Badge>
                    <Button variant="secondary" size="sm" onClick={() => setSelected([])}>
                      {copy.table.clearSelection}
                    </Button>
                  </span>
                ) : (
                  <Button variant="secondary" size="sm" onClick={() => setSelected([])}>
                    {copy.table.refreshSelection}
                  </Button>
                )
              }
            />
          </div>
        </Demo>
      </Section>

      <Section title={copy.statesTitle} description={copy.statesDescription}>
        <div className="docs-state-stack docs-state-stack--two">
          {copy.states.map((state) => (
            <div className="docs-state" key={state.label}>
              <span className="docs-state__label">{state.label}</span>
              <span className="docs-state__text">{state.text}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section title={copy.contractTitle} description={copy.contractDescription}>
        <ul className="docs-note-list">
          {copy.contractNotes.map((note) => (
            <li key={note.title}>
              <strong>{note.title}</strong>
              {note.body}
            </li>
          ))}
        </ul>
      </Section>

      <Section title={copy.a11yTitle}>
        <A11y items={copy.a11yItems} keys={copy.keys} />
      </Section>

      <Section title="Do / Don't">
        <DoDont dos={copy.dos} donts={copy.donts} />
      </Section>

      <Section title={copy.performanceTitle}>
        <ul className="docs-note-list">
          {copy.performanceNotes.map((note, index) => (
            <li key={index}>
              <RichLine parts={note} />
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
