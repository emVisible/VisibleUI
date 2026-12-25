import { useState } from "react";
import { Search } from "@visible-ui/icons";
import { Select, Switch, TextField } from "@visible-ui/react";
import {
  A11y,
  Control,
  Demo,
  DoDont,
  PageHeader,
  PropsTable,
  Section,
  StateGrid,
} from "../../components/PageBlocks";
import { pickCopy, useDocsLocale } from "../../i18n/DocsI18n";
import { SpecimenPlate } from "../../components/SpecimenPlate";
import { textFieldCopy } from "../../content/components/text-field";

export function TextFieldPage() {
  const copy = pickCopy(useDocsLocale(), textFieldCopy);
  const [value, setValue] = useState("");
  const [size, setSize] = useState<"sm" | "md">("md");
  const [showError, setShowError] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const [leading, setLeading] = useState(true);

  return (
    <>
      <div className="docs-plate-block">
        <PageHeader eyebrow={copy.eyebrow} title={copy.title} lead={copy.lead} />
        <SpecimenPlate slug="components/text-field" caption={copy.specimenCaption}>
          <div className="docs-specimen__fields">
            <TextField
              label={copy.specimenSlugLabel}
              description={copy.specimenSlugDescription}
              leading={<Search size={14} />}
              defaultValue={copy.specimenSlugValue}
            />
            <TextField
              label={copy.specimenOwnerLabel}
              error={copy.stateErrorMessage}
              defaultValue={copy.specimenOwnerValue}
            />
            <TextField
              label={copy.specimenBillingLabel}
              disabled
              defaultValue={copy.specimenBillingValue}
            />
            <TextField
              label={copy.specimenDisplayLabel}
              required
              size="sm"
              placeholder={copy.specimenDisplayPlaceholder}
            />
          </div>
        </SpecimenPlate>
      </div>

      <Section title={copy.demoTitle} description={copy.demoDescription}>
        <Demo
          layout="column"
          code={copy.code}
          collapsibleCode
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
              <Switch
                label={copy.leadingSwitchLabel}
                checked={leading}
                onCheckedChange={setLeading}
              />
            </>
          }
        >
          <div className="docs-row docs-row--stretch">
            <TextField
              containerClassName="docs-field-demo"
              label={copy.fieldLabel}
              description={copy.fieldDescription}
              error={showError ? copy.fieldError : undefined}
              size={size}
              disabled={disabled}
              leading={leading ? <Search size={14} /> : undefined}
              placeholder={copy.fieldPlaceholder}
              value={value}
              onChange={(event) => setValue(event.target.value)}
            />
            <span className="docs-live" role="status" aria-live="polite">
              {value ? `${copy.typedPrefix}${value}` : copy.typedHint}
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
                <TextField aria-label={copy.stateDefaultLabel} placeholder={copy.stateDefaultPlaceholder} />
              ),
            },
            {
              label: copy.stateWithDescLabel,
              children: (
                <TextField
                  aria-label={copy.stateWithDescLabel}
                  description={copy.stateWithDescText}
                  placeholder="Ametrine"
                />
              ),
            },
            {
              label: copy.stateRequiredLabel,
              children: (
                <TextField
                  aria-label={copy.stateRequiredLabel}
                  label={copy.stateNameLabel}
                  required
                  placeholder={copy.stateRequiredPlaceholder}
                />
              ),
            },
            {
              label: copy.stateErrorLabel,
              children: (
                <TextField
                  aria-label={copy.stateErrorLabel}
                  label={copy.stateEmailLabel}
                  error={copy.stateErrorMessage}
                  defaultValue="ada@"
                />
              ),
            },
            {
              label: copy.stateDisabledLabel,
              children: (
                <TextField
                  aria-label={copy.stateDisabledLabel}
                  label={copy.stateWorkspaceIdLabel}
                  disabled
                  defaultValue="ws_ametrine"
                />
              ),
            },
            {
              label: copy.sizeSm,
              children: (
                <TextField
                  aria-label="sm"
                  size="sm"
                  placeholder={copy.stateSmPlaceholder}
                />
              ),
            },
            {
              label: copy.leadingSwitchLabel,
              children: (
                <TextField
                  aria-label={copy.leadingSwitchLabel}
                  leading={<Search size={14} />}
                  placeholder={copy.stateLeadingPlaceholder}
                />
              ),
            },
            {
              label: copy.stateAffixLabel,
              children: (
                <TextField
                  aria-label={copy.stateAffixLabel}
                  leading={<span>$</span>}
                  trailing={<span>USD</span>}
                  placeholder="0.00"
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
            { name: "label", type: "ReactNode", description: copy.propLabelDesc },
            {
              name: "description",
              type: "ReactNode",
              description: copy.propDescriptionDesc,
            },
            {
              name: "error",
              type: "ReactNode",
              description: copy.propErrorDesc,
            },
            {
              name: "size",
              type: '"sm" | "md"',
              default: '"md"',
              description: copy.propSizeDesc,
            },
            {
              name: "leading / trailing",
              type: "ReactNode",
              description: copy.propAffixDesc,
            },
            {
              name: "containerClassName",
              type: "string",
              description: copy.propContainerClassNameDesc,
            },
            {
              name: "id",
              type: "string",
              description: copy.propIdDesc,
            },
            {
              name: "…rest",
              type: "InputHTMLAttributes",
              description: copy.propRestDesc,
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
