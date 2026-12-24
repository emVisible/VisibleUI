import { useState } from "react";
import { createRoot } from "react-dom/client";
import { Alert } from "@visible-ui/react/alert";
import { CodeBlock } from "@visible-ui/react/code-block";
import { Button } from "@visible-ui/react/button";
import { Combobox } from "@visible-ui/react/combobox";
import { DataTable } from "@visible-ui/react/data-table";
import type { DataTableColumn } from "@visible-ui/react/data-table";
import {
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@visible-ui/react/drawer";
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
import { NavList, NavListGroup, NavListLink } from "@visible-ui/react/nav-list";
import { NumberField } from "@visible-ui/react/number-field";
import { VisibleUIProvider } from "@visible-ui/react/provider";
import { ScrollArea } from "@visible-ui/react/scroll-area";
import { ToastProvider, useToast } from "@visible-ui/react/toast";
import "@visible-ui/react/styles.css";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const CHANNELS = [
  { value: "email", label: "Email", description: "Digest to workspace owners" },
  { value: "slack", label: "Slack", description: "#workspace-alerts" },
  { value: "webhook", label: "Webhook", description: "HTTPS endpoint" },
];

interface MemberRow {
  id: string;
  name: string;
  seats: number;
}

const MEMBERS: MemberRow[] = [
  { id: "m-1", name: "Ada Lovelace", seats: 1 },
  { id: "m-2", name: "Grace Hopper", seats: 2 },
];

const MEMBER_COLUMNS: DataTableColumn<MemberRow>[] = [
  {
    id: "name",
    header: "Member",
    cell: (row) => row.name,
    value: (row) => row.name,
    sortable: true,
  },
  {
    id: "seats",
    header: "Seats",
    cell: (row) => row.seats,
    value: (row) => row.seats,
    numeric: true,
  },
];

function ConsumerPage() {
  const toast = useToast();
  const [workspace, setWorkspace] = useState("Ametrine");
  const [email, setEmail] = useState("ada@");
  const [seats, setSeats] = useState<number | null>(3);
  const [channel, setChannel] = useState<string | null>("email");
  const [submitted, setSubmitted] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [saved, setSaved] = useState(false);

  const workspaceMissing = submitted && !workspace.trim();
  const emailInvalid = submitted && !emailPattern.test(email.trim());

  return (
    <main style={{ maxWidth: 640, margin: "48px auto", padding: "0 24px", display: "grid", gap: 20 }}>
      <h1>VisibleUI consumer smoke</h1>
      <form
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          setSubmitted(true);
          if (workspaceMissing || emailInvalid || !channel) {
            setSaved(false);
            return;
          }
          setSaved(true);
          toast.add({
            title: "Settings saved",
            description: "Consumer fixture built from packed dist imports.",
            type: "success",
          });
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
          <NumberField
            label="Seats"
            description="Includes owners and pending invitations."
            min={1}
            max={20}
            value={seats}
            onValueChange={(value) => {
              setSeats(value);
              setSaved(false);
            }}
          />
          <Combobox
            label="Notification channel"
            required
            options={CHANNELS}
            value={channel}
            onValueChange={(value) => {
              setChannel(typeof value === "string" ? value : null);
              setSaved(false);
            }}
            error={submitted && !channel ? "Choose a channel." : undefined}
            placeholder="Choose a channel…"
          />
          <Field name="organization" disabled>
            <FieldLabel>Organization</FieldLabel>
            <FieldControl defaultValue="Ametrine" disabled />
            <FieldDescription>Disabled field: inherited from the workspace.</FieldDescription>
          </Field>
          <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
            <Button type="submit">Save settings</Button>
            <Drawer>
              <DrawerTrigger render={<Button variant="secondary" />}>Add member</DrawerTrigger>
              <DrawerContent placement="right" size="sm">
                <DrawerHeader>
                  <DrawerTitle>Add member</DrawerTitle>
                  <DrawerDescription>Drawer content from the packed package.</DrawerDescription>
                </DrawerHeader>
                <DrawerBody>Invite teammates and assign a role.</DrawerBody>
                <DrawerFooter>
                  <DrawerClose render={<Button variant="secondary" />}>Close</DrawerClose>
                </DrawerFooter>
              </DrawerContent>
            </Drawer>
          </div>
          <p role="status">{saved ? "Settings saved" : "Waiting to save"}</p>
        </Fieldset>
      </form>

      <DataTable
        label="Workspace members"
        columns={MEMBER_COLUMNS}
        rows={MEMBERS}
        rowKey={(row) => row.id}
        pageSizeOptions={[2]}
        selectable
      />

      {!dismissed && (
        <Alert tone="info" title="Provider copy" onDismiss={() => setDismissed(true)}>
          The dismiss button label comes from VisibleUIProvider messages.
        </Alert>
      )}
      <Link href="https://github.com/emVisible/VisibleUI" external>
        VisibleUI repository
      </Link>

      <CodeBlock code={'const ready = true;'} filename="consumer.ts" />

      <ScrollArea style={{ maxHeight: 140 }}>
        <NavList aria-label="Consumer navigation">
          <NavListGroup index="01" label="Contracts">
            <NavListLink href="#button">Button</NavListLink>
            <NavListLink href="#scroll-area" current>
              ScrollArea
            </NavListLink>
          </NavListGroup>
        </NavList>
      </ScrollArea>
    </main>
  );
}

createRoot(document.getElementById("root")!).render(
  <VisibleUIProvider
    messages={{
      alertDismiss: "关闭",
      dialogClose: "关闭对话框",
      linkExternalHint: "（在新标签页打开）",
      numberFieldDecrement: "减少",
      numberFieldIncrement: "增加",
      comboboxClear: "清除",
      comboboxToggle: "展开选项",
      comboboxRemove: "移除",
      toastDismiss: "关闭通知",
      toastRegion: "通知",
    }}
  >
    <ToastProvider>
      <ConsumerPage />
    </ToastProvider>
  </VisibleUIProvider>,
);
