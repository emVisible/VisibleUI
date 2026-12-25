import { SpecimenHeader } from "../../components/SpecimenHeader";
import { useState } from "react";
import { Select, Switch } from "@visible-ui/react";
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
import { chromeCopy } from "../../content/chrome";
import { selectCopy } from "../../content/components/select";

export function SelectPage() {
  const copy = pickCopy(useDocsLocale(), selectCopy);
  const chrome = chromeCopy[useDocsLocale()];
  const [value, setValue] = useState<string | null>(null);
  const [size, setSize] = useState<"sm" | "md">("md");
  const [showError, setShowError] = useState(false);
  const [disabled, setDisabled] = useState(false);

  return (
    <>
      <SpecimenHeader slug="components/select" eyebrow={copy.eyebrow} title={copy.title} lead={copy.lead} />

      <Section title={copy.demoTitle} description={copy.demoDescription}>
        <Demo
          layout="column"
          code={copy.code}
          controls={
            <>
              <Control label={copy.demoSizeLabel}>
                <Select
                  aria-label="size"
                  size="sm"
                  options={[
                    { value: "sm", label: copy.sizeSm },
                    { value: "md", label: copy.sizeMd },
                  ]}
                  value={size}
                  onValueChange={(next) => setSize((next ?? "md") as "sm" | "md")}
                />
              </Control>
              <Switch
                label={copy.errorSwitchLabel}
                checked={showError}
                onCheckedChange={setShowError}
              />
              <Switch
                label={copy.disabledSwitchLabel}
                checked={disabled}
                onCheckedChange={setDisabled}
              />
            </>
          }
        >
          <div className="docs-row docs-row--stretch">
            <Select
              className="docs-field-demo"
              label={copy.fieldLabel}
              description={copy.fieldDescription}
              error={showError ? copy.fieldError : undefined}
              placeholder={copy.fieldPlaceholder}
              options={copy.options}
              value={value}
              onValueChange={setValue}
              size={size}
              disabled={disabled}
              required
            />
            <span className="docs-live" role="status" aria-live="polite">
              value: {value === null ? "null" : value}
            </span>
          </div>
        </Demo>
      </Section>

      <Section title={copy.statesTitle}>
        <StateGrid
          items={[
            {
              label: copy.stateDefaultLabel,
              children: (
                <Select
                  aria-label={copy.stateDefaultAriaLabel}
                  options={copy.options}
                  placeholder={copy.stateDefaultPlaceholder}
                />
              ),
            },
            {
              label: copy.stateSelectedLabel,
              children: (
                <Select
                  aria-label={copy.stateSelectedLabel}
                  options={copy.options}
                  defaultValue="serif"
                />
              ),
            },
            {
              label: copy.stateSmLabel,
              children: (
                <Select
                  aria-label="sm"
                  size="sm"
                  options={copy.options}
                  defaultValue="mono"
                />
              ),
            },
            {
              label: copy.stateWithDescLabel,
              children: (
                <Select
                  aria-label={copy.stateWithDescLabel}
                  options={copy.options}
                  description={copy.stateWithDescText}
                  placeholder={copy.statePlaceholder}
                />
              ),
            },
            {
              label: copy.stateErrorLabel,
              children: (
                <Select
                  aria-label={copy.stateErrorLabel}
                  options={copy.options}
                  error={copy.stateErrorMessage}
                  placeholder={copy.statePlaceholder}
                />
              ),
            },
            {
              label: copy.stateDisabledLabel,
              children: (
                <Select
                  aria-label={copy.stateDisabledLabel}
                  options={copy.options}
                  defaultValue="sans"
                  disabled
                />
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
              name: "Select · portalContainer",
              type: "PortalContainer",
              default: "document.body",
              description: chrome.portalContainerDesc,
            },
            {
              name: "options",
              type: "{ value: string; label: ReactNode; disabled?: boolean }[]",
              description: copy.propOptionsDesc,
            },
            {
              name: "value / defaultValue",
              type: "string | null",
              description: copy.propValueDesc,
            },
            {
              name: "onValueChange",
              type: "(value: string | null) => void",
              description: copy.propOnValueChangeDesc,
            },
            { name: "placeholder", type: "ReactNode", description: copy.propPlaceholderDesc },
            { name: "label", type: "ReactNode", description: copy.propLabelDesc },
            {
              name: "description / error",
              type: "ReactNode",
              description: copy.propDescriptionErrorDesc,
            },
            {
              name: "size",
              type: '"sm" | "md"',
              default: '"md"',
              description: copy.propSizeDesc,
            },
            {
              name: "disabled / required",
              type: "boolean",
              description: copy.propDisabledRequiredDesc,
            },
            {
              name: "name",
              type: "string",
              description: copy.propNameDesc,
            },
            {
              name: "aria-label / aria-labelledby",
              type: "string",
              description: copy.propAriaDesc,
            },
            {
              name: "className / triggerClassName",
              type: "string",
              description: copy.propClassNameDesc,
            },
            {
              name: "side",
              type: '"top" | "bottom"',
              default: '"bottom"',
              description: copy.propSideDesc,
            },
            {
              name: "alignItemWithTrigger",
              type: "boolean",
              default: "false",
              description: copy.propAlignDesc,
            },
            {
              name: "emptyMessage",
              type: "ReactNode",
              default: '"No options"',
              description: copy.propEmptyMessageDesc,
            },
          ]}
        />
      </Section>

      <Section title={copy.a11yTitle}>
        <A11y items={copy.a11yItems} keys={copy.keys} />
      </Section>

      <Section title="Do / Don't">
        <DoDont dos={copy.dos} donts={copy.donts} />
      </Section>
    </>
  );
}
