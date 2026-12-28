# Badge

Square mono metadata tag with six semantic tones, optional dot and icon slot.

Preview · React Native scope: 14 components + theme, not Web parity; Android device and screen-reader verification pending.

PLATE 13BadgeREACT NATIVE · PREVIEW

Status tones, dots and sizes stacked as compact labels.#badge

## Usage

**Status.tsx**

```
import { Badge } from "@visible-ui/native/badge";

<Badge tone="success" dot>Active</Badge>
<Badge tone="warning" size="md">Past due</Badge>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| tone | "neutral" \| "accent" \| "success" \| "warning" \| "danger" \| "info" | "neutral" | Maps one-to-one to Web Badge tones using soft/border/fg tokens. |
| size | "sm" \| "md" | "sm" | 20 / 24 minimum height with token padding and mono size. |
| dot | boolean | false | Leading 6px square in the current text color; hidden from assistive technology. |
| icon | ReactNode | — | Decorative leading node. |

## Touch and accessibility

- Badge is not interactive; its accessible label defaults to the text child.
- Status is always written in text as well as tone — color is never the only signal.

## Verification status

Tokens, API, accessibility attributes, touch targets and state transitions are covered by unit tests and the apps/native-smoke gallery. iOS device rendering, component screenshots, a screen recording, App Launch lifecycle timing and 1 s CPU/memory samples were captured on a physical iPhone 12 (iOS 27.2.1) and are stored in apps/native-smoke/evidence and docs/internal/research/charts-perf/device-ios.md; Android device rendering, VoiceOver/TalkBack spoken interaction, native per-frame profiling and screen-reader recordings remain unverified in the verification record.

## Mobile (React Native)

Square mono metadata tag with six semantic tones, optional dot and icon slot.

Preview · React Native scope: 14 components + theme, not Web parity; Android device and screen-reader verification pending.

PLATE 13BadgeREACT NATIVE · PREVIEW

Status tones, dots and sizes stacked as compact labels.#badge

## Usage

**Status.tsx**

```
import { Badge } from "@visible-ui/native/badge";

<Badge tone="success" dot>Active</Badge>
<Badge tone="warning" size="md">Past due</Badge>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| tone | "neutral" \| "accent" \| "success" \| "warning" \| "danger" \| "info" | "neutral" | Maps one-to-one to Web Badge tones using soft/border/fg tokens. |
| size | "sm" \| "md" | "sm" | 20 / 24 minimum height with token padding and mono size. |
| dot | boolean | false | Leading 6px square in the current text color; hidden from assistive technology. |
| icon | ReactNode | — | Decorative leading node. |

## Touch and accessibility

- Badge is not interactive; its accessible label defaults to the text child.
- Status is always written in text as well as tone — color is never the only signal.

## Verification status

Tokens, API, accessibility attributes, touch targets and state transitions are covered by unit tests and the apps/native-smoke gallery. iOS device rendering, component screenshots, a screen recording, App Launch lifecycle timing and 1 s CPU/memory samples were captured on a physical iPhone 12 (iOS 27.2.1) and are stored in apps/native-smoke/evidence and docs/internal/research/charts-perf/device-ios.md; Android device rendering, VoiceOver/TalkBack spoken interaction, native per-frame profiling and screen-reader recordings remain unverified in the verification record.
---

[Back to docs index](/llms.txt)
