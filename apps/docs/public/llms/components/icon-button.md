# IconButton

Square icon-only action button that requires an accessible label.

PLATE 02IconButtonWEB · REACT 19

Square icon-only actions in primary, secondary and ghost variants.#icon-button

## Playground

Square 32 / 36 / 40px, with the same four variants and all states as Button.

## States

- **ghost · default**
- **secondary · default**
- **primary · default**
- **danger · default**
- **ghost · loading**
- **secondary · disabled**
- **sm · 32px**
- **md · 36px**
- **lg · 40px**
- **primary · disabled**

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| icon | ReactNode | — | Icon element inside the button; 16px recommended (sm 14px / lg 18px). |
| label | string | — | Required. Becomes aria-label and is the only source of the accessible name. |
| variant | "primary" \| "secondary" \| "ghost" \| "danger" | "ghost" | Visual hierarchy; the default ghost suits toolbars. |
| size | "sm" \| "md" \| "lg" | "md" | Square side length 32 / 36 / 40px. |
| loading | boolean | false | Shows a spinner, disables the button automatically and sets aria-busy. |
| disabled | boolean | false | Disabled state: not clickable or focusable. |
| type | "button" \| "submit" \| "reset" | "button" | Does not submit forms by default. |

## Accessibility and keyboard

### Accessibility

- label is a required string rendered as aria-label, meeting the naming requirement for non-text controls.
- The icon sits inside the button, and the button itself already provides the accessible name, so the icon is not announced twice.
- When paired with Tooltip, the Tooltip only adds supplementary detail and cannot replace label.
- While loading it sets aria-busy and keeps the existing aria-label so screen readers know work is in progress.
- Focus ring, disabled state and contrast rules share the same styles as Button.

### Keyboard

- **`Tab`**: Move to the next focusable control
- **`Enter`**: Activate the button
- **`Space`**: Activate the button

## Do / Don't

### Recommended

- Always provide a label that describes the action, such as "Copy link" or "Close dialog".
- Use the ghost variant in toolbars to reduce visual noise.
- Pair with a Tooltip when helpful, showing text that matches label.

### Avoid

- Don't use an IconButton without a label, and don't use vague labels like "Button".
- Don't pack multiple IconButtons into a container without spacing; keep at least 4px between them for touch targets.
- Don't make an icon-only button the page's only primary submit action; pairing with text is clearer.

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
