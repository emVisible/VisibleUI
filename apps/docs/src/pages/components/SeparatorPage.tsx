import { SpecimenHeader } from "../../components/SpecimenHeader";
import { useState } from "react";
import { Card, CardContent, Select, Separator } from "@visible-ui/react";
import {
  A11y,
  Control,
  Demo,
  DoDont,
  PropsTable,
  Section,
  StateGrid,
} from "../../components/PageBlocks";
import { pickCopy, useDocsLocale } from "../../i18n/DocsI18n";
import { separatorCopy } from "../../content/components/separator";

export function SeparatorPage() {
  const copy = pickCopy(useDocsLocale(), separatorCopy);
  const [orientation, setOrientation] = useState<"horizontal" | "vertical">("horizontal");

  return (
    <>
      <SpecimenHeader slug="components/separator" eyebrow={copy.eyebrow} title={copy.title} lead={copy.lead} />

      <Section title={copy.demoTitle} description={copy.demoDescription}>
        <Demo
          layout="column"
          code={copy.code}
          controls={
            <Control label="orientation">
              <Select
                aria-label="orientation"
                size="sm"
                options={[
                  { value: "horizontal", label: "horizontal" },
                  { value: "vertical", label: "vertical" },
                ]}
                value={orientation}
                onValueChange={(value) =>
                  setOrientation((value ?? "horizontal") as "horizontal" | "vertical")
                }
              />
            </Control>
          }
        >
          {orientation === "horizontal" ? (
            <div className="docs-sep-block">
              <p>{copy.demoBuiltLabel}</p>
              <Separator />
              <p className="docs-caption">{copy.demoBuiltCaption}</p>
            </div>
          ) : (
            <div className="docs-sep-toolbar">
              <span>{copy.demoDocs}</span>
              <Separator orientation="vertical" />
              <span>{copy.demoTokens}</span>
              <Separator orientation="vertical" />
              <span>{copy.demoComponents}</span>
            </div>
          )}
        </Demo>
      </Section>

      <Section title={copy.statesTitle}>
        <StateGrid
          items={[
            {
              label: copy.stateHorizontalLabel,
              children: (
                <div className="docs-sep-block">
                  <span className="docs-caption">{copy.stateHorizontalBefore}</span>
                  <Separator />
                  <span className="docs-caption">{copy.stateHorizontalAfter}</span>
                </div>
              ),
            },
            {
              label: copy.stateVerticalLabel,
              children: (
                <div className="docs-sep-toolbar">
                  <span>CSS</span>
                  <Separator orientation="vertical" />
                  <span>TS</span>
                  <Separator orientation="vertical" />
                  <span>RN</span>
                </div>
              ),
            },
            {
              label: copy.stateDecorativeLabel,
              children: (
                <div className="docs-sep-block">
                  <span className="docs-caption">{copy.stateDecorativeBefore}</span>
                  <Separator decorative />
                  <span className="docs-caption">{copy.stateDecorativeAfter}</span>
                </div>
              ),
            },
            {
              label: copy.stateCardLabel,
              children: (
                <Card padding="sm" style={{ width: "100%" }}>
                  <CardContent>
                    <p className="docs-card-copy">{copy.stateCardBefore}</p>
                    <Separator className="docs-sep-spaced" />
                    <p className="docs-card-copy">{copy.stateCardAfter}</p>
                  </CardContent>
                </Card>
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
              name: "orientation",
              type: '"horizontal" | "vertical"',
              default: '"horizontal"',
              description: copy.propsOrientationDesc,
            },
            {
              name: "decorative",
              type: "boolean",
              default: "false",
              description: copy.propsDecorativeDesc,
            },
            {
              name: "className / …rest",
              type: "HTMLAttributes<HTMLDivElement>",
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
