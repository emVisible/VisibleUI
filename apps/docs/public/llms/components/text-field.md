# TextField

Single-line input field that wraps label, description, error and affixes in one field shell.

PLATE 12TextFieldWEB · REACT 19

Default, filled, error and disabled fields in sm / md with label, description and leading icon.#text-field

## Playground

Type a value, or toggle field size, error and disabled states.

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

## Mobile (React Native)

Single-line input with token border, focus color, label/description/error shell and optional affixes. Use standalone or inside Field.

Preview · React Native scope: 14 components + theme, not Web parity; Android device and screen-reader verification pending.

PLATE 12TextFieldREACT NATIVE · PREVIEW

Single-line field with label, value and helper text.#text-field

## Usage

**Workspace.tsx**

```
import { TextField } from "@visible-ui/native/text-field";

<TextField
  label="Workspace"
  description="Lowercase letters only"
  value={name}
  onChangeText={setName}
  required
  autoCapitalize="none"
/>;
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| label / description / error | ReactNode | — | Shell copy; when nested in Field, Field's values are used instead. |
| size | "sm" \| "md" | "md" | Height 44/48 minimum + 4 for md? sm = touch target, md = touch target + 4. |
| leading / trailing | ReactNode | — | Decorative affixes inside the control, hidden from assistive technology. |
| disabled | boolean | false | Sets editable=false, accessibilityState.disabled and dims the shell. |
| onChangeText / value / placeholder | TextInputProps | — | All remaining native TextInput props are forwarded (keyboardType, autoCapitalize, onSubmitEditing…). |

## Touch and accessibility

- Accessible name comes from label; error / description are passed as accessibilityHint; invalid sets aria-invalid.
- Focus switches the hairline border to accent.default; error uses status.dangerFg.
- Height is derived from the platform touch target and font sizes come from token typography.

## Verification status

Tokens, API, accessibility attributes, touch targets and state transitions are covered by unit tests and the apps/native-smoke gallery. iOS device rendering, component screenshots, a screen recording, App Launch lifecycle timing and 1 s CPU/memory samples were captured on a physical iPhone 12 (iOS 27.2.1) and are stored in apps/native-smoke/evidence and docs/internal/research/charts-perf/device-ios.md; Android device rendering, VoiceOver/TalkBack spoken interaction, native per-frame profiling and screen-reader recordings remain unverified in the verification record.
---

[Back to docs index](/llms.txt)
