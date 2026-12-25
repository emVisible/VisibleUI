# Field

Composable form field foundation that links labels, descriptions, errors and ARIA attributes automatically.

## Live demo

Full account form: required validation, helper text, server errors and submit feedback. Click Save to see errors, or toggle the server error switch to simulate an external validation failure.

```
<form onSubmit={save}>
  <Fieldset>
    <FieldsetLegend>Account settings</FieldsetLegend>
    <Field name="workspace" invalid={nameMissing}>
      <FieldLabel required>Workspace name</FieldLabel>
      <FieldControl value={name} onChange={(e) => setName(e.target.value)} required />
      <FieldDescription>Shown in the sidebar and invitation emails.</FieldDescription>
      <FieldError match={nameMissing}>Name is required.</FieldError>
    </Field>
    <Field name="email" invalid={Boolean(emailError)}>
      <FieldLabel required>Email</FieldLabel>
      <FieldControl type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <FieldError match={Boolean(emailError)}>{emailError}</FieldError>
    </Field>
    <Button type="submit">Save settings</Button>
  </Fieldset>
</form>
```

## States and specs

- **Default + description**
- **Required**
- **Error**
- **Disabled**
- **Fieldset**

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| Field.name / disabled / invalid / validate | Base UI Field.Root props | — | Field name (form submission / server error mapping), disabled, external invalid state; validate supports sync or async custom validation. |
| Field.validationMode / validationDebounceTime | "onSubmit" \| "onBlur" \| "onChange" / number | — | When custom validation runs and its debounce; defaults to onSubmit. |
| FieldLabel.required | boolean | false | Shows an aria-hidden required asterisk; also set required on the control. |
| FieldControl | Base UI Field.Control props | — | Renders an input by default; use render for a textarea and similar elements; native props and ref are forwarded. |
| FieldDescription / FieldError | Base UI Description / Error props | — | Description and error are registered to the control's aria-describedby; FieldError supports match and external invalid state, with role=alert by default. |
| Fieldset / FieldsetLegend | Base UI Fieldset.Root / Legend props | — | Semantic fieldset with a shared legend; disabled propagates to inner controls. |
| className / render | string / Base UI render | — | className merges with stable.vis-* classes; render inherits Base UI delegation semantics without exposing internal namespaces. |

## Form libraries and server errors

VisibleUI does not ship a form state library. Base UI Field owns field semantics, native constraints and message wiring, while state lives in React Hook Form, TanStack Form or your app.

**React Hook Form**

```
<Controller
  name="email"
  control={control}
  rules={{ required: "Email is required" }}
  render={({ field, fieldState }) => (
    <Field name={field.name} invalid={fieldState.invalid}>
      <FieldLabel required>Email</FieldLabel>
      <FieldControl {...field} type="email" />
      <FieldError match={fieldState.invalid}>{fieldState.error?.message}</FieldError>
    </Field>
  )}
/>
```

**TanStack Form**

```
<form.Field name="email" validators={{ onChange: emailValidator }}>
  {(field) => (
    <Field
      name={field.name}
      invalid={!field.state.meta.isValid}
      touched={field.state.meta.isTouched}
    >
      <FieldLabel required>Email</FieldLabel>
      <FieldControl
        value={field.state.value}
        onValueChange={field.handleChange}
        onBlur={field.handleBlur}
      />
      <FieldError match={!field.state.meta.isValid}>
        {field.state.meta.errors.join(", ")}
      </FieldError>
    </Field>
  )}
</form.Field>
```

Server errors: pass an external `invalid` to `Field` and render the error message with `<FieldError match>`; native constraints (required, minLength, pattern) continue to be validated by Base UI Field and linked via `aria-invalid` / `aria-describedby`.

## Accessibility and keyboard

### Accessibility

- FieldLabel automatically links to the FieldControl id; provide aria-label when there is no visible label.
- FieldDescription and FieldError automatically enter the control's aria-describedby; the error state also sets aria-invalid and data-invalid.
- FieldError uses role="alert" by default, so screen readers announce the error text after submit or validation fails, matched to the control's message id.
- Fieldset uses a native fieldset and FieldsetLegend provides the accessible name; disabled propagates to every inner control.
- With native constraints the browser and Base UI own validity; external invalid suits server responses or form-library-managed state.

### Keyboard

- **`Tab`**: Move focus between field controls
- **`Shift` + `Tab`**: Return to the previous field
- **`Enter`**: Submit from inside the form (when a button is focused)

## Do / Don't

### Recommended

- Prefer Field + FieldLabel + FieldControl for custom fields; keep TextField / TextArea / Select for simple single-line, multiline and dropdown inputs.
- Put errors in FieldError so screen readers hear them via aria-describedby; server errors and local validation share the same message channel.
- Group related controls with Fieldset + FieldsetLegend for clear semantics and automatic disabled propagation.

### Avoid

- Don't hand-write label/for, aria-describedby and error ids in your app; let the Field family wire them automatically.
- Don't treat Field as a form state library; complex form state still belongs to React Hook Form, TanStack Form or your app.
- Don't express errors by border color alone, and don't omit error text or hide errors behind color only.

## Mobile (React Native)

Form field shell: renders label, control, description or error and shares state with a nested TextField / TextArea.

## Usage

**EmailField.tsx**

```
import { Field } from "@visible-ui/native/field";
import { TextField } from "@visible-ui/native/text-field";

<Field label="Email" description="Work address" error={error} required>
  <TextField value={email} onChangeText={setEmail} keyboardType="email-address" />
</Field>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| label | ReactNode | — | Visible label and accessible name for a nested control. |
| description | ReactNode | — | Helper text shown when there is no error. |
| error / invalid | ReactNode / boolean | — | Error replaces the description, marks the control invalid and renders role="alert". |
| required / disabled | boolean | false | Shows the required marker and dims + disables the nested control. |

## Touch and accessibility

- FieldContext forwards label, hint, disabled and invalid state into TextField / TextArea, so the input announces the error via accessibilityHint and aria-invalid.
- Error text uses accessibilityRole="alert" + accessibilityLiveRegion="polite".

## Verification status

Tokens, API, accessibility attributes, touch targets and state transitions are covered by unit tests and the apps/native-smoke gallery. iOS device rendering, component screenshots, a screen recording, App Launch lifecycle timing and 1 s CPU/memory samples were captured on a physical iPhone 12 (iOS 27.2.1) and are stored in apps/native-smoke/evidence and docs/internal/research/charts-perf/device-ios.md; Android device rendering, VoiceOver/TalkBack spoken interaction, native per-frame profiling and screen-reader recordings remain unverified in the verification record.
---

[Back to docs index](/llms.txt)
