# TextArea

Multiline input sharing TextField's label/description/error shell and validation semantics.

Preview · React Native scope: 14 components + theme, not Web parity; Android device and screen-reader verification pending.

PLATE 11TextAreaREACT NATIVE · PREVIEW

Multiline field with label, description and prefilled text.#text-area

## Usage

**Notes.tsx**

```
import { TextArea } from "@visible-ui/native/text-area";

<TextArea
  label="Notes"
  description="Visible to your team"
  value={notes}
  onChangeText={setNotes}
  numberOfLines={5}
/>;
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| label / description / error | ReactNode | — | Standalone shell copy or inherited from a parent Field. |
| numberOfLines | number | 4 | Initial visible rows; the control has a token-derived 96px minimum height. |
| disabled | boolean | false | Disables editing and announces the state. |
| multiline props | TextInputProps | — | Other multiline TextInput properties are forwarded. |

## Touch and accessibility

- textAlignVertical="top" keeps Android text aligned to the top; label / hint / invalid wiring matches TextField.
- Errors render with role="alert" and are announced politely.

## Verification status

Tokens, API, accessibility attributes, touch targets and state transitions are covered by unit tests and the apps/native-smoke gallery. iOS device rendering, component screenshots, a screen recording, App Launch lifecycle timing and 1 s CPU/memory samples were captured on a physical iPhone 12 (iOS 27.2.1) and are stored in apps/native-smoke/evidence and docs/internal/research/charts-perf/device-ios.md; Android device rendering, VoiceOver/TalkBack spoken interaction, native per-frame profiling and screen-reader recordings remain unverified in the verification record.

## Mobile (React Native)

Multiline input sharing TextField's label/description/error shell and validation semantics.

Preview · React Native scope: 14 components + theme, not Web parity; Android device and screen-reader verification pending.

PLATE 11TextAreaREACT NATIVE · PREVIEW

Multiline field with label, description and prefilled text.#text-area

## Usage

**Notes.tsx**

```
import { TextArea } from "@visible-ui/native/text-area";

<TextArea
  label="Notes"
  description="Visible to your team"
  value={notes}
  onChangeText={setNotes}
  numberOfLines={5}
/>;
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| label / description / error | ReactNode | — | Standalone shell copy or inherited from a parent Field. |
| numberOfLines | number | 4 | Initial visible rows; the control has a token-derived 96px minimum height. |
| disabled | boolean | false | Disables editing and announces the state. |
| multiline props | TextInputProps | — | Other multiline TextInput properties are forwarded. |

## Touch and accessibility

- textAlignVertical="top" keeps Android text aligned to the top; label / hint / invalid wiring matches TextField.
- Errors render with role="alert" and are announced politely.

## Verification status

Tokens, API, accessibility attributes, touch targets and state transitions are covered by unit tests and the apps/native-smoke gallery. iOS device rendering, component screenshots, a screen recording, App Launch lifecycle timing and 1 s CPU/memory samples were captured on a physical iPhone 12 (iOS 27.2.1) and are stored in apps/native-smoke/evidence and docs/internal/research/charts-perf/device-ios.md; Android device rendering, VoiceOver/TalkBack spoken interaction, native per-frame profiling and screen-reader recordings remain unverified in the verification record.
---

[Back to docs index](/llms.txt)
