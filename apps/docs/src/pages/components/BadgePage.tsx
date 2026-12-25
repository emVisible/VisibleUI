import { CircleCheck, CircleDot, Sparkles } from "@visible-ui/icons";
import { Badge, ScrollArea } from "@visible-ui/react";
import {
  A11y,
  Demo,
  DoDont,
  PageHeader,
  PropsTable,
  Section,
} from "../../components/PageBlocks";
import { pickCopy, useDocsLocale } from "../../i18n/DocsI18n";
import { SpecimenPlate } from "../../components/SpecimenPlate";
import { badgeCopy } from "../../content/components/badge";

const TONES = ["neutral", "accent", "success", "warning", "danger", "info"] as const;

export function BadgePage() {
  const copy = pickCopy(useDocsLocale(), badgeCopy);
  const tones = TONES.map((tone) => ({
    tone,
    label: copy.toneLabels[tone],
  }));

  return (
    <>
      <div className="docs-plate-block">
        <PageHeader
          eyebrow={copy.eyebrow}
          title={copy.title}
          lead={copy.lead}
        />
        <SpecimenPlate slug="components/badge" caption={copy.specimenCaption}>
          <div className="docs-specimen__badges">
            <div className="docs-specimen__row">
              {tones.map((item) => (
                <Badge key={item.tone} tone={item.tone}>
                  {item.label}
                </Badge>
              ))}
            </div>
            <div className="docs-specimen__row">
              {tones.map((item) => (
                <Badge key={item.tone} tone={item.tone} size="md" dot>
                  {item.label}
                </Badge>
              ))}
            </div>
            <div className="docs-specimen__row">
              <Badge tone="accent" icon={<Sparkles size={12} />}>
                {copy.demoNewFeature}
              </Badge>
              <Badge tone="success" icon={<CircleCheck size={12} />}>
                {copy.demoPublished}
              </Badge>
              <Badge tone="neutral" icon={<CircleDot size={12} />}>
                {copy.demoDraft}
              </Badge>
              <Badge tone="danger" dot>
                {copy.demoBlocked}
              </Badge>
            </div>
          </div>
        </SpecimenPlate>
      </div>

      <Section title={copy.demoTitle} description={copy.demoDescription}>
        <Demo layout="column" code={copy.code} label={copy.demoLabel} collapsibleCode>
          <div className="docs-row">
            {tones.map((item) => (
              <Badge key={item.tone} tone={item.tone}>
                {item.label}
              </Badge>
            ))}
          </div>
          <div className="docs-row">
            {tones.map((item) => (
              <Badge key={item.tone} tone={item.tone} size="md" dot>
                {item.label}
              </Badge>
            ))}
          </div>
          <div className="docs-row">
            <Badge tone="accent" icon={<Sparkles size={12} />}>
              {copy.demoNewFeature}
            </Badge>
            <Badge tone="success" icon={<CircleCheck size={12} />}>
              {copy.demoPublished}
            </Badge>
            <Badge tone="neutral" icon={<CircleDot size={12} />}>
              {copy.demoDraft}
            </Badge>
            <Badge tone="danger" dot>
              {copy.demoBlocked}
            </Badge>
          </div>
        </Demo>
      </Section>

      <Section title={copy.specsTitle}>
        <ScrollArea axis="horizontal" className="docs-table-wrap">
          <table className="docs-table">
            <thead>
              <tr>
                <th scope="col">{copy.specHeaders.tone}</th>
                <th scope="col">{copy.specHeaders.foreground}</th>
                <th scope="col">{copy.specHeaders.border}</th>
                <th scope="col">{copy.specHeaders.usage}</th>
              </tr>
            </thead>
            <tbody>
              {copy.specRows.map(({ tone, fg, border, usage }) => (
                <tr key={tone}>
                  <td>{tone}</td>
                  <td className="docs-table__type">{fg}</td>
                  <td className="docs-table__type">{border}</td>
                  <td className="docs-table__plain">{usage}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </ScrollArea>
        <p className="docs-caption">{copy.specCaption}</p>
      </Section>

      <Section title={copy.propsTitle}>
        <PropsTable
          caption={copy.propsCaption}
          rows={[
            {
              name: "tone",
              type: '"neutral" | "accent" | "success" | "warning" | "danger" | "info"',
              default: '"neutral"',
              description: copy.propsToneDesc,
            },
            {
              name: "size",
              type: '"sm" | "md"',
              default: '"sm"',
              description: copy.propsSizeDesc,
            },
            {
              name: "dot",
              type: "boolean",
              default: "false",
              description: copy.propsDotDesc,
            },
            {
              name: "icon",
              type: "ReactNode",
              default: "—",
              description: copy.propsIconDesc,
            },
            {
              name: "…rest",
              type: "HTMLAttributes<HTMLSpanElement>",
              description: copy.propsRestDesc,
            },
          ]}
        />
      </Section>

      <Section title={copy.a11yTitle}>
        <A11y items={copy.a11yItems} />
      </Section>

      <Section title="Do / Don't">
        <DoDont dos={copy.dos} donts={copy.donts} />
      </Section>
    </>
  );
}
