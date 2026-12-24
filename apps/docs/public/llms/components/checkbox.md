# Checkbox

Checkbox and indeterminate state control; click the label to toggle.

## Live demo

The parent "All notifications" checkbox demonstrates indeterminate: aria-checked="mixed" when partially selected, and clicking selects or clears all.

```
<Checkbox
  label="All notifications"
  description="Controls all three items below."
  checked={all}
  indeterminate={some}
  onCheckedChange={...}
/>

<Checkbox label="Weekly digest" checked={...} onCheckedChange={...} />
```

## States

- **Unchecked**
- **Checked**
- **Indeterminate**
- **With description**
- **Disabled · unchecked**
- **Disabled · checked**

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| label | ReactNode | — | Visible label that also provides the accessible name via aria-labelledby. |
| description | ReactNode | — | Supporting description linked via aria-describedby. |
| checked / defaultChecked | boolean | — | Controlled or uncontrolled checked state. |
| onCheckedChange | (checked: boolean, details) => void | — | Called when the checked state changes (Base UI signature). |
| indeterminate | boolean | false | Indeterminate state: aria-checked="mixed" with a dash icon. |
| disabled | boolean | false | Disables interaction and toggling; sets aria-disabled. |
| readOnly / required | boolean | false | Read-only or required state (form semantics). |
| name / value | string | — | Form submission field name and value (Base UI renders a hidden input). |
| id / className | string | — | id is passed to the root element; className applies to the outermost wrapper. |

## Accessibility and keyboard

### Accessibility

- Renders an element with role="checkbox" plus a hidden input; aria-checked is true / false / mixed.
- The label text is linked via aria-labelledby; clicking the label text toggles the checked state.
- Description is linked via aria-describedby and read by screen readers alongside the state.
- When indeterminate is true, aria-checked="mixed" matches the visual dash icon.
- Disabled state sets aria-disabled="true"; clicking either the root or the label will not toggle it.

### Keyboard

- **`Tab`**: Move to the next control
- **`Space`**: Toggle checked / unchecked

## Do / Don't

### Recommended

- Use one sentence to state what checking does, such as "Send a digest every week".
- When several options belong to one group, add an "Select all" parent and use indeterminate correctly.
- Defaults should match most users' expectations to reduce unnecessary actions.

### Avoid

- Don't use Checkbox for settings that take effect immediately; use Switch with save or instant feedback.
- Don't use indeterminate to mean "disabled" or "loading".
- Don't make the label depend on the description to be understood; the label must make sense on its own.

---

[Back to docs index](/llms.txt)
