import type { CSSProperties } from "react";
import { Alert, Button, Link, ScrollArea, VisibleUIProvider } from "@visible-ui/react";
import { CodeBlock, PageHeader, Section } from "../components/PageBlocks";
import { contractsCopy } from "../content/foundations/contracts";
import { pickCopy, useDocsLocale } from "../i18n/DocsI18n";
import { routePath } from "../routes";

const VARIABLES = [
  ["Button", "--vis-button-height · padding-x · gap"],
  ["IconButton", "--vis-icon-button-size"],
  ["Field / Fieldset", "--vis-field-gap · --vis-fieldset-gap · --vis-field-control-height · padding-x"],
  ["TextField", "--vis-text-field-height · padding-x"],
  ["TextArea", "--vis-text-area-min-height · padding-y · padding-x"],
  ["Select", "--vis-select-height · padding-x · item-min-height · item-padding-y/x"],
  ["Combobox", "--vis-combobox-height · padding-x · button-size · item-min-height · item-padding-y/x"],
  ["NumberField", "--vis-number-field-height · padding-x · step-width"],
  ["Checkbox / Switch", "--vis-checkbox-size · --vis-switch-width · height · thumb-size · travel"],
  ["Badge", "--vis-badge-height · padding-x"],
  ["Alert", "--vis-alert-padding-y · padding-x · rule-width"],
  ["Card", "--vis-card-padding"],
  ["Tabs", "--vis-tabs-gap · tab-height · tab-padding-x"],
  ["Dialog", "--vis-dialog-max-width · padding"],
  ["Drawer", "--vis-drawer-width · sheet-height · padding · max-width"],
  ["Toast", "--vis-toast-max-width · padding-y · padding-x"],
  ["Tooltip", "--vis-tooltip-max-width · padding-y · padding-x"],
  ["Popover", "--vis-popover-width · padding"],
  ["Menu", "--vis-menu-min-width · max-width · padding · item-min-height · item-padding-y/x"],
  ["Accordion", "--vis-accordion-trigger-min-height · trigger-padding-y · content-max-width"],
  ["Table", "--vis-table-radius · cell-padding-y · cell-padding-x"],
  ["DataTable", "--vis-data-table-gap · radius · toolbar-gap · cell-padding-y/x"],
  ["Link / Kbd", "--vis-link-color · underline-offset · --vis-kbd-height · min-width · padding-x"],
  ["Separator / Skeleton", "--vis-separator-thickness · --vis-skeleton-line-height"],
  ["NavList", "--vis-nav-list-gap · group-gap · item-height · padding-x · font-size"],
  ["ScrollArea", "--vis-scroll-area-size · thumb · thumb-hover · thumb-inset · track"],
  ["CodeBlock", "--vis-code-block-padding-x · padding-y · font-size · header-height · bg · header-bg · border"],
];

export function ContractsPage() {
  const locale = useDocsLocale();
  const copy = pickCopy(locale, contractsCopy);

  return (
    <>
      <PageHeader
        eyebrow={copy.eyebrow}
        title={copy.title}
        lead={copy.lead}
      />

      <Section
        title={copy.cascadeTitle}
        description={copy.cascadeDescription}
      >
        <CodeBlock code={copy.layerCode} filename="packages/react/src/styles/visible-ui.css" />
        <ul className="docs-note-list">
          <li>
            <strong>vis-tokens</strong>
            {copy.layerNotes.tokens}
            {copy.layerArrow}
            <strong>vis-base</strong>
            {copy.layerNotes.base}
            {copy.layerArrow}
            <strong>vis-components</strong>
            {copy.layerNotes.components}
            {copy.layerArrow}
            <strong>vis-utils</strong>
            {copy.layerNotes.utils}
            {copy.layerEnd}
          </li>
          <li>{copy.cascadeDefaultsNote}</li>
          <li>{copy.cascadeContrastNote}</li>
        </ul>
      </Section>

      <Section
        title={copy.variablesTitle}
        description={copy.variablesDescription}
      >
        <VisibleUIProvider messages={copy.demoMessages}>
          <div className="docs-row docs-contract-demo">
            <div style={{ ["--vis-button-height" as string]: "44px" } as CSSProperties}>
              <Button variant="secondary">{copy.demoButtonLabel}</Button>
            </div>
            <Alert tone="info" onDismiss={() => undefined} title={copy.demoAlertTitle}>
              {copy.demoAlertBody}
            </Alert>
            <Link href="https://github.com/emVisible/VisibleUI" external>
              {copy.demoLinkLabel}
            </Link>
          </div>
        </VisibleUIProvider>
        <ScrollArea
          axis="horizontal"
          className="docs-table-wrap"
          tabIndex={0}
          role="region"
          aria-label={copy.variablesTableAriaLabel}
        >
          <table className="docs-table">
            <thead>
              <tr>
                <th scope="col">{copy.variablesTableHeaders.component}</th>
                <th scope="col">{copy.variablesTableHeaders.variables}</th>
              </tr>
            </thead>
            <tbody>
              {VARIABLES.map(([component, variables]) => (
                <tr key={component}>
                  <td>{component}</td>
                  <td className="docs-table__type">{variables}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </ScrollArea>
        <p className="docs-note">{copy.variablesNoteBefore}<code>docs/architecture.md</code>{copy.variablesNoteAfter}</p>
        <p className="docs-caption">
          <Link href={routePath(locale, "foundations/theming")}>
            {locale === "zh-CN"
              ? "Theme Contract v1：品牌覆盖、密度、形状与可选阴影 →"
              : "Theme Contract v1: brand overrides, density, shape and opt-in shadow →"}
          </Link>
        </p>
      </Section>

      <Section
        title={copy.whiteBoxTitle}
        description={copy.whiteBoxDescription}
      >
        <CodeBlock code={copy.whiteBoxCode} filename={copy.whiteBoxFilename} />
        <ul className="docs-note-list">
          {copy.whiteBoxNotes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
      </Section>

      <Section
        title={copy.copyTitle}
        description={copy.copyDescription}
      >
        <CodeBlock code={copy.messageCode} filename="@visible-ui/react/provider" />
        <ul className="docs-note-list">
          <li>{copy.copyMessageKeys}</li>
          <li>{copy.copyDefaultEnglish}</li>
          <li>{copy.copyAppOwns}</li>
        </ul>
      </Section>

      <Section
        title={copy.importsTitle}
        description={copy.importsDescription}
      >
        <ul className="docs-note-list">
          <li>
            {copy.importsRootBefore}
            <code>@visible-ui/react</code>
            {copy.importsRootAfter}
            <code>@visible-ui/react/button</code>
            {copy.importsSubpathSep}
            <code>@visible-ui/react/field</code>
            {copy.importsAfterSubpaths}
            <code>@visible-ui/react/styles.css</code>
            {copy.importsAfterStyles}
          </li>
          <li>
            {copy.importsClientBefore}
            <code>"use client"</code>
            {copy.importsClientAfter}
            <code>apps/rsc-smoke</code>
            {copy.importsRscNote}
            <code>apps/consumer-smoke</code>
            {copy.importsConsumerNote}
          </li>
          <li>{copy.importsSizeBudgetNote}</li>
        </ul>
      </Section>

      <Section
        title={copy.v04Title}
        description={copy.v04Description}
      >
        <ul className="docs-note-list">
          <li>
            <strong>{copy.v04FormLabel}</strong> {copy.v04FormBody}
          </li>
          <li>
            <strong>{copy.v04FeedbackLabel}</strong> {copy.v04FeedbackBefore}
            <code>role="alertdialog"</code>
            {copy.v04FeedbackAfter}
          </li>
          <li>
            <strong>{copy.v04DataLabel}</strong> {copy.v04DataBody}
          </li>
          <li>
            <strong>{copy.v04DeferLabel}</strong> {copy.v04DeferBody}
          </li>
        </ul>
      </Section>

      <Section
        title={copy.aiDocsTitle}
        description={copy.aiDocsDescription}
      >
        <ul className="docs-note-list">
          <li>
            <a href="/llms.txt">{copy.llmsLinkLabel}</a>
            {copy.llmsLinkNote}
          </li>
          <li>
            <code>/llms/&lt;slug&gt;.md</code>
            {copy.llmsSlugNote}
          </li>
          <li>
            {copy.aiGenerateBeforeBuild}
            <code>pnpm build</code>
            {copy.aiGenerateThen}
            <code>pnpm docs:generate</code>
            {copy.aiGenerateVerify}
            <code>pnpm docs:check</code>
            {copy.aiGenerateWired}
            <code>pnpm check</code>
            {copy.aiGenerateEnd}
          </li>
          <li>
            {copy.aiMcpBefore}
            <code>docs/adr-v0.5-gate.md</code>
            {copy.aiMcpAfter}
          </li>
        </ul>
      </Section>
    </>
  );
}
