# Separator

1px hairline divider for content or toolbar groups.

PLATE 25SeparatorWEB · REACT 19

Hairline rule between two content blocks.#separator

## Playground

Switch orientation to compare a horizontal content rule with a vertical toolbar group.

## States

- **horizontal · semantic separator**
- **vertical · toolbar**
- **decorative · visual only**
- **Divider inside a card**

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| orientation | "horizontal" \| "vertical" | "horizontal" | Horizontal is 1px tall and fills the container; vertical is 1px wide and stretches to the parent height. |
| decorative | boolean | false | When true, sets role="none" and aria-hidden="true" so assistive technology skips it. |
| className / …rest | HTMLAttributes<HTMLDivElement> | — | Style class and remaining attributes are forwarded to the root div. |

## Accessibility

### Accessibility

- Renders role="separator" and aria-orientation by default, so screen readers announce the division.
- For purely visual spacing (such as card decoration), pass decorative: role="none" + aria-hidden="true".
- Separators are not focusable and do not respond to clicks; never use a line for an interactive control.
- Uses border.default (clearer than border.subtle) and stays visible on canvas, surface and raised backgrounds.
- Vertical separators have no fixed height and stretch to the parent via align-self: stretch; give the parent a definite height (such as a 32px toolbar).

## Do / Don't

### Recommended

- Use Separator to divide content within one region or to group toolbar actions.
- Keep the default semantic separator when the division is meaningful; pass decorative when it is visual only.
- Place vertical separators inside a horizontal container with a definite height (toolbar, button group).

### Avoid

- Don't stack separators into a table or card grid — borders own that job.
- Don't add extra rules where headings and whitespace already group content clearly.
- Don't rely on a line as the only way to communicate critical information; it only supports structure.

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
