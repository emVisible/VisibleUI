import { SpecimenHeader } from "../../components/SpecimenHeader";
import { useState } from "react";
import { VisibleMark } from "@visible-ui/icons";
import { Skeleton, Switch } from "@visible-ui/react";
import {
  A11y,
  Demo,
  DoDont,
  PropsTable,
  Section,
  StateGrid,
} from "../../components/PageBlocks";
import { pickCopy, useDocsLocale } from "../../i18n/DocsI18n";
import { skeletonCopy } from "../../content/components/skeleton";

export function SkeletonPage() {
  const copy = pickCopy(useDocsLocale(), skeletonCopy);
  const [loading, setLoading] = useState(true);

  return (
    <>
      <SpecimenHeader slug="components/skeleton"
        eyebrow={copy.eyebrow}
        title={copy.title}
        lead={copy.lead}
      />

      <Section title={copy.demoTitle} description={copy.demoDescription}>
        <Demo
          layout="column"
          code={copy.code}
          controls={<Switch label={copy.switchLoading} checked={loading} onCheckedChange={setLoading} />}
        >
          <div className="docs-row">
            <div
              className="docs-skeleton-demo"
              role="status"
              aria-busy={loading}
              aria-live="polite"
            >
              {loading ? (
                <>
                  <span className="vis-visually-hidden">{copy.demoHiddenLoading}</span>
                  <div className="docs-skeleton-demo__head">
                    <Skeleton width={40} height={40} />
                    <Skeleton lines={2} width="60%" />
                  </div>
                  <Skeleton lines={3} />
                </>
              ) : (
                <>
                  <div className="docs-skeleton-demo__head">
                    <span className="docs-mark-card__tile docs-mark-card__tile--sm">
                      <VisibleMark size={11} aria-hidden="true" />
                    </span>
                    <span className="docs-skeleton-demo__title">{copy.demoTitleText}</span>
                  </div>
                  <div className="docs-skeleton-demo__body">
                    <span className="docs-skeleton-demo__text">
                      {copy.demoBodyBefore}
                    </span>
                    <span className="docs-skeleton-demo__text">
                      {copy.demoBodyBeforeCode}<code>pnpm build:tokens</code>{copy.demoBodyAfterCode}
                    </span>
                  </div>
                </>
              )}
            </div>
            <span className="docs-live" role="status" aria-live="polite">
              {loading ? copy.liveLoading : copy.liveLoaded}
            </span>
          </div>
        </Demo>
      </Section>

      <Section title={copy.statesTitle}>
        <StateGrid
          items={[
            {
              label: copy.stateSingleLineLabel,
              children: <Skeleton width="60%" />,
            },
            {
              label: copy.stateMediaBlockLabel,
              children: <Skeleton width={160} height={96} />,
            },
            {
              label: copy.stateSquareLabel,
              children: <Skeleton width={40} height={40} />,
            },
            {
              label: copy.stateText3Label,
              children: <Skeleton lines={3} />,
            },
            {
              label: copy.stateText2Label,
              children: <Skeleton lines={2} lastLineWidth="40%" />,
            },
            {
              label: copy.stateTextCustomLabel,
              children: <Skeleton lines={2} height={16} lastLineWidth="70%" />,
            },
          ]}
        />
      </Section>

      <Section title={copy.propsTitle}>
        <PropsTable
          caption={copy.propsCaption}
          rows={[
            {
              name: "width",
              type: "number | string",
              default: '"100%"',
              description: copy.propsWidthDesc,
            },
            {
              name: "height",
              type: "number | string",
              default: "block 16px · line 12px",
              description: copy.propsHeightDesc,
            },
            {
              name: "lines",
              type: "number",
              default: "0",
              description: copy.propsLinesDesc,
            },
            {
              name: "lastLineWidth",
              type: "number | string",
              default: '"62%"',
              description: copy.propsLastLineWidthDesc,
            },
            {
              name: "className / style / …rest",
              type: "HTMLAttributes<HTMLSpanElement>",
              description: copy.propsRestDesc,
            },
          ]}
        />
      </Section>

      <Section title={copy.a11yTitle}>
        <A11y
          items={copy.a11yItems}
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
