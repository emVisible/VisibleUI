# Select

Single-select dropdown with keyboard support, type-ahead and an empty state.

## Live demo

Click or use the keyboard to open the list; try arrow keys to highlight, Enter to select, Esc to close and letter keys to type ahead.

```
<Select
  label="Font stack"
  description="Used for body and interface text."
  placeholder="Choose a font stack"
  options={options}
  value={value}
  onValueChange={setValue}
/>
```

## States

- **Default · placeholder**
- **Selected value**
- **sm · 32px**
- **With description**
- **Error**
- **Disabled**

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| Select · portalContainer | PortalContainer | document.body | Optional mount target for the portal (HTMLElement, ShadowRoot, ref or null). Defaults to document.body. |
| options | { value: string; label: ReactNode; disabled?: boolean }[] | — | List of options; shows emptyMessage when the array is empty. |
| value / defaultValue | string \| null | — | Controlled / uncontrolled value; null shows the placeholder. |
| onValueChange | (value: string \| null) => void | — | Called when the selected option changes, with the option value as argument. |
| placeholder | ReactNode | — | Hint text inside the trigger when nothing is selected. |
| label | ReactNode | — | Field label linked to the trigger via htmlFor. |
| description / error | ReactNode | — | Description or error linked via aria-describedby; sets aria-invalid on error. |
| size | "sm" \| "md" | "md" | Trigger height 32 / 36px. |
| disabled / required | boolean | — | Disabled or required state. |
| name | string | — | Form field name (Base UI renders a hidden input for submission). |
| aria-label / aria-labelledby | string | — | Provide an accessible name when there is no visible label. |
| className / triggerClassName | string | — | Applied to the outer field container and the trigger button respectively. |
| side | "top" \| "bottom" | "bottom" | Preferred direction for the popup list. |
| alignItemWithTrigger | boolean | false | Aligns the selected item with the trigger text (native Base UI behavior). |
| emptyMessage | ReactNode | "No options" | Empty-state message when options is empty. |

## Accessibility and keyboard

### Accessibility

- The trigger is a button with role="combobox", aria-haspopup="listbox" and aria-expanded.
- label links to the trigger id via htmlFor; description and error are linked via aria-describedby.
- The popup list uses role="listbox" and role="option", selected items carry aria-selected, and disabled items skip selection.
- The popup mounts to body through a Portal but stays within the root data-mode CSS variable scope.
- Disabled state uses native disabled / aria-disabled so the trigger cannot open the list.

### Keyboard

- **`Enter` + `Space` + `↓`**: Open the list and highlight the current item
- **`↑` + `↓`**: Move the highlight between options
- **`Home` + `End`**: Jump to the first / last item
- **`a–z`**: Type-ahead lookup by option text (built into Base UI)
- **`Enter`**: Select the highlighted option and close the list
- **`Esc`**: Close the list and return focus to the trigger

## Do / Don't

### Recommended

- Use Select when there are up to 10–15 options; for longer lists consider a searchable picker or filtering.
- Give explicit placeholder copy such as "Choose a font stack" rather than "Select".
- Keep disabled options in the list to help users understand why they are unavailable.

### Avoid

- Don't use Select for binary toggles; use Switch.
- Don't omit label; when there is no visible space, provide at least aria-label.
- Don't rely on placeholder to convey the field's purpose; it disappears after selection.

---

[Back to docs index](/llms.txt)
