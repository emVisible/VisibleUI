# Separator

1px hairline divider for content or toolbar groups.

## Live demo

Switch orientation to compare a horizontal content rule with a vertical toolbar group.

```
<Separator />

<Separator orientation="vertical" />

<Separator decorative />
```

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

---

[Back to docs index](/llms.txt)
