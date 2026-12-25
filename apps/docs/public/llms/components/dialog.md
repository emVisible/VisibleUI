# Dialog

Modal dialog with built-in focus trapping, Esc to close, and focus return.

## Live demo

After opening the dialog, focus enters and stays inside it; pressing Esc, clicking the backdrop, or using a close button closes it and returns focus to the trigger.

```
<Dialog>
  <DialogTrigger render={<Button />}>Rename workspace</DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Rename workspace</DialogTitle>
      <DialogDescription>All members will see the new name.</DialogDescription>
    </DialogHeader>
    <DialogBody>
      <TextField label="Workspace name" defaultValue="Ametrine" />
    </DialogBody>
    <DialogFooter>
      <DialogClose render={<Button variant="ghost" />}>Cancel</DialogClose>
      <DialogClose render={<Button />}>Save</DialogClose>
    </DialogFooter>
  </DialogContent>
</Dialog>
```

## Sizes

Three maximum widths: sm 400px, md 480px (default), lg 640px. Content taller than the viewport scrolls inside the dialog; surfaces are always square with no shadow.

```
<DialogContent size="sm">…</DialogContent>
<DialogContent size="md">…</DialogContent>
<DialogContent size="lg">…</DialogContent>
```

## States

- **Closed**: The Portal does not render; focus stays on the trigger and the background remains operable.
- **Open**: Renders the backdrop and dialog; aria-modal focus is trapped inside the overlay.
- **Enter / exit**: Backdrop and surface fade in over 220ms, with the surface moving up 4px from below; exit reverses this without scaling.
- **After close**: The overlay unmounts, scroll lock is released, and focus returns to the triggering button automatically.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| Dialog · open / defaultOpen | boolean | — | Controlled or uncontrolled open state. |
| Dialog · onOpenChange | (open, details) => void | — | Called when the open state changes (triggered by Esc, backdrop click, or close buttons). |
| Dialog · modal | boolean \| 'trap-focus' | true | Whether the dialog is modal: blocks outside interaction, locks scroll, and traps focus. |
| DialogContent · size | "sm" \| "md" \| "lg" | "md" | Maximum surface width: 400 / 480 / 640px. |
| DialogContent · showClose | boolean | true | Whether to render the built-in top-right close button. |
| DialogContent · closeLabel | string | "Close" | aria-label for the built-in close button. |
| DialogContent · aria-modal | "true" \| "false" \| boolean | "true" | Semantic flag for modal dialogs; when using a non-modal dialog with Root modal={false}, explicitly set this to false. |
| DialogTrigger / DialogClose | Base UI primitive | — | Use render={<Button />} to merge behavior into a VisibleUI button. |
| DialogTitle / DialogDescription | Base UI primitive | — | Automatically provides aria-labelledby / aria-describedby for the overlay. |
| DialogHeader / DialogBody / DialogFooter | HTMLAttributes<HTMLDivElement> | — | Structural containers for the header group, body area, and right-aligned footer. |

## Accessibility & keyboard

### Accessibility

- The overlay has role="dialog" and aria-modal="true"; DialogTitle / DialogDescription automatically associate aria-labelledby / aria-describedby.
- After opening, focus enters the dialog and stays inside it; Tab never escapes to the background page.
- Esc closes; clicking the backdrop closes; the top-right close button has a configurable closeLabel.
- On close, focus returns to the triggering element; background scrolling is locked while open and restored on close.
- DialogClose merges into a Button via render, preserving VisibleUI focus rings, loading, and disabled states.

### Keyboard

- **`Enter` + `Space`**: Open the dialog on the trigger
- **`Tab`**: Move forward between focusable elements in the dialog
- **`Shift` + `Tab`**: Move backward within the dialog (no escape)
- **`Esc`**: Close the dialog and return focus

## Do / Don't

### Recommended

- Titles state the task directly ("Rename workspace"), and descriptions explain the consequences.
- Provide explicit cancel and confirm actions; for destructive confirmations, place the danger button on the right and label the action clearly.
- Keep only the fields and explanations required to complete the task; split long content into steps or a separate page.

### Avoid

- Don't open a dialog automatically on page load or use it for marketing notices.
- Don't open another Dialog from inside a Dialog; use routes or steps for multi-step flows.
- Don't remove the title or description; dialogs without an accessible name are skipped by screen readers.

## Mobile (React Native)

Modal dialog on React Native Modal with a hairline panel, backdrop dismissal, close affordance and reduced-motion aware transitions.

## Usage

**RenameDialog.tsx**

```
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogBody, DialogFooter, DialogClose } from "@visible-ui/native/dialog";
import { Button } from "@visible-ui/native/button";

<Dialog>
  <DialogTrigger>Open dialog</DialogTrigger>
  <DialogContent closeLabel="Close dialog">
    <DialogHeader>
      <DialogTitle>Rename workspace</DialogTitle>
      <DialogDescription>Changes the URL immediately.</DialogDescription>
    </DialogHeader>
    <DialogBody>…</DialogBody>
    <DialogFooter>
      <DialogClose>Cancel</DialogClose>
      <Button>Save</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>;
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| Dialog open / defaultOpen / onOpenChange | boolean / boolean / (open: boolean) => void | — | Controlled or uncontrolled visibility. |
| DialogContent closeLabel / showClose | string / boolean | "Close" / true | Localizable label for the close button; hide it when a footer action is enough. |
| DialogContent animationType | "none" \| "fade" \| "slide" | "fade" | Passed to Modal; automatically "none" when reduce motion is enabled. |

## Touch and accessibility

- Panel exposes role="dialog", aria-modal and accessibilityViewIsModal; close button is at least 44pt / 48dp.
- Modal onRequestClose handles the Android back button; backdrop press closes.
- The panel uses bgRaised + borderDefault, 0 radius, no shadow; DialogHeader reserves space for the close button.

## Verification status

Tokens, API, accessibility attributes, touch targets and state transitions are covered by unit tests and the apps/native-smoke gallery. iOS device rendering, component screenshots, a screen recording, App Launch lifecycle timing and 1 s CPU/memory samples were captured on a physical iPhone 12 (iOS 27.2.1) and are stored in apps/native-smoke/evidence and docs/research/charts-perf/device-ios.md; Android device rendering, VoiceOver/TalkBack spoken interaction, native per-frame profiling and screen-reader recordings remain unverified in the verification record.
---

[Back to docs index](/llms.txt)
