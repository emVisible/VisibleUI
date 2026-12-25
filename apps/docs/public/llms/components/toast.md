# Toast

Global notification queue supporting auto-dismiss, undo actions and promise progress.

## Live demo

Click to trigger different tones and interactions; Toasts render in the single viewport at the app root, and the queue persists until timeout even after leaving the page.

```
<ToastProvider timeout={5000} limit={3} position="bottom-right">
  <App />
</ToastProvider>

const toast = useToast();
toast.add({ title: "Settings saved", description: "Notification preferences updated.", type: "success" });
toast.add({
  title: "Member removed",
  description: "Grace was removed from the workspace.",
  type: "danger",
  timeout: 0,
  actionProps: { children: "Undo", onClick: restore },
});
toast.promise(save(), {
  loading: "Saving…",
  success: "Saved and applied",
  error: "Save failed",
});
```

## States and specs

Each of the four tones shows a 3px status bar and matching icon on the left; titles use medium sans-serif weight and descriptions use secondary text.

- **Info**
- **Success**
- **Warning**
- **Error + action**

## Provider and default viewport

ToastProvider renders a single portal viewport and manages the queue; pages use useToast to access add / update / close / promise.

**App root**

```
// Wrap once at the app root (or any subtree); defaults to English copy when omitted
import { ToastProvider } from "@visible-ui/react/toast";

<ToastProvider timeout={5000} limit={3} position="bottom-right">
  <App />
</ToastProvider>
```

`position` supports `bottom-right`, `bottom-left`, `top-right`, `top-left`, `bottom-center`; on mobile the width is automatically capped at `calc(100vw - 32px)`. The viewport is `role="region"` with `aria-live="polite"`, and high-priority Toasts also enter a visually hidden `role="alert"` region.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| ToastProvider · portalContainer | PortalContainer | document.body | Optional mount target for the portal (HTMLElement, ShadowRoot, ref or null). Defaults to document.body. |
| ToastProvider · children | ReactNode | — | App content; the single viewport and default Toast renderer are rendered after it automatically. |
| ToastProvider · timeout / limit | number | 5000 / 3 | Default auto-dismiss time (0 disables auto-dismiss) and maximum simultaneously visible Toasts; older Toasts beyond the limit are marked data-limited and hidden. |
| ToastProvider · position | "bottom-right" \| "bottom-left" \| "top-right" \| "top-left" \| "bottom-center" | "bottom-right" | Viewport position; narrows automatically on mobile. |
| ToastProvider · toastManager | ToastManager | — | Optional global manager (Toast.createToastManager()) for adding Toasts outside the React tree. |
| useToast().add(options) | ToastObject | — | Adds a Toast or updates one by id: title, description, type (info/success/warning/danger/loading), priority (low/high), timeout, actionProps, positionerProps, data. |
| useToast().update(id, options) | void | — | Updates a Toast's content or timeout; may also take a function based on the previous value. |
| useToast().close(id?) | void | — | Closes the specified Toast; when no id is given, closes all Toasts currently in the queue. |
| useToast().promise(promise, options) | Promise<Value> | — | Creates a loading Toast automatically and switches to success or error copy when the promise settles; the success value may be a function that builds the description. |
| ToastProvider · viewportClassName / toastClassName | string | — | Merged into.vis-toast__viewport /.vis-toast for scoped style extensions. |
| Subcomponent exports | Toast, ToastContent, ToastTitle, ToastDescription, ToastAction, ToastClose, ToastViewport | — | The default renderer is composed of these public parts; reuse the stable class names and data attributes when customizing Toast appearance. |
| Copy overrides | VisibleUIProvider messages | — | toastDismiss (dismiss button aria-label) and toastRegion (viewport aria-label) are read from VisibleUIProvider by default and can be overridden centrally. |

## Accessibility and keyboard

### Accessibility

- The viewport is always role="region", aria-live="polite", aria-atomic="false" so new Toasts are announced; priority="high" is also written to a hidden role="alert" region.
- Each Toast uses role="dialog" (alertdialog for high priority) with aria-labelledby/aria-describedby pointing to title and description, and can be closed with Esc.
- The dismiss button's accessible name comes from VisibleUIProvider messages.toastDismiss; actions such as Undo are real buttons that can be focused and triggered by keyboard.
- Hovering or focusing the viewport with the keyboard pauses auto-dismiss timers, resuming when hover/focus leaves; F6 jumps between the viewport and the page.
- Enter/exit only use CSS transform/opacity transitions, shortened to 0.01ms under prefers-reduced-motion.

### Keyboard

- **`F6`**: Jump to the Toast viewport; press again to return to the previous focus
- **`Tab`**: Move between a Toast's action and dismiss buttons
- **`Esc`**: Close the currently focused Toast
- **`Enter` + `Space`**: Trigger the focused action or dismiss button

## Do / Don't

### Recommended

- Use Toast for lightweight completed actions (saved, invite sent, removable with undo); keep field errors in FieldError.
- After a destructive removal, offer an undo action with a generous timeout (timeout: 0 or long), while keeping persistent page state.
- Use toast.promise for async tasks instead of managing separate loading, success and error Toasts.

### Avoid

- Don't make Toast the only error channel; errors that need handling or retry should be visible in the page or form.
- Don't flood screen readers with Toasts in a short window (the default limit is 3, and older items are hidden beyond it).
- Don't use JS animation libraries or runtime style injection; keep CSS transitions and reduced-motion support only.

## Mobile (React Native)

Global toast queue for React Native with tones, auto-dismiss, action buttons, safe-area insets and live-region announcements.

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
