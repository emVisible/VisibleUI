# TextField

Single-line input field that wraps label, description, error and affixes in one field shell.

## Live demo

Type a value, or toggle field size, error and disabled states.

```
<TextField
  label="Workspace name"
  description="Shown in the sidebar and invitation emails."
  placeholder="e.g. Ametrine"
  leading={<Search size={14} />}
/>
```

## States

- **Default**
- **With description**
- **Required**
- **Error**
- **Disabled**
- **sm · 32px**
- **Leading icon**
- **Affixes**

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| label | ReactNode | — | Field label linked to the input via htmlFor. |
| description | ReactNode | — | Supporting description linked via aria-describedby; hidden when error is present. |
| error | ReactNode | — | Error message; replaces the description and sets aria-invalid when present. |
| size | "sm" \| "md" | "md" | Control height 32 / 36px. |
| leading / trailing | ReactNode | — | Leading and trailing content inside the control; leading is wrapped in aria-hidden. |
| containerClassName | string | — | className for the outer field container; className applies to the input itself. |
| id | string | — | Custom input id; generated with useId by default so it never collides. |
| …rest | InputHTMLAttributes | — | Remaining native input attributes (placeholder, value, onChange, name and more) are forwarded as-is. |

## Accessibility and keyboard

### Accessibility

- label links to the generated id via htmlFor; provide aria-label when there is no visible label.
- description and error share aria-describedby; when an error appears the description is temporarily hidden to avoid duplicate announcements.
- When error is present it sets aria-invalid="true", switches the border to the danger token and updates the focus ring color.
- required sets both the native required attribute and the aria-hidden visual asterisk.
- The focus ring is drawn on the whole control shell (:focus-within), not a thin native outline.

### Keyboard

- **`Tab`**: Enter / leave the field
- **`Shift` + `Tab`**: Return to the previous field
- **`⌘` + `A`**: Select all text

## Do / Don't

### Recommended

- Always provide a visible label; use description for format or impact instead of repeating the label.
- Error messages should explain the cause and fix, such as "Enter a valid email address".
- Leading icons are decorative only (like a search magnifier); put meaningful units in trailing.

### Avoid

- Don't use placeholder in place of a label; the hint disappears once you type.
- Don't rely on a red border alone for errors; always provide error text and aria-invalid.
- Don't stack conflicting error messages beside a field; show only the most important issue at a time.

---

[Back to docs index](/llms.txt)
