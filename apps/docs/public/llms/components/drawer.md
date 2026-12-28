# Sheet

Native Sheet is the mobile counterpart of Web Drawer: bottom sheet, top sheet or left/right edge drawer, built on React Native Modal, Animated and PanResponder.

Preview · React Native scope: 14 components + theme, not Web parity; Android device and screen-reader verification pending.

PLATE 35SheetREACT NATIVE · PREVIEW

Edge drawer trigger and title surface for side tasks.#drawer

## Usage

**FiltersSheet.tsx**

```
import { Sheet, SheetTrigger, SheetContent, SheetHeader, SheetTitle, SheetBody, SheetFooter, SheetClose } from "@visible-ui/native/sheet";

<Sheet>
  <SheetTrigger>Open filters</SheetTrigger>
  <SheetContent placement="bottom" insets={{ bottom: 16 }} closeLabel="Close sheet">
    <SheetHeader>
      <SheetTitle>Filters</SheetTitle>
    </SheetHeader>
    <SheetBody>…</SheetBody>
    <SheetFooter>
      <SheetClose>Done</SheetClose>
    </SheetFooter>
  </SheetContent>
</Sheet>;
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| placement | "bottom" \| "top" \| "left" \| "right" | "bottom" | Bottom sheet, top sheet or edge drawer with placement-specific hairline border. |
| insets | { top?: number; bottom?: number } | 0 | Safe-area insets supplied by the host; added to token padding. |
| keyboardAvoiding | boolean | true | Wraps the modal in KeyboardAvoidingView (padding on iOS, height on Android). |
| closeLabel / showClose | string / boolean | "Close" / true | Close button label and visibility. |
| animationType | "none" \| "fade" \| "slide" | "fade" | Respects reduce motion; bottom sheets also support drag-to-dismiss via the handle. |

## Touch and accessibility

- Bottom sheets include a 44px wide drag handle; pulling down more than 72px or a fast swipe closes the sheet, otherwise it springs back (skipped under reduce motion).
- Panel is role="dialog" + aria-modal + accessibilityViewIsModal; backdrop press and Android back close.
- Safe-area and keyboard avoidance are opt-in via insets / keyboardAvoiding; the sheet never adds shadows or rounded corners.

## Verification status

Tokens, API, accessibility attributes, touch targets and state transitions are covered by unit tests and the apps/native-smoke gallery. iOS device rendering, component screenshots, a screen recording, App Launch lifecycle timing and 1 s CPU/memory samples were captured on a physical iPhone 12 (iOS 27.2.1) and are stored in apps/native-smoke/evidence and docs/internal/research/charts-perf/device-ios.md; Android device rendering, VoiceOver/TalkBack spoken interaction, native per-frame profiling and screen-reader recordings remain unverified in the verification record.

## Mobile (React Native)

Native Sheet is the mobile counterpart of Web Drawer: bottom sheet, top sheet or left/right edge drawer, built on React Native Modal, Animated and PanResponder.

Preview · React Native scope: 14 components + theme, not Web parity; Android device and screen-reader verification pending.

PLATE 35SheetREACT NATIVE · PREVIEW

Edge drawer trigger and title surface for side tasks.#drawer

## Usage

**FiltersSheet.tsx**

```
import { Sheet, SheetTrigger, SheetContent, SheetHeader, SheetTitle, SheetBody, SheetFooter, SheetClose } from "@visible-ui/native/sheet";

<Sheet>
  <SheetTrigger>Open filters</SheetTrigger>
  <SheetContent placement="bottom" insets={{ bottom: 16 }} closeLabel="Close sheet">
    <SheetHeader>
      <SheetTitle>Filters</SheetTitle>
    </SheetHeader>
    <SheetBody>…</SheetBody>
    <SheetFooter>
      <SheetClose>Done</SheetClose>
    </SheetFooter>
  </SheetContent>
</Sheet>;
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| placement | "bottom" \| "top" \| "left" \| "right" | "bottom" | Bottom sheet, top sheet or edge drawer with placement-specific hairline border. |
| insets | { top?: number; bottom?: number } | 0 | Safe-area insets supplied by the host; added to token padding. |
| keyboardAvoiding | boolean | true | Wraps the modal in KeyboardAvoidingView (padding on iOS, height on Android). |
| closeLabel / showClose | string / boolean | "Close" / true | Close button label and visibility. |
| animationType | "none" \| "fade" \| "slide" | "fade" | Respects reduce motion; bottom sheets also support drag-to-dismiss via the handle. |

## Touch and accessibility

- Bottom sheets include a 44px wide drag handle; pulling down more than 72px or a fast swipe closes the sheet, otherwise it springs back (skipped under reduce motion).
- Panel is role="dialog" + aria-modal + accessibilityViewIsModal; backdrop press and Android back close.
- Safe-area and keyboard avoidance are opt-in via insets / keyboardAvoiding; the sheet never adds shadows or rounded corners.

## Verification status

Tokens, API, accessibility attributes, touch targets and state transitions are covered by unit tests and the apps/native-smoke gallery. iOS device rendering, component screenshots, a screen recording, App Launch lifecycle timing and 1 s CPU/memory samples were captured on a physical iPhone 12 (iOS 27.2.1) and are stored in apps/native-smoke/evidence and docs/internal/research/charts-perf/device-ios.md; Android device rendering, VoiceOver/TalkBack spoken interaction, native per-frame profiling and screen-reader recordings remain unverified in the verification record.
---

[Back to docs index](/llms.txt)
