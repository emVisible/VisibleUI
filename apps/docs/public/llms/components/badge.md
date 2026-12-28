# Badge

Monospace label for metadata, counts and status markers.

PLATE 13BadgeWEB · REACT 19

Six tones in sm / md, with icons, status dots and combined treatments shown together.#badge

## Playground

Switch the mode in the top-right corner to see how soft backgrounds and text map in both modes.

## States and specs

| Tone | Foreground | Border | Typical use |
| --- | --- | --- | --- |
| neutral | fg.secondary | border.default | Drafts, tags, categories |
| accent | accent.fg | accent.border (+ accent.soft fill) | New features, selection, emphasis |
| success | status.successFg | status.successBorder | Published, passed, complete |
| warning | status.warningFg | status.warningBorder | Pending review, expiring soon |
| danger | status.dangerFg | status.dangerBorder | Failed, blocked, destructive |
| info | status.infoFg | status.infoBorder | Tips, notes, link states |

Sizes: sm is 20px tall with a 10.5px font; md is 24px tall with an 11px font. Monospace, uppercase, 0.06em tracking, zero radius.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| tone | "neutral" \| "accent" \| "success" \| "warning" \| "danger" \| "info" | "neutral" | Semantic tone mapped to the matching foreground, soft background and border tokens. |
| size | "sm" \| "md" | "sm" | Height 20 / 24px. |
| dot | boolean | false | Leading status dot using currentColor and marked aria-hidden. |
| icon | ReactNode | — | Leading decorative icon (12px recommended), wrapped in an aria-hidden container. |
| …rest | HTMLAttributes<HTMLSpanElement> | — | Remaining span attributes are forwarded. |

## Accessibility

### Accessibility

- Badge is a display-only <span>: not focusable and does not respond to clicks. Use Button or a link when an action is needed.
- Text in all six tones meets ≥ 4.5:1 contrast on canvas, surface and raised backgrounds, and is covered by the contrast gate.
- The status dot (5px, zero radius) and icons are decorative and marked aria-hidden="true" so they are not announced twice.
- Color is never the only carrier of meaning: keep an explicit text label (such as "Published" rather than just a green dot).
- Small and medium-weight, suited to sit beside headings or in table cells; never make it the only action entry point.

## Do / Don't

### Recommended

- State the status in words (Published / Pending review / Blocked) and reinforce it with tone.
- Use one tone per meaning within a list to keep semantics consistent.
- Use the sm size beside headings or in metadata rows; reserve md for summary areas that need more emphasis.

### Avoid

- Don't use Badge as a button or link — it has no focus state or keyboard interaction.
- Don't imply severity that doesn't exist, such as marking an ordinary category as danger.
- Don't stack three or more Badge tones in one row; visual noise will drown out the content.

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
