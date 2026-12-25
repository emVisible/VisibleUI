import { SpecimenHeader } from "../../components/SpecimenHeader";
import { useState } from "react";
import { Ellipsis } from "@visible-ui/icons";
import { Button, Menu, MenuContent, MenuItem, MenuSeparator, MenuTrigger } from "@visible-ui/react";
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
import { menuCopy } from "../../content/components/menu";

export function MenuPage() {
  const copy = pickCopy(useDocsLocale(), menuCopy);
  const chrome = chromeCopy[useDocsLocale()];
  const [lastAction, setLastAction] = useState<string | null>(null);

  return (
    <>
      <SpecimenHeader slug="components/menu" eyebrow={copy.eyebrow} title={copy.title} lead={copy.lead} />

      <Section title={copy.demoTitle} description={copy.demoDescription}>
        <Demo layout="column" code={copy.code}>
          <div className="docs-row">
            <Menu>
              <MenuTrigger
                render={
                  <Button variant="secondary" iconStart={<Ellipsis size={14} />} />
                }
              >
                {copy.triggerLabel}
              </MenuTrigger>
              <MenuContent>
                <MenuItem
                  hint="⌘R"
                  onClick={() => setLastAction(copy.actionRename)}
                >
                  {copy.actionRename}
                </MenuItem>
                <MenuItem
                  hint="⌘C"
                  onClick={() => setLastAction(copy.actionCopyLink)}
                >
                  {copy.actionCopyLink}
                </MenuItem>
                <MenuSeparator />
                <MenuItem disabled>{copy.actionArchive}</MenuItem>
                <MenuItem
                  tone="danger"
                  hint="⌘⌫"
                  onClick={() => setLastAction(copy.actionDelete)}
                >
                  {copy.actionDelete}
                </MenuItem>
              </MenuContent>
            </Menu>
            <span className="docs-live" role="status" aria-live="polite">
              {lastAction
                ? `${copy.statusLastActionPrefix}${lastAction}`
                : copy.statusNone}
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
              label: copy.stateHighlightLabel,
              children: <span className="docs-state__text">{copy.stateHighlightText}</span>,
            },
            {
              label: copy.stateDisabledLabel,
              children: <span className="docs-state__text">{copy.stateDisabledText}</span>,
            },
            {
              label: copy.stateSeparatorLabel,
              children: <span className="docs-state__text">{copy.stateSeparatorText}</span>,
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
              name: "MenuContent · portalContainer",
              type: "PortalContainer",
              default: "document.body",
              description: chrome.portalContainerDesc,
            },
            {
              name: "Menu · open / defaultOpen / onOpenChange",
              type: "boolean / (open, details) => void",
              description: copy.propsOpenDesc,
            },
            {
              name: "MenuTrigger · render",
              type: "ReactElement",
              description: copy.propsTriggerRenderDesc,
            },
            {
              name: "MenuContent · side / align",
              type: '"top" | "bottom" | "left" | "right" / "start" | "center" | "end"',
              default: '"bottom" / "start"',
              description: copy.propsSideAlignDesc,
            },
            {
              name: "MenuContent · sideOffset / alignOffset",
              type: "number",
              default: "4 / 0",
              description: copy.propsOffsetDesc,
            },
            {
              name: "MenuItem · tone",
              type: '"default" | "danger"',
              default: '"default"',
              description: copy.propsToneDesc,
            },
            {
              name: "MenuItem · hint",
              type: "ReactNode",
              description: copy.propsHintDesc,
            },
            {
              name: copy.propsDisabledKey,
              type: copy.propsDisabledType,
              description: copy.propsDisabledDesc,
            },
            {
              name: copy.propsSeparatorKey,
              type: copy.propsSeparatorType,
              description: copy.propsSeparatorDesc,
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
