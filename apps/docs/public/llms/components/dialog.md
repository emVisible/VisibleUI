# Dialog

Modal dialog on React Native Modal with a hairline panel, backdrop dismissal, close affordance and reduced-motion aware transitions.

Preview · React Native scope: 14 components + theme, not Web parity; Android device and screen-reader verification pending.

PLATE 34DialogREACT NATIVE · PREVIEW

Modal dialog on React Native Modal with a hairline panel, backdrop dismissal, close affordance and reduced-motion aware transitions.#dialog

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

Tokens, API, accessibility attributes, touch targets and state transitions are covered by unit tests and the apps/native-smoke gallery. iOS device rendering, component screenshots, a screen recording, App Launch lifecycle timing and 1 s CPU/memory samples were captured on a physical iPhone 12 (iOS 27.2.1) and are stored in apps/native-smoke/evidence and docs/internal/research/charts-perf/device-ios.md; Android device rendering, VoiceOver/TalkBack spoken interaction, native per-frame profiling and screen-reader recordings remain unverified in the verification record.

## Mobile (React Native)

Modal dialog on React Native Modal with a hairline panel, backdrop dismissal, close affordance and reduced-motion aware transitions.

Preview · React Native scope: 14 components + theme, not Web parity; Android device and screen-reader verification pending.

PLATE 34DialogREACT NATIVE · PREVIEW

Modal dialog on React Native Modal with a hairline panel, backdrop dismissal, close affordance and reduced-motion aware transitions.#dialog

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

Tokens, API, accessibility attributes, touch targets and state transitions are covered by unit tests and the apps/native-smoke gallery. iOS device rendering, component screenshots, a screen recording, App Launch lifecycle timing and 1 s CPU/memory samples were captured on a physical iPhone 12 (iOS 27.2.1) and are stored in apps/native-smoke/evidence and docs/internal/research/charts-perf/device-ios.md; Android device rendering, VoiceOver/TalkBack spoken interaction, native per-frame profiling and screen-reader recordings remain unverified in the verification record.
---

[Back to docs index](/llms.txt)
