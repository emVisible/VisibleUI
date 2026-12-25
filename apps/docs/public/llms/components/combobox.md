# Combobox

Searchable single- or multi-select combobox with async search, loading and error states.

## Live demo

Typing a name simulates a 220ms async search; toggle the directory error to preview the err state. The second combobox shows multi-select chips, individual removal and clear-all.

```
<Combobox
  label="Approver"
  options={options}
  value={value}
  onValueChange={setValue}
  onInputValueChange={search}
  loading={loading}
  loadError={error}
  error={fieldError}
  description="Search directory members asynchronously"
/>

<Combobox
  label="Notification channels"
  options={channelOptions}
  multiple
  defaultValue={["email", "slack"]}
/>
```

## States and specs

State comparison for the standalone field shell and multi-select chips; field validation and popup async states are expressed separately.

- **Default + description**
- **Required**
- **Error**
- **Disabled**
- **Multi-select**

## Multi-select and controlled usage

Multi-select values are always string[]; single-select is string | null and returns to null when cleared.

**Controlled multi-select**

```
const [channels, setChannels] = useState<string[]>(["email"]);
<Combobox
  label="Notification channels"
  options={channelOptions}
  multiple
  value={channels}
  onValueChange={(next) => setChannels(Array.isArray(next) ? next : [])}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| Combobox · portalContainer | PortalContainer | document.body | Optional mount target for the portal (HTMLElement, ShadowRoot, ref or null). Defaults to document.body. |
| options | ComboboxOption[] | — | Option array: { value, label, description?, disabled? }. value is the form and controlled value; label is displayed and used for default filtering. |
| multiple | boolean | false | Enables multi-select; selected items appear as chips that can be removed individually or cleared. |
| value / defaultValue | string \| string[] \| null | — | string \| null for single-select, string[] for multi-select; uncontrolled when value is omitted. |
| onValueChange | (value: string \| string[] \| null) => void | — | Called when the value changes after selecting, deselecting or clearing. |
| onInputValueChange | (value: string) => void | — | Fires when the input text changes, for async search; sync options yourself when the initial input value does not include the selected label. |
| filter | boolean \| ((option, query) => boolean) | true | true uses Base UI's default filtering; false disables internal filtering so the caller updates options from input; a function provides custom matching. |
| loading / loadError | boolean / ReactNode | — | Async search state. loading shows a loading row in the popup and sets aria-busy; loadError shows an error message without the empty state. |
| label / description / error | ReactNode | — | Built-in field shell: the label links to the input automatically, description and error enter aria-describedby, and error also sets aria-invalid. |
| placeholder / emptyMessage / loadingMessage | string / ReactNode / ReactNode | "No results" / "Searching…" | Copy for the input placeholder, empty results and loading state. |
| size | "sm" \| "md" | "md" | Control height 32px / 36px. |
| clearLabel / toggleLabel | string | — | Accessible names for the clear and toggle buttons; defaults to VisibleUIProvider messages.comboboxClear / comboboxToggle. |
| open / onOpenChange | boolean / (open: boolean) => void | — | Controlled popup open state; uncontrolled when open is omitted. |
| disabled / required / name / id | Native semantic attributes | — | required shows * in the label and sets required; name is written to a hidden form input for submission. |
| className / inputClassName | string | — | className merges into the outer.vis-field; inputClassName merges into.vis-combobox__input. |
| side / autoHighlight | "top" \| "bottom" / boolean | "bottom" / false | Popup direction and whether to auto-highlight the first match. |

## Accessibility and keyboard

### Accessibility

- The input has role="combobox", aria-expanded, aria-haspopup="listbox" and aria-controls; the list uses role="listbox" and options use role="option" with aria-selected/aria-disabled.
- Async states are announced through the Base UI Status region (loading, error or empty results appear when the list is empty) without removing the whole popup from the screen reader tree.
- The multi-select chip container has toolbar semantics, each remove button exposes "Remove + chip label", and the clear and toggle buttons have localized accessible names.
- After Esc closes the popup focus stays on the input; outside clicks are handled by Base UI; disabled options cannot be selected but remain perceivable to screen readers.
- Field errors are linked via aria-invalid and aria-describedby, with input and error text both visible rather than relying on color.

### Keyboard

- **`ArrowDown` + `ArrowUp`**: Open the popup or move the option highlight
- **`Enter`**: Select the currently highlighted option
- **`Esc`**: Close the popup and return focus to the input
- **`Backspace`**: Remove the last chip / selected item when the multi-select input is empty
- **`Tab`**: Leave the combobox and close the popup

## Do / Don't

### Recommended

- Use Combobox when there are many options or you need search or async loading; keep Select for dropdowns with a small fixed set of options.
- During async search, give clear feedback with loading and loadError, and keep the selected option so its chip does not disappear while results refresh.
- Use multi-select chips for 2–4 short values; for very long or numerous values consider a checkbox group in a list or drawer.

### Avoid

- Don't show a blank popup when options is empty; provide emptyMessage or loadingMessage.
- Don't mix up error and loadError: put field validation errors in error and remote directory errors in loadError.
- Don't rely on placeholder as a label; provide aria-label when there is no visible label.

---

[Back to docs index](/llms.txt)
