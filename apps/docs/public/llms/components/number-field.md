# NumberField

Numeric input with stepper buttons and range constraints, usable standalone or inside Field.

## Live demo

Seats drives validation and stepping; budget uses zh-CN currency formatting. Entering more than 20 shows a field error, and the disabled switch verifies the whole group and screen reader state.

```
<NumberField
  label="Seats"
  description="Includes the workspace owner"
  min={1}
  max={50}
  step={1}
  value={seats}
  onValueChange={setSeats}
  error={seatsError}
/>

<NumberField
  label="Monthly budget"
  locale="zh-CN"
  format={{ style: "currency", currency: "CNY", maximumFractionDigits: 0 }}
  step={100}
  defaultValue={1200}
/>
```

## States and specs

Standalone field shell with read-only, disabled and error states; the input uses tabular figures and stepper buttons do not steal focus.

- **Default + description**
- **Required + error**
- **Read-only**
- **Disabled**

## Field and form library integration

Standalone it provides a built-in field shell and error wiring; inside Field/Fieldset omit label/description/error and let the Field family connect the control and error message.

**Field + Fieldset**

```
<Fieldset>
  <FieldsetLegend>Notification settings</FieldsetLegend>
  <Field name="seats" invalid={Boolean(error)}>
    <FieldLabel required>Seats</FieldLabel>
    <NumberField min={1} max={50} step={1} decrementLabel="Decrease seats" incrementLabel="Increase seats" />
    <FieldDescription>Includes the owner and pending invitations.</FieldDescription>
    <FieldError match={Boolean(error)}>{error}</FieldError>
  </Field>
</Fieldset>
```

**React Hook Form**

```
import { Controller, useForm } from "react-hook-form";
import { Button, Field, FieldError, FieldLabel, NumberField } from "@visible-ui/react";

const { control, handleSubmit, formState } = useForm<{ seats: number }>({
  defaultValues: { seats: 5 },
});

<form onSubmit={handleSubmit(async (values) => { await save(values); })}>
  <Field name="seats" invalid={Boolean(formState.errors.seats)}>
    <FieldLabel required>Seats</FieldLabel>
    <Controller
      name="seats"
      control={control}
      rules={{ required: "Enter a seat count", min: { value: 1, message: "At least 1 seat" } }}
      render={({ field }) => (
        <NumberField
          value={field.value}
          ref={field.ref}
          onValueChange={(next) => field.onChange(next ?? 0)}
          onBlur={field.onBlur}
          min={1}
          max={50}
        />
      )}
    />
    <FieldError match={Boolean(formState.errors.seats)}>
      {formState.errors.seats?.message}
    </FieldError>
  </Field>
  <Button type="submit" loading={formState.isSubmitting}>Save</Button>
</form>
```

**TanStack Form**

```
import { formOptions, useForm } from "@tanstack/react-form";
import { Field, FieldError, FieldLabel, NumberField } from "@visible-ui/react";

const formOpts = formOptions({
  defaultValues: { seats: 5 },
});

function SeatsForm() {
  const form = useForm({
    ...formOpts,
    onSubmit: async ({ value }) => {
      await save(value); // Server errors can be written back to the field or root error in catch
    },
  });

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        form.handleSubmit();
      }}
    >
      <form.Field
        name="seats"
        validators={{ onChange: ({ value }) => (value < 1 ? "At least 1 seat" : undefined) }}
      >
        {(field) => (
          <Field name="seats" invalid={field.state.meta.isTouched && !field.state.meta.isValid}>
            <FieldLabel required>Seats</FieldLabel>
            <NumberField
              value={field.state.value}
              onValueChange={(next) => field.handleChange(next ?? 0)}
              onBlur={field.handleBlur}
              min={1}
              max={50}
            />
            <FieldError match={field.state.meta.isTouched && !field.state.meta.isValid}>
              {field.state.meta.errors.join(", ")}
            </FieldError>
          </Field>
        )}
      </form.Field>
      <Button type="submit" loading={form.state.isSubmitting}>Save</Button>
    </form>
  );
}
```

You can also use `<Field name="seats">` with `<NumberField aria-label="Seats" />`. For form error, pending and server error patterns, see [Patterns · Form errors and submission](/patterns).

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| label / description / error | ReactNode | — | Built-in field shell; omit it to place the control directly inside Field/FieldLabel/FieldDescription/FieldError. error sets aria-invalid and replaces the description. |
| value / defaultValue / onValueChange | number \| null / number / (value: number \| null) => void | — | Controlled or uncontrolled raw numeric value; clearing the input yields null. |
| onValueCommitted | (value: number \| null) => void | — | Called on commit moments such as blur or releasing a stepper button. |
| min / max / step | number | step 1 | Range and step value; the min/max bounds disable the corresponding stepper button. |
| smallStep / largeStep | number | — | Small/large steps used with Alt / Shift plus arrow keys or steppers. |
| locale / format | Intl.LocalesArgument / Intl.NumberFormatOptions | — | Input display formatting such as currency, percentages and thousands separators. |
| disabled / readOnly / required / name / id | Native semantic attributes | — | Disabled, read-only and required semantics plus form submission name; id links the label. |
| size | "sm" \| "md" | "md" | Control height 32px / 36px; stepper buttons narrow with size. |
| decrementLabel / incrementLabel | string | — | Accessible names for decrement/increment buttons; defaults to VisibleUIProvider messages.numberFieldDecrement / numberFieldIncrement. |
| className / inputClassName | string | — | className merges into the outer.vis-field (or root); inputClassName merges into.vis-number-field__input. |
| aria-label / aria-labelledby / aria-describedby | ARIA | — | Provides an accessible name and description link when there is no visible label or when used inside Field. |

## Accessibility and keyboard

### Accessibility

- The input uses a native input with aria-roledescription="Number field" and is named via label/FieldLabel; stepper buttons are focusable buttons with configurable names.
- Errors link to the input via aria-invalid and aria-describedby; disabled and read-only are expressed with disabled / readonly, matching style and semantics.
- Integers, decimals and currency formatting are rendered by Intl.NumberFormat; screen readers read the formatted text.
- Fieldset disabled propagates to the input and stepper buttons; stepper buttons disable at the min/max bounds.

### Keyboard

- **`ArrowUp` + `ArrowDown`**: Increase/decrease the value by step
- **`Shift` + `ArrowUp`**: Increase by largeStep
- **`Alt` + `ArrowUp`**: Increase by smallStep
- **`Home` + `End`**: Jump to min / max
- **`Tab`**: Move focus between the input and stepper buttons

## Do / Don't

### Recommended

- Use NumberField for quantities (seats, days, budget); use TextField for free-form numeric text (postal codes, verification codes).
- Provide explicit min/max and step; inside Field put errors in FieldError and disable the description with invalid.
- When the server rejects a value, show a field-level error plus a page-level Alert, not just a toast.

### Avoid

- Don't assemble a set of −/+ buttons with a native number input; leave stepping semantics, keyboard and formatting to NumberField.
- Don't silently clamp out-of-range values and pretend the save succeeded; validation errors must stay visible.
- Don't disable a field while still showing a required asterisk; hide it or switch to read-only text in disabled state.

---

[Back to docs index](/llms.txt)
