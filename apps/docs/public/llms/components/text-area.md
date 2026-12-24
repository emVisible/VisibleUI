# TextArea

Multiline text input that reuses the TextField field shell and validation semantics.

## Live demo

Four rows by default with vertical drag resize; toggle error and disabled states.

```
<TextArea
  label="Usage notes"
  description="Supports Markdown, up to 280 characters."
  rows={4}
  placeholder="Describe what this workspace is for…"
/>
```

## States

- **Default**
- **With description**
- **Error**
- **Disabled**
- **Filled**
- **rows = 2**

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| label | ReactNode | — | Field label linked to the textarea via htmlFor. |
| description | ReactNode | — | Supporting description linked via aria-describedby; hidden when error is present. |
| error | ReactNode | — | Error message; replaces the description and sets aria-invalid when present. |
| rows | number | 4 | Initial number of visible rows. |
| containerClassName | string | — | className for the outer field container; className applies to the textarea itself. |
| id | string | — | Custom textarea id; generated with useId by default. |
| …rest | TextareaHTMLAttributes | — | Remaining native textarea attributes are forwarded as-is. |

## Accessibility and keyboard

### Accessibility

- Shares the field structure with TextField: label links to the id, and description and error are linked via aria-describedby.
- When an error is present it sets aria-invalid="true" and replaces description to avoid duplicate announcements.
- Disabled state uses the native disabled attribute, removing the control from tab order and form submission.
- Vertical resize is native browser behavior; user height adjustments are not blocked.
- The focus ring applies to the whole field shell and switches to the danger token on error.

### Keyboard

- **`Tab`**: Enter / leave the textarea
- **`Enter`**: Insert a line break (does not submit the form)
- **`⌘` + `Enter`**: Submits only if the host form handles it (the component does not intercept)

## Do / Don't

### Recommended

- Use TextArea for multiline or longer text such as descriptions, notes and release records.
- Use description to explain format and limits, such as whether Markdown is supported.
- Match TextArea width to other fields in the form layout so left edges align.

### Avoid

- Don't use TextArea for single-line short text (email, name); use TextField.
- Don't set rows too small, which clips content without a scroll hint.
- Don't rewrite user input inside the textarea (such as auto-capitalizing the first letter).

---

[Back to docs index](/llms.txt)
