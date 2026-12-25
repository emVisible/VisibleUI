import { SpecimenHeader } from "../../components/SpecimenHeader";
import { useState } from "react";
import {
  Button,
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
  Fieldset,
  FieldsetLegend,
  NumberField,
  Switch,
} from "@visible-ui/react";
import {
  A11y,
  CodeBlock,
  Control,
  Demo,
  DoDont,
  PropsTable,
  Section,
  StateGrid,
} from "../../components/PageBlocks";
import { pickCopy, useDocsLocale } from "../../i18n/DocsI18n";
import { numberFieldCopy } from "../../content/components/number-field";
import { routePath } from "../../routes";

export function NumberFieldPage() {
  const locale = useDocsLocale();
  const copy = pickCopy(locale, numberFieldCopy);
  const [seats, setSeats] = useState<number | null>(4);
  const [disabled, setDisabled] = useState(false);
  const seatsError = seats != null && seats > 20 ? copy.fieldErrorText : undefined;

  return (
    <>
      <SpecimenHeader slug="components/number-field" eyebrow={copy.eyebrow} title={copy.title} lead={copy.lead} />

      <Section title={copy.demoTitle} description={copy.demoDescription}>
        <Demo
          layout="column"
          code={copy.code}
          controls={
            <Control label={copy.controlStateLabel}>
              <Switch
                label={copy.disabledSwitchLabel}
                checked={disabled}
                onCheckedChange={setDisabled}
              />
            </Control>
          }
        >
          <div className="docs-form-stack">
            <NumberField
              label={copy.seatsLabel}
              description={copy.seatsDemoDescription}
              required
              min={1}
              max={50}
              step={1}
              value={seats}
              onValueChange={setSeats}
              error={seatsError}
              disabled={disabled}
            />
            <NumberField
              label={copy.budgetLabel}
              description={copy.budgetDescription}
              locale="zh-CN"
              format={{ style: "currency", currency: "CNY", maximumFractionDigits: 0 }}
              step={100}
              min={0}
              defaultValue={1200}
              disabled={disabled}
            />
            <div className="docs-inline-status">
              <span className="docs-live" role="status" aria-live="polite">
                {copy.currentSeatsPrefix}
                {seats ?? copy.emptyValue}
              </span>
              <Button
                variant="secondary"
                size="sm"
                disabled={disabled}
                onClick={() => setSeats(4)}
              >
                {copy.resetButton}
              </Button>
            </div>
          </div>
        </Demo>
      </Section>

      <Section title={copy.statesTitle} description={copy.statesDescription}>
        <StateGrid
          items={[
            {
              label: copy.stateDefaultLabel,
              children: (
                <NumberField
                  label={copy.stateDefaultFieldLabel}
                  description="1–50"
                  defaultValue={5}
                  min={1}
                  max={50}
                  className="docs-field-demo"
                />
              ),
            },
            {
              label: copy.stateRequiredErrorLabel,
              children: (
                <NumberField
                  label={copy.stateRequiredFieldLabel}
                  required
                  defaultValue={25}
                  max={20}
                  error={copy.stateOverLimitError}
                  className="docs-field-demo"
                />
              ),
            },
            {
              label: copy.stateReadOnlyLabel,
              children: (
                <NumberField
                  label={copy.stateReadOnlyLabel}
                  readOnly
                  defaultValue={3}
                  className="docs-field-demo"
                />
              ),
            },
            {
              label: copy.stateDisabledLabel,
              children: (
                <NumberField
                  label={copy.stateDisabledLabel}
                  disabled
                  defaultValue={3}
                  className="docs-field-demo"
                />
              ),
            },
          ]}
        />
      </Section>

      <Section title={copy.integrationTitle} description={copy.integrationDescription}>
        <div className="docs-code-stack">
          <CodeBlock code={copy.fieldCode} filename={copy.fieldFilename} />
          <CodeBlock code={copy.rhfCode} filename={copy.rhfFilename} />
          <CodeBlock code={copy.tanstackCode} filename={copy.tanstackFilename} />
        </div>
        <p className="docs-note">
          {copy.noteBefore}
          <code>{copy.noteFieldCode}</code>
          {copy.noteBetween}
          <code>{copy.noteNumberCode}</code>
          {copy.noteAfter}
          <a href={routePath(locale, "patterns")}>{copy.noteLinkText}</a>
          {copy.noteEnd}
        </p>
      </Section>

      <Section title={copy.propsTitle}>
        <PropsTable
          caption={copy.propsCaption}
          rows={[
            {
              name: "label / description / error",
              type: "ReactNode",
              description: copy.propFieldDesc,
            },
            {
              name: "value / defaultValue / onValueChange",
              type: "number | null / number / (value: number | null) => void",
              description: copy.propValueDesc,
            },
            {
              name: "onValueCommitted",
              type: "(value: number | null) => void",
              description: copy.propCommittedDesc,
            },
            {
              name: "min / max / step",
              type: "number",
              default: "step 1",
              description: copy.propRangeDesc,
            },
            {
              name: "smallStep / largeStep",
              type: "number",
              description: copy.propStepsDesc,
            },
            {
              name: "locale / format",
              type: "Intl.LocalesArgument / Intl.NumberFormatOptions",
              description: copy.propFormatDesc,
            },
            {
              name: "disabled / readOnly / required / name / id",
              type: copy.nativeType,
              description: copy.propSemanticDesc,
            },
            {
              name: "size",
              type: '"sm" | "md"',
              default: '"md"',
              description: copy.propSizeDesc,
            },
            {
              name: "decrementLabel / incrementLabel",
              type: "string",
              description: copy.propLabelsDesc,
            },
            {
              name: "className / inputClassName",
              type: "string",
              description: copy.propClassNameDesc,
            },
            {
              name: "aria-label / aria-labelledby / aria-describedby",
              type: "ARIA",
              description: copy.propAriaDesc,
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
