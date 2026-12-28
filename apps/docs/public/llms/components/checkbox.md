# Checkbox

Checkbox and indeterminate state control; click the label to toggle.

PLATE 03CheckboxWEB · REACT 19

Checked, indeterminate and disabled checkboxes with labels.#checkbox

## Playground

The parent "All notifications" checkbox demonstrates indeterminate: aria-checked="mixed" when partially selected, and clicking selects or clears all.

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

## Mobile (React Native)

Square checkbox with checked, unchecked and indeterminate states. The whole row is the touch target.

Preview · React Native scope: 14 components + theme, not Web parity; Android device and screen-reader verification pending.

PLATE 03CheckboxREACT NATIVE · PREVIEW

Checked, indeterminate and disabled checkboxes with labels.#checkbox

## Usage

**Digest.tsx**

```
import { Checkbox } from "@visible-ui/native/checkbox";

<Checkbox
  label="Email digest"
  description="Sent every Monday"
  defaultChecked
  onCheckedChange={setDigest}
/>;
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| checked / defaultChecked / onCheckedChange | boolean / boolean / (checked: boolean) => void | — | Controlled or uncontrolled state. |
| indeterminate | boolean | false | Visual dash and accessibilityState.checked="mixed"; pressing selects. |
| label / description | ReactNode | — | Text rows; label becomes the accessible name. |
| disabled | boolean | false | Disables toggling and announces the state. |

## Touch and accessibility

- Pressable role="checkbox" with aria-checked true / false / mixed and aria-disabled when disabled.
- The row is at least 44pt (iOS) / 48dp (Android); the 20px square box is visual only and hidden from assistive technology.

## Verification status

Tokens, API, accessibility attributes, touch targets and state transitions are covered by unit tests and the apps/native-smoke gallery. iOS device rendering, component screenshots, a screen recording, App Launch lifecycle timing and 1 s CPU/memory samples were captured on a physical iPhone 12 (iOS 27.2.1) and are stored in apps/native-smoke/evidence and docs/internal/research/charts-perf/device-ios.md; Android device rendering, VoiceOver/TalkBack spoken interaction, native per-frame profiling and screen-reader recordings remain unverified in the verification record.
---

[Back to docs index](/llms.txt)
