const en = {
  metaTitle: "Patterns",
  metaDescription:
    "Eight real task pages show how to compose complete interaction and state loops with VisibleUI.",
  eyebrow: "PATTERNS",
  title: "Patterns",
  lead: "Eight real task pages show how to compose complete interaction and state loops with VisibleUI.",
  tabsLabel: "Pattern examples",
  tabs: {
    settings: "Settings",
    formErrors: "Form errors & submit",
    confirmUndo: "Confirm & undo",
    tableToolbar: "Table toolbar & filters",
    auth: "Sign in & security",
    tableCrud: "Table CRUD",
    themeSwitch: "Theme switch",
    tanstackGrid: "TanStack grid",
  },
  workspace: {
    roleLabels: {
      owner: "Owner",
      admin: "Admin",
      editor: "Editor",
      viewer: "Viewer",
    },
    statusLabels: {
      active: "Active",
      invited: "Invited",
      suspended: "Suspended",
    },
    peopleRoleLabels: {
      owner: "Owner",
      admin: "Admin",
      editor: "Editor",
      viewer: "Viewer",
    },
    channelOptions: [
      { value: "email", label: "Email", description: "Send to all workspace admins" },
      { value: "slack", label: "Slack", description: "#workspace-alerts channel" },
      { value: "webhook", label: "Webhook", description: "POST to the configured HTTPS endpoint" },
      { value: "sms", label: "SMS", description: "Critical incidents only (opt-in)" },
    ],
  },
  settings: {
    demoTitle: "Live demo",
    demoDescription:
      "A complete workspace settings page: form validation → pending → save success or server error; the members table supports search, filters, sorting, pagination, selection, an add-member drawer and confirmed removal with undo.",
    simGroupLabel: "Demo state controls",
    simTitle: "Demo states",
    serverErrorLabel: "Server error",
    directoryErrorLabel: "Directory error",
    tableLoadingLabel: "Members table loading",
    tableErrorLabel: "Members table error",
    densityAriaLabel: "Members table density",
    densityComfortable: "Comfortable",
    densityCompact: "Compact",
    alerts: {
      saveFailedTitle: "Save failed",
      fixErrorsTitle: "Fix the errors in the form",
      fixErrorsBody:
        "Check the highlighted fields before saving; error messages are also announced to screen readers.",
    },
    form: {
      profileLegend: "Workspace profile",
      notificationsLegend: "Notifications & approvals",
      workspaceNameLabel: "Workspace name",
      workspaceNameDescription: "Shown in the sidebar and invitation emails.",
      workspaceNameRequired: "Workspace name is required.",
      workspaceNameTaken: (name: string) => `The name “${name}” is already used by another workspace.`,
      workspaceSlugLabel: "Workspace slug",
      workspaceSlugDescription: "Cannot be changed after creation.",
      seatsLabel: "Seats",
      seatsDescription: "Includes the owner and pending invitations.",
      seatsError: "Seats must be between 1 and 20.",
      retentionLabel: "Data retention (days)",
      retentionDescription: "Retention over 90 days requires a separate request.",
      retentionError: "Retention must be between 7 and 90 days.",
      approverLabel: "Approver",
      approverDescription: "Searches directory members asynchronously for deployment approvals.",
      approverPlaceholder: "Search members…",
      approverError: "Select an approver.",
      approverLoadError: "Directory service is unavailable. Try again later.",
      channelsLabel: "Notification channels",
      channelsDescription:
        "Notifies the channels selected here when saving succeeds or fails.",
      channelsPlaceholder: "Add channels…",
      channelsError: "Select at least one notification channel.",
      weeklyDigest: "Weekly digest",
      securityAlerts: "Security alerts",
      save: "Save settings",
      reset: "Reset",
    },
    saveState: {
      saving: "Saving…",
      saved: "Saved",
      failed: "Save failed",
      idle: "Waiting to save",
    },
    membersHeading: "Members",
    membersDescription:
      "Search, filter, sort and paginate seats; add members in the right-hand drawer and undo removals from a confirmation dialog.",
    memberColumns: {
      name: "Members",
      role: "Role",
      status: "Status",
      lastActive: "Last active",
    },
    filters: {
      roleLabel: "Role",
      roleAll: "All roles",
      statusLabel: "Status",
      statusAll: "All statuses",
    },
    table: {
      label: "Workspace members",
      searchPlaceholder: "Search member name or email…",
      searchLabel: "Search members",
      clearSearchLabel: "Clear search",
      selectAllLabel: "Select all members on this page",
      selectRowLabel: (name: string) => `Select ${name}`,
      loadingLabel: "Loading members…",
      error: "Couldn't load the members list. Try again.",
      retryLabel: "Retry",
      emptyMessage: "No matching members",
      clearFiltersLabel: "Clear filters",
      previousPageLabel: "Previous page",
      nextPageLabel: "Next page",
      pageSizeLabel: "Per page",
      selectedCount: (count: number) => `${count} selected`,
      removeSelected: "Remove selected",
      addMember: "Add member",
    },
    drawer: {
      closeLabel: "Close add member",
      title: "Add member",
      description: "Sends an invitation link; a seat is used once accepted.",
      nameLabel: "Name",
      nameError: "Enter the member's name.",
      emailLabel: "Email",
      emailPlaceholder: "name@company.com",
      emailDescription: "The invitation link is sent to this address.",
      emailMissing: "Enter an email address.",
      emailInvalid: "Enter a valid email address.",
      roleLabel: "Role",
      cancel: "Cancel",
      submit: "Send invite",
    },
    confirm: {
      title: (count: number) =>
        count === 1 ? "Remove 1 member?" : `Remove ${count} members?`,
      description:
        "Removed members lose workspace access immediately; you can undo from the notification.",
      cancel: "Cancel",
      confirmRemove: "Remove",
    },
    toasts: {
      saveFailedTitle: "Save failed",
      saveFailedDescription: "Server validation failed. Check the workspace name.",
      savedTitle: "Workspace settings saved",
      savedDescription: "Name, seats and notification preferences updated.",
      memberAddedTitle: "Member added",
      memberInvited: (email: string) => `Invitation sent to ${email}.`,
      removedTitle: (count: number) =>
        count === 1 ? "Removed 1 member" : `Removed ${count} members`,
      removedDescription: "They will lose workspace access immediately.",
      undo: "Undo",
      restoredTitle: "Member restored",
      restoredDescription: "Access restored.",
    },
    statesTitle: "States & spec",
    statesDescription:
      "Interaction and feedback states covered by this task page; reproduce them with the demo controls above.",
    states: [
      {
        label: "Save flow",
        text: "Waiting to save → Saving (button loading + aria-busy) → Saved toast; field errors show FieldError plus a summary Alert; server errors map back to the workspace name and show an error toast.",
      },
      {
        label: "Members table states",
        text: "Default (search / role and status filters / sort / pagination / selection), loading (role=status skeleton), error (role=alert + retry), empty result (clear filters button) and compact density.",
      },
      {
        label: "Drawer & confirmation",
        text: "Adding a member uses the right-hand Drawer (focus trap, Esc/backdrop close, scroll lock, focus return); removing selected rows opens a role=alertdialog confirmation with initial focus on Cancel.",
      },
      {
        label: "Undo & async directory",
        text: "After removal, a toast with Undo restores the member rows; approver search shows a loading row after 200ms, and directory errors show loadError without falsely reporting an empty result.",
      },
    ],
    contractTitle: "Contract & structure",
    contractDescription:
      "The whole page composes only public VisibleUI APIs, with no inline behavior patches or unexported internal primitives.",
    contractNotes: [
      {
        title: "Forms: ",
        body: "Field / Fieldset / NumberField / Combobox (single async + multi-select tags) / Switch / Button; validation, error association and pending states all come from the component contracts.",
      },
      {
        title: "Data: ",
        body: "DataTable (built on Table + TextField + Select + Checkbox + Skeleton); behavior columns and filter predicates are provided by the page, while DataTable keeps both uncontrolled pagination and controlled selection.",
      },
      {
        title: "Feedback & overlays: ",
        body: "Drawer (right-side panel), Dialog (role=alertdialog, size=sm, top-right close hidden), Toast (Provider at the app root, pages add toasts via useToast).",
      },
      {
        title: "Layout & styles: ",
        body: "The page uses only docs layout classes and component-owned classes (.vis-*); colors, spacing, type and radii all come from tokens with no new theme.",
      },
    ],
    a11yTitle: "Accessibility & keyboard",
    a11yItems: [
      'Form errors are announced via Field/FieldError aria-invalid, aria-describedby and role="alert"; FieldsetLegend names each group.',
      'The save button sets aria-busy and is disabled while loading; save status is announced politely in a role="status" region; server errors appear both in an Alert and on the field.',
      "Combobox supports type-to-filter, arrow-key highlight, Enter to select and Esc to close back to the input; multi-select tags are removed with Backspace, and loading/error rows are announced.",
      "The members table uses native table semantics; sortable headers carry aria-sort, and filters, search, pagination and row selection all have accessible names; select-all applies to the current page only.",
      'Removal confirmation is a role="alertdialog" with initial focus on Cancel; focus is trapped while the Drawer is open and returns to the Add member button on close; toasts announce via a live region and offer an undo action.',
    ],
    keys: [
      { keys: ["Tab"], action: "Move between the form, members table and action buttons" },
      {
        keys: ["Enter", "Space"],
        action: "Submit the form, toggle a Switch, open the member drawer or confirmation",
      },
      {
        keys: ["ArrowUp", "ArrowDown"],
        action: "Step NumberField values and move through Combobox options",
      },
      { keys: ["Esc"], action: "Close the Combobox, Drawer or confirmation dialog" },
    ],
    dos: [
      "Keep save success, failure and pending states in the same task context: button loading + inline form errors + a global Toast.",
      "Confirm before deleting or bulk-removing members, then offer an undo Toast; keep the server failure path.",
      "Async directory search keeps the selected option and reports loading/loadError without merging empty results and errors into the same message.",
    ],
    donts: [
      "Don't reimplement Dialog/Drawer/Toast behavior inside the page for a demo; use public components and state props.",
      "Don't hand member table filters or pagination to hidden uncontrolled state; selection, filter and sort changes should surface via callbacks or controlled props.",
      "Don't use a Toast instead of field errors in a form; fields that need fixing must be marked inline and associated with their error message.",
    ],
    performanceTitle: "Performance & boundaries",
    performanceNotes: [
      "No new third-party dependencies; DataTable sorts and filters client-side arrays, suitable for hundreds of rows on docs/settings pages. Above roughly 1000 rows or complex queries, prefer server-side filtering/pagination and pass only the current page.",
      "Simulated timers for saving, adding members and async search are cleared on unmount; Toast auto-dismiss and animation use CSS transitions only, with no JS animation library.",
      "For real deployments see the build gate for CSS/component size; with a real backend, replace the 420ms/260ms simulations with server actions or API requests while keeping the same loading/error/undo semantics.",
    ],
  },
  formErrors: {
    roleOptions: [
      { value: "admin", label: "Admin", description: "Manage members and billing" },
      { value: "editor", label: "Editor", description: "Edit workspace content" },
      { value: "viewer", label: "Viewer", description: "View and export" },
    ],
    code: `<form noValidate onSubmit={handleSubmit}>
  <Fieldset>
    <FieldsetLegend>Invite members</FieldsetLegend>
    <Field name="email" invalid={Boolean(errors.email)}>
      <FieldLabel required>Email</FieldLabel>
      <FieldControl type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
      <FieldError match={Boolean(errors.email)}>{errors.email}</FieldError>
    </Field>
    <NumberField label="Seats" min={1} max={10} value={seats} onValueChange={setSeats} error={errors.seats} />
    <Button type="submit" loading={pending}>Send invite</Button>
  </Fieldset>
</form>`,
    rhfCode: `import { Controller, useForm } from "react-hook-form";
import { Button, Field, FieldControl, FieldError, FieldLabel, NumberField } from "@visible-ui/react";

type InviteValues = { email: string; seats: number };

const { control, handleSubmit, formState, setError } = useForm<InviteValues>({
  defaultValues: { email: "", seats: 3 },
  mode: "onBlur",
});

const onSubmit = handleSubmit(async (values) => {
  const result = await inviteMember(values); // Server returns field errors
  if (!result.ok) setError("email", { message: result.message });
});

<form noValidate onSubmit={onSubmit}>
  <Field name="email" invalid={Boolean(formState.errors.email)}>
    <FieldLabel required>Email</FieldLabel>
    <Controller
      name="email"
      control={control}
      rules={{
        required: "Enter an email address",
        pattern: { value: /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/, message: "Enter a valid email address" },
      }}
      render={({ field }) => <FieldControl {...field} type="email" required />}
    />
    <FieldError match={Boolean(formState.errors.email)}>{formState.errors.email?.message}</FieldError>
  </Field>
  <Controller
    name="seats"
    control={control}
    rules={{ min: { value: 1, message: "At least 1 seat" }, max: { value: 10, message: "At most 10 seats" } }}
    render={({ field }) => (
      <NumberField
        label="Seats"
        ref={field.ref}
        min={1}
        max={10}
        value={field.value}
        onValueChange={(next) => field.onChange(next ?? 0)}
        onBlur={field.onBlur}
        error={formState.errors.seats?.message}
      />
    )}
  />
  <Button type="submit" loading={formState.isSubmitting}>Send invite</Button>
</form>`,
    tanstackCode: `import { useForm } from "@tanstack/react-form";
import { Button, Field, FieldError, FieldLabel, FieldControl } from "@visible-ui/react";

function InviteForm() {
  const form = useForm({
    defaultValues: { email: "" },
    onSubmit: async ({ value, formApi }) => {
      const result = await inviteMember(value);
      if (!result.ok) formApi.setFieldMeta("email", (meta) => ({ ...meta, errorMap: { onSubmit: result.message } }));
    },
  });

  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        void form.handleSubmit();
      }}
    >
      <form.Field
        name="email"
        validators={{
          onSubmit: ({ value }) => (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(value) ? "Enter a valid email address" : undefined),
        }}
      >
        {(field) => {
          const invalid = field.state.meta.isTouched && !field.state.meta.isValid;
          return (
            <Field name="email" invalid={invalid}>
              <FieldLabel required>Email</FieldLabel>
              <FieldControl
                type="email"
                value={field.state.value}
                onChange={(e) => field.handleChange(e.target.value)}
                onBlur={field.handleBlur}
                required
              />
              <FieldError match={invalid}>{field.state.meta.errors.join(", ")}</FieldError>
            </Field>
          );
        }}
      </form.Field>
      <form.Subscribe selector={(state) => state.isSubmitting}>
        {(isSubmitting) => (
          <Button type="submit" loading={isSubmitting}>Send invite</Button>
        )}
      </form.Subscribe>
    </form>
  );
}`,
    rscCode: `// app/invite/actions.ts (server)
"use server";
export async function inviteAction(prevState: InviteState, formData: FormData): Promise<InviteState> {
  const email = String(formData.get("email") ?? "");
  if (!email) return { fieldErrors: { email: "Enter an email address" } };
  await inviteMember({ email, seats: Number(formData.get("seats") ?? 3) });
  return { ok: true, fieldErrors: {} };
}

// app/invite/invite-form.tsx (client boundary)
"use client";
const [state, formAction, pending] = useActionState(inviteAction, initialState);
<Field name="email" invalid={Boolean(state.fieldErrors.email)}>
  <FieldLabel required>Email</FieldLabel>
  <FieldControl name="email" type="email" required aria-invalid={Boolean(state.fieldErrors.email)} />
  <FieldError match={Boolean(state.fieldErrors.email)}>{state.fieldErrors.email}</FieldError>
</Field>
<Button type="submit" loading={pending}>Send invite</Button>`,
    demoTitle: "Live demo",
    demoDescription:
      "Try clearing the email, entering an invalid format, setting seats outside 1–10, clearing the role, or turning on the server error and submitting.",
    controls: {
      server: "Server",
      simulateServerError: "Simulate server error",
    },
    alerts: {
      fixErrorsTitle: "Fix the errors in the form",
      fixErrorsBody:
        "Errors are marked below the matching fields and linked via aria-describedby.",
      serverRejectedTitle: "The server rejected the request",
    },
    form: {
      legend: "Invite members",
      emailLabel: "Email",
      emailDescription: "The invitation link is sent to this email.",
      emailMissing: "Enter an email address.",
      emailInvalid: "Enter a valid email address.",
      emailDuplicate:
        "This email has already been invited. Use a different email or check pending invitations.",
      seatsLabel: "Seats",
      seatsDescription: "Up to 10 seats per invitation.",
      seatsError: "Seats must be between 1 and 10.",
      roleLabel: "Role",
      roleDescription: "Determines the member's permissions after joining.",
      rolePlaceholder: "Select a role…",
      roleError: "Select a role.",
      submit: "Send invite",
      reset: "Reset",
    },
    status: {
      sending: "Sending…",
      sent: "Invitation sent",
      idle: "Waiting to submit",
    },
    toasts: {
      failedTitle: "Invitation failed to send",
      failedDescription: "The server rejected a duplicate invitation.",
      sentTitle: "Invitation sent",
      sentDescription: (email: string) =>
        `${email} will receive an invitation to join the workspace.`,
    },
    statesTitle: "States & spec",
    statesDescription:
      "Five key states for form errors; the same error message always appears near its field.",
    states: [
      {
        label: "Initial / loading / success",
        text: "No errors initially; submitting sets the button to loading and blocks duplicate submits; on success the button recovers, status text updates and a Toast confirms completion.",
      },
      {
        label: "Field validation errors",
        text: "FieldName + FieldError (role=alert) + aria-invalid/aria-describedby; the error text also appears in the summary Alert at the top.",
      },
      {
        label: "Server error",
        text: "The server maps the error back to a specific field (such as a duplicate email); user input is preserved, the form is not reset, and a page-level Alert repeats the explanation.",
      },
      {
        label: "Disabled & read-only",
        text: "Disabled fields use disabled/Fieldset disabled and keep descriptions without the required asterisk; read-only values use readOnly or a disabled presentation.",
      },
    ],
    integrationTitle: "React Hook Form and TanStack Form integration",
    integrationDescription:
      "Form state still lives in the app or form library; VisibleUI only provides field semantics, error/description association and controlled inputs. The examples below wire both libraries through the same API and are verified in packages/react/test/forms.test.tsx.",
    rhfFilename: "React Hook Form",
    tanstackFilename: "TanStack Form",
    integrationNote: [
      "Controller / ",
      { code: "form.Field" },
      " wires ",
      { code: "value" },
      ", ",
      { code: "onChange" },
      " and ",
      { code: "onBlur" },
      " into NumberField/Combobox; Field's ",
      { code: "invalid" },
      " and ",
      { code: "FieldError match" },
      " share the same error boolean so there is no second display state.",
    ],
    rscTitle: "Server errors and RSC actions",
    rscDescription:
      "React 19 Server Actions work with native form submissions; showing field errors returned by an action needs a small client boundary.",
    rscFilename: "RSC action + FieldError",
    rscNotes: [
      [
        "The Server Action returns a serializable ",
        { code: "{ ok, fieldErrors }" },
        ", and the client boundary receives it with ",
        { code: "useActionState" },
        " and maps it to Field invalid / FieldError.",
      ],
      [
        "Use ",
        { code: "useActionState" },
        "'s ",
        { code: "isPending" },
        " or ",
        { code: "useFormStatus" },
        "'s pending as the Button loading prop; don't disable the whole form, or users can't fix errors.",
      ],
      [
        "Keep name/id aligned between native constraints and error messages; for instant validation you can still use RHF / TanStack Form inside the client boundary, then call the Server Action.",
      ],
      [
        "Server Action files import the data layer on the server only; client components receive only the action function and serializable state—never pass server credentials or functions into client components.",
      ],
    ],
    a11yTitle: "Accessibility & keyboard",
    a11yItems: [
      "Every field has a visible label; FieldLabel required renders an aria-hidden asterisk while the control sets required.",
      'Errors and descriptions automatically enter aria-describedby via FieldError/FieldDescription; after submit aria-invalid becomes true and the error container defaults to role="alert".',
      "The summary Alert and field errors are both in the DOM, but the summary does not steal focus; whether focus stays on the submit button or moves to the first invalid field is up to the app, and the example preserves user input.",
      "Combobox and NumberField keep their own keyboard behavior: arrow keys move/step, Esc closes, Tab leaves the field.",
    ],
    keys: [
      { keys: ["Tab"], action: "Move between fields and action buttons" },
      { keys: ["Enter"], action: "Submit the form from the submit button" },
      { keys: ["Space"], action: "Toggle a Switch control" },
      { keys: ["Esc"], action: "Close an open Combobox popup" },
    ],
    dos: [
      "Route client validation rules and server errors through the same field error display path so users always see the next step beside the field.",
      "Keep entered values on server errors; only reset or close the form after a successful submit.",
      "Give the submit button a loading state during pending and block duplicate submits; still mark errors at field level.",
    ],
    donts: [
      "Don't just show a Toast saying submit failed; users won't know which field needs fixing.",
      "Don't hand-write aria-describedby and id wiring for each field; leave it to Field/FieldError.",
      "Don't hide description text in the error state; replace the description when the error appears and restore it once fixed.",
    ],
  },
  confirmUndo: {
    tokenLabels: {
      deploy: "Production deploy token",
      ci: "CI read-only token",
      backup: "Backup export token",
    },
    code: `<Dialog open={Boolean(target)} onOpenChange={(open) => !open && setTarget(null)}>
  <DialogContent role="alertdialog" size="sm" showClose={false}>
    <DialogHeader>
      <DialogTitle>Revoke “{target?.label}”?</DialogTitle>
      <DialogDescription>This token stops working immediately and CI jobs using it will fail.</DialogDescription>
    </DialogHeader>
    <DialogFooter>
      <Button variant="secondary" autoFocus onClick={cancel}>Cancel</Button>
      <Button variant="danger" loading={pending} onClick={confirm}>Revoke</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>

// After confirming: remove the row + show a toast with an undo action
toast.add({
  title: "Revoked " + token.label,
  type: "danger",
  timeout: 0,
  actionProps: { children: "Undo", onClick: restore },
});`,
    demoTitle: "Live demo",
    demoDescription:
      "Revoke a token to see the confirm and undo flow; once all tokens are revoked, restore the demo data in one click.",
    statusLine: (revoked: number, restored: number, remaining: number) =>
      `Revoked ${revoked} · Restored ${restored} · ${remaining} tokens left`,
    emptyMessage: "All API tokens have been revoked.",
    restoreAll: "Restore all tokens",
    listLabel: "API token list",
    lastUsedPrefix: "Last used: ",
    revoke: "Revoke",
    dialog: {
      title: (label: string) => `Revoke “${label}”?`,
      description:
        "This token stops working immediately and CI jobs using it will fail. You can still undo from the notification.",
      cancel: "Cancel",
      confirm: "Revoke",
    },
    toasts: {
      revokedTitle: (label: string) => `Revoked ${label}`,
      revokedDescription: "The token is invalid immediately and jobs using it will fail.",
      undo: "Undo",
      restoredTitle: (label: string) => `Restored ${label}`,
      restoredDescription: "The token is active again.",
      restoredAllTitle: "All tokens restored",
      restoredAllDescription: "The demo list is back to its initial state.",
    },
    statesTitle: "States & spec",
    statesDescription: "Complete states for confirmation, pending and undo.",
    states: [
      {
        label: "Open confirmation",
        text: "role=alertdialog with aria-modal; title and description are linked via DialogTitle/DialogDescription; initial focus is on Cancel.",
      },
      {
        label: "Cancel / Esc",
        text: "Nothing is deleted; closing the dialog returns focus to the triggering Revoke button (handled by Base UI focus management).",
      },
      {
        label: "Confirm pending",
        text: "The confirm button enters loading and blocks duplicate submits and closing; when done the row leaves the list immediately and focus moves to the token list region.",
      },
      {
        label: "Undo after removal",
        text: "The Toast carries an Undo action; clicking it restores the row in place and announces success; the empty list offers Restore all tokens.",
      },
    ],
    contractTitle: "Contract & structure",
    contractDescription:
      "Uses only the public capabilities of the existing Dialog and Toast—no new confirmation API.",
    contractCode: `// Reuse Dialog for confirmations and express destructive semantics with role="alertdialog"
<DialogContent role="alertdialog" size="sm" showClose={false}>
  <DialogHeader>…</DialogHeader>
  <DialogFooter>
    <Button variant="secondary" autoFocus>Cancel</Button>
    <Button variant="danger" loading={pending}>Revoke</Button>
  </DialogFooter>
</DialogContent>

// After execution: the Toast action handles undo
toast.add({ title: "Revoked", type: "danger", timeout: 0,
  actionProps: { children: "Undo", onClick: restore } });`,
    contractFilename: "Dialog (alertdialog) + Toast action",
    contractNote: [
      "The confirm button uses Button ",
      { code: 'variant="danger"' },
      " with ",
      { code: "loading" },
      "; the cancel button gets ",
      { code: "autoFocus" },
      " so focus starts on the safe option. The Toast undo action is a real focusable button and announces both removal and restore through a live region.",
    ],
    a11yTitle: "Accessibility & keyboard",
    a11yItems: [
      'role="alertdialog" pairs with aria-modal="true" and linked title/description; once open, focus moves into the dialog and is trapped between cancel and confirm.',
      "Initial focus sits on Cancel rather than the dangerous action to reduce mistakes; neither Esc nor Cancel changes any data.",
      "The confirm button is disabled with aria-busy while loading to prevent duplicate submits; focus returns to the trigger after closing, and to the token list region after a row is removed.",
      'The Toast announces inside a role="region" live region and its undo action is reachable by Tab; danger tone is conveyed with a left bar and icon, not color alone.',
    ],
    keys: [
      { keys: ["Tab", "Shift+Tab"], action: "Move between the confirmation dialog buttons" },
      { keys: ["Enter", "Space"], action: "Activate Cancel or Revoke" },
      { keys: ["Esc"], action: "Close the confirmation dialog without deleting" },
      { keys: ["F6"], action: "Enter the Toast viewport and focus the undo action" },
    ],
    dos: [
      'Name the object and action in the confirmation title ("Revoke “Production deploy token”?"), and spell out consequences and reversibility in the description.',
      "Use the danger variant for destructive actions with initial focus on Cancel; after confirming, give a clear result and an undo entry.",
      "For bulk or long-running deletions, show loading on the confirm button and keep the dialog open until it finishes.",
    ],
    donts: [
      "Don't express deletion confirmation with a plain Dialog lacking alertdialog semantics, and don't put default focus on the dangerous button.",
      "Don't let confirmed items vanish silently; preserve list state and offer undo or an explicit irreversible note.",
      "Don't let the undo Toast disappear in a few seconds before users can react—use timeout 0 or a generous duration, and provide a persistent restore entry.",
    ],
  },
  tableToolbar: {
    columns: {
      name: "Members",
      role: "Role",
      status: "Status",
      seats: "Seats",
      lastActive: "Last active",
    },
    filters: {
      roleLabel: "Role",
      roleAll: "All roles",
      statusLabel: "Status",
      statusAll: "All statuses",
    },
    code: `<DataTable
  label="Workspace members"
  columns={columns}
  rows={rows}
  rowKey={(row) => row.id}
  searchable
  filters={filters}
  pageSizeOptions={[3, 5]}
  defaultPageSize={3}
  selectable
  selectedKeys={selected}
  onSelectionChange={setSelected}
  loading={loading}
  error={error}
  onRetry={retry}
  emptyMessage="No matching members"
  clearFiltersLabel="Clear filters"
  density={density}
  actions={<Button size="sm">Add member</Button>}
/>`,
    demoTitle: "Live demo",
    demoDescription:
      "Type a nonexistent member name to trigger the empty result and clear filters; toggle loading/error/density; select members to run bulk actions on the right side of the toolbar.",
    controls: {
      tableState: "Table state",
      loading: "Loading",
      error: "Error",
      loadError: "Load error",
      density: "Density",
      densityAriaLabel: "Table density",
      densityComfortable: "Comfortable",
      densityCompact: "Compact",
    },
    table: {
      label: "Workspace members",
      searchPlaceholder: "Search name or email…",
      searchLabel: "Search members",
      clearSearchLabel: "Clear search",
      selectAllLabel: "Select all members on this page",
      selectRowLabel: (name: string) => `Select ${name}`,
      loadingLabel: "Loading members…",
      error: "Couldn't load the members list. Try again.",
      retryLabel: "Retry",
      emptyMessage: "No matching members",
      clearFiltersLabel: "Clear filters",
      previousPageLabel: "Previous page",
      nextPageLabel: "Next page",
      pageSizeLabel: "Per page",
      selectedCount: (count: number) => `${count} selected`,
      clearSelection: "Clear selection",
      refreshSelection: "Refresh selection",
    },
    statesTitle: "States & spec",
    statesDescription:
      "The toolbar always keeps context and state blocks occupy the table area, avoiding layout jumps and unusable filters.",
    states: [
      {
        label: "Toolbar",
        text: "Search field + multiple Select filters on the left; the actions slot holds bulk actions or an add button on the right; keeps bottom alignment when wrapping.",
      },
      {
        label: "Empty result",
        text: "With search or filters, shows an empty-state message and a Clear filters button that returns to page one and restores all rows; without filters, still shows the empty-state message.",
      },
      {
        label: "Loading & error",
        text: "Loading uses Skeleton (role=status + aria-live); errors use role=alert with a retry button; the root container mirrors aria-busy.",
      },
      {
        label: "Sort / paginate / select",
        text: "Header buttons toggle ascending/descending and set aria-sort; the footer shows range and total, previous/next pages and page size; the header checkbox selects only the current page and supports indeterminate state.",
      },
    ],
    contractTitle: "Contract & structure",
    contractDescription:
      "DataTable is a composition layer rather than a new table primitive; the base Table semantics and API stay unchanged.",
    contractNotes: [
      {
        title: "Composition: ",
        body: "Table / TableHeader / TableBody / TableRow / TableHead / TableCell + TextField (search) + Select (filters and page size) + Checkbox (selection) + Skeleton (loading) + Button (pagination/retry/clear).",
      },
      {
        title: "Hooks & styles: ",
        body: "Root .vis-data-table + data-density; toolbar .vis-data-table__toolbar; state .vis-data-table__state; footer .vis-data-table__footer. All spacing and colors come from --vis-data-table-* and global tokens.",
      },
      {
        title: "State ownership: ",
        body: "Search, filters, sorting and pagination can be managed internally by DataTable, selection supports controlled selectedKeys, and async data is passed by the caller via loading/error/onRetry with no coupling to a data-fetching library.",
      },
      {
        title: "Out of core: ",
        body: "Virtual scrolling, column resizing, persisted column visibility, grouping/aggregation and CSV export stay in standalone Scene/Pattern work; no new third-party data component dependency.",
      },
    ],
    a11yTitle: "Accessibility & keyboard",
    a11yItems: [
      "The table region has an accessible name (label) and the scroll container is focusable for horizontal keyboard scrolling; the table keeps native column/row/cell semantics.",
      "The search field has an aria-label; filters and page size use Select's combobox keyboard behavior; empty and error states have clear readable text and action buttons.",
      "Sortable headers are buttons inside th, and the sorted column carries aria-sort; row selection uses real checkboxes with the row name; select-all applies to the current page only.",
      "Pagination buttons are disabled on the first/last page; the footer range text and current/total pages are readable by screen readers; loading and error states announce via role=status / role=alert respectively.",
    ],
    keys: [
      { keys: ["Tab"], action: "Move through search, filters, header sorting, row checkboxes and pagination" },
      { keys: ["Enter", "Space"], action: "Trigger header sorting, row selection or pagination" },
      { keys: ["ArrowDown", "Escape"], action: "Move within a filter Select / close its popup" },
      { keys: ["Tab"], action: "Move between toolbar actions and the table" },
    ],
    dos: [
      "Toolbar filters and table filters share the same data source; an empty result offers clear filters instead of making users clear each one manually.",
      "Loading and error states still show the toolbar so users can change filters or retry directly.",
      "Put the selection count next to toolbar actions, and keep confirmation and undo before destructive bulk actions.",
    ],
    donts: [
      "Don't stack multiple interactive sort/filter/menu controls in column headers without keyboard-accessible names.",
      "Don't filter rows with uncontrolled DOM manipulation; keep a single data source through columns[].value and filters[].predicate.",
      "Don't add virtual scrolling and complex state caching under 1000 rows; for real large-data cases evaluate TanStack Virtual separately and record the benefit.",
    ],
    performanceTitle: "Performance & boundaries",
    performanceNotes: [
      [
        "Client-side filter/sort/pagination is computed with useMemo on each state change; enough for 8 to hundreds of rows, with no extra network layer on docs and settings pages.",
      ],
      [
        "Above roughly 1000 rows or when server-side search/pagination is needed, use ",
        { code: "loading" },
        ", external rows and controlled ",
        { code: "selectedKeys" },
        " with the server returning the current page; virtual scrolling stays out of core—when needed, reuse a mature headless solution and record bundle size/license.",
      ],
      [
        "No JS animation library or runtime style injection; filter and pagination controls use the component library CSS and tokens.",
      ],
    ],
  },
};

const zh: typeof en = {
  metaTitle: "模式",
  metaDescription: "八个真实任务页，展示如何用 VisibleUI 组合出完整的交互与状态闭环。",
  eyebrow: "PATTERNS",
  title: "模式",
  lead: "八个真实任务页，展示如何用 VisibleUI 组合出完整的交互与状态闭环。",
  tabsLabel: "模式示例",
  tabs: {
    settings: "设置页",
    formErrors: "表单错误与提交",
    confirmUndo: "确认与撤销",
    tableToolbar: "表格工具栏与筛选",
    auth: "登录与安全",
    tableCrud: "表格 CRUD",
    themeSwitch: "主题切换",
    tanstackGrid: "TanStack 网格",
  },
  workspace: {
    roleLabels: {
      owner: "所有者",
      admin: "管理员",
      editor: "编辑",
      viewer: "只读",
    },
    statusLabels: {
      active: "已启用",
      invited: "待接受",
      suspended: "已停用",
    },
    peopleRoleLabels: {
      owner: "Owner",
      admin: "Admin",
      editor: "Editor",
      viewer: "Viewer",
    },
    channelOptions: [
      { value: "email", label: "邮件", description: "发送到工作区所有管理员" },
      { value: "slack", label: "Slack", description: "#workspace-alerts 频道" },
      { value: "webhook", label: "Webhook", description: "POST 到已配置的 HTTPS 端点" },
      { value: "sms", label: "短信", description: "仅用于严重事故（需开启）" },
    ],
  },
  settings: {
    demoTitle: "实时示例",
    demoDescription:
      "完整工作区设置：表单校验 → pending → 保存成功/服务端错误；成员表支持搜索、筛选、排序、分页、选择、添加抽屉与确认移除撤销。",
    simGroupLabel: "演示状态控制",
    simTitle: "演示状态",
    serverErrorLabel: "服务端错误",
    directoryErrorLabel: "目录错误",
    tableLoadingLabel: "成员表加载中",
    tableErrorLabel: "成员表错误",
    densityAriaLabel: "成员表密度",
    densityComfortable: "舒适密度",
    densityCompact: "紧凑密度",
    alerts: {
      saveFailedTitle: "保存失败",
      fixErrorsTitle: "请修正表单中的错误",
      fixErrorsBody: "检查标红的字段后再保存；错误消息会同时被读屏播报。",
    },
    form: {
      profileLegend: "工作区资料",
      notificationsLegend: "通知与审批",
      workspaceNameLabel: "工作区名称",
      workspaceNameDescription: "显示在侧边栏与邀请邮件中。",
      workspaceNameRequired: "工作区名称为必填项。",
      workspaceNameTaken: (name: string) => `名称「${name}」已被其他工作区使用。`,
      workspaceSlugLabel: "工作区标识",
      workspaceSlugDescription: "创建后不可修改。",
      seatsLabel: "席位数",
      seatsDescription: "包含所有者与待接受邀请。",
      seatsError: "席位数必须在 1–20 之间。",
      retentionLabel: "数据保留（天）",
      retentionDescription: "超过 90 天需单独申请。",
      retentionError: "保留天数必须在 7–90 之间。",
      approverLabel: "审批人",
      approverDescription: "异步搜索目录成员，用于审批部署申请。",
      approverPlaceholder: "搜索成员…",
      approverError: "请选择一名审批人。",
      approverLoadError: "目录服务暂不可用，请稍后重试。",
      channelsLabel: "通知渠道",
      channelsDescription: "保存成功或失败时通知这里选择的渠道。",
      channelsPlaceholder: "添加渠道…",
      channelsError: "至少选择一个通知渠道。",
      weeklyDigest: "每周摘要",
      securityAlerts: "安全告警",
      save: "保存设置",
      reset: "重置",
    },
    saveState: {
      saving: "正在保存…",
      saved: "已保存",
      failed: "保存失败",
      idle: "等待保存",
    },
    membersHeading: "成员",
    membersDescription:
      "搜索、筛选、排序与分页管理席位；添加成员使用右侧 Drawer，移除前进入确认对话框并可撤销。",
    memberColumns: {
      name: "成员",
      role: "角色",
      status: "状态",
      lastActive: "最近活跃",
    },
    filters: {
      roleLabel: "角色",
      roleAll: "全部角色",
      statusLabel: "状态",
      statusAll: "全部状态",
    },
    table: {
      label: "工作区成员",
      searchPlaceholder: "搜索成员姓名或邮箱…",
      searchLabel: "搜索成员",
      clearSearchLabel: "清空搜索",
      selectAllLabel: "选择当前页全部成员",
      selectRowLabel: (name: string) => `选择 ${name}`,
      loadingLabel: "正在加载成员…",
      error: "无法加载成员列表，请重试。",
      retryLabel: "重试",
      emptyMessage: "没有匹配的成员",
      clearFiltersLabel: "清除筛选",
      previousPageLabel: "上一页",
      nextPageLabel: "下一页",
      pageSizeLabel: "每页",
      selectedCount: (count: number) => `已选 ${count}`,
      removeSelected: "移除所选",
      addMember: "添加成员",
    },
    drawer: {
      closeLabel: "关闭添加成员",
      title: "添加成员",
      description: "发送邀请链接；对方接受后占用一个席位。",
      nameLabel: "姓名",
      nameError: "请输入成员姓名。",
      emailLabel: "邮箱",
      emailPlaceholder: "name@company.com",
      emailDescription: "邀请链接发送到这个地址。",
      emailMissing: "请输入邮箱。",
      emailInvalid: "请输入有效的邮箱地址。",
      roleLabel: "角色",
      cancel: "取消",
      submit: "发送邀请",
    },
    confirm: {
      title: (count: number) => `移除 ${count} 名成员？`,
      description: "移除后对方将立即失去工作区访问权限；确认后可在提示中撤销。",
      cancel: "取消",
      confirmRemove: "确认移除",
    },
    toasts: {
      saveFailedTitle: "保存失败",
      saveFailedDescription: "服务端校验未通过，请检查工作区名称。",
      savedTitle: "工作区设置已保存",
      savedDescription: "名称、席位与通知偏好已更新。",
      memberAddedTitle: "已添加成员",
      memberInvited: (email: string) => `已向 ${email} 发送邀请。`,
      removedTitle: (count: number) => `已移除 ${count} 名成员`,
      removedDescription: "对方将立即失去工作区访问权限。",
      undo: "撤销",
      restoredTitle: "已恢复成员",
      restoredDescription: "访问权限已恢复。",
    },
    statesTitle: "状态与规格",
    statesDescription: "任务页覆盖的交互与反馈状态，可在上方「演示状态」直接复现。",
    states: [
      {
        label: "保存流程",
        text: "等待保存 → 正在保存（按钮 loading + aria-busy）→ 已保存 Toast；字段错误显示 FieldError + 摘要 Alert；服务端错误映射回工作区名称并弹出错误 Toast。",
      },
      {
        label: "成员表状态",
        text: "正常（搜索 / 角色与状态筛选 / 排序 / 分页 / 选择）、加载中（role=status 骨架）、错误（role=alert + 重试）、空结果（清除筛选按钮）、紧凑密度。",
      },
      {
        label: "抽屉与确认",
        text: "添加成员使用右侧 Drawer（焦点陷阱、Esc/遮罩关闭、滚动锁、关闭后归还焦点）；移除所选进入 role=alertdialog 确认，取消按钮初始聚焦。",
      },
      {
        label: "撤销与异步目录",
        text: "移除确认后弹出带「撤销」的 Toast，撤销恢复成员行；审批人搜索 200ms 延迟显示加载行，目录错误显示 loadError 且不误报空结果。",
      },
    ],
    contractTitle: "契约与结构",
    contractDescription:
      "整页只组合已公开的 VisibleUI API，没有内联行为补丁或未导出的内部原语。",
    contractNotes: [
      {
        title: "表单：",
        body: " Field / Fieldset / NumberField / Combobox（单选异步 + 多选标签）/ Switch / Button；校验、错误关联与 pending 状态全部由组件契约完成。",
      },
      {
        title: "数据：",
        body: " DataTable（基于 Table + TextField + Select + Checkbox + Skeleton）；行为列与筛选谓词由页面提供，DataTable 保持非受控分页与受控选择两种模式。",
      },
      {
        title: "反馈与浮层：",
        body: " Drawer（右侧面板）、Dialog（role=alertdialog，size=sm，隐藏右上角关闭）、Toast（Provider 在应用根部，页面通过 useToast 添加）。",
      },
      {
        title: "布局与样式：",
        body: " 页面只使用文档布局类与组件自带类（.vis-*）；颜色、间距、字体与圆角全部来自令牌，不新增主题。",
      },
    ],
    a11yTitle: "无障碍与键盘",
    a11yItems: [
      '表单错误通过 Field/FieldError 的 aria-invalid、aria-describedby 与 role="alert" 播报；FieldsetLegend 为每组控件命名。',
      '保存按钮 loading 时 aria-busy 并禁用；保存状态在 role="status" 区域礼貌播报；服务端错误同时在 Alert 与字段错误出现。',
      "Combobox 支持输入筛选、方向键高亮、Enter 选择、Esc 关闭回到输入框；多选标签可 Backspace 移除，异步加载/错误行可被读屏听到。",
      "成员表使用原生表格语义；可排序表头带 aria-sort，筛选/搜索/分页/行选择均有可访问名称；行选择全选在当前页范围生效。",
      '移除确认是 role="alertdialog" 且取消按钮初始聚焦；Drawer 打开时焦点受限，关闭后归还给「添加成员」按钮；Toast 通过 live region 播报并提供撤销动作。',
    ],
    keys: [
      { keys: ["Tab"], action: "在表单、成员表与操作按钮间移动" },
      { keys: ["Enter", "Space"], action: "提交表单、切换 Switch、打开成员抽屉/确认框" },
      { keys: ["ArrowUp", "ArrowDown"], action: "步骤 NumberField 与移动 Combobox 选项" },
      { keys: ["Esc"], action: "关闭 Combobox、Drawer 或确认对话框" },
    ],
    dos: [
      "把保存成功、失败与待处理状态放在同一任务上下文：按钮 loading + 表单内错误 + Toast 全局反馈。",
      "删除或批量移除成员前确认，并在确认后提供可撤销 Toast；保留服务端失败路径。",
      "异步目录搜索保留已选项并用 loading/loadError 反馈，不把空结果与错误混成同一文案。",
    ],
    donts: [
      "不要为了演示而在页面里复制一套 Dialog/Drawer/Toast 行为；使用公开组件和状态属性。",
      "不要把成员表筛选或分页交给未受控的隐藏状态；选择、筛选和排序的变化应可通过回调或受控 prop 获取。",
      "不要在表单里用 Toast 替代字段错误；需要修改的字段必须在原处标红并关联错误消息。",
    ],
    performanceTitle: "性能与边界",
    performanceNotes: [
      "页面无新增第三方依赖；DataTable 使用客户端数组排序与过滤，适合文档/设置页数百行内；超过约 1000 行或复杂查询建议服务端过滤/分页并仅传入当前页。",
      "保存、添加成员与异步搜索的模拟计时器在卸载时清理；Toast 自动关闭与动画只用 CSS 过渡，无 JS 动画库。",
      "真实部署中 CSS/组件体积见构建门禁；若接入真实后端，把 420ms/260ms 的模拟替换为服务端 action 或 API 请求，并保留相同 loading/错误/撤销语义。",
    ],
  },
  formErrors: {
    roleOptions: [
      { value: "admin", label: "管理员", description: "管理成员与计费" },
      { value: "editor", label: "编辑", description: "编辑工作区内容" },
      { value: "viewer", label: "只读", description: "查看与导出" },
    ],
    code: `<form noValidate onSubmit={handleSubmit}>
  <Fieldset>
    <FieldsetLegend>邀请成员</FieldsetLegend>
    <Field name="email" invalid={Boolean(errors.email)}>
      <FieldLabel required>邮箱</FieldLabel>
      <FieldControl type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
      <FieldError match={Boolean(errors.email)}>{errors.email}</FieldError>
    </Field>
    <NumberField label="席位数" min={1} max={10} value={seats} onValueChange={setSeats} error={errors.seats} />
    <Button type="submit" loading={pending}>发送邀请</Button>
  </Fieldset>
</form>`,
    rhfCode: `import { Controller, useForm } from "react-hook-form";
import { Button, Field, FieldControl, FieldError, FieldLabel, NumberField } from "@visible-ui/react";

type InviteValues = { email: string; seats: number };

const { control, handleSubmit, formState, setError } = useForm<InviteValues>({
  defaultValues: { email: "", seats: 3 },
  mode: "onBlur",
});

const onSubmit = handleSubmit(async (values) => {
  const result = await inviteMember(values); // 服务端返回字段错误
  if (!result.ok) setError("email", { message: result.message });
});

<form noValidate onSubmit={onSubmit}>
  <Field name="email" invalid={Boolean(formState.errors.email)}>
    <FieldLabel required>邮箱</FieldLabel>
    <Controller
      name="email"
      control={control}
      rules={{
        required: "请输入邮箱",
        pattern: { value: /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/, message: "邮箱格式不正确" },
      }}
      render={({ field }) => <FieldControl {...field} type="email" required />}
    />
    <FieldError match={Boolean(formState.errors.email)}>{formState.errors.email?.message}</FieldError>
  </Field>
  <Controller
    name="seats"
    control={control}
    rules={{ min: { value: 1, message: "至少 1 个席位" }, max: { value: 10, message: "最多 10 个席位" } }}
    render={({ field }) => (
      <NumberField
        label="席位数"
        ref={field.ref}
        min={1}
        max={10}
        value={field.value}
        onValueChange={(next) => field.onChange(next ?? 0)}
        onBlur={field.onBlur}
        error={formState.errors.seats?.message}
      />
    )}
  />
  <Button type="submit" loading={formState.isSubmitting}>发送邀请</Button>
</form>`,
    tanstackCode: `import { useForm } from "@tanstack/react-form";
import { Button, Field, FieldError, FieldLabel, FieldControl } from "@visible-ui/react";

function InviteForm() {
  const form = useForm({
    defaultValues: { email: "" },
    onSubmit: async ({ value, formApi }) => {
      const result = await inviteMember(value);
      if (!result.ok) formApi.setFieldMeta("email", (meta) => ({ ...meta, errorMap: { onSubmit: result.message } }));
    },
  });

  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        void form.handleSubmit();
      }}
    >
      <form.Field
        name="email"
        validators={{
          onSubmit: ({ value }) => (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(value) ? "邮箱格式不正确" : undefined),
        }}
      >
        {(field) => {
          const invalid = field.state.meta.isTouched && !field.state.meta.isValid;
          return (
            <Field name="email" invalid={invalid}>
              <FieldLabel required>邮箱</FieldLabel>
              <FieldControl
                type="email"
                value={field.state.value}
                onChange={(e) => field.handleChange(e.target.value)}
                onBlur={field.handleBlur}
                required
              />
              <FieldError match={invalid}>{field.state.meta.errors.join("，")}</FieldError>
            </Field>
          );
        }}
      </form.Field>
      <form.Subscribe selector={(state) => state.isSubmitting}>
        {(isSubmitting) => (
          <Button type="submit" loading={isSubmitting}>发送邀请</Button>
        )}
      </form.Subscribe>
    </form>
  );
}`,
    rscCode: `// app/invite/actions.ts (server)
"use server";
export async function inviteAction(prevState: InviteState, formData: FormData): Promise<InviteState> {
  const email = String(formData.get("email") ?? "");
  if (!email) return { fieldErrors: { email: "请输入邮箱" } };
  await inviteMember({ email, seats: Number(formData.get("seats") ?? 3) });
  return { ok: true, fieldErrors: {} };
}

// app/invite/invite-form.tsx (client boundary)
"use client";
const [state, formAction, pending] = useActionState(inviteAction, initialState);
<Field name="email" invalid={Boolean(state.fieldErrors.email)}>
  <FieldLabel required>邮箱</FieldLabel>
  <FieldControl name="email" type="email" required aria-invalid={Boolean(state.fieldErrors.email)} />
  <FieldError match={Boolean(state.fieldErrors.email)}>{state.fieldErrors.email}</FieldError>
</Field>
<Button type="submit" loading={pending}>发送邀请</Button>`,
    demoTitle: "实时示例",
    demoDescription:
      "尝试清空邮箱、输入错误格式、把席位调到 1–10 之外、取消角色或打开服务端错误后提交。",
    controls: {
      server: "服务端",
      simulateServerError: "模拟服务端错误",
    },
    alerts: {
      fixErrorsTitle: "请修正表单中的错误",
      fixErrorsBody: "错误已标在对应字段下方，并通过 aria-describedby 关联。",
      serverRejectedTitle: "服务端拒绝了请求",
    },
    form: {
      legend: "邀请成员",
      emailLabel: "邮箱",
      emailDescription: "邀请链接会发送到这个邮箱。",
      emailMissing: "请输入邮箱。",
      emailInvalid: "请输入有效的邮箱地址。",
      emailDuplicate: "该邮箱已被邀请，请更换邮箱或检查待处理邀请。",
      seatsLabel: "席位数",
      seatsDescription: "单次邀请最多 10 个席位。",
      seatsError: "席位数必须在 1–10 之间。",
      roleLabel: "角色",
      roleDescription: "决定对方加入后的权限。",
      rolePlaceholder: "选择角色…",
      roleError: "请选择角色。",
      submit: "发送邀请",
      reset: "重置",
    },
    status: {
      sending: "正在发送…",
      sent: "邀请已发送",
      idle: "等待提交",
    },
    toasts: {
      failedTitle: "邀请发送失败",
      failedDescription: "服务端拦截了重复邀请。",
      sentTitle: "邀请已发送",
      sentDescription: (email: string) => `${email} 将收到加入工作区的邀请。`,
    },
    statesTitle: "状态与规格",
    statesDescription: "表单错误的五个关键状态；同一错误文案始终出现在字段附近。",
    states: [
      {
        label: "初始 / 加载 / 成功",
        text: "初始无错误；提交后按钮 loading 并禁用重复提交；成功后按钮恢复、状态文本更新，并用 Toast 给出完成反馈。",
      },
      {
        label: "字段校验错误",
        text: "FieldName + FieldError（role=alert）+ aria-invalid/aria-describedby；错误文本同时出现在摘要 Alert 顶部。",
      },
      {
        label: "服务端错误",
        text: "服务端把错误映射回具体字段（如邮箱重复）；保留用户输入、不重置表单，并在页面级 Alert 重复说明。",
      },
      {
        label: "禁用与只读",
        text: "禁用字段用 disabled/Fieldset disabled，保留描述但不显示必填星号；只读值用 readOnly 或禁用态展示。",
      },
    ],
    integrationTitle: "React Hook Form 与 TanStack Form 集成",
    integrationDescription:
      "表单状态仍由应用或表单库管理；VisibleUI 只提供字段语义、错误/描述关联与受控输入。以下示例已按相同 API 在 packages/react/test/forms.test.tsx 中接入两个库执行验证。",
    rhfFilename: "React Hook Form",
    tanstackFilename: "TanStack Form",
    integrationNote: [
      "Controller / ",
      { code: "form.Field" },
      " 把 ",
      { code: "value" },
      "、",
      { code: "onChange" },
      " 与 ",
      { code: "onBlur" },
      " 接到 NumberField/Combobox；Field 的 ",
      { code: "invalid" },
      " 与 ",
      { code: "FieldError match" },
      " 使用同一个错误布尔值，避免两套显示状态。",
    ],
    rscTitle: "服务端错误与 RSC action",
    rscDescription:
      "React 19 Server Action 可以配合原生 form 提交；展示 action 返回字段错误需要一个小型客户端边界。",
    rscFilename: "RSC action + FieldError",
    rscNotes: [
      [
        "Server Action 返回可序列化的 ",
        { code: "{ ok, fieldErrors }" },
        "，客户端边界用 ",
        { code: "useActionState" },
        " 接收并映射到 Field 的 invalid / FieldError。",
      ],
      [
        "提交 pending 使用 ",
        { code: "useActionState" },
        " 的 ",
        { code: "isPending" },
        " 或 ",
        { code: "useFormStatus" },
        " 的 pending，传给 Button 的 loading 属性；不要自行禁用整个表单导致错误不可修正。",
      ],
      [
        "原生约束字段与错误提示保持 name/id 对应；需要即时校验时仍可在客户端边界内使用 RHF / TanStack Form，再调用 Server Action。",
      ],
      [
        "Server Action 文件只在服务端导入数据层；客户端组件只接收 action 函数与可序列化状态，不要把服务端凭据/函数传入客户端组件。",
      ],
    ],
    a11yTitle: "无障碍与键盘",
    a11yItems: [
      "每个字段有可见标签；FieldLabel required 显示 aria-hidden 星号，同时控件设置 required。",
      '错误与描述通过 FieldError/FieldDescription 自动进入 aria-describedby；提交后 aria-invalid 设为 true，错误容器默认 role="alert"。',
      "摘要 Alert 与字段错误同时在 DOM 中，但摘要不抢焦点；焦点停留在提交按钮或首个错误字段由应用决定，示例保留用户输入。",
      "Combobox 与 NumberField 的键盘行为沿用各自组件：方向键移动/步进，Esc 关闭，Tab 离开字段。",
    ],
    keys: [
      { keys: ["Tab"], action: "在字段与操作按钮间移动" },
      { keys: ["Enter"], action: "在提交按钮上触发表单提交" },
      { keys: ["Space"], action: "切换 Switch 控件" },
      { keys: ["Esc"], action: "关闭打开的 Combobox 弹层" },
    ],
    dos: [
      "把客户端校验规则与服务端错误写进同一个字段错误显示路径，用户始终在字段旁看到下一步。",
      "服务端错误保留已输入值，只在成功提交后重置或关闭表单。",
      "pending 时给提交按钮 loading 状态并阻止重复提交；仍在字段级标记错误。",
    ],
    donts: [
      "不要只弹 Toast 说提交失败；用户不知道哪个字段需要修改。",
      "不要为每个字段手写 aria-describedby 与 id 拼接，交给 Field/FieldError。",
      "不要在错误态隐藏描述文本；错误出现时替换描述，修正后恢复。",
    ],
  },
  confirmUndo: {
    tokenLabels: {
      deploy: "生产部署令牌",
      ci: "CI 只读令牌",
      backup: "备份导出令牌",
    },
    code: `<Dialog open={Boolean(target)} onOpenChange={(open) => !open && setTarget(null)}>
  <DialogContent role="alertdialog" size="sm" showClose={false}>
    <DialogHeader>
      <DialogTitle>吊销「{target?.label}」？</DialogTitle>
      <DialogDescription>该令牌会立即失效，使用它的 CI 任务将失败。</DialogDescription>
    </DialogHeader>
    <DialogFooter>
      <Button variant="secondary" autoFocus onClick={cancel}>取消</Button>
      <Button variant="danger" loading={pending} onClick={confirm}>确认吊销</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>

// 确认后：移除条目 + 带撤销动作的 Toast
toast.add({
  title: "已吊销 " + token.label,
  type: "danger",
  timeout: 0,
  actionProps: { children: "撤销", onClick: restore },
});`,
    demoTitle: "实时示例",
    demoDescription: "吊销一个令牌观察确认与撤销流程；全部吊销后可一键恢复演示数据。",
    statusLine: (revoked: number, restored: number, remaining: number) =>
      `已吊销 ${revoked} 次 · 已恢复 ${restored} 次 · 剩余 ${remaining} 个令牌`,
    emptyMessage: "所有 API 令牌都已吊销。",
    restoreAll: "恢复全部令牌",
    listLabel: "API 令牌列表",
    lastUsedPrefix: "最近使用：",
    revoke: "吊销",
    dialog: {
      title: (label: string) => `吊销「${label}」？`,
      description: "该令牌会立即失效，使用它的 CI 任务将失败。确认后仍可在提示中撤销。",
      cancel: "取消",
      confirm: "确认吊销",
    },
    toasts: {
      revokedTitle: (label: string) => `已吊销 ${label}`,
      revokedDescription: "令牌已立即失效，使用它的任务将失败。",
      undo: "撤销",
      restoredTitle: (label: string) => `已恢复 ${label}`,
      restoredDescription: "令牌重新生效。",
      restoredAllTitle: "已恢复全部令牌",
      restoredAllDescription: "演示列表回到初始状态。",
    },
    statesTitle: "状态与规格",
    statesDescription: "确认流、pending 与撤销的完整状态。",
    states: [
      {
        label: "打开确认",
        text: "role=alertdialog 且 aria-modal，标题与描述通过 DialogTitle/DialogDescription 关联；初始焦点在「取消」。",
      },
      {
        label: "取消 / Esc",
        text: "不执行任何删除，关闭对话框后焦点归还触发「吊销」按钮（由 Base UI 焦点管理负责）。",
      },
      {
        label: "确认 pending",
        text: "确认按钮进入 loading 并阻止重复提交与关闭对话框；完成后条目立即从列表移除，焦点移到令牌列表区域。",
      },
      {
        label: "移除后可撤销",
        text: "Toast 带「撤销」action，点击后条目恢复原位并播报恢复成功；空列表提供「恢复全部令牌」。",
      },
    ],
    contractTitle: "契约与结构",
    contractDescription: "只使用现有 Dialog 与 Toast 的公开能力，不新增确认弹窗 API。",
    contractCode: `// 确认对话框复用 Dialog，用 role="alertdialog" 表达破坏性语义
<DialogContent role="alertdialog" size="sm" showClose={false}>
  <DialogHeader>…</DialogHeader>
  <DialogFooter>
    <Button variant="secondary" autoFocus>取消</Button>
    <Button variant="danger" loading={pending}>确认吊销</Button>
  </DialogFooter>
</DialogContent>

// 执行后：Toast action 负责撤销
toast.add({ title: "已吊销", type: "danger", timeout: 0,
  actionProps: { children: "撤销", onClick: restore } });`,
    contractFilename: "Dialog (alertdialog) + Toast action",
    contractNote: [
      "确认按钮使用 Button 的 ",
      { code: 'variant="danger"' },
      " 与 ",
      { code: "loading" },
      "；取消按钮传 ",
      { code: "autoFocus" },
      " 让焦点从安全选项开始。Toast 的撤销按钮是可聚焦的真实 button，并通过 live region 播报新增与撤销结果。",
    ],
    a11yTitle: "无障碍与键盘",
    a11yItems: [
      'role="alertdialog" 配合 aria-modal="true" 与标题/描述关联；打开后焦点进入对话框并被限制在取消/确认之间。',
      "初始焦点位于「取消」而不是危险动作，降低误触风险；Esc 与取消按钮都不改变数据。",
      "确认按钮 loading 时 disabled 且 aria-busy，避免重复提交；对话框关闭后焦点归还触发按钮；条目被移除后焦点转到令牌列表区域。",
      'Toast 在 role="region" 的 live region 内播报，撤销动作可从键盘 Tab 到达；错误/危险语气通过左侧色条与图标辅助表达，不仅依赖颜色。',
    ],
    keys: [
      { keys: ["Tab", "Shift+Tab"], action: "在确认对话框按钮间移动" },
      { keys: ["Enter", "Space"], action: "激活取消或确认吊销" },
      { keys: ["Esc"], action: "关闭确认对话框，不执行删除" },
      { keys: ["F6"], action: "进入 Toast 视口并聚焦撤销动作" },
    ],
    dos: [
      "确认框标题写清对象与动作（吊销「生产部署令牌」？），描述写清后果与可逆性。",
      "危险动作使用 danger 变体、初始焦点放在取消；确认后给明确结果与撤销入口。",
      "对批量/长耗时删除，确认按钮显示 loading 并保持对话框打开直到完成。",
    ],
    donts: [
      "不要用普通 Dialog 不加 alertdialog 语义表达删除确认，也不要把默认焦点放在危险按钮上。",
      "不要确认后静默消失；保留列表状态并提供撤销或明确不可撤销说明。",
      "不要让撤销 Toast 几秒就消失到用户来不及反应——给 timeout 0 或足够时长，并提供持久恢复入口。",
    ],
  },
  tableToolbar: {
    columns: {
      name: "成员",
      role: "角色",
      status: "状态",
      seats: "席位",
      lastActive: "最近活跃",
    },
    filters: {
      roleLabel: "角色",
      roleAll: "全部角色",
      statusLabel: "状态",
      statusAll: "全部状态",
    },
    code: `<DataTable
  label="工作区成员"
  columns={columns}
  rows={rows}
  rowKey={(row) => row.id}
  searchable
  filters={filters}
  pageSizeOptions={[3, 5]}
  defaultPageSize={3}
  selectable
  selectedKeys={selected}
  onSelectionChange={setSelected}
  loading={loading}
  error={error}
  onRetry={retry}
  emptyMessage="没有匹配的成员"
  clearFiltersLabel="清除筛选"
  density={density}
  actions={<Button size="sm">添加成员</Button>}
/>`,
    demoTitle: "实时示例",
    demoDescription:
      "输入不存在的成员名触发空结果与清除筛选；切换加载/错误/密度；勾选成员后在工具栏右侧执行批量操作。",
    controls: {
      tableState: "表格状态",
      loading: "加载中",
      error: "错误",
      loadError: "加载错误",
      density: "密度",
      densityAriaLabel: "表格密度",
      densityComfortable: "舒适",
      densityCompact: "紧凑",
    },
    table: {
      label: "工作区成员",
      searchPlaceholder: "搜索姓名或邮箱…",
      searchLabel: "搜索成员",
      clearSearchLabel: "清空搜索",
      selectAllLabel: "选择当前页全部成员",
      selectRowLabel: (name: string) => `选择 ${name}`,
      loadingLabel: "正在加载成员…",
      error: "无法加载成员列表，请重试。",
      retryLabel: "重试",
      emptyMessage: "没有匹配的成员",
      clearFiltersLabel: "清除筛选",
      previousPageLabel: "上一页",
      nextPageLabel: "下一页",
      pageSizeLabel: "每页",
      selectedCount: (count: number) => `已选 ${count}`,
      clearSelection: "清空选择",
      refreshSelection: "刷新选择",
    },
    statesTitle: "状态与规格",
    statesDescription:
      "工具栏始终保留上下文，状态区占据表格位置，避免布局跳动与筛选不可用。",
    states: [
      {
        label: "工具栏",
        text: "左侧搜索框 + 多个 Select 筛选；右侧 actions 槽位放批量操作或添加按钮；换行时保持底部对齐。",
      },
      {
        label: "空结果",
        text: "有搜索/筛选时显示空态说明与「清除筛选」按钮，点击后回到第一页并恢复全部行；没有筛选时仍显示空态说明。",
      },
      {
        label: "加载与错误",
        text: "加载态使用 Skeleton（role=status + aria-live）；错误态使用 role=alert 与重试按钮；根容器同步 aria-busy。",
      },
      {
        label: "排序 / 分页 / 选择",
        text: "表头按钮切换升序/降序并设置 aria-sort；页脚显示起止与总数、上下页、每页条数；表头复选框只全选当前页并支持不确定态。",
      },
    ],
    contractTitle: "契约与结构",
    contractDescription:
      "DataTable 是组合层而不是新的表格原语；基础 Table 的语义与 API 保持不变。",
    contractNotes: [
      {
        title: "组合来源：",
        body: " Table / TableHeader / TableBody / TableRow / TableHead / TableCell + TextField（搜索）+ Select（筛选与每页条数）+ Checkbox（选择）+ Skeleton（加载）+ Button（分页/重试/清除）。",
      },
      {
        title: "占位与样式：",
        body: " 根 .vis-data-table + data-density；工具栏 .vis-data-table__toolbar；状态 .vis-data-table__state；页脚 .vis-data-table__footer。所有间距/颜色来自 --vis-data-table-* 与全局令牌。",
      },
      {
        title: "状态所有权：",
        body: " 搜索、筛选、排序、分页可由 DataTable 内部管理，选择支持受控 selectedKeys；异步数据由调用方传入 loading/error/onRetry，不耦合具体数据请求库。",
      },
      {
        title: "不纳入核心：",
        body: " 虚拟滚动、列宽拖拽、列显隐持久化、分组聚合、导出 CSV 等留给独立 Scene/Pattern；无新增第三方数据组件依赖。",
      },
    ],
    a11yTitle: "无障碍与键盘",
    a11yItems: [
      "表格区域有可访问名称（label），滚动容器可聚焦以便键盘横向滚动；表格保持原生列/行/单元格语义。",
      "搜索框带 aria-label；筛选与每页条数使用 Select 的 combobox 键盘行为；空态/错误态有明确可读文本与操作按钮。",
      "排序表头是 th 内的 button，选中列带 aria-sort；行选择为真实 checkbox 并带行名；全选仅作用于当前页。",
      "分页按钮在首页/末页禁用；页脚范围文本与当前页/总页数可供读屏读取；加载与错误状态分别通过 role=status / role=alert 播报。",
    ],
    keys: [
      { keys: ["Tab"], action: "依次经过搜索、筛选、表头排序、行复选框与分页" },
      { keys: ["Enter", "Space"], action: "触发表头排序、行勾选或分页" },
      { keys: ["ArrowDown", "Escape"], action: "在筛选 Select 中移动 / 关闭弹层" },
      { keys: ["Tab"], action: "在工具栏操作与表格之间移动" },
    ],
    dos: [
      "工具栏筛选与表格筛选共享同一数据源；空结果提供清除筛选，而不是让用户逐个手动清空。",
      "加载与错误状态仍展示工具栏，用户可以直接改筛选或重试。",
      "表格选择数量放在工具栏操作旁，危险批量操作前保留确认与撤销。",
    ],
    donts: [
      "不要在列头堆叠多项交互排序/筛选/菜单而无键盘可达名称。",
      "不要用未受控的 DOM 操作过滤行；通过 columns[].value 与 filters[].predicate 保持单一数据来源。",
      "不要在 <1000 行时引入虚拟滚动与复杂状态缓存；真实大数据场景另行评估 TanStack Virtual 并记录收益。",
    ],
    performanceTitle: "性能与边界",
    performanceNotes: [
      [
        "客户端筛选/排序/分页在每次状态变化时用 useMemo 计算；8–数百行规模足够，文档页与设置页无额外网络层。",
      ],
      [
        "超过约 1000 行或需要服务端搜索/分页时，使用 ",
        { code: "loading" },
        "、外部 rows 与受控 ",
        { code: "selectedKeys" },
        "，由服务端返回当前页即可；不在核心引入虚拟滚动，触发时优先复用成熟 headless 方案并记录体积/许可。",
      ],
      [
        "不使用 JS 动画库或运行时样式注入；筛选/分页控件沿用组件库 CSS 与令牌。",
      ],
    ],
  },
};

export type PatternsCopy = typeof en;
export type RichText = ReadonlyArray<string | { readonly code: string }>;

export const patternsCopy = { en, "zh-CN": zh };
