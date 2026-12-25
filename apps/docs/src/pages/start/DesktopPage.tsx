import { ScrollArea } from "@visible-ui/react";
import { CodeBlock, PageHeader, Section } from "../../components/PageBlocks";
import { desktopCopy } from "../../content/start/desktop";
import { pickCopy, useDocsLocale } from "../../i18n/DocsI18n";

export function DesktopPage() {
  const copy = pickCopy(useDocsLocale(), desktopCopy);
  return (
    <>
      <PageHeader eyebrow={copy.eyebrow} title={copy.title} lead={copy.lead} />

      <Section title={copy.modelTitle} description={copy.modelDescription}>
        <div className="docs-card-grid docs-card-grid--two">
          {copy.pillars.map((pillar) => (
            <div className="docs-info-card" key={pillar.title}>
              <h3>{pillar.title}</h3>
              <p>{pillar.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title={copy.electronTitle} description={copy.electronDescription}>
        <CodeBlock code={copy.mainCode} filename="electron/main.mjs" />
        <CodeBlock code={copy.preloadCode} filename="electron/preload.mjs" />
        <CodeBlock code={copy.rendererCode} filename="src/main.tsx" />
      </Section>

      <Section title={copy.tauriTitle}>
        <p>{copy.tauriBody}</p>
      </Section>

      <Section title={copy.matrixTitle} description={copy.matrixDescription}>
        <ScrollArea
          axis="horizontal"
          className="docs-table-wrap"
          tabIndex={0}
          role="region"
          aria-label={copy.matrixTitle}
        >
          <table className="docs-table">
            <caption className="docs-visually-hidden">{copy.matrixTitle}</caption>
            <thead>
              <tr>
                {copy.matrixColumns.map((column) => (
                  <th key={column} scope="col">
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {copy.matrixRows.map((row) => (
                <tr key={row[0]}>
                  {row.map((cell, index) =>
                    index === 0 ? (
                      <th key={index} scope="row">
                        {cell}
                      </th>
                    ) : (
                      <td key={index}>{cell}</td>
                    )
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </ScrollArea>
      </Section>

      <Section title={copy.keysTitle}>
        <ul className="docs-list">
          {copy.keys.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Section>

      <Section title={copy.limitsTitle}>
        <ul className="docs-list">
          {copy.limits.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Section>
    </>
  );
}
