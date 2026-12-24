import { ScrollArea } from "@visible-ui/react";
import { DoDont, PageHeader, Section } from "../components/PageBlocks";
import { typographyCopy } from "../content/foundations/typography";
import { pickCopy, useDocsLocale } from "../i18n/DocsI18n";
import { fontTokens, tokenValue } from "../tokens";

export function TypographyPage() {
  const copy = pickCopy(useDocsLocale(), typographyCopy);

  return (
    <>
      <PageHeader
        eyebrow={copy.eyebrow}
        title={copy.title}
        lead={copy.lead}
      />

      <Section
        title={copy.stacksTitle}
        description={copy.stacksDescription}
      >
        <div className="docs-font-list">
          {copy.stacks.map((stack) => (
            <div className="docs-font-card" key={stack.key}>
              <div className="docs-font-card__meta">
                <span className="docs-font-card__label">{stack.label}</span>
                <code>
                  {stack.token} · {stack.cssVar}
                </code>
              </div>
              <p
                className="docs-font-card__sample"
                style={{ fontFamily: `var(${stack.cssVar})` }}
              >
                {stack.sample}
              </p>
              <div className="docs-font-card__foot">
                <span>{stack.note}</span>
                <span className="docs-font-card__stack">
                  {tokenValue(stack.token).replace(/"/g, "")}
                </span>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section
        title={copy.sizesTitle}
        description={copy.sizesDescription}
      >
        <ScrollArea axis="horizontal" className="docs-table-wrap">
          <table className="docs-table docs-type-table">
            <thead>
              <tr>
                <th scope="col">{copy.sizesHeaders.token}</th>
                <th scope="col">{copy.sizesHeaders.size}</th>
                <th scope="col">{copy.sizesHeaders.sample}</th>
              </tr>
            </thead>
            <tbody>
              {fontTokens().map((size) => (
                <tr key={size.key}>
                  <td>font.size.{size.key}</td>
                  <td className="docs-table__type">{size.value}</td>
                  <td
                    className="docs-type-table__sample"
                    style={{ fontSize: `var(${size.cssVar})` }}
                  >
                    {copy.sizeSample}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </ScrollArea>
      </Section>

      <Section
        title={copy.specsTitle}
        description={copy.specsDescription}
      >
        <div className="docs-spec-grid">
          <div className="docs-spec-card">
            <h3>{copy.weightTitle}</h3>
            <div className="docs-spec-list">
              {copy.weights.map((weight) => (
                <div className="docs-spec-row" key={weight.key}>
                  <span className="docs-spec-row__meta">font.weight.{weight.key}</span>
                  <span style={{ fontWeight: Number(weight.value) }}>{weight.sample}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="docs-spec-card">
            <h3>{copy.trackingTitle}</h3>
            <div className="docs-spec-list">
              {copy.tracking.map((tracking) => (
                <div className="docs-spec-row" key={tracking.key}>
                  <span className="docs-spec-row__meta">
                    font.tracking.{tracking.key} · {tokenValue(`font.tracking.${tracking.key}`)}
                  </span>
                  <span
                    style={{
                      letterSpacing: `var(--vis-font-tracking-${tracking.key})`,
                      fontFamily:
                        tracking.key === "wide"
                          ? "var(--vis-font-family-mono)"
                          : "var(--vis-font-family-sans)",
                      textTransform: tracking.key === "wide" ? "uppercase" : undefined,
                    }}
                  >
                    {tracking.sample}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="docs-spec-card">
          <h3>{copy.leadingTitle}</h3>
          <div className="docs-spec-list docs-spec-list--leading">
            {copy.leading.map((leading) => (
              <div className="docs-spec-row" key={leading.key}>
                <span className="docs-spec-row__meta">
                  {leading.label} · {tokenValue(`font.leading.${leading.key}`)}
                </span>
                <span style={{ lineHeight: `var(--vis-font-leading-${leading.key})` }}>
                  {leading.sample}
                </span>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section title={copy.rulesTitle}>
        <DoDont dos={copy.dos} donts={copy.donts} />
      </Section>
    </>
  );
}
