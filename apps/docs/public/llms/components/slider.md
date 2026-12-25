# Slider

Single-value or range slider built on Base UI Slider: keyboard steps, drag gestures, optional value readout and Field description/error.

PLATE 09SliderWEB · REACT 19

Single opacity slider and a two-thumb budget range with value readouts.#slider

## Playground

Drag a thumb or focus it and use arrow keys; Home/End jump to min/max.

## States

- **Single**
- **Range**
- **Disabled**
- **Error**

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| value / defaultValue | number \| readonly number[] | — | Single value or [start, end] range. |
| min / max / step | number | 0 / 100 / 1 | Range and keyboard step size. |
| range | boolean | false | Render two thumbs before a range value exists. |
| showValue | boolean | false | Show the formatted value beside the label. |
| label / description / error | ReactNode | — | Field wrapper copy and accessible name. |
| orientation / disabled | "horizontal" \| "vertical" / boolean | — | Layout direction and disabled state. |

## Accessibility & keyboard

### Accessibility

- Each thumb is a role=slider with aria-valuemin/max/now and an accessible label from the slider label.
- Arrow keys step by `step`; PageUp/PageDown jump by a larger step; Home/End reach min/max.
- A two-thumb range announces start and end values and keeps thumbs from crossing.
- Error text is wired via aria-describedby and the field carries data-invalid.

## Do / Don't

### Recommended

- Use for bounded numeric adjustments where approximate position is enough.
- Show the current value when precision matters.
- Pair with a NumberField when exact typing is needed.

### Avoid

- Don't use for discrete choices with long labels — use RadioGroup or Select.
- Don't hide the current value on precision-critical forms.
- Don't use vertical orientation in dense horizontal toolbars.

---

[Back to docs index](/llms.txt)
