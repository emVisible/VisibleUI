# Progress

Progress bar for determinate tasks (0–max) or an indeterminate busy state, with an optional label, value readout and semantic tone.

PLATE 22ProgressWEB · REACT 19

Determinate accent, complete success and indeterminate bars.#progress

## Playground

Advance the task to see the bar, percentage and completion tone update.

## States

- **In progress**
- **Complete**
- **Indeterminate**
- **Warning**

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| value | number \| null | — | Current value; null renders the indeterminate state. |
| min / max | number | 0 / 100 | Numeric range for value and aria attributes. |
| label | ReactNode | — | Visible label; also names the progressbar. |
| showValue | boolean | true | Show the percentage readout for determinate values. |
| tone | "accent" \| "success" \| "warning" \| "danger" | "accent" | Semantic bar colour. |
| getAriaValueText / formatValue | function | — | Human-readable aria-valuetext / display formatting. |
| aria-label | string | — | Accessible name when no visible label is rendered. |

## Accessibility & keyboard

### Accessibility

- role=progressbar with aria-valuemin/max/now for determinate values and aria-valuetext when provided.
- Indeterminate state omits aria-valuenow; reduced-motion renders a static bar segment instead of animating.
- The visible label names the bar; the percentage readout is decorative (aria-hidden) to avoid double announcement.

## Do / Don't

### Recommended

- Use for measurable operations that take time and have a known or unknown duration.
- Keep labels action-oriented (Uploading, Importing).
- Use success tone once a task completes.

### Avoid

- Don't use for decorative loading spinners with no progress semantics.
- Don't change tone to imply failure without an error message.
- Don't omit a label or aria-label.

---

[Back to docs index](/llms.txt)
