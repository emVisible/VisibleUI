import { Badge, ScrollArea } from "@visible-ui/react";
import { contrastRatio } from "../color";
import { colorsCopy } from "../content/foundations/colors";
import { pickCopy, useDocsLocale } from "../i18n/DocsI18n";
import { useMode } from "../mode";
import { PageHeader, Section } from "../components/PageBlocks";
import {
  localPath,
  primitiveColorManifest,
  semanticTokens,
  tokenManifest,
  type TokenEntry,
  type TokenMode,
} from "../tokens";

function semValue(mode: TokenMode, rel: string): string {
  return (
    tokenManifest.find((t) => t.mode === mode && t.path === `color.semantic.${mode}.${rel}`)
      ?.value ?? ""
  );
}

function Swatch({ entry }: { entry: TokenEntry }) {
  const overlay = entry.cssVar === "--vis-color-bg-overlay";
  return (
    <div className="docs-swatch">
      <div
        className="docs-swatch__chip"
        style={{
          background: overlay
            ? `linear-gradient(var(${entry.cssVar}), var(${entry.cssVar})), var(--vis-color-bg-canvas)`
            : `var(${entry.cssVar})`,
        }}
      />
      <span className="docs-swatch__name">{localPath(entry)}</span>
      <span className="docs-swatch__meta">
        {entry.value}
        <br />
        {entry.cssVar}
      </span>
    </div>
  );
}

export function ColorsPage() {
  const mode = useMode();
  const copy = pickCopy(useDocsLocale(), colorsCopy);
  const primitives = primitiveColorManifest();

  return (
    <>
      <PageHeader
        eyebrow={copy.eyebrow}
        title={copy.title}
        lead={copy.lead}
      />

      <Section
        title={copy.semanticTitle(mode)}
        description={copy.semanticDescription}
      >
        <div className="docs-swatch-groups">
          {copy.groups.map((group) => (
            <div className="docs-swatch-group" key={group.prefix}>
              <h3>{group.label}</h3>
              <div className="docs-swatches">
                {semanticTokens(mode, group.prefix).map((entry) => (
                  <Swatch entry={entry} key={entry.cssVar} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section
        title={copy.primitiveTitle}
        description={copy.primitiveDescription}
      >
        <ScrollArea
          axis="horizontal"
          className="docs-table-wrap docs-scale-wrap"
          tabIndex={0}
          role="region"
          aria-label={copy.primitiveAriaLabel}
        >
          <div className="docs-scales">
            {primitives.map((group) => (
              <div className="docs-scale" key={group.name}>
                <span className="docs-scale__name">{group.name}</span>
                <div className="docs-scale__chips">
                  {group.entries.map((entry) => (
                    <div className="docs-scale__item" key={entry.path}>
                      <span
                        className="docs-scale__chip"
                        title={`${entry.path} — ${entry.value}`}
                        style={{ background: entry.value }}
                      />
                      <span className="docs-scale__value">{entry.value.replace("#", "")}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </Section>

      <Section
        title={copy.contrastTitle}
        description={copy.contrastDescription}
      >
        <ScrollArea axis="horizontal" className="docs-table-wrap">
          <table className="docs-table">
            <thead>
              <tr>
                <th scope="col">{copy.contrastHeaders.pair}</th>
                <th scope="col">{copy.contrastHeaders.foreground}</th>
                <th scope="col">{copy.contrastHeaders.background}</th>
                <th scope="col">{copy.contrastHeaders.contrast}</th>
                <th scope="col">{copy.contrastHeaders.gate}</th>
              </tr>
            </thead>
            <tbody>
              {copy.contrastPairs.map((pair) => {
                const fg = semValue(mode, pair.fg);
                const bg = semValue(mode, pair.bg);
                const ratio = contrastRatio(fg, bg);
                const ok = ratio !== null && ratio >= pair.threshold;
                return (
                  <tr key={pair.label}>
                    <td className="docs-table__plain">{pair.label}</td>
                    <td className="docs-table__type">
                      {pair.fg} · {fg}
                    </td>
                    <td className="docs-table__type">
                      {pair.bg} · {bg}
                    </td>
                    <td className="docs-table__type">
                      {ratio === null ? "—" : `${ratio.toFixed(2)}:1`}
                    </td>
                    <td>
                      <Badge tone={ok ? "success" : "danger"} size="sm">
                        {ok ? copy.pass : copy.fail} ≥ {pair.threshold}
                      </Badge>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </ScrollArea>
        <p className="docs-caption">{copy.contrastCaptionBefore}<code>pnpm check:contrast</code>{copy.contrastCaptionAfter}</p>
      </Section>
    </>
  );
}
