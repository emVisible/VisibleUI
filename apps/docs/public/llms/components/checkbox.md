# Checkbox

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
