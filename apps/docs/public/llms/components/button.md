# Button

Native action button with four variants, platform touch targets, loading state and hairline borders.

Preview · React Native scope: 14 components + theme, not Web parity; Android device and screen-reader verification pending.

PLATE 01ButtonREACT NATIVE · PREVIEW

Four variants with loading, disabled and icon slots.#button

## Usage

**SaveBar.tsx**

```
import { Button } from "@visible-ui/native/button";

<Button variant="primary" onPress={save} loading={saving}>
  Save changes
</Button>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| variant | "primary" \| "secondary" \| "ghost" \| "danger" | "primary" | Color weight from the shared token palette. |
| size | "sm" \| "md" \| "lg" | "md" | sm/md use the platform touch target (44pt iOS / 48dp Android); lg adds 8. |
| loading | boolean | false | Shows ActivityIndicator, disables press and sets accessibilityState.busy. |
| iconStart / iconEnd | ReactNode | — | Decorative nodes hidden from assistive technology; iconEnd hides while loading. |
| fullWidth | boolean | false | Stretch to the container width. |
| disabled | boolean | false | Disables interaction and sets accessibilityState.disabled. |

## Touch and accessibility

- Renders a Pressable with role="button"; the label defaults to the text child, or pass accessibilityLabel for icon-rich content.
- Minimum hit area is 44×44pt on iOS and 48×48dp on Android; 0 radius; hairline border from the theme.
- Loading exposes busy and disabled states; pressed colors come from the Pressable pressed state.

## Verification status

Tokens, API, accessibility attributes, touch targets and state transitions are covered by unit tests and the apps/native-smoke gallery. iOS device rendering, component screenshots, a screen recording, App Launch lifecycle timing and 1 s CPU/memory samples were captured on a physical iPhone 12 (iOS 27.2.1) and are stored in apps/native-smoke/evidence and docs/internal/research/charts-perf/device-ios.md; Android device rendering, VoiceOver/TalkBack spoken interaction, native per-frame profiling and screen-reader recordings remain unverified in the verification record.

## Mobile (React Native)

Native action button with four variants, platform touch targets, loading state and hairline borders.

Preview · React Native scope: 14 components + theme, not Web parity; Android device and screen-reader verification pending.

PLATE 01ButtonREACT NATIVE · PREVIEW

Four variants with loading, disabled and icon slots.#button

## Usage

**SaveBar.tsx**

```
import { Button } from "@visible-ui/native/button";

<Button variant="primary" onPress={save} loading={saving}>
  Save changes
</Button>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| variant | "primary" \| "secondary" \| "ghost" \| "danger" | "primary" | Color weight from the shared token palette. |
| size | "sm" \| "md" \| "lg" | "md" | sm/md use the platform touch target (44pt iOS / 48dp Android); lg adds 8. |
| loading | boolean | false | Shows ActivityIndicator, disables press and sets accessibilityState.busy. |
| iconStart / iconEnd | ReactNode | — | Decorative nodes hidden from assistive technology; iconEnd hides while loading. |
| fullWidth | boolean | false | Stretch to the container width. |
| disabled | boolean | false | Disables interaction and sets accessibilityState.disabled. |

## Touch and accessibility

- Renders a Pressable with role="button"; the label defaults to the text child, or pass accessibilityLabel for icon-rich content.
- Minimum hit area is 44×44pt on iOS and 48×48dp on Android; 0 radius; hairline border from the theme.
- Loading exposes busy and disabled states; pressed colors come from the Pressable pressed state.

## Verification status

Tokens, API, accessibility attributes, touch targets and state transitions are covered by unit tests and the apps/native-smoke gallery. iOS device rendering, component screenshots, a screen recording, App Launch lifecycle timing and 1 s CPU/memory samples were captured on a physical iPhone 12 (iOS 27.2.1) and are stored in apps/native-smoke/evidence and docs/internal/research/charts-perf/device-ios.md; Android device rendering, VoiceOver/TalkBack spoken interaction, native per-frame profiling and screen-reader recordings remain unverified in the verification record.
---

[Back to docs index](/llms.txt)
