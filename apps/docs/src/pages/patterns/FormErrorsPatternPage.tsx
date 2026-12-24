import { Fragment, useState } from "react";
import type { FormEvent } from "react";
import {
  Alert,
  Button,
  Combobox,
  Field,
  FieldControl,
  FieldDescription,
  FieldError,
  FieldLabel,
  Fieldset,
  FieldsetLegend,
  NumberField,
  Switch,
  useToast,
} from "@visible-ui/react";
import {
  A11y,
  CodeBlock,
  Control,
  Demo,
  DoDont,
  Section,
} from "../../components/PageBlocks";
import { pickCopy, useDocsLocale } from "../../i18n/DocsI18n";
import { patternsCopy, type RichText } from "../../content/patterns";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function RichLine({ parts }: { parts: RichText }) {
  return (
    <>
      {parts.map((part, index) =>
        typeof part === "string" ? (
          <Fragment key={index}>{part}</Fragment>
        ) : (
          <code key={index}>{part.code}</code>
        ),
      )}
    </>
  );
}

export function FormErrorsPatternContent() {
  const copy = pickCopy(useDocsLocale(), patternsCopy).formErrors;
  const toast = useToast();
  const [email, setEmail] = useState("ada@");
  const [seats, setSeats] = useState<number | null>(2);
  const [role, setRole] = useState<string | null>("editor");
  const [submitted, setSubmitted] = useState(false);
  const [pending, setPending] = useState(false);
  const [saved, setSaved] = useState(false);
  const [serverError, setServerError] = useState(false);
  const [serverMessage, setServerMessage] = useState<string | null>(null);

  const emailMissing = !email.trim();
  const emailInvalid = Boolean(email.trim()) && !emailPattern.test(email.trim());
  const seatsInvalid = seats == null || seats < 1 || seats > 10;
  const roleMissing = !role;
  const localInvalid =
    (submitted && (emailMissing || emailInvalid)) ||
    (submitted && seatsInvalid) ||
    (submitted && roleMissing);
  const emailError =
    serverMessage ??
    (submitted && emailMissing
      ? copy.form.emailMissing
      : submitted && emailInvalid
        ? copy.form.emailInvalid
        : undefined);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    setSaved(false);
    setServerMessage(null);
    if (emailMissing || emailInvalid || seatsInvalid || roleMissing) return;
    setPending(true);
    window.setTimeout(() => {
      setPending(false);
      if (serverError) {
        setServerMessage(copy.form.emailDuplicate);
        toast.add({
          title: copy.toasts.failedTitle,
          description: copy.toasts.failedDescription,
          type: "danger",
        });
        return;
      }
      setSaved(true);
      toast.add({
        title: copy.toasts.sentTitle,
        description: copy.toasts.sentDescription(email.trim()),
        type: "success",
      });
    }, 400);
  };

  const reset = () => {
    setEmail("ada@");
    setSeats(2);
    setRole("editor");
    setSubmitted(false);
    setPending(false);
    setSaved(false);
    setServerError(false);
    setServerMessage(null);
  };

  return (
    <>
      <Section title={copy.demoTitle} description={copy.demoDescription}>
        <Demo
          layout="column"
          code={copy.code}
          controls={
            <Control label={copy.controls.server}>
              <Switch
                label={copy.controls.simulateServerError}
                checked={serverError}
                onCheckedChange={(checked) => {
                  setServerError(checked);
                  setServerMessage(null);
                  setSaved(false);
                }}
              />
            </Control>
          }
        >
          <form className="docs-form-stack" noValidate onSubmit={handleSubmit}>
            {localInvalid ? (
              <Alert tone="warning" title={copy.alerts.fixErrorsTitle}>
                {copy.alerts.fixErrorsBody}
              </Alert>
            ) : serverMessage ? (
              <Alert tone="danger" title={copy.alerts.serverRejectedTitle} role="alert">
                {serverMessage}
              </Alert>
            ) : null}
            <Fieldset>
              <FieldsetLegend>{copy.form.legend}</FieldsetLegend>
              <Field name="email" invalid={Boolean(emailError)}>
                <FieldLabel required>{copy.form.emailLabel}</FieldLabel>
                <FieldControl
                  type="email"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    setSaved(false);
                    setServerMessage(null);
                  }}
                  required
                />
                <FieldDescription>{copy.form.emailDescription}</FieldDescription>
                <FieldError match={Boolean(emailError)}>{emailError}</FieldError>
              </Field>
              <NumberField
                label={copy.form.seatsLabel}
                required
                min={1}
                max={10}
                step={1}
                value={seats}
                onValueChange={(value) => {
                  setSeats(value);
                  setSaved(false);
                  setServerMessage(null);
                }}
                description={copy.form.seatsDescription}
                error={submitted && seatsInvalid ? copy.form.seatsError : undefined}
              />
              <Combobox
                label={copy.form.roleLabel}
                required
                options={copy.roleOptions}
                value={role}
                onValueChange={(value) => {
                  setRole(typeof value === "string" ? value : null);
                  setSaved(false);
                }}
                error={submitted && roleMissing ? copy.form.roleError : undefined}
                description={copy.form.roleDescription}
                placeholder={copy.form.rolePlaceholder}
              />
              <div className="docs-form-actions">
                <Button type="submit" loading={pending}>
                  {copy.form.submit}
                </Button>
                <Button variant="secondary" type="button" onClick={reset} disabled={pending}>
                  {copy.form.reset}
                </Button>
                <span className="docs-live" role="status" aria-live="polite">
                  {pending ? copy.status.sending : saved ? copy.status.sent : copy.status.idle}
                </span>
              </div>
            </Fieldset>
          </form>
        </Demo>
      </Section>

      <Section title={copy.statesTitle} description={copy.statesDescription}>
        <div className="docs-state-stack docs-state-stack--two">
          {copy.states.map((state) => (
            <div className="docs-state" key={state.label}>
              <span className="docs-state__label">{state.label}</span>
              <span className="docs-state__text">{state.text}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section title={copy.integrationTitle} description={copy.integrationDescription}>
        <div className="docs-code-stack">
          <CodeBlock code={copy.rhfCode} filename={copy.rhfFilename} />
          <CodeBlock code={copy.tanstackCode} filename={copy.tanstackFilename} />
        </div>
        <p className="docs-note">
          <RichLine parts={copy.integrationNote} />
        </p>
      </Section>

      <Section title={copy.rscTitle} description={copy.rscDescription}>
        <CodeBlock code={copy.rscCode} filename={copy.rscFilename} />
        <ul className="docs-note-list">
          {copy.rscNotes.map((note, index) => (
            <li key={index}>
              <RichLine parts={note} />
            </li>
          ))}
        </ul>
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
