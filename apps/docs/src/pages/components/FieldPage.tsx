import { SpecimenHeader } from "../../components/SpecimenHeader";
import { useState } from "react";
import {
  Button,
  Field,
  FieldControl,
  FieldDescription,
  FieldError,
  FieldLabel,
  Fieldset,
  FieldsetLegend,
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
import { fieldCopy } from "../../content/components/field";

const emailValid = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

export function FieldPage() {
  const copy = pickCopy(useDocsLocale(), fieldCopy);
  const [name, setName] = useState("Ametrine");
  const [email, setEmail] = useState("ada@ametrine.dev");
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState(false);
  const [saved, setSaved] = useState(false);

  const nameMissing = submitted && !name.trim();
  const emailInvalid = submitted && !emailValid(email.trim());
  const emailError = serverError
    ? copy.emailServerError
    : emailInvalid
      ? copy.emailInvalidError
      : undefined;

  return (
    <>
      <SpecimenHeader slug="components/field" eyebrow={copy.eyebrow} title={copy.title} lead={copy.lead} />

      <Section title={copy.demoTitle} description={copy.demoDescription}>
        <Demo
          layout="column"
          code={copy.code}
          controls={
            <Control label={copy.controlServer}>
              <Switch
                label={copy.serverErrorLabel}
                checked={serverError}
                onCheckedChange={(checked) => {
                  setServerError(checked);
                  setSaved(false);
                }}
              />
            </Control>
          }
        >
          <form
            className="docs-form-demo"
            noValidate
            onSubmit={(event) => {
              event.preventDefault();
              setSubmitted(true);
              setSaved(false);
              if (!name.trim() || !emailValid(email.trim()) || serverError) return;
              setSaved(true);
            }}
          >
            <Fieldset>
              <FieldsetLegend>{copy.legend}</FieldsetLegend>
              <Field name="workspace" invalid={nameMissing} touched={nameMissing}>
                <FieldLabel required>{copy.workspaceLabel}</FieldLabel>
                <FieldControl
                  value={name}
                  onChange={(event) => {
                    setName(event.target.value);
                    setSaved(false);
                  }}
                  required
                />
                <FieldDescription>{copy.workspaceDescription}</FieldDescription>
                <FieldError match={nameMissing}>{copy.workspaceError}</FieldError>
              </Field>
              <Field name="email" invalid={Boolean(emailError)} touched={Boolean(emailError)}>
                <FieldLabel required>{copy.emailLabel}</FieldLabel>
                <FieldControl
                  type="email"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    setSaved(false);
                    if (serverError) setServerError(false);
                  }}
                  required
                />
                <FieldDescription>{copy.emailDescription}</FieldDescription>
                <FieldError match={Boolean(emailError)}>{emailError}</FieldError>
              </Field>
              <Field name="organization" disabled>
                <FieldLabel>{copy.organizationLabel}</FieldLabel>
                <FieldControl defaultValue="Ametrine" disabled />
                <FieldDescription>{copy.organizationDescription}</FieldDescription>
              </Field>
              <div className="docs-form-actions">
                <Button type="submit">{copy.saveButton}</Button>
                <span className="docs-live" role="status" aria-live="polite">
                  {saved ? copy.savedStatus : copy.waitingStatus}
                </span>
              </div>
            </Fieldset>
          </form>
        </Demo>
      </Section>

      <Section title={copy.statesTitle}>
        <StateGrid
          items={[
            {
              label: copy.stateDefaultDescLabel,
              children: (
                <Field name="display" className="docs-field-demo">
                  <FieldLabel>{copy.stateDisplayLabel}</FieldLabel>
                  <FieldControl placeholder="Ada" />
                  <FieldDescription>{copy.stateDisplayDescription}</FieldDescription>
                </Field>
              ),
            },
            {
              label: copy.stateRequiredLabel,
              children: (
                <Field name="required-demo" className="docs-field-demo">
                  <FieldLabel required>{copy.stateTokenLabel}</FieldLabel>
                  <FieldControl required placeholder="token.name" />
                </Field>
              ),
            },
            {
              label: copy.stateErrorLabel,
              children: (
                <Field name="error-demo" invalid className="docs-field-demo">
                  <FieldLabel>{copy.emailLabel}</FieldLabel>
                  <FieldControl type="email" defaultValue="ada@" />
                  <FieldError match>{copy.emailInvalidError}</FieldError>
                </Field>
              ),
            },
            {
              label: copy.stateDisabledLabel,
              children: (
                <Field name="disabled-demo" disabled className="docs-field-demo">
                  <FieldLabel>{copy.stateWorkspaceIdLabel}</FieldLabel>
                  <FieldControl defaultValue="ws_ametrine" disabled />
                  <FieldDescription>{copy.stateDisabledDescription}</FieldDescription>
                </Field>
              ),
            },
            {
              label: "Fieldset",
              children: (
                <Fieldset className="docs-field-demo">
                  <FieldsetLegend>{copy.stateFieldsetLegend}</FieldsetLegend>
                  <Field name="digest-demo">
                    <FieldLabel>{copy.stateDigestLabel}</FieldLabel>
                    <FieldControl placeholder="ops@example.com" />
                  </Field>
                </Fieldset>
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
              name: "Field.name / disabled / invalid / validate",
              type: "Base UI Field.Root props",
              description: copy.propNameDesc,
            },
            {
              name: "Field.validationMode / validationDebounceTime",
              type: '"onSubmit" | "onBlur" | "onChange" / number',
              description: copy.propValidationDesc,
            },
            {
              name: "FieldLabel.required",
              type: "boolean",
              default: "false",
              description: copy.propLabelRequiredDesc,
            },
            {
              name: "FieldControl",
              type: "Base UI Field.Control props",
              description: copy.propControlDesc,
            },
            {
              name: "FieldDescription / FieldError",
              type: "Base UI Description / Error props",
              description: copy.propDescErrorDesc,
            },
            {
              name: "Fieldset / FieldsetLegend",
              type: "Base UI Fieldset.Root / Legend props",
              description: copy.propFieldsetDesc,
            },
            {
              name: "className / render",
              type: "string / Base UI render",
              description: copy.propClassNameDesc,
            },
          ]}
        />
      </Section>

      <Section title={copy.integrationTitle} description={copy.integrationDescription}>
        <div className="docs-code-stack">
          <CodeBlock code={copy.rhfCode} filename={copy.rhfFilename} />
          <CodeBlock code={copy.tanstackCode} filename={copy.tanstackFilename} />
        </div>
        <p className="docs-note">
          {copy.noteBefore}
          <code>{copy.noteCodeInvalid}</code>
          {copy.noteAfterInvalid}
          <code>{copy.noteCodeField}</code>
          {copy.noteAfterField}
          <code>{copy.noteCodeFieldError}</code>
          {copy.noteAfterFieldError}
          <code>{copy.noteCodeAriaInvalid}</code>
          {copy.noteSlash}
          <code>{copy.noteCodeAriaDescribedBy}</code>
          {copy.noteEnd}
        </p>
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
