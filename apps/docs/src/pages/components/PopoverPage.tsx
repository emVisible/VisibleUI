import { SpecimenHeader } from "../../components/SpecimenHeader";
import { useState } from "react";
import { SlidersHorizontal } from "@visible-ui/icons";
import {
  Button,
  Checkbox,
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "@visible-ui/react";
import {
  A11y,
  Demo,
  DoDont,
  PropsTable,
  Section,
  StateGrid,
} from "../../components/PageBlocks";
import { pickCopy, useDocsLocale } from "../../i18n/DocsI18n";
import { chromeCopy } from "../../content/chrome";
import { popoverCopy } from "../../content/components/popover";

export function PopoverPage() {
  const copy = pickCopy(useDocsLocale(), popoverCopy);
  const chrome = chromeCopy[useDocsLocale()];
  const [selected, setSelected] = useState<string[]>([copy.filterOptions[0]]);
  const [applied, setApplied] = useState<string[]>([copy.filterOptions[0]]);

  return (
    <>
      <SpecimenHeader slug="components/popover" eyebrow={copy.eyebrow} title={copy.title} lead={copy.lead} />

      <Section title={copy.demoTitle} description={copy.demoDescription}>
        <Demo layout="column" code={copy.code}>
          <div className="docs-row">
            <Popover>
              <PopoverTrigger
                render={
                  <Button variant="secondary" iconStart={<SlidersHorizontal size={14} />} />
                }
              >
                {copy.triggerLabel}
              </PopoverTrigger>
              <PopoverContent>
                <PopoverTitle>{copy.panelTitle}</PopoverTitle>
                <PopoverDescription>{copy.panelDescription}</PopoverDescription>
                <div className="docs-popover-form">
                  {copy.filterOptions.map((filter) => (
                    <Checkbox
                      key={filter}
                      label={filter}
                      checked={selected.includes(filter)}
                      onCheckedChange={(checked) =>
                        setSelected((previous) =>
                          checked ? [...previous, filter] : previous.filter((x) => x !== filter)
                        )
                      }
                    />
                  ))}
                </div>
                <div className="docs-popover-actions">
                  <PopoverClose
                    render={<Button variant="ghost" size="sm" />}
                    onClick={() => setSelected(applied)}
                  >
                    {copy.cancel}
                  </PopoverClose>
                  <PopoverClose
                    render={<Button size="sm" />}
                    onClick={() => setApplied(selected)}
                  >
                    {copy.apply}
                  </PopoverClose>
                </div>
              </PopoverContent>
            </Popover>
            <span className="docs-live" role="status" aria-live="polite">
              {copy.appliedPrefix}
              {applied.length > 0 ? applied.join(copy.appliedSeparator) : copy.appliedNone}
            </span>
          </div>
        </Demo>
      </Section>

      <Section title={copy.statesTitle}>
        <StateGrid
          items={[
            {
              label: copy.stateClosedLabel,
              children: <span className="docs-state__text">{copy.stateClosedText}</span>,
            },
            {
              label: copy.stateOpenLabel,
              children: <span className="docs-state__text">{copy.stateOpenText}</span>,
            },
            {
              label: copy.stateCloseLabel,
              children: <span className="docs-state__text">{copy.stateCloseText}</span>,
            },
            {
              label: copy.statePortalThemeLabel,
              children: <span className="docs-state__text">{copy.statePortalThemeText}</span>,
            },
          ]}
        />
      </Section>

      <Section title={copy.propsTitle}>
        <PropsTable
          caption={copy.propsCaption}
          rows={[
            {
              name: "PopoverContent · portalContainer",
              type: "PortalContainer",
              default: "document.body",
              description: chrome.portalContainerDesc,
            },
            {
              name: "Popover · open / defaultOpen / onOpenChange",
              type: "boolean / (open, details) => void",
              description: copy.propsOpenDesc,
            },
            {
              name: "PopoverTrigger · render",
              type: "ReactElement",
              description: copy.propsTriggerRenderDesc,
            },
            {
              name: "PopoverContent · side",
              type: '"top" | "bottom" | "left" | "right"',
              default: '"bottom"',
              description: copy.propsSideDesc,
            },
            {
              name: "PopoverContent · align",
              type: '"start" | "center" | "end"',
              default: '"center"',
              description: copy.propsAlignDesc,
            },
            {
              name: "PopoverContent · sideOffset / alignOffset",
              type: "number",
              default: "6 / 0",
              description: copy.propsOffsetDesc,
            },
            {
              name: "PopoverTitle / PopoverDescription",
              type: copy.propsPrimitiveType,
              description: copy.propsTitleDesc,
            },
            {
              name: "PopoverClose",
              type: copy.propsPrimitiveType,
              description: copy.propsCloseDesc,
            },
            {
              name: "PopoverContent · className / …rest",
              type: "HTMLAttributes<HTMLDivElement>",
              description: copy.propsContentRestDesc,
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
