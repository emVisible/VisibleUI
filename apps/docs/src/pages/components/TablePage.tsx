import { SpecimenHeader } from "../../components/SpecimenHeader";
import { useState } from "react";
import {
  Badge,
  Select,
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@visible-ui/react";
import {
  A11y,
  Control,
  Demo,
  DoDont,
  PropsTable,
  Section,
} from "../../components/PageBlocks";
import { pickCopy, useDocsLocale } from "../../i18n/DocsI18n";
import { tableCopy } from "../../content/components/table";

const ROW_DEFS = [
  { name: "tokens.css", type: "CSS", status: "done", size: "4.0 kB" },
  { name: "index.js", type: "React", status: "done", size: "26.5 kB" },
  { name: "visible-ui.css", type: "CSS", status: "done", size: "32.1 kB" },
  { name: "native.ts", type: "React Native", status: "pending", size: "—" },
] as const;

export function TablePage() {
  const copy = pickCopy(useDocsLocale(), tableCopy);
  const [filter, setFilter] = useState<"all" | "done" | "pending">("all");
  const filtered = ROW_DEFS.filter((row) =>
    filter === "all" ? true : filter === "done" ? row.status === "done" : row.status === "pending"
  );
  const rows = filtered.map((row) => ({
    name: row.name,
    type: row.type,
    status: row.status === "done" ? copy.statusDone : copy.statusPending,
    size: row.size,
  }));

  return (
    <>
      <SpecimenHeader slug="components/table"
        eyebrow={copy.eyebrow}
        title={copy.title}
        lead={copy.lead}
      />

      <Section title={copy.demoTitle} description={copy.demoDescription}>
        <Demo
          layout="column"
          code={copy.code}
          controls={
            <Control label={copy.statusLabel}>
              <Select
                aria-label={copy.statusFilterLabel}
                size="sm"
                options={[
                  { value: "all", label: copy.statusOptions.all },
                  { value: "done", label: copy.statusOptions.done },
                  { value: "pending", label: copy.statusOptions.pending },
                ]}
                value={filter}
                onValueChange={(value) =>
                  setFilter((value ?? "all") as "all" | "done" | "pending")
                }
              />
            </Control>
          }
        >
          <Table wrapperLabel={copy.tableLabel}>
            <TableCaption>{copy.caption}</TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead scope="col">{copy.headers.artifact}</TableHead>
                <TableHead scope="col">{copy.headers.type}</TableHead>
                <TableHead scope="col">{copy.headers.status}</TableHead>
                <TableHead scope="col" numeric>
                  {copy.headers.size}
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={4} className="docs-table-empty">
                    {copy.emptyRow}
                  </TableCell>
                </TableRow>
              ) : (
                rows.map((row) => (
                  <TableRow key={row.name}>
                    <TableCell>{row.name}</TableCell>
                    <TableCell>{row.type}</TableCell>
                    <TableCell>
                      <Badge tone={row.status === copy.statusDone ? "success" : "warning"}>
                        {row.status}
                      </Badge>
                    </TableCell>
                    <TableCell numeric>{row.size}</TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
          <span className="docs-live" role="status" aria-live="polite">
            {copy.showingRows(rows.length, ROW_DEFS.length)}
          </span>
        </Demo>
      </Section>

      <Section title={copy.statesTitle}>
        <div className="docs-table-states">
          <div className="docs-table-state">
            <span className="docs-state__label">{copy.stateBasicLabel}</span>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead scope="col">{copy.stateBasicHeaders.token}</TableHead>
                  <TableHead scope="col">{copy.stateBasicHeaders.type}</TableHead>
                  <TableHead scope="col" numeric>
                    {copy.stateBasicHeaders.count}
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell>font.size</TableCell>
                  <TableCell>dimension</TableCell>
                  <TableCell numeric>11</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>layer</TableCell>
                  <TableCell>number</TableCell>
                  <TableCell numeric>5</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>shadow</TableCell>
                  <TableCell>shadow</TableCell>
                  <TableCell numeric>1</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </div>
          <div className="docs-table-state">
            <span className="docs-state__label">{copy.stateEmptyLabel}</span>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead scope="col">{copy.stateEmptyHeaders.artifact}</TableHead>
                  <TableHead scope="col">{copy.stateEmptyHeaders.status}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell colSpan={2} className="docs-table-empty">
                    {copy.stateEmptyText}
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </div>
          <div className="docs-table-state">
            <span className="docs-state__label">{copy.stateCaptionLabel}</span>
            <Table>
              <TableCaption>{copy.stateCaption}</TableCaption>
              <TableBody>
                <TableRow>
                  <TableHead scope="row">{copy.stateRowTokens}</TableHead>
                  <TableCell numeric>6</TableCell>
                </TableRow>
                <TableRow>
                  <TableHead scope="row">{copy.stateRowStatus}</TableHead>
                  <TableCell numeric>4</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </div>
        </div>
      </Section>

      <Section title={copy.propsTitle}>
        <PropsTable
          caption={copy.propsCaption}
          rows={[
            {
              name: "Table · wrapperClassName",
              type: "string",
              description: copy.propsWrapperClassNameDesc,
            },
            {
              name: "Table · wrapperLabel",
              type: "string",
              description: copy.propsWrapperLabelDesc,
            },
            {
              name: "Table · …rest",
              type: "TableHTMLAttributes<HTMLTableElement>",
              description: copy.propsTableRestDesc,
            },
            {
              name: "TableHeader / TableBody / TableFooter",
              type: "HTMLAttributes<HTMLTableSectionElement>",
              description: copy.propsSectionsDesc,
            },
            {
              name: "TableRow",
              type: "HTMLAttributes<HTMLTableRowElement>",
              description: copy.propsRowDesc,
            },
            {
              name: "TableHead · numeric",
              type: "boolean",
              default: "false",
              description: copy.propsHeadNumericDesc,
            },
            {
              name: "TableCell · numeric",
              type: "boolean",
              default: "false",
              description: copy.propsCellNumericDesc,
            },
            {
              name: "TableCaption",
              type: "HTMLAttributes<HTMLTableCaptionElement>",
              description: copy.propsCaptionDesc,
            },
          ]}
        />
      </Section>

      <Section title={copy.a11yTitle}>
        <A11y items={copy.a11yItems} keys={copy.a11yKeys} />
      </Section>

      <Section title="Do / Don't">
        <DoDont dos={copy.dos} donts={copy.donts} />
      </Section>
    </>
  );
}
