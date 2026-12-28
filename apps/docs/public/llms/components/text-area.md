# TextArea

Multiline text input that reuses the TextField field shell and validation semantics.

PLATE 11TextAreaWEB · REACT 19

Multiline field with label, description and prefilled text.#text-area

## Playground

Four rows by default with vertical drag resize; toggle error and disabled states.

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
