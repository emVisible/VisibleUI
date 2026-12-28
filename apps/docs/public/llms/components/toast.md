# Toast

Global toast queue for React Native with tones, auto-dismiss, action buttons, safe-area insets and live-region announcements.

Preview · React Native scope: 14 components + theme, not Web parity; Android device and screen-reader verification pending.

PLATE 27ToastREACT NATIVE · PREVIEW

Toast trigger and caption for queued feedback with undo.#toast

## Usage

**SaveToast.tsx**

```
import { ToastProvider, useToast } from "@visible-ui/native/toast";
import { Button } from "@visible-ui/native/button";

function SaveButton() {
  const toast = useToast();
  return (
    <Button
      onPress={() =>
        toast.show({
          title: "Draft saved",
          tone: "success",
          duration: 3000,
          action: { label: "Undo", onPress: undo },
        })
      }
    >
      Save
    </Button>
  );
}

<ToastProvider position="bottom" insets={{ bottom: 16 }}>
  <SaveButton />
</ToastProvider>;
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| ToastProvider position | "top" \| "bottom" | "bottom" | Which edge the queue sits against. |
| ToastProvider insets | { top?: number; bottom?: number } | — | Safe-area insets added to the region padding. |
| ToastProvider maxToasts | number | 3 | Oldest visible toasts are hidden beyond this count. |
| ToastProvider labels | { dismiss?: string; region?: string } | — | Localizable dismiss button and region labels. |
| show({ title, description?, tone?, action?, duration? }) | ToastOptions \| string | — | Enqueue a toast; returns its id. duration 0 keeps it until dismissed (default 4000ms). |
| dismiss(id) | string | — | Remove a toast immediately and clear its timer. |

## Touch and accessibility

- Region uses accessibilityLiveRegion="polite"; danger toasts switch to accessibilityRole="alert".
- Action and dismiss controls are at least 44pt / 48dp; each toast label combines title and description.
- Timers are cleared on dismiss and unmount; action presses run the callback then dismiss the toast.

## Verification status

Tokens, API, accessibility attributes, touch targets and state transitions are covered by unit tests and the apps/native-smoke gallery. iOS device rendering, component screenshots, a screen recording, App Launch lifecycle timing and 1 s CPU/memory samples were captured on a physical iPhone 12 (iOS 27.2.1) and are stored in apps/native-smoke/evidence and docs/internal/research/charts-perf/device-ios.md; Android device rendering, VoiceOver/TalkBack spoken interaction, native per-frame profiling and screen-reader recordings remain unverified in the verification record.

## Mobile (React Native)

Global toast queue for React Native with tones, auto-dismiss, action buttons, safe-area insets and live-region announcements.

Preview · React Native scope: 14 components + theme, not Web parity; Android device and screen-reader verification pending.

PLATE 27ToastREACT NATIVE · PREVIEW

Toast trigger and caption for queued feedback with undo.#toast

## Usage

**SaveToast.tsx**

```
import { ToastProvider, useToast } from "@visible-ui/native/toast";
import { Button } from "@visible-ui/native/button";

function SaveButton() {
  const toast = useToast();
  return (
    <Button
      onPress={() =>
        toast.show({
          title: "Draft saved",
          tone: "success",
          duration: 3000,
          action: { label: "Undo", onPress: undo },
        })
      }
    >
      Save
    </Button>
  );
}

<ToastProvider position="bottom" insets={{ bottom: 16 }}>
  <SaveButton />
</ToastProvider>;
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| ToastProvider position | "top" \| "bottom" | "bottom" | Which edge the queue sits against. |
| ToastProvider insets | { top?: number; bottom?: number } | — | Safe-area insets added to the region padding. |
| ToastProvider maxToasts | number | 3 | Oldest visible toasts are hidden beyond this count. |
| ToastProvider labels | { dismiss?: string; region?: string } | — | Localizable dismiss button and region labels. |
| show({ title, description?, tone?, action?, duration? }) | ToastOptions \| string | — | Enqueue a toast; returns its id. duration 0 keeps it until dismissed (default 4000ms). |
| dismiss(id) | string | — | Remove a toast immediately and clear its timer. |

## Touch and accessibility

- Region uses accessibilityLiveRegion="polite"; danger toasts switch to accessibilityRole="alert".
- Action and dismiss controls are at least 44pt / 48dp; each toast label combines title and description.
- Timers are cleared on dismiss and unmount; action presses run the callback then dismiss the toast.

## Verification status

Tokens, API, accessibility attributes, touch targets and state transitions are covered by unit tests and the apps/native-smoke gallery. iOS device rendering, component screenshots, a screen recording, App Launch lifecycle timing and 1 s CPU/memory samples were captured on a physical iPhone 12 (iOS 27.2.1) and are stored in apps/native-smoke/evidence and docs/internal/research/charts-perf/device-ios.md; Android device rendering, VoiceOver/TalkBack spoken interaction, native per-frame profiling and screen-reader recordings remain unverified in the verification record.
---

[Back to docs index](/llms.txt)
