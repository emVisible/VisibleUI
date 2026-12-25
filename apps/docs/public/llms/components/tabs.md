# Tabs

Underlined tabs for switching between peer content in the same region.

## Live demo

Click a tab, or focus it and use ← → to switch. The active state is a 2px muted purple underline; try the fourth, disabled tab.

```
<Tabs defaultValue="overview">
  <TabsList aria-label="Token scope">
    <TabsTrigger value="overview">Overview</TabsTrigger>
    <TabsTrigger value="tokens">Tokens</TabsTrigger>
    <TabsTrigger value="a11y">Accessibility</TabsTrigger>
  </TabsList>
  <TabsContent value="overview">…</TabsContent>
  <TabsContent value="tokens">…</TabsContent>
  <TabsContent value="a11y">…</TabsContent>
</Tabs>
```

## States

- **Default · active / inactive / disabled**
- **Manual activation (activateOnFocus=false)**

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| Tabs · defaultValue / value | string \| number \| null | — | Default or controlled active tab value. |
| Tabs · onValueChange | (value, details) => void | — | Called when the active tab changes (Base UI signature). |
| Tabs · orientation | "horizontal" \| "vertical" | "horizontal" | Orientation; affects arrow keys and aria-orientation. |
| TabsList · activateOnFocus | boolean | true | Whether arrow-key focus movement activates the tab immediately (enabled by default in this library). |
| TabsList · loopFocus | boolean | true | Whether focus wraps at the first and last tabs. |
| TabsTrigger · value | string \| number | — | Required. Value for the tab, matched with the panel value. |
| TabsTrigger · disabled | boolean | false | Disabled tab: aria-disabled, focusable but not activatable. |
| TabsContent · value | string \| number | — | Required. Panel matched to the tab value. |
| TabsContent · keepMounted | boolean | false | Whether inactive panels stay in the DOM (to preserve internal state). |

## Accessibility & keyboard

### Accessibility

- The tab list root has role="tablist" and panels have role="tabpanel", both with aria-orientation.
- Tabs use aria-selected and aria-controls; panels use aria-labelledby and tabIndex=0 so Tab enters the content.
- Roving tabindex: only the current tab has tabIndex=0, and the rest are -1.
- Arrow keys move focus between tabs and activate automatically; Home / End jump to the ends; loopFocus wraps by default.
- Disabled tabs stay in the DOM to be discoverable but cannot be selected; inactive panels are unmounted or hidden and removed from the accessibility tree.

### Keyboard

- **`←` + `→`**: Switch to the adjacent tab (auto-activates)
- **`Home` + `End`**: Jump to the first / last tab
- **`Tab`**: Move from the tab list into the current panel content
- **`Enter` + `Space`**: Activate the focused tab when activateOnFocus=false

## Do / Don't

### Recommended

- Use for switching between peer, mutually exclusive content: Overview / Tokens / Accessibility.
- Keep tab labels to short 2–6 character words, ordered by content grouping.
- When a panel has a lot of content, ensure the first focusable element follows the tabs.

### Avoid

- Don't use Tabs for page-level navigation — use links (hash routing or a router).
- Don't place more than 7 tabs at once; split larger groups into a sidebar or Select.
- Don't hide the current active state; background and text contrast changes must be clearly visible.

## Mobile (React Native)

Underline tabs with a scrollable tab list, controlled or uncontrolled state and accessible tab semantics.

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
