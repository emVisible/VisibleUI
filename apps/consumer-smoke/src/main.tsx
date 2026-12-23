import { useState } from "react";
import { createRoot } from "react-dom/client";
import { Alert } from "@visible-ui/react/alert";
import { Button } from "@visible-ui/react/button";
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
import { VisibleUIProvider } from "@visible-ui/react/provider";
import "@visible-ui/react/styles.css";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function ConsumerPage() {
  const [workspace, setWorkspace] = useState("Ametrine");
  const [email, setEmail] = useState("ada@");
  const [submitted, setSubmitted] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [saved, setSaved] = useState(false);

  const workspaceMissing = submitted && !workspace.trim();
  const emailInvalid = submitted && !emailPattern.test(email.trim());

  return (
    <main style={{ maxWidth: 520, margin: "48px auto", padding: "0 24px", display: "grid", gap: 20 }}>
      <h1>VisibleUI consumer smoke</h1>
      <form
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          setSubmitted(true);
          setSaved(!workspaceMissing && !emailInvalid);
        }}
      >
        <Fieldset>
          <FieldsetLegend>Account settings</FieldsetLegend>
          <Field name="workspace" invalid={workspaceMissing} touched={workspaceMissing}>
            <FieldLabel required>Workspace name</FieldLabel>
            <FieldControl
              value={workspace}
              onChange={(event) => {
                setWorkspace(event.target.value);
                setSaved(false);
              }}
              required
            />
            <FieldDescription>Shown in the sidebar and invitation emails.</FieldDescription>
            <FieldError match={workspaceMissing}>Workspace name is required.</FieldError>
          </Field>
          <Field name="email" invalid={emailInvalid} touched={emailInvalid}>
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
            <FieldDescription>Deployment and billing notifications go here.</FieldDescription>
            <FieldError match={emailInvalid}>Enter a valid email address.</FieldError>
          </Field>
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
          The dismiss button label comes from VisibleUIProvider messages.
        </Alert>
      )}
      <Link href="https://github.com/emVisible/VisibleUI" external>
        VisibleUI repository
      </Link>
    </main>
  );
}

createRoot(document.getElementById("root")!).render(
  <VisibleUIProvider
    messages={{
      alertDismiss: "关闭",
      dialogClose: "关闭对话框",
      linkExternalHint: "（在新标签页打开）",
    }}
  >
    <ConsumerPage />
  </VisibleUIProvider>,
);
