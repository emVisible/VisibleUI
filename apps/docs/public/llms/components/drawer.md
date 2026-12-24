# Drawer

Edge drawers and bottom sheets with four placements, focus trapping, and scroll locking.

## Live demo

Switch placement and size, then open the panel; failed validation keeps the form inside the panel and focuses the error, while success closes the panel and shows a Toast.

```
<Drawer open={open} onOpenChange={setOpen}>
  <DrawerTrigger render={<Button variant="secondary" />}>
    Invite members
  </DrawerTrigger>
  <DrawerContent placement="right" size="md">
    <DrawerHeader>
      <DrawerTitle>Invite members</DrawerTitle>
      <DrawerDescription>Send an invite link; the recipient takes a seat once they accept.</DrawerDescription>
    </DrawerHeader>
    <DrawerBody>
      <Field name="email">
        <FieldLabel required>Email</FieldLabel>
        <FieldControl type="email" required />
      </Field>
    </DrawerBody>
    <DrawerFooter>
      <DrawerClose render={<Button variant="secondary" />}>Cancel</DrawerClose>
      <Button type="submit">Send invite</Button>
    </DrawerFooter>
  </DrawerContent>
</Drawer>
```

## States & specs

All four directions share one Drawer component: side widths vary by size, and top/bottom use Sheet.

- **Right Drawer**
- **Left Drawer**
- **Bottom Sheet**
- **Top Sheet**

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| Drawer · open / defaultOpen / onOpenChange | boolean / boolean / (open) => void | — | Controlled or uncontrolled open state; also supports Base UI root props such as modal, swipeDirection, snapPoints, and actionsRef. |
| DrawerTrigger | button props + render | — | Renders a button by default; use render to delegate to a component such as Button. The trigger button's data-mode is carried through the Portal to the backdrop and panel. |
| DrawerContent · placement | "right" \| "left" \| "top" \| "bottom" | "right" | Direction the panel slides in from; bottom is the Sheet familiar on mobile. |
| DrawerContent · size | "sm" \| "md" \| "lg" | "md" | Side width 340 / 420 / 560px; top/bottom Sheet height 300 / 420 / 560px, capped at 85dvh. |
| DrawerContent · showClose / closeLabel | boolean / string | true / messages.dialogClose | Built-in top-right close button; the label can be overridden locally or set globally via VisibleUIProvider dialogClose. |
| DrawerHeader / DrawerTitle / DrawerDescription | Container / Title / Description | — | The title automatically becomes the dialog's accessible name; the description goes into aria-describedby. |
| DrawerBody / DrawerFooter | Layout slots | — | Body and footer action areas; Footer sticks to the bottom with long content, with buttons right-aligned. |
| DrawerClose | button props + render | — | Closes the panel on click and returns focus to the trigger button; can render as a Button. |
| className / ref / render | string / Ref / Base UI render | — | All parts forward className, style, ref, and native attributes; DrawerTrigger/Close/Title/Description inherit Base UI render delegation, and Panel merges.vis-drawer__panel with consumer class names. |

## Accessibility & keyboard

### Accessibility

- The panel is a modal dialog: role="dialog", aria-modal="true", named by DrawerTitle; after opening, focus enters the panel and stays inside.
- Esc or clicking the backdrop closes it; focus returns to the trigger button. Base UI handles scroll lock and nested overlay focus management.
- The Portal layer inherits the trigger button's nearest data-mode; a Drawer and backdrop opened in a dark subtree still use dark tokens.
- Enter/exit uses only transform/opacity CSS transitions, shortened to 0.01ms under prefers-reduced-motion; touch swipe-to-close is provided by Base UI.
- On narrow screens, bottom Sheets span full width and cap their height with internal scrolling, never covering the close button or bottom actions.

### Keyboard

- **`Enter` + `Space`**: Open the Drawer on the trigger button
- **`Tab` + `Shift+Tab`**: Cycle focus within the panel
- **`Esc`**: Close the Drawer and return focus
- **`ArrowUp` + `ArrowDown`**: Scroll content within the panel

## Do / Don't

### Recommended

- Use Drawer when the current page context should stay visible; use placement=bottom for mobile Sheets.
- Put one complete form or set of details in DrawerBody and submit/cancel actions in DrawerFooter, keeping the title and description clear.
- If lasting feedback is needed after closing (saved, undoable), pair it with a Toast; filter-like uses take effect on close without extra confirmation.

### Avoid

- Don't use Drawer as a second navigation bar or an empty panel; every drawer should have a clear task.
- Don't open a same-direction drawer inside a drawer (nesting needs dedicated snap point and back-path design).
- Don't implement autofocus and scroll locking yourself — Base UI manages them, and custom locks easily cause background scrolling or lost focus.

---

[Back to docs index](/llms.txt)
