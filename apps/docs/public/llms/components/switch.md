# Switch

Binary switch that takes effect immediately; clicking the label toggles it too.

PLATE 10SwitchWEB · REACT 19

On, off and disabled binary settings.#switch

## Playground

Three settings rows driven by Switch; the track switches to the accent color with state, and the thumb moves in 150ms.

## States

- **Off**
- **On**
- **With description**
- **Disabled · off**
- **Disabled · on**

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| label | ReactNode | — | Visible label that also provides the accessible name via aria-labelledby. |
| description | ReactNode | — | Supporting description linked via aria-describedby. |
| checked / defaultChecked | boolean | — | Controlled or uncontrolled on state. |
| onCheckedChange | (checked: boolean, details) => void | — | Called when the state changes (Base UI signature). |
| disabled | boolean | false | Disables interaction; sets aria-disabled. |
| readOnly / required | boolean | false | Read-only or required state (form semantics). |
| name / value | string | — | Form submission field name and value. |
| id / className | string | — | id is passed to the root element; className applies to the outermost wrapper. |

## Accessibility and keyboard

### Accessibility

- Renders role="switch" and aria-checked, with the name pointed at the visible label via aria-labelledby.
- Clicking either the label text or the track toggles state; description is linked via aria-describedby.
- The track border uses border.control (off) and accent.default (on), meeting at least 3:1 against both canvas and raised surfaces.
- The thumb uses accent.on when on and fg.secondary when off, with at least 5.5:1 contrast against the track in both modes.
- Disabled state sets aria-disabled="true"; the label turns gray and no longer toggles.

### Keyboard

- **`Tab`**: Move to the next control
- **`Space`**: Toggle on / off

## Do / Don't

### Recommended

- Use for settings that take effect immediately, and state the on outcome in the label.
- Stack settings vertically by group, keeping one description sentence per item to explain the impact.
- Choose the default that is safer or more common for most users.

### Avoid

- Don't use Switch instead of Checkbox in forms to collect multiple choices.
- Don't use Switch for irreversible dangerous actions such as deleting data.
- Don't claim something is saved without instant feedback; it should take effect immediately or show loading feedback after toggling.

## Mobile (React Native)

Binary setting switch. The full row is the switch, so small native switches still meet the touch target.

Preview · React Native scope: 14 components + theme, not Web parity; Android device and screen-reader verification pending.

PLATE 10SwitchREACT NATIVE · PREVIEW

On, off and disabled binary settings.#switch

## Usage

**AutoSave.tsx**

```
import { Switch } from "@visible-ui/native/switch";

<Switch
  label="Auto-save"
  description="Write to the local draft immediately."
  checked={autoSave}
  onCheckedChange={setAutoSave}
/>;
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| checked / defaultChecked / onCheckedChange | boolean / boolean / (checked: boolean) => void | — | Controlled or uncontrolled state. |
| label / description | ReactNode | — | Label is the accessible name; description becomes accessibilityHint. |
| disabled | boolean | false | Disables toggling and dims the row. |

## Touch and accessibility

- The row is a Pressable with role="switch"; the native Switch is visual-only (accessible=false) to avoid duplicate announcements.
- Track colors: border.control / accent.default; thumb: bg.raised / accent.on.

## Verification status

Tokens, API, accessibility attributes, touch targets and state transitions are covered by unit tests and the apps/native-smoke gallery. iOS device rendering, component screenshots, a screen recording, App Launch lifecycle timing and 1 s CPU/memory samples were captured on a physical iPhone 12 (iOS 27.2.1) and are stored in apps/native-smoke/evidence and docs/internal/research/charts-perf/device-ios.md; Android device rendering, VoiceOver/TalkBack spoken interaction, native per-frame profiling and screen-reader recordings remain unverified in the verification record.
---

[Back to docs index](/llms.txt)
