# TextField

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
