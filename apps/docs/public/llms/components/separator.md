# Separator

Physical device hairline for dividing content or toolbar groups, horizontal or vertical.

Preview · React Native scope: 14 components + theme, not Web parity; Android device and screen-reader verification pending.

PLATE 25SeparatorREACT NATIVE · PREVIEW

Hairline rule between two content blocks.#separator

## Usage

**Divider.tsx**

```
import { Separator } from "@visible-ui/native/separator";

<Separator />
<Separator orientation="vertical" />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| orientation | "horizontal" \| "vertical" | "horizontal" | Stretches across or along the flex container. |
| decorative | boolean | false | Removes the rule from the accessibility tree. |

## Touch and accessibility

- Uses StyleSheet.hairlineWidth (one device pixel) and borderSubtle, matching the Web 1px rule.
- Decorative separators are hidden from assistive technology; structural rules expose a separator label.

## Verification status

Tokens, API, accessibility attributes, touch targets and state transitions are covered by unit tests and the apps/native-smoke gallery. iOS device rendering, component screenshots, a screen recording, App Launch lifecycle timing and 1 s CPU/memory samples were captured on a physical iPhone 12 (iOS 27.2.1) and are stored in apps/native-smoke/evidence and docs/internal/research/charts-perf/device-ios.md; Android device rendering, VoiceOver/TalkBack spoken interaction, native per-frame profiling and screen-reader recordings remain unverified in the verification record.

## Mobile (React Native)

Physical device hairline for dividing content or toolbar groups, horizontal or vertical.

Preview · React Native scope: 14 components + theme, not Web parity; Android device and screen-reader verification pending.

PLATE 25SeparatorREACT NATIVE · PREVIEW

Hairline rule between two content blocks.#separator

## Usage

**Divider.tsx**

```
import { Separator } from "@visible-ui/native/separator";

<Separator />
<Separator orientation="vertical" />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| orientation | "horizontal" \| "vertical" | "horizontal" | Stretches across or along the flex container. |
| decorative | boolean | false | Removes the rule from the accessibility tree. |

## Touch and accessibility

- Uses StyleSheet.hairlineWidth (one device pixel) and borderSubtle, matching the Web 1px rule.
- Decorative separators are hidden from assistive technology; structural rules expose a separator label.

## Verification status

Tokens, API, accessibility attributes, touch targets and state transitions are covered by unit tests and the apps/native-smoke gallery. iOS device rendering, component screenshots, a screen recording, App Launch lifecycle timing and 1 s CPU/memory samples were captured on a physical iPhone 12 (iOS 27.2.1) and are stored in apps/native-smoke/evidence and docs/internal/research/charts-perf/device-ios.md; Android device rendering, VoiceOver/TalkBack spoken interaction, native per-frame profiling and screen-reader recordings remain unverified in the verification record.
---

[Back to docs index](/llms.txt)
