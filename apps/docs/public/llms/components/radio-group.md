# RadioGroup

Mutually exclusive options built on Base UI RadioGroup, with Field label/description/error wiring and an optional RadioCard surface.

PLATE 07RadioGroupWEB · REACT 19

Horizontal options and RadioCard billing choices in one plate.#radio-group

## Playground

Pick a plan; arrow keys move between options and the label toggles selection.

## States

- **Default**
- **RadioCard**
- **Disabled**
- **Error**

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| label / description / error | ReactNode | — | Field wrapper copy; error replaces description and sets aria-invalid. |
| orientation | "vertical" \| "horizontal" | "vertical" | Layout direction of the group. |
| value / defaultValue / onValueChange | string / string / function | — | Controlled or uncontrolled selection. |
| disabled / required | boolean | false | Disables all items or marks the group required. |
| RadioGroupItem · label / description | ReactNode | — | Visible label and helper text; label is the accessible name. |
| RadioCard · label / description / children | ReactNode | — | Card variant with the same Radio primitive and checked styling. |

## Accessibility & keyboard

### Accessibility

- role=radiogroup with label and optional description/error wired through aria-labelledby / aria-describedby.
- Arrow keys move and select the next/previous option, like native radio groups.
- The visible label toggles selection on pointer click; disabled options stay out of the tab order.
- Selected state is conveyed by a filled square and inner mark, never colour alone.

## Do / Don't

### Recommended

- Use RadioGroup for two to five mutually exclusive choices.
- Keep labels short and put explanation in description.
- Use RadioCard when each option needs a short benefit line.

### Avoid

- Don't use it for on/off settings — use Switch.
- Don't use it for independent choices — use Checkbox.
- Don't remove the visible label in favour of placeholder-only text.

---

[Back to docs index](/llms.txt)
