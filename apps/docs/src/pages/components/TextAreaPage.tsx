import { SpecimenHeader } from "../../components/SpecimenHeader";
import { useState } from "react";
import { Switch, TextArea } from "@visible-ui/react";
import {
  A11y,
  Demo,
  DoDont,
  PropsTable,
  Section,
  StateGrid,
} from "../../components/PageBlocks";
import { pickCopy, useDocsLocale } from "../../i18n/DocsI18n";
import { textAreaCopy } from "../../content/components/text-area";

export function TextAreaPage() {
  const copy = pickCopy(useDocsLocale(), textAreaCopy);
  const [value, setValue] = useState("");
  const [showError, setShowError] = useState(false);
  const [disabled, setDisabled] = useState(false);

  return (
    <>
      <SpecimenHeader slug="components/text-area" eyebrow={copy.eyebrow} title={copy.title} lead={copy.lead} />

      <Section title={copy.demoTitle} description={copy.demoDescription}>
        <Demo
          layout="column"
          code={copy.code}
          controls={
            <>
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
            <TextArea
              containerClassName="docs-field-demo"
              label={copy.fieldLabel}
              description={copy.fieldDescription}
              error={showError ? copy.fieldError : undefined}
              rows={4}
              disabled={disabled}
              placeholder={copy.fieldPlaceholder}
              value={value}
              onChange={(event) => setValue(event.target.value)}
            />
            <span className="docs-live" role="status" aria-live="polite">
              {copy.charCount(value.length)}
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
                <TextArea
                  aria-label={copy.stateDefaultLabel}
                  placeholder={copy.stateDefaultPlaceholder}
                />
              ),
            },
            {
              label: copy.stateWithDescLabel,
              children: (
                <TextArea
                  aria-label={copy.stateWithDescLabel}
                  description={copy.stateWithDescText}
                  placeholder={copy.stateWithDescPlaceholder}
                />
              ),
            },
            {
              label: copy.stateErrorLabel,
              children: (
                <TextArea
                  aria-label={copy.stateErrorLabel}
                  label={copy.stateDescriptionLabel}
                  error={copy.stateErrorMessage}
                  defaultValue={copy.stateErrorValue}
                />
              ),
            },
            {
              label: copy.stateDisabledLabel,
              children: (
                <TextArea
                  aria-label={copy.stateDisabledLabel}
                  disabled
                  defaultValue={copy.stateDisabledValue}
                />
              ),
            },
            {
              label: copy.stateFilledLabel,
              children: (
                <TextArea
                  aria-label={copy.stateFilledLabel}
                  label={copy.stateReleaseNotesLabel}
                  defaultValue={copy.stateFilledValue}
                />
              ),
            },
            {
              label: copy.stateRowsLabel,
              children: (
                <TextArea
                  aria-label={copy.stateRowsAriaLabel}
                  rows={2}
                  placeholder={copy.stateRowsPlaceholder}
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
            { name: "rows", type: "number", default: "4", description: copy.propRowsDesc },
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
              type: "TextareaHTMLAttributes",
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
