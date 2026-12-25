import { SpecimenHeader } from "../../components/SpecimenHeader";
import { useState } from "react";
import type { CSSProperties } from "react";
import { ScrollArea, Select } from "@visible-ui/react";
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
import { scrollAreaCopy } from "../../content/components/scroll-area";

const MATRIX = [
  "r1c1", "r1c2", "r1c3", "r1c4", "r1c5", "r1c6",
  "r2c1", "r2c2", "r2c3", "r2c4", "r2c5", "r2c6",
  "r3c1", "r3c2", "r3c3", "r3c4", "r3c5", "r3c6",
  "r4c1", "r4c2", "r4c3", "r4c4", "r4c5", "r4c6",
  "r5c1", "r5c2", "r5c3", "r5c4", "r5c5", "r5c6",
  "r6c1", "r6c2", "r6c3", "r6c4", "r6c5", "r6c6",
];

type Axis = "vertical" | "horizontal" | "both";

export function ScrollAreaPage() {
  const copy = pickCopy(useDocsLocale(), scrollAreaCopy);
  const [axis, setAxis] = useState<Axis>("vertical");

  return (
    <>
      <SpecimenHeader slug="components/scroll-area"
        eyebrow={copy.eyebrow}
        title={copy.title}
        lead={copy.lead}
      />

      <Section title={copy.demoTitle} description={copy.demoDescription}>
        <Demo
          layout="column"
          code={copy.code}
          controls={
            <Control label={copy.axisLabel}>
              <Select
                aria-label={copy.axisLabel}
                size="sm"
                options={[
                  { value: "vertical", label: copy.axisOptions.vertical },
                  { value: "horizontal", label: copy.axisOptions.horizontal },
                  { value: "both", label: copy.axisOptions.both },
                ]}
                value={axis}
                onValueChange={(value) => setAxis((value ?? "vertical") as Axis)}
              />
            </Control>
          }
        >
          {axis === "vertical" ? (
            <ScrollArea
              className="docs-scroll-demo"
              tabIndex={0}
              aria-label={copy.ariaVertical}
            >
              {copy.rows.map((row, index) => (
                <div className="docs-scroll-demo__row" key={row}>
                  <span className="docs-scroll-demo__index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="docs-scroll-demo__label">{row}</span>
                </div>
              ))}
            </ScrollArea>
          ) : null}
          {axis === "horizontal" ? (
            <ScrollArea
              className="docs-scroll-demo"
              axis="horizontal"
              tabIndex={0}
              aria-label={copy.ariaHorizontal}
            >
              <div className="docs-scroll-demo__panels">
                {copy.panels.map((panel) => (
                  <div className="docs-scroll-demo__panel" key={panel}>
                    <span className="docs-scroll-demo__index">{panel}</span>
                    <span className="docs-caption">{copy.panelCaption}</span>
                  </div>
                ))}
              </div>
            </ScrollArea>
          ) : null}
          {axis === "both" ? (
            <ScrollArea
              className="docs-scroll-demo docs-scroll-demo--both"
              axis="both"
              tabIndex={0}
              aria-label={copy.ariaBoth}
            >
              <div className="docs-scroll-demo__matrix">
                {MATRIX.map((cell) => (
                  <div className="docs-scroll-demo__cell" key={cell}>
                    {cell}
                  </div>
                ))}
              </div>
            </ScrollArea>
          ) : null}
        </Demo>
      </Section>

      <Section title={copy.statesTitle}>
        <StateGrid
          items={[
            {
              label: copy.stateDefaultLabel,
              children: (
                <ScrollArea
                  className="docs-scroll-demo"
                  style={{ height: 110, maxWidth: 260 }}
                  tabIndex={0}
                  aria-label={copy.ariaStateDefault}
                >
                  {copy.rows.slice(0, 5).map((row, index) => (
                    <div className="docs-scroll-demo__row" key={row}>
                      <span className="docs-scroll-demo__index">0{index + 1}</span>
                      <span className="docs-scroll-demo__label">{row}</span>
                    </div>
                  ))}
                </ScrollArea>
              ),
            },
            {
              label: copy.stateAccentLabel,
              children: (
                <ScrollArea
                  className="docs-scroll-demo"
                  style={
                    {
                      height: 110,
                      maxWidth: 260,
                      "--vis-scroll-area-thumb": "var(--vis-color-accent-default)",
                    } as CSSProperties
                  }
                  tabIndex={0}
                  aria-label={copy.ariaStateAccent}
                >
                  {copy.rows.slice(0, 5).map((row, index) => (
                    <div className="docs-scroll-demo__row" key={row}>
                      <span className="docs-scroll-demo__index">0{index + 1}</span>
                      <span className="docs-scroll-demo__label">{row}</span>
                    </div>
                  ))}
                </ScrollArea>
              ),
            },
            {
              label: copy.stateNoOverflowLabel,
              children: (
                <ScrollArea
                  className="docs-scroll-demo"
                  style={{ height: 96, maxWidth: 260 }}
                  aria-label={copy.ariaStateNoOverflow}
                >
                  <div className="docs-scroll-demo__row">{copy.stateNoOverflowRow1}</div>
                  <div className="docs-scroll-demo__row">{copy.stateNoOverflowRow2}</div>
                </ScrollArea>
              ),
            },
            {
              label: copy.stateInContainerLabel,
              children: (
                <ScrollArea
                  className="docs-scroll-demo"
                  style={{ height: 110, maxWidth: 260 }}
                  tabIndex={0}
                  aria-label={copy.ariaStateInContainer}
                >
                  <div className="docs-scroll-demo__row">{copy.stateInContainerRow1}</div>
                  <div className="docs-scroll-demo__row">{copy.stateInContainerRow2}</div>
                  <div className="docs-scroll-demo__row">{copy.stateInContainerRow3}</div>
                  <div className="docs-scroll-demo__row">{copy.stateInContainerRow4}</div>
                </ScrollArea>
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
              name: "axis",
              type: '"vertical" | "horizontal" | "both"',
              default: '"vertical"',
              description: copy.propsAxisDesc,
            },
            {
              name: "scrollbar",
              type: '"visible" | "hidden"',
              default: '"visible"',
              description: copy.propsScrollbarDesc,
            },
            {
              name: "autoHide",
              type: "boolean",
              default: "true",
              description: copy.propsAutoHideDesc,
            },
            {
              name: "autoHideDelay",
              type: "number",
              default: "1200",
              description: copy.propsAutoHideDelayDesc,
            },
            {
              name: "viewportClassName",
              type: "string",
              description: copy.propsViewportClassNameDesc,
            },
            {
              name: "tabIndex / role / aria-* / onScroll",
              type: "HTMLAttributes<HTMLDivElement>",
              description: copy.propsViewportAttrsDesc,
            },
            {
              name: "className / style / …rest",
              type: "HTMLAttributes<HTMLDivElement>",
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
