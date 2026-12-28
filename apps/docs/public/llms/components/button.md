# Button

Primary button for triggering actions, with four variants, three heights and loading/disabled states.

PLATE 01ButtonWEB · REACT 19

Primary, secondary, ghost and danger across sm / md / lg, with loading and disabled states.#button

## Playground

Switch variant, size and state to update the button instantly. The code panel shows minimal usage.

## States

Variant × state matrix plus three sizes. Hover and press are driven by CSS pseudo-classes; try them in the live demo above.

- **primary · default**
- **primary · loading**
- **primary · disabled**
- **secondary · default**
- **secondary · loading**
- **secondary · disabled**
- **ghost · default**
- **ghost · disabled**
- **danger · default**
- **danger · loading**
- **danger · disabled**
- **fullWidth · sm**
- **sm · 32px**
- **md · 36px**
- **lg · 40px**

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| variant | "primary" \| "secondary" \| "ghost" \| "danger" | "primary" | Visual hierarchy. primary is a solid muted purple fill; secondary has a 1px border; ghost has no border; danger has a brick-red border. |
| size | "sm" \| "md" \| "lg" | "md" | Height 32 / 36 / 40px; sm also tightens padding and font size. |
| loading | boolean | false | Shows a spinner, disables the button automatically and sets aria-busy. |
| iconStart | ReactNode | — | Decorative icon before the label, wrapped in an aria-hidden container. |
| iconEnd | ReactNode | — | Decorative icon after the label (such as an arrow). |
| fullWidth | boolean | false | Stretches to the container width. |
| disabled | boolean | false | Disabled state: not clickable or focusable. |
| type | "button" \| "submit" \| "reset" | "button" | Does not submit forms by default; set submit explicitly on submit buttons. |

## Accessibility and keyboard

### Accessibility

- Renders a native <button> with type="button" by default to avoid accidental submits in forms.
- While loading, sets both disabled and aria-busy="true" to prevent duplicate submits.
- Decorative icons live in an aria-hidden container so the button name comes only from visible text.
- Focus ring uses:focus-visible and --vis-color-focus-ring, 2px wide with a 2px offset.
- Disabled state uses fg.disabled / bg.subtle tokens instead of whole-element opacity.

### Keyboard

- **`Tab`**: Move to the next focusable control
- **`Enter`**: Activate the button
- **`Space`**: Activate the button

## Do / Don't

### Recommended

- Keep one primary action per screen; use secondary or ghost for the rest.
- Use loading for async submits and keep the label unchanged (such as "Save changes") to avoid layout shift.
- Use the danger variant for destructive actions (brick-red border, light fill on hover) together with a confirmation dialog or clear consequence text.

### Avoid

- Don't use ghost for dangerous actions, and don't fill the whole toolbar with primary buttons.
- Don't use disabled instead of validation hints; tell users why they can't continue and what to change.
- Don't put meaningless icons in buttons; icons should match the action's meaning.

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
