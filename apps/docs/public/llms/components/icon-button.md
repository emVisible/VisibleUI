# IconButton

Square icon-only action for toolbars and headers. An explicit accessible label is required.

Preview · React Native scope: 14 components + theme, not Web parity; Android device and screen-reader verification pending.

PLATE 02IconButtonREACT NATIVE · PREVIEW

Square icon-only actions in primary, secondary and ghost variants.#icon-button

## Usage

**Header.tsx**

```
import { IconButton } from "@visible-ui/native/icon-button";

<IconButton label="Close panel" icon={<CloseGlyph />} onPress={close} variant="ghost" />;
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| label | string | — | Required accessible name; icon-only buttons have no visible text. |
| icon | ReactNode | — | Glyph or icon node, hidden from assistive technology. |
| variant | "primary" \| "secondary" \| "ghost" \| "danger" | "secondary" | Same palette map as Button. |
| size | "sm" \| "md" \| "lg" | "md" | sm/md are the platform touch target; lg adds 8. |
| loading / disabled | boolean | false | Shows a spinner or disables the Pressable. |

## Touch and accessibility

- Always announce the label via accessibilityLabel; the icon subtree is removed from the accessibility tree.
- Visual square and hit area stay at least 44×44pt / 48×48dp.

## Verification status

Tokens, API, accessibility attributes, touch targets and state transitions are covered by unit tests and the apps/native-smoke gallery. iOS device rendering, component screenshots, a screen recording, App Launch lifecycle timing and 1 s CPU/memory samples were captured on a physical iPhone 12 (iOS 27.2.1) and are stored in apps/native-smoke/evidence and docs/internal/research/charts-perf/device-ios.md; Android device rendering, VoiceOver/TalkBack spoken interaction, native per-frame profiling and screen-reader recordings remain unverified in the verification record.

## Mobile (React Native)

Square icon-only action for toolbars and headers. An explicit accessible label is required.

Preview · React Native scope: 14 components + theme, not Web parity; Android device and screen-reader verification pending.

PLATE 02IconButtonREACT NATIVE · PREVIEW

Square icon-only actions in primary, secondary and ghost variants.#icon-button

## Usage

**Header.tsx**

```
import { IconButton } from "@visible-ui/native/icon-button";

<IconButton label="Close panel" icon={<CloseGlyph />} onPress={close} variant="ghost" />;
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| label | string | — | Required accessible name; icon-only buttons have no visible text. |
| icon | ReactNode | — | Glyph or icon node, hidden from assistive technology. |
| variant | "primary" \| "secondary" \| "ghost" \| "danger" | "secondary" | Same palette map as Button. |
| size | "sm" \| "md" \| "lg" | "md" | sm/md are the platform touch target; lg adds 8. |
| loading / disabled | boolean | false | Shows a spinner or disables the Pressable. |

## Touch and accessibility

- Always announce the label via accessibilityLabel; the icon subtree is removed from the accessibility tree.
- Visual square and hit area stay at least 44×44pt / 48×48dp.

## Verification status

Tokens, API, accessibility attributes, touch targets and state transitions are covered by unit tests and the apps/native-smoke gallery. iOS device rendering, component screenshots, a screen recording, App Launch lifecycle timing and 1 s CPU/memory samples were captured on a physical iPhone 12 (iOS 27.2.1) and are stored in apps/native-smoke/evidence and docs/internal/research/charts-perf/device-ios.md; Android device rendering, VoiceOver/TalkBack spoken interaction, native per-frame profiling and screen-reader recordings remain unverified in the verification record.
---

[Back to docs index](/llms.txt)
