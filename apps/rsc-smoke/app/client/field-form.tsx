"use client";

import { useState } from "react";
import { Alert } from "@visible-ui/react/alert";
import { Button } from "@visible-ui/react/button";
import { Combobox } from "@visible-ui/react/combobox";
import {
  Field,
  FieldControl,
  FieldDescription,
  FieldError,
  FieldLabel,
  Fieldset,
  FieldsetLegend,
} from "@visible-ui/react/field";
import { Link } from "@visible-ui/react/link";
import { NumberField } from "@visible-ui/react/number-field";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const CHANNELS = [
  { value: "email", label: "Email" },
  { value: "slack", label: "Slack" },
];

export function FieldForm() {
  const [email, setEmail] = useState("ada@");
  const [seats, setSeats] = useState<number | null>(3);
  const [channel, setChannel] = useState<string | null>("email");
  const [submitted, setSubmitted] = useState(false);
  const [saved, setSaved] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const invalid = submitted && !emailPattern.test(email.trim());

  return (
    <div style={{ display: "grid", gap: 16 }}>
      <form
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          setSubmitted(true);
          setSaved(!invalid && Boolean(channel));
        }}
      >
        <Fieldset>
          <FieldsetLegend>Account email</FieldsetLegend>
          <Field name="email" invalid={invalid} touched={invalid}>
            <FieldLabel required>Email</FieldLabel>
            <FieldControl
              type="email"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                setSaved(false);
              }}
              required
            />
            <FieldDescription>Used for deployment and billing notifications.</FieldDescription>
            <FieldError match={invalid}>Enter a valid email address.</FieldError>
          </Field>
          <NumberField
            label="Seats"
            min={1}
            max={20}
            value={seats}
            onValueChange={(value) => {
              setSeats(value);
              setSaved(false);
            }}
          />
          <Combobox
            label="Channel"
            required
            options={CHANNELS}
            value={channel}
            onValueChange={(value) => {
              setChannel(typeof value === "string" ? value : null);
              setSaved(false);
            }}
            error={submitted && !channel ? "Choose a channel." : undefined}
          />
          <Field name="organization" disabled>
            <FieldLabel>Organization</FieldLabel>
            <FieldControl defaultValue="Ametrine" disabled />
            <FieldDescription>Disabled field: inherited from the workspace.</FieldDescription>
          </Field>
          <Button type="submit">Save settings</Button>
          <p role="status">{saved ? "Settings saved" : "Waiting to save"}</p>
        </Fieldset>
      </form>

      {!dismissed && (
        <Alert tone="info" title="Provider copy" onDismiss={() => setDismissed(true)}>
          The dismiss button and external link hint come from VisibleUIProvider messages.
        </Alert>
      )}
      <Link href="https://github.com/emVisible/VisibleUI" external>
        VisibleUI repository
      </Link>
    </div>
  );
}
