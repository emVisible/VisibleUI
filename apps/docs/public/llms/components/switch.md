# Switch

Binary setting switch. The full row is the switch, so small native switches still meet the touch target.

Preview · React Native scope: 14 components + theme, not Web parity; Android device and screen-reader verification pending.

PLATE 10SwitchREACT NATIVE · PREVIEW

On, off and disabled binary settings.#switch

## Usage

**AutoSave.tsx**

```
import { Switch } from "@visible-ui/native/switch";

<Switch
  label="Auto-save"
  description="Write to the local draft immediately."
  checked={autoSave}
  onCheckedChange={setAutoSave}
/>;
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| checked / defaultChecked / onCheckedChange | boolean / boolean / (checked: boolean) => void | — | Controlled or uncontrolled state. |
| label / description | ReactNode | — | Label is the accessible name; description becomes accessibilityHint. |
| disabled | boolean | false | Disables toggling and dims the row. |

## Touch and accessibility

- The row is a Pressable with role="switch"; the native Switch is visual-only (accessible=false) to avoid duplicate announcements.
- Track colors: border.control / accent.default; thumb: bg.raised / accent.on.

## Verification status

Tokens, API, accessibility attributes, touch targets and state transitions are covered by unit tests and the apps/native-smoke gallery. iOS device rendering, component screenshots, a screen recording, App Launch lifecycle timing and 1 s CPU/memory samples were captured on a physical iPhone 12 (iOS 27.2.1) and are stored in apps/native-smoke/evidence and docs/internal/research/charts-perf/device-ios.md; Android device rendering, VoiceOver/TalkBack spoken interaction, native per-frame profiling and screen-reader recordings remain unverified in the verification record.

## Mobile (React Native)

Binary setting switch. The full row is the switch, so small native switches still meet the touch target.

Preview · React Native scope: 14 components + theme, not Web parity; Android device and screen-reader verification pending.

PLATE 10SwitchREACT NATIVE · PREVIEW

On, off and disabled binary settings.#switch

## Usage

**AutoSave.tsx**

```
import { Switch } from "@visible-ui/native/switch";

<Switch
  label="Auto-save"
  description="Write to the local draft immediately."
  checked={autoSave}
  onCheckedChange={setAutoSave}
/>;
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| checked / defaultChecked / onCheckedChange | boolean / boolean / (checked: boolean) => void | — | Controlled or uncontrolled state. |
| label / description | ReactNode | — | Label is the accessible name; description becomes accessibilityHint. |
| disabled | boolean | false | Disables toggling and dims the row. |

## Touch and accessibility

- The row is a Pressable with role="switch"; the native Switch is visual-only (accessible=false) to avoid duplicate announcements.
- Track colors: border.control / accent.default; thumb: bg.raised / accent.on.

## Verification status

Tokens, API, accessibility attributes, touch targets and state transitions are covered by unit tests and the apps/native-smoke gallery. iOS device rendering, component screenshots, a screen recording, App Launch lifecycle timing and 1 s CPU/memory samples were captured on a physical iPhone 12 (iOS 27.2.1) and are stored in apps/native-smoke/evidence and docs/internal/research/charts-perf/device-ios.md; Android device rendering, VoiceOver/TalkBack spoken interaction, native per-frame profiling and screen-reader recordings remain unverified in the verification record.
---

[Back to docs index](/llms.txt)
