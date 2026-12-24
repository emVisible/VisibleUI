# Kbd

Keycap styling for shortcuts and key sequences.

## Live demo

Switch the size, or focus the key capture area below and press any key.

```
<Kbd>⌘</Kbd> <Kbd>K</Kbd> Open command palette
<Kbd>Esc</Kbd> Close

<Kbd size="sm">Tab</Kbd>
```

## States

- **md · 22px**
- **sm · 20px**
- **Key combination**
- **Arrow keys**
- **Inline in text**
- **Joined with +**

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| size | "sm" \| "md" | "md" | Keycap height 20 / 22px; sm also tightens padding and font size. |
| children | ReactNode | — | Key text or symbol (such as Esc, ⌘, K). |
| …rest | HTMLAttributes<HTMLElement> | — | Remaining native kbd attributes are forwarded. |

## Accessibility and keyboard

### Accessibility

- Renders a native <kbd>; screen readers read key names as plain text with no extra role.
- Use only for keyboard input or shortcut hints, not to decorate ordinary text or act as a button — Kbd is not focusable and does not respond to clicks.
- Split combined keys into multiple <Kbd> separated by a visible + or space; pair symbol keys (⌘, ↑) with descriptive text.
- Keycap text uses fg.primary on bg.raised with border.strong, meeting non-text and text contrast in both modes.
- The key capture example uses its visible text as the button's accessible name, with no aria-label that differs from visible text; the Tab key keeps default focus behavior.

## Do / Don't

### Recommended

- Show Kbd in menu items, command palette hints and shortcut lists to help users discover keyboard actions.
- Show modifier keys for the actual platform (⌘ on macOS, Ctrl on Windows / Linux).
- Split a shortcut into multiple keycaps, ordered left to right to match the action.

### Avoid

- Don't make Kbd a clickable button; use Button when an action needs to be triggered.
- Don't stack keycaps heavily in body copy and break the reading flow.
- Don't use emoji or icons instead of text to explain what a shortcut does.

---

[Back to docs index](/llms.txt)
