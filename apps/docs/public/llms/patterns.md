# Patterns

Eight real task pages show how to compose complete interaction and state loops with VisibleUI.

## Live demo

A complete workspace settings page: form validation → pending → save success or server error; the members table supports search, filters, sorting, pagination, selection, an add-member drawer and confirmed removal with undo.

## States & spec

Interaction and feedback states covered by this task page; reproduce them with the demo controls above.

- **Save flow**: Waiting to save → Saving (button loading + aria-busy) → Saved toast; field errors show FieldError plus a summary Alert; server errors map back to the workspace name and show an error toast.
- **Members table states**: Default (search / role and status filters / sort / pagination / selection), loading (role=status skeleton), error (role=alert + retry), empty result (clear filters button) and compact density.
- **Drawer & confirmation**: Adding a member uses the right-hand Drawer (focus trap, Esc/backdrop close, scroll lock, focus return); removing selected rows opens a role=alertdialog confirmation with initial focus on Cancel.
- **Undo & async directory**: After removal, a toast with Undo restores the member rows; approver search shows a loading row after 200ms, and directory errors show loadError without falsely reporting an empty result.

## Contract & structure

The whole page composes only public VisibleUI APIs, with no inline behavior patches or unexported internal primitives.

- **Forms:**Field / Fieldset / NumberField / Combobox (single async + multi-select tags) / Switch / Button; validation, error association and pending states all come from the component contracts.
- **Data:**DataTable (built on Table + TextField + Select + Checkbox + Skeleton); behavior columns and filter predicates are provided by the page, while DataTable keeps both uncontrolled pagination and controlled selection.
- **Feedback & overlays:**Drawer (right-side panel), Dialog (role=alertdialog, size=sm, top-right close hidden), Toast (Provider at the app root, pages add toasts via useToast).
- **Layout & styles:**The page uses only docs layout classes and component-owned classes (.vis-*); colors, spacing, type and radii all come from tokens with no new theme.

## Accessibility & keyboard

### Accessibility

- Form errors are announced via Field/FieldError aria-invalid, aria-describedby and role="alert"; FieldsetLegend names each group.
- The save button sets aria-busy and is disabled while loading; save status is announced politely in a role="status" region; server errors appear both in an Alert and on the field.
- Combobox supports type-to-filter, arrow-key highlight, Enter to select and Esc to close back to the input; multi-select tags are removed with Backspace, and loading/error rows are announced.
- The members table uses native table semantics; sortable headers carry aria-sort, and filters, search, pagination and row selection all have accessible names; select-all applies to the current page only.
- Removal confirmation is a role="alertdialog" with initial focus on Cancel; focus is trapped while the Drawer is open and returns to the Add member button on close; toasts announce via a live region and offer an undo action.

### Keyboard

- **`Tab`**: Move between the form, members table and action buttons
- **`Enter` + `Space`**: Submit the form, toggle a Switch, open the member drawer or confirmation
- **`ArrowUp` + `ArrowDown`**: Step NumberField values and move through Combobox options
- **`Esc`**: Close the Combobox, Drawer or confirmation dialog

## Do / Don't

### Recommended

- Keep save success, failure and pending states in the same task context: button loading + inline form errors + a global Toast.
- Confirm before deleting or bulk-removing members, then offer an undo Toast; keep the server failure path.
- Async directory search keeps the selected option and reports loading/loadError without merging empty results and errors into the same message.

### Avoid

- Don't reimplement Dialog/Drawer/Toast behavior inside the page for a demo; use public components and state props.
- Don't hand member table filters or pagination to hidden uncontrolled state; selection, filter and sort changes should surface via callbacks or controlled props.
- Don't use a Toast instead of field errors in a form; fields that need fixing must be marked inline and associated with their error message.

## Performance & boundaries

- No new third-party dependencies; DataTable sorts and filters client-side arrays, suitable for hundreds of rows on docs/settings pages. Above roughly 1000 rows or complex queries, prefer server-side filtering/pagination and pass only the current page.
- Simulated timers for saving, adding members and async search are cleared on unmount; Toast auto-dismiss and animation use CSS transitions only, with no JS animation library.
- For real deployments see the build gate for CSS/component size; with a real backend, replace the 420ms/260ms simulations with server actions or API requests while keeping the same loading/error/undo semantics.

## Live demo

Try clearing the email, entering an invalid format, setting seats outside 1–10, clearing the role, or turning on the server error and submitting.

```
<form noValidate onSubmit={handleSubmit}>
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
</form>
```

## States & spec

Five key states for form errors; the same error message always appears near its field.

- **Initial / loading / success**: No errors initially; submitting sets the button to loading and blocks duplicate submits; on success the button recovers, status text updates and a Toast confirms completion.
- **Field validation errors**: FieldName + FieldError (role=alert) + aria-invalid/aria-describedby; the error text also appears in the summary Alert at the top.
- **Server error**: The server maps the error back to a specific field (such as a duplicate email); user input is preserved, the form is not reset, and a page-level Alert repeats the explanation.
- **Disabled & read-only**: Disabled fields use disabled/Fieldset disabled and keep descriptions without the required asterisk; read-only values use readOnly or a disabled presentation.

## React Hook Form and TanStack Form integration

Form state still lives in the app or form library; VisibleUI only provides field semantics, error/description association and controlled inputs. The examples below wire both libraries through the same API and are verified in packages/react/test/forms.test.tsx.

**React Hook Form**

```
import { Controller, useForm } from "react-hook-form";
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
        pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Enter a valid email address" },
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
</form>
```

**TanStack Form**

```
import { useForm } from "@tanstack/react-form";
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
          onSubmit: ({ value }) => (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? "Enter a valid email address" : undefined),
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
}
```

Controller / `form.Field` wires `value`, `onChange` and `onBlur` into NumberField/Combobox; Field's `invalid` and `FieldError match` share the same error boolean so there is no second display state.

## Server errors and RSC actions

React 19 Server Actions work with native form submissions; showing field errors returned by an action needs a small client boundary.

**RSC action + FieldError**

```
// app/invite/actions.ts (server)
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
<Button type="submit" loading={pending}>Send invite</Button>
```

- The Server Action returns a serializable `{ ok, fieldErrors }`, and the client boundary receives it with `useActionState` and maps it to Field invalid / FieldError.
- Use `useActionState`'s `isPending` or `useFormStatus`'s pending as the Button loading prop; don't disable the whole form, or users can't fix errors.
- Keep name/id aligned between native constraints and error messages; for instant validation you can still use RHF / TanStack Form inside the client boundary, then call the Server Action.
- Server Action files import the data layer on the server only; client components receive only the action function and serializable state—never pass server credentials or functions into client components.

## Accessibility & keyboard

### Accessibility

- Every field has a visible label; FieldLabel required renders an aria-hidden asterisk while the control sets required.
- Errors and descriptions automatically enter aria-describedby via FieldError/FieldDescription; after submit aria-invalid becomes true and the error container defaults to role="alert".
- The summary Alert and field errors are both in the DOM, but the summary does not steal focus; whether focus stays on the submit button or moves to the first invalid field is up to the app, and the example preserves user input.
- Combobox and NumberField keep their own keyboard behavior: arrow keys move/step, Esc closes, Tab leaves the field.

### Keyboard

- **`Tab`**: Move between fields and action buttons
- **`Enter`**: Submit the form from the submit button
- **`Space`**: Toggle a Switch control
- **`Esc`**: Close an open Combobox popup

## Do / Don't

### Recommended

- Route client validation rules and server errors through the same field error display path so users always see the next step beside the field.
- Keep entered values on server errors; only reset or close the form after a successful submit.
- Give the submit button a loading state during pending and block duplicate submits; still mark errors at field level.

### Avoid

- Don't just show a Toast saying submit failed; users won't know which field needs fixing.
- Don't hand-write aria-describedby and id wiring for each field; leave it to Field/FieldError.
- Don't hide description text in the error state; replace the description when the error appears and restore it once fixed.

## Live demo

Revoke a token to see the confirm and undo flow; once all tokens are revoked, restore the demo data in one click.

```
<Dialog open={Boolean(target)} onOpenChange={(open) => !open && setTarget(null)}>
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
});
```

## States & spec

Complete states for confirmation, pending and undo.

- **Open confirmation**: role=alertdialog with aria-modal; title and description are linked via DialogTitle/DialogDescription; initial focus is on Cancel.
- **Cancel / Esc**: Nothing is deleted; closing the dialog returns focus to the triggering Revoke button (handled by Base UI focus management).
- **Confirm pending**: The confirm button enters loading and blocks duplicate submits and closing; when done the row leaves the list immediately and focus moves to the token list region.
- **Undo after removal**: The Toast carries an Undo action; clicking it restores the row in place and announces success; the empty list offers Restore all tokens.

## Contract & structure

Uses only the public capabilities of the existing Dialog and Toast—no new confirmation API.

**Dialog (alertdialog) + Toast action**

```
// Reuse Dialog for confirmations and express destructive semantics with role="alertdialog"
<DialogContent role="alertdialog" size="sm" showClose={false}>
  <DialogHeader>…</DialogHeader>
  <DialogFooter>
    <Button variant="secondary" autoFocus>Cancel</Button>
    <Button variant="danger" loading={pending}>Revoke</Button>
  </DialogFooter>
</DialogContent>

// After execution: the Toast action handles undo
toast.add({ title: "Revoked", type: "danger", timeout: 0,
  actionProps: { children: "Undo", onClick: restore } });
```

The confirm button uses Button `variant="danger"` with `loading`; the cancel button gets `autoFocus` so focus starts on the safe option. The Toast undo action is a real focusable button and announces both removal and restore through a live region.

## Accessibility & keyboard

### Accessibility

- role="alertdialog" pairs with aria-modal="true" and linked title/description; once open, focus moves into the dialog and is trapped between cancel and confirm.
- Initial focus sits on Cancel rather than the dangerous action to reduce mistakes; neither Esc nor Cancel changes any data.
- The confirm button is disabled with aria-busy while loading to prevent duplicate submits; focus returns to the trigger after closing, and to the token list region after a row is removed.
- The Toast announces inside a role="region" live region and its undo action is reachable by Tab; danger tone is conveyed with a left bar and icon, not color alone.

### Keyboard

- **`Tab` + `Shift+Tab`**: Move between the confirmation dialog buttons
- **`Enter` + `Space`**: Activate Cancel or Revoke
- **`Esc`**: Close the confirmation dialog without deleting
- **`F6`**: Enter the Toast viewport and focus the undo action

## Do / Don't

### Recommended

- Name the object and action in the confirmation title ("Revoke “Production deploy token”?"), and spell out consequences and reversibility in the description.
- Use the danger variant for destructive actions with initial focus on Cancel; after confirming, give a clear result and an undo entry.
- For bulk or long-running deletions, show loading on the confirm button and keep the dialog open until it finishes.

### Avoid

- Don't express deletion confirmation with a plain Dialog lacking alertdialog semantics, and don't put default focus on the dangerous button.
- Don't let confirmed items vanish silently; preserve list state and offer undo or an explicit irreversible note.
- Don't let the undo Toast disappear in a few seconds before users can react—use timeout 0 or a generous duration, and provide a persistent restore entry.

## Live demo

Type a nonexistent member name to trigger the empty result and clear filters; toggle loading/error/density; select members to run bulk actions on the right side of the toolbar.

```
<DataTable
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
/>
```

## States & spec

The toolbar always keeps context and state blocks occupy the table area, avoiding layout jumps and unusable filters.

- **Toolbar**: Search field + multiple Select filters on the left; the actions slot holds bulk actions or an add button on the right; keeps bottom alignment when wrapping.
- **Empty result**: With search or filters, shows an empty-state message and a Clear filters button that returns to page one and restores all rows; without filters, still shows the empty-state message.
- **Loading & error**: Loading uses Skeleton (role=status + aria-live); errors use role=alert with a retry button; the root container mirrors aria-busy.
- **Sort / paginate / select**: Header buttons toggle ascending/descending and set aria-sort; the footer shows range and total, previous/next pages and page size; the header checkbox selects only the current page and supports indeterminate state.

## Contract & structure

DataTable is a composition layer rather than a new table primitive; the base Table semantics and API stay unchanged.

- **Composition:**Table / TableHeader / TableBody / TableRow / TableHead / TableCell + TextField (search) + Select (filters and page size) + Checkbox (selection) + Skeleton (loading) + Button (pagination/retry/clear).
- **Hooks & styles:**Root.vis-data-table + data-density; toolbar.vis-data-table__toolbar; state.vis-data-table__state; footer.vis-data-table__footer. All spacing and colors come from --vis-data-table-* and global tokens.
- **State ownership:**Search, filters, sorting and pagination can be managed internally by DataTable, selection supports controlled selectedKeys, and async data is passed by the caller via loading/error/onRetry with no coupling to a data-fetching library.
- **Out of core:**Virtual scrolling, column resizing, persisted column visibility, grouping/aggregation and CSV export stay in standalone Scene/Pattern work; no new third-party data component dependency.

## Accessibility & keyboard

### Accessibility

- The table region has an accessible name (label) and the scroll container is focusable for horizontal keyboard scrolling; the table keeps native column/row/cell semantics.
- The search field has an aria-label; filters and page size use Select's combobox keyboard behavior; empty and error states have clear readable text and action buttons.
- Sortable headers are buttons inside th, and the sorted column carries aria-sort; row selection uses real checkboxes with the row name; select-all applies to the current page only.
- Pagination buttons are disabled on the first/last page; the footer range text and current/total pages are readable by screen readers; loading and error states announce via role=status / role=alert respectively.

### Keyboard

- **`Tab`**: Move through search, filters, header sorting, row checkboxes and pagination
- **`Enter` + `Space`**: Trigger header sorting, row selection or pagination
- **`ArrowDown` + `Escape`**: Move within a filter Select / close its popup
- **`Tab`**: Move between toolbar actions and the table

## Do / Don't

### Recommended

- Toolbar filters and table filters share the same data source; an empty result offers clear filters instead of making users clear each one manually.
- Loading and error states still show the toolbar so users can change filters or retry directly.
- Put the selection count next to toolbar actions, and keep confirmation and undo before destructive bulk actions.

### Avoid

- Don't stack multiple interactive sort/filter/menu controls in column headers without keyboard-accessible names.
- Don't filter rows with uncontrolled DOM manipulation; keep a single data source through columns[].value and filters[].predicate.
- Don't add virtual scrolling and complex state caching under 1000 rows; for real large-data cases evaluate TanStack Virtual separately and record the benefit.

## Performance & boundaries

- Client-side filter/sort/pagination is computed with useMemo on each state change; enough for 8 to hundreds of rows, with no extra network layer on docs and settings pages.
- Above roughly 1000 rows or when server-side search/pagination is needed, use `loading`, external rows and controlled `selectedKeys` with the server returning the current page; virtual scrolling stays out of core—when needed, reuse a mature headless solution and record bundle size/license.
- No JS animation library or runtime style injection; filter and pagination controls use the component library CSS and tokens.

### Sign in to Acme

Use your work email. Validation runs on submit; the button shows its loading state.

Work email *Password *Sign in

Demo runs locally; no network request is made.

### Workspace preferences

Update the workspace name and notification defaults; changes are local to this demo.

Display name

Shown on comments, audit entries and invitations.

Weekly digestSummary of activity every Monday.

Require two-factor authenticationApplies to all admins on the next sign-in.

Save preferences

Add member

| Name | Email | Role |  |
| --- | --- | --- | --- |
| Ada Lovelace | ada@acme.test | Admin | EditDelete |
| Grace Hopper | grace@acme.test | Editor | EditDelete |
| Alan Turing | alan@acme.test | Viewer | EditDelete |

1–3 / 3

1

Rows per page

5

Rows live in component state; swap in your API while keeping the same Table/Dialog/Toast states.

Brand

VisibleLedger

Density

ComfortableCompact

Shape

SharpSoft

Opt-in shadow

### Quarterly ledger

Toggle brand, density, shape and shadow to preview the same components under a different theme contract.

Display name

Shown on comments, audit entries and invitations.

Weekly digest

Require two-factor authentication

Save changesPreview

The Ledger palette is the same fixture checked by the contrast gate (Visible 194 + Ledger 194 pairs).

Heavy grid capabilities — sorting, column visibility and pinned columns — composed with @tanstack/react-table headless plus VisibleUI Table primitives.

Columns

Member

Role

Seats

Status

Reset view

| MemberPin | RolePin | StatusPin |
| --- | --- | --- |
| Ada Lovelace | Admin | Active |
| Grace Hopper | Editor | Active |
| Alan Turing | Editor | Invited |
| Margaret Hamilton | Viewer | Suspended |
| Katherine Johnson | Viewer | Active |

Use this recipe when you need column pinning/visibility/sorting; keep DataTable for lightweight task-level tables.

---

[Back to docs index](/llms.txt)
