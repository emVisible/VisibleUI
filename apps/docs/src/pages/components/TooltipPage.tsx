import { SpecimenHeader } from "../../components/SpecimenHeader";
import { Copy, Info, Moon, Settings, Sun, Trash2 } from "@visible-ui/icons";
import { Badge, Button, IconButton, Tooltip } from "@visible-ui/react";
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
import { tooltipCopy } from "../../content/components/tooltip";

export function TooltipPage() {
  const copy = pickCopy(useDocsLocale(), tooltipCopy);
  const chrome = chromeCopy[useDocsLocale()];

  return (
    <>
      <SpecimenHeader slug="components/tooltip" eyebrow={copy.eyebrow} title={copy.title} lead={copy.lead} />

      <Section title={copy.demoTitle} description={copy.demoDescription}>
        <Demo layout="column" code={copy.code} label={copy.demoLabel}>
          <div className="docs-tooltip-grid">
            <Tooltip content={copy.triggerCopyTopContent} side="top" delay={0}>
              <IconButton
                icon={<Copy size={16} />}
                label={copy.triggerCopyTopLabel}
                variant="secondary"
              />
            </Tooltip>
            <Tooltip content={copy.triggerSwitchRightContent} side="right" delay={0}>
              <IconButton
                icon={<Sun size={16} />}
                label={copy.triggerSwitchRightLabel}
                variant="secondary"
              />
            </Tooltip>
            <Tooltip content={copy.triggerSettingsBottomContent} side="bottom" delay={0}>
              <IconButton
                icon={<Settings size={16} />}
                label={copy.triggerSettingsBottomLabel}
                variant="secondary"
              />
            </Tooltip>
            <Tooltip content={copy.triggerDeleteLeftContent} side="left" delay={0}>
              <IconButton
                icon={<Trash2 size={16} />}
                label={copy.triggerDeleteLeftLabel}
                variant="danger"
              />
            </Tooltip>
            <Tooltip content={copy.triggerButtonContent} side="top" delay={0}>
              <Button variant="ghost" size="sm" iconStart={<Info size={14} />}>
                {copy.triggerButtonLabel}
              </Button>
            </Tooltip>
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
              label: copy.stateHoverLabel,
              children: (
                <span className="docs-state__text">
                  {copy.stateHoverBefore}
                  <Badge tone="neutral" size="sm">
                    delay
                  </Badge>
                  {copy.stateHoverAfter}
                </span>
              ),
            },
            {
              label: copy.stateFocusLabel,
              children: (
                <span className="docs-state__text">
                  {copy.stateFocusBefore}
                  <code>aria-describedby</code>
                  {copy.stateFocusAfter}
                </span>
              ),
            },
            {
              label: copy.stateEscLabel,
              children: <span className="docs-state__text">{copy.stateEscText}</span>,
            },
          ]}
        />
      </Section>

      <Section title={copy.propsTitle}>
        <PropsTable
          caption={copy.propsCaption}
          rows={[
            {
              name: "Tooltip · portalContainer",
              type: "PortalContainer",
              default: "document.body",
              description: chrome.portalContainerDesc,
            },
            {
              name: "content",
              type: "ReactNode",
              description: copy.propsContentDesc,
            },
            {
              name: "children",
              type: "ReactElement",
              description: copy.propsChildrenDesc,
            },
            {
              name: "side",
              type: '"top" | "bottom" | "left" | "right"',
              default: '"top"',
              description: copy.propsSideDesc,
            },
            {
              name: "align",
              type: '"start" | "center" | "end"',
              default: '"center"',
              description: copy.propsAlignDesc,
            },
            {
              name: "sideOffset",
              type: "number",
              default: "6",
              description: copy.propsSideOffsetDesc,
            },
            {
              name: "delay",
              type: "number",
              default: "300",
              description: copy.propsDelayDesc,
            },
            {
              name: "disabled",
              type: "boolean",
              default: "false",
              description: copy.propsDisabledDesc,
            },
            {
              name: copy.propsOpenKey,
              type: copy.propsOpenType,
              description: copy.propsOpenDesc,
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
