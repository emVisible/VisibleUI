# Tooltip

Short explanation shown on hover or focus.

## Live demo

Hover or press Tab to focus any demo trigger; the tooltip opens after 300ms and closes with Esc.

```
<Tooltip content="Copy link">
  <IconButton icon={<Copy size={16} />} label="Copy link" />
</Tooltip>

<Tooltip content="Switch to Dark mode" side="bottom" delay={300}>
  <Button variant="secondary" iconStart={<Moon size={14} />}>
    Switch mode
  </Button>
</Tooltip>
```

## States

- **Closed (default)**: The tooltip is not in the DOM; the trigger keeps its existing name and description.
- **Open on hover**: The pointer rests for delay ms to open; closes on pointer leave or click.
- **Keyboard focus**: Opens immediately when Tab focuses the trigger and sets aria-describedby.
- **Close with Esc**: Press Esc to close the tooltip; focus remains on the trigger.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| Tooltip · portalContainer | PortalContainer | document.body | Optional mount target for the portal (HTMLElement, ShadowRoot, ref or null). Defaults to document.body. |
| content | ReactNode | — | Tooltip content; one or two short sentences work best and may include simple text and inline code. |
| children | ReactElement | — | The single trigger element; Tooltip's trigger attributes merge onto it (no extra wrapper div needed). |
| side | "top" \| "bottom" \| "left" \| "right" | "top" | Preferred side; flips automatically when space is tight. |
| align | "start" \| "center" \| "end" | "center" | Alignment relative to the trigger. |
| sideOffset | number | 6 | Pixel spacing between the tooltip and the trigger. |
| delay | number | 300 | Milliseconds to wait after hover before opening; keyboard focus opens immediately. |
| disabled | boolean | false | When disabled, the tooltip does not open and other trigger behavior is not intercepted. |
| open / defaultOpen / onOpenChange | Controlled or uncontrolled | — | Use for programmatic control; TooltipProvider can share delay across multiple tooltips. |

## Accessibility & keyboard

### Accessibility

- The tooltip renders role="tooltip"; while open, the trigger points aria-describedby at the tooltip id, and the association is removed on close.
- Both hover and keyboard focus trigger it; Esc closes it; when disabled, no tooltip renders.
- The trigger itself must have an accessible name (such as IconButton's label); Tooltip only supplements it and never replaces the name.
- Tooltip content is for short text only — no links, buttons, or form controls; put interactive elements in Popover or Dialog.
- The tooltip uses an inverted ink block (fg.primary background, fg.inverse text) with ≥ 12:1 contrast in both modes; small 11px monospace type.

### Keyboard

- **`Tab`**: Focus the trigger and show the tooltip immediately
- **`Esc`**: Close the tooltip while focus stays on the trigger
- **`Tab`**: Leave the trigger and close the tooltip automatically

## Do / Don't

### Recommended

- Add short explanations for icon buttons, truncated text, or unfamiliar icons.
- Keep tooltip copy consistent with or complementary to the trigger's accessible name; never contradict it.
- For longer explanations or rich content, use Popover, Dialog, or inline page copy instead.

### Avoid

- Don't put critical information only in a Tooltip — touch and keyboard users may not see it.
- Don't place buttons, links, or inputs in a tooltip, and don't nest another Tooltip inside it.
- Don't add a Tooltip to every element; when visible text is already clear, it is redundant.

---

[Back to docs index](/llms.txt)
