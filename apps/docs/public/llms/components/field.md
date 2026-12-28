# Field

Form field shell: renders label, control, description or error and shares state with a nested TextField / TextArea.

Preview · React Native scope: 14 components + theme, not Web parity; Android device and screen-reader verification pending.

PLATE 05FieldREACT NATIVE · PREVIEW

Field compound: label, required input and helper description.#field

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

## Mobile (React Native)

Form field shell: renders label, control, description or error and shares state with a nested TextField / TextArea.

Preview · React Native scope: 14 components + theme, not Web parity; Android device and screen-reader verification pending.

PLATE 05FieldREACT NATIVE · PREVIEW

Field compound: label, required input and helper description.#field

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
