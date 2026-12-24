# Switch

Binary switch that takes effect immediately; clicking the label toggles it too.

## Live demo

Three settings rows driven by Switch; the track switches to the accent color with state, and the thumb moves in 150ms.

```
<Switch
  label="Auto-save"
  description="Write to the local draft immediately after editing tokens."
  checked={autoSave}
  onCheckedChange={setAutoSave}
/>
```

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

---

[Back to docs index](/llms.txt)
