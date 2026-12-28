# Tabs

Underline tabs with a scrollable tab list, controlled or uncontrolled state and accessible tab semantics.

Preview · React Native scope: 14 components + theme, not Web parity; Android device and screen-reader verification pending.

PLATE 32TabsREACT NATIVE · PREVIEW

Underlined tab list with three triggers and a content panel.#tabs

## Usage

**Sections.tsx**

```
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@visible-ui/native/tabs";

<Tabs defaultValue="overview" onValueChange={setTab}>
  <TabsList accessibilityLabel="Sections">
    <TabsTrigger value="overview">Overview</TabsTrigger>
    <TabsTrigger value="activity">Activity</TabsTrigger>
  </TabsList>
  <TabsContent value="overview">…</TabsContent>
  <TabsContent value="activity">…</TabsContent>
</Tabs>;
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| value / defaultValue / onValueChange | string / string / (value: string) => void | — | Controlled or uncontrolled selected tab. |
| TabsList accessibilityLabel | string | — | Names the tab list region. |
| TabsTrigger value / disabled | string / boolean | — | Tab identity and disabled state; minimum height is the platform touch target. |
| TabsContent value | string | — | Renders only when it matches the active tab. |

## Touch and accessibility

- TabsList is role="tablist" inside a horizontal ScrollView; triggers are role="tab" with aria-selected and aria-disabled.
- Active underline is 2px accent.default; inactive underline is transparent so layout does not shift.

## Verification status

Tokens, API, accessibility attributes, touch targets and state transitions are covered by unit tests and the apps/native-smoke gallery. iOS device rendering, component screenshots, a screen recording, App Launch lifecycle timing and 1 s CPU/memory samples were captured on a physical iPhone 12 (iOS 27.2.1) and are stored in apps/native-smoke/evidence and docs/internal/research/charts-perf/device-ios.md; Android device rendering, VoiceOver/TalkBack spoken interaction, native per-frame profiling and screen-reader recordings remain unverified in the verification record.

## Mobile (React Native)

Underline tabs with a scrollable tab list, controlled or uncontrolled state and accessible tab semantics.

Preview · React Native scope: 14 components + theme, not Web parity; Android device and screen-reader verification pending.

PLATE 32TabsREACT NATIVE · PREVIEW

Underlined tab list with three triggers and a content panel.#tabs

## Usage

**Sections.tsx**

```
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@visible-ui/native/tabs";

<Tabs defaultValue="overview" onValueChange={setTab}>
  <TabsList accessibilityLabel="Sections">
    <TabsTrigger value="overview">Overview</TabsTrigger>
    <TabsTrigger value="activity">Activity</TabsTrigger>
  </TabsList>
  <TabsContent value="overview">…</TabsContent>
  <TabsContent value="activity">…</TabsContent>
</Tabs>;
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| value / defaultValue / onValueChange | string / string / (value: string) => void | — | Controlled or uncontrolled selected tab. |
| TabsList accessibilityLabel | string | — | Names the tab list region. |
| TabsTrigger value / disabled | string / boolean | — | Tab identity and disabled state; minimum height is the platform touch target. |
| TabsContent value | string | — | Renders only when it matches the active tab. |

## Touch and accessibility

- TabsList is role="tablist" inside a horizontal ScrollView; triggers are role="tab" with aria-selected and aria-disabled.
- Active underline is 2px accent.default; inactive underline is transparent so layout does not shift.

## Verification status

Tokens, API, accessibility attributes, touch targets and state transitions are covered by unit tests and the apps/native-smoke gallery. iOS device rendering, component screenshots, a screen recording, App Launch lifecycle timing and 1 s CPU/memory samples were captured on a physical iPhone 12 (iOS 27.2.1) and are stored in apps/native-smoke/evidence and docs/internal/research/charts-perf/device-ios.md; Android device rendering, VoiceOver/TalkBack spoken interaction, native per-frame profiling and screen-reader recordings remain unverified in the verification record.
---

[Back to docs index](/llms.txt)
