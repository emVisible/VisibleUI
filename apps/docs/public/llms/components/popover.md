# Popover

Non-modal overlay with interactive content.

## Live demo

Open the filter panel, check categories, and apply; Cancel restores the selection, and Esc or an outside click also closes the panel and returns focus.

```
<Popover>
  <PopoverTrigger render={<Button variant="secondary" />}>
    Filter
  </PopoverTrigger>
  <PopoverContent>
    <PopoverTitle>Filter components</PopoverTitle>
    <PopoverDescription>Filter the component index by category.</PopoverDescription>
    <Checkbox label="Forms" />
    <PopoverClose render={<Button size="sm" />}>Apply</PopoverClose>
  </PopoverContent>
</Popover>
```

## States

- **Closed (default)**: Only the trigger renders and the Portal is not mounted; the trigger has aria-haspopup and aria-expanded="false".
- **Open**: The panel mounts in a Portal: bg.raised, 1px border, 0 radius, no shadow; role="dialog" automatically associates the title and description.
- **Closing**: Esc, clicking outside the panel, or PopoverClose closes it; focus returns to the button that triggered it.
- **Portal theme**: The panel carries the data-mode of the trigger's nearest ancestor, so the subtree's Light / Dark mode also applies inside the overlay.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| PopoverContent · portalContainer | PortalContainer | document.body | Optional mount target for the portal (HTMLElement, ShadowRoot, ref or null). Defaults to document.body. |
| Popover · open / defaultOpen / onOpenChange | boolean / (open, details) => void | — | Controlled or uncontrolled open state (Base UI Root primitive). |
| PopoverTrigger · render | ReactElement | — | Merges trigger behavior onto an element such as a VisibleUI Button. |
| PopoverContent · side | "top" \| "bottom" \| "left" \| "right" | "bottom" | Preferred side; flips automatically when space is tight. |
| PopoverContent · align | "start" \| "center" \| "end" | "center" | Alignment relative to the trigger. |
| PopoverContent · sideOffset / alignOffset | number | 6 / 0 | Pixel spacing between the panel and the trigger. |
| PopoverTitle / PopoverDescription | Base UI primitive | — | Automatically provides aria-labelledby / aria-describedby for the panel. |
| PopoverClose | Base UI primitive | — | Merge onto a visible button with render={<Button />}; clicking closes the panel and returns focus to the trigger. |
| PopoverContent · className / …rest | HTMLAttributes<HTMLDivElement> | — | Panel styles and remaining Popup attributes are forwarded; default width is 280px. |

## Accessibility & keyboard

### Accessibility

- The panel renders role="dialog"; PopoverTitle / PopoverDescription automatically associate aria-labelledby / aria-describedby, so screen readers read the title and description on entry.
- The trigger keeps aria-haspopup="dialog" and aria-expanded; after opening, focus moves into the panel and Tab moves between controls inside it.
- Esc or clicking outside the panel closes it; focus returns to the trigger.
- Popover is non-modal: it does not lock page scroll or block background interaction; use Dialog when confirmation or blocking the background is required.
- The panel renders through a Portal but carries the data-mode of the trigger's nearest ancestor, so subtree theming applies.

### Keyboard

- **`Enter` + `Space`**: Open / close the panel on the trigger
- **`Tab`**: Move between the panel and focusable controls on the page
- **`Esc`**: Close the panel and return focus

## Do / Don't

### Recommended

- Use for filters, share panels, quick settings, and other secondary overlays with a small amount of interaction.
- Provide a PopoverTitle, and add PopoverDescription when the purpose needs explanation.
- Provide an explicit close or apply action (PopoverClose, or automatic close on outside click / Esc).

### Avoid

- Don't use Popover for destructive confirmation or tasks that must block the background — use Dialog.
- Don't stuff long forms or full-page content into the panel; keep it to 1–3 fields or control groups.
- Don't swallow selections without feedback: update visible state after confirming, or close while keeping the result.

---

[Back to docs index](/llms.txt)
