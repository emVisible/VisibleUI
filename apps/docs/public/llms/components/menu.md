# Menu

Keyboard-first action menu with destructive items, disabled items, and shortcut hints.

## Live demo

Click "Actions" or open the menu with the keyboard; select an item and read the status below.

```
<Menu>
  <MenuTrigger render={<Button variant="secondary" />}>Actions</MenuTrigger>
  <MenuContent>
    <MenuItem hint="⌘R" onClick={rename}>Rename</MenuItem>
    <MenuItem hint="⌘C" onClick={copy}>Copy link</MenuItem>
    <MenuSeparator />
    <MenuItem disabled>Move to archive</MenuItem>
    <MenuItem tone="danger" hint="⌘⌫" onClick={remove}>Delete</MenuItem>
  </MenuContent>
</Menu>
```

## States

- **Closed (default)**: Only the trigger renders: aria-haspopup="menu", aria-expanded="false".
- **Open**: The list has role="menu" and items role="menuitem"; the first item is highlighted and focus enters the menu.
- **Highlight and selection**: Arrow keys move the highlight (bg.hover); Enter / Space or click fires onClick and closes.
- **Disabled and destructive items**: Disabled items use aria-disabled (not native disabled), cannot be triggered, and are skipped; destructive items use brick-red text that turns on a light background when highlighted.
- **Separators and hints**: MenuSeparator renders role="separator"; hint shows a keyboard shortcut right-aligned in small monospace type.
- **Portal theme**: The list carries the data-mode of the trigger's nearest ancestor, so subtree theming applies inside the menu as well.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| MenuContent · portalContainer | PortalContainer | document.body | Optional mount target for the portal (HTMLElement, ShadowRoot, ref or null). Defaults to document.body. |
| Menu · open / defaultOpen / onOpenChange | boolean / (open, details) => void | — | Controlled or uncontrolled open state (Base UI Root primitive). |
| MenuTrigger · render | ReactElement | — | Merges trigger behavior onto an element such as a Button. |
| MenuContent · side / align | "top" \| "bottom" \| "left" \| "right" / "start" \| "center" \| "end" | "bottom" / "start" | Preferred side and alignment; flips automatically when space is tight. |
| MenuContent · sideOffset / alignOffset | number | 4 / 0 | Pixel spacing between the list and the trigger. |
| MenuItem · tone | "default" \| "danger" | "default" | danger marks destructive actions with brick-red text and a light highlight background. |
| MenuItem · hint | ReactNode | — | Right-side monospace hint for showing keyboard shortcuts (such as ⌘R). |
| MenuItem · disabled / onClick / closeOnClick / label | Base UI Item props | — | Disabled state, selection callback, whether to close after selection (closes by default), and text used for typeahead. |
| MenuSeparator | Base UI Separator | — | 1px divider rendered with role="separator". |

## Accessibility & keyboard

### Accessibility

- The trigger has aria-haspopup="menu" and aria-expanded; the list has role="menu" and each item has role="menuitem".
- After opening, focus enters the menu and is contained within it; arrow keys move the highlight, Home / End jump to the ends, and letter keys type ahead by text.
- Enter / Space or click selects the current item and closes; Esc closes and returns focus to the trigger.
- Destructive items have explicit text (such as "Delete") plus brick-red color, so color is never the only signal; disabled items are rendered by Base UI as div[role='menuitem'] with aria-disabled (not native disabled).
- hint is part of the visible text (included in the accessible name), so screen readers announce the shortcut; MenuSeparator is announced as a separator.

### Keyboard

- **`Enter` + `Space` + `↓`**: Open the menu on the trigger
- **`↑` + `↓`**: Move the highlight between menu items
- **`Home` + `End`**: Jump to the first / last item
- **`a–z`**: Type ahead to find a menu item
- **`Enter` + `Space`**: Select the highlighted item and close the menu
- **`Esc`**: Close the menu and return focus to the trigger

## Do / Don't

### Recommended

- Use for compact action sets: rename, copy, archive, delete.
- Place destructive actions after a separator at the end of the list, and use tone="danger".
- Provide hint shortcut hints for common actions, and start labels with a verb.

### Avoid

- Don't use Menu for page navigation (use Link or a sidebar), and don't put long forms in a menu.
- Don't hide the only entry point in a menu without leaving a visible entry or alternative on the page.
- Don't put more than about 10 items in a menu; group more content or use another selector.

---

[Back to docs index](/llms.txt)
