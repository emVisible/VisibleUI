# Card

Flat surface with a hairline border and zero radius. Compose header, title, description, body and footer.

Preview · React Native scope: 14 components + theme, not Web parity; Android device and screen-reader verification pending.

PLATE 23CardREACT NATIVE · PREVIEW

Header, body and footer composed inside one bordered panel.#card

## Usage

**Brief.tsx**

```
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@visible-ui/native/card";
import { Button } from "@visible-ui/native/button";

<Card padding="md">
  <CardHeader>
    <CardTitle>Project brief</CardTitle>
    <CardDescription>Editorial by default</CardDescription>
  </CardHeader>
  <CardContent>Body copy</CardContent>
  <CardFooter>
    <Button>Open</Button>
  </CardFooter>
</Card>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| padding | "none" \| "sm" \| "md" \| "lg" | "md" | Maps to spacing tokens 0 / 12 / 16 / 24. |
| CardTitle heading / level | boolean / 2 \| 3 \| 4 | true / 3 | Sets accessibilityRole="header" by default. |

## Touch and accessibility

- Cards are non-interactive containers; don't attach onPress to the card itself — use a Button or Link inside for a ≥44pt target.
- Elevation uses surface step + hairline border; no shadows, no radius.

## Verification status

Tokens, API, accessibility attributes, touch targets and state transitions are covered by unit tests and the apps/native-smoke gallery. iOS device rendering, component screenshots, a screen recording, App Launch lifecycle timing and 1 s CPU/memory samples were captured on a physical iPhone 12 (iOS 27.2.1) and are stored in apps/native-smoke/evidence and docs/internal/research/charts-perf/device-ios.md; Android device rendering, VoiceOver/TalkBack spoken interaction, native per-frame profiling and screen-reader recordings remain unverified in the verification record.

## Mobile (React Native)

Flat surface with a hairline border and zero radius. Compose header, title, description, body and footer.

Preview · React Native scope: 14 components + theme, not Web parity; Android device and screen-reader verification pending.

PLATE 23CardREACT NATIVE · PREVIEW

Header, body and footer composed inside one bordered panel.#card

## Usage

**Brief.tsx**

```
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@visible-ui/native/card";
import { Button } from "@visible-ui/native/button";

<Card padding="md">
  <CardHeader>
    <CardTitle>Project brief</CardTitle>
    <CardDescription>Editorial by default</CardDescription>
  </CardHeader>
  <CardContent>Body copy</CardContent>
  <CardFooter>
    <Button>Open</Button>
  </CardFooter>
</Card>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| padding | "none" \| "sm" \| "md" \| "lg" | "md" | Maps to spacing tokens 0 / 12 / 16 / 24. |
| CardTitle heading / level | boolean / 2 \| 3 \| 4 | true / 3 | Sets accessibilityRole="header" by default. |

## Touch and accessibility

- Cards are non-interactive containers; don't attach onPress to the card itself — use a Button or Link inside for a ≥44pt target.
- Elevation uses surface step + hairline border; no shadows, no radius.

## Verification status

Tokens, API, accessibility attributes, touch targets and state transitions are covered by unit tests and the apps/native-smoke gallery. iOS device rendering, component screenshots, a screen recording, App Launch lifecycle timing and 1 s CPU/memory samples were captured on a physical iPhone 12 (iOS 27.2.1) and are stored in apps/native-smoke/evidence and docs/internal/research/charts-perf/device-ios.md; Android device rendering, VoiceOver/TalkBack spoken interaction, native per-frame profiling and screen-reader recordings remain unverified in the verification record.
---

[Back to docs index](/llms.txt)
