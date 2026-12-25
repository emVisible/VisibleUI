import { useMemo, useState } from "react";
import { ArrowRight, Search, X } from "@visible-ui/icons";
import { Link, ScrollArea, TextField } from "@visible-ui/react";
import { CodeBlock, PageHeader, Section } from "../components/PageBlocks";
import { tokensCopy } from "../content/foundations/tokens";
import { pickCopy, useDocsLocale } from "../i18n/DocsI18n";
import { useMode } from "../mode";
import { routePath } from "../routes";
import { tokenManifest, valueInMode } from "../tokens";

export function TokensPage() {
  const mode = useMode();
  const locale = useDocsLocale();
  const copy = pickCopy(locale, tokensCopy);
  const [query, setQuery] = useState("");

  const available = useMemo(
    () => tokenManifest.filter((entry) => entry.mode === null || entry.mode === mode),
    [mode]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return available;
    return available.filter((entry) => {
      const value = valueInMode(entry, mode);
      return (
        entry.path.toLowerCase().includes(q) ||
        entry.cssVar.toLowerCase().includes(q) ||
        value.toLowerCase().includes(q) ||
        entry.description.toLowerCase().includes(q)
      );
    });
  }, [available, mode, query]);

  return (
    <>
      <PageHeader
        eyebrow={copy.eyebrow}
        title={copy.title}
        lead={copy.lead}
      />

      <Section
        title={copy.pipelineTitle}
        description={copy.pipelineDescription}
      >
        <div className="docs-pipeline">
          <div className="docs-pipeline__source">
            <span className="docs-pipeline__tag">{copy.sourceTag}</span>
            <strong>{copy.sourceFile}</strong>
            <span>{copy.sourceMeta}</span>
          </div>
          <div className="docs-pipeline__arrow" aria-hidden="true">
            <ArrowRight size={18} />
          </div>
          <div className="docs-pipeline__outputs">
            {copy.outputs.map((output) => (
              <div className="docs-pipeline__out" key={output.file}>
                <code>{output.file}</code>
                <span>{output.desc}</span>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section title={copy.commandsTitle}>
        <CodeBlock code={copy.commands} filename={copy.terminalFilename} />
      </Section>

      <Section
        title={copy.nativeTitle}
        description={copy.nativeDescription}
      >
        <CodeBlock code={copy.nativeSnippet} filename="theme.ts" />
      </Section>

      <Section
        title={copy.catalogTitle}
        description={copy.catalogDescription}
      >
        <div className="docs-token-toolbar">
          <TextField
            size="sm"
            aria-label={copy.filterAriaLabel}
            placeholder={copy.filterPlaceholder}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            leading={<Search size={14} aria-hidden="true" />}
            trailing={
              query ? (
                <button
                  type="button"
                  className="docs-search-clear"
                  aria-label={copy.clearAriaLabel}
                  onClick={() => setQuery("")}
                >
                  <X size={13} aria-hidden="true" />
                </button>
              ) : undefined
            }
            containerClassName="docs-token-search"
          />
          <span className="docs-token-count" aria-live="polite">
            {copy.resultCount(filtered.length, available.length, mode)}
          </span>
        </div>
        {filtered.length === 0 ? (
          <p className="docs-empty">{copy.empty(query)}</p>
        ) : (
          <ScrollArea
            axis="both"
            className="docs-table-wrap docs-token-table"
            tabIndex={0}
            role="region"
            aria-label={copy.tableAriaLabel}
          >
            <table className="docs-table">
              <thead>
                <tr>
                  <th scope="col">{copy.tableHeaders.path}</th>
                  <th scope="col">{copy.tableHeaders.cssVar}</th>
                  <th scope="col">{copy.tableHeaders.value}</th>
                  <th scope="col">{copy.tableHeaders.type}</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((entry) => (
                  <tr key={`${entry.path}-${entry.mode ?? "base"}`}>
                    <td>{entry.path}</td>
                    <td className="docs-table__type">{entry.cssVar}</td>
                    <td className="docs-table__type">
                      <span className="docs-token-value">
                        {entry.group === "color" && (
                          <span
                            className="docs-token-dot"
                            aria-hidden="true"
                            style={{ background: `var(${entry.cssVar})` }}
                          />
                        )}
                        {valueInMode(entry, mode)}
                      </span>
                    </td>
                    <td className="docs-table__type">{entry.type}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </ScrollArea>
        )}
      </Section>

      <p className="docs-caption">
        <Link href={routePath(locale, "foundations/theming")}>
          {locale === "zh-CN"
            ? "主题契约 v1：品牌覆盖、密度、形状与可选阴影 →"
            : "Theme Contract v1: brand overrides, density, shape and opt-in shadow →"}
        </Link>
      </p>
    </>
  );
}
