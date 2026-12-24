# Alert

Inline feedback bar using four semantic tones to convey results, risks and states needing attention.

## Live demo

Each of the four tones has a dismiss button; once dismissed, use "Restore all" to reset.

```
<Alert
  tone="warning"
  title="Token version expiring soon"
  onDismiss={() => dismiss("tokens")}
>
  Current tokens are out of sync with built artifacts. Re-run pnpm build:tokens.
</Alert>
```

## States

- **No title · Body only**
- **Icon only · No title**
- **Hide icon**
- **With action**

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| tone | "info" \| "success" \| "warning" \| "danger" | "info" | Semantic tone that sets the soft background, border, icon and text colors. |
| title | ReactNode | — | Bold title that lets you see the takeaway at a glance. |
| icon | ReactNode \| null | Chosen by tone | Overrides the default icon; pass null to hide it. |
| action | ReactNode | — | Action area on the right, such as a Retry or View logs button. |
| onDismiss | () => void | — | Shows a dismiss button when provided; called on click. |
| dismissLabel | string | "Dismiss" | aria-label for the dismiss button; describe the specific alert. |
| role | string | warning/danger → "alert", others → "status" | Optionally override the live region role. |
| …rest | HTMLAttributes<HTMLDivElement> | — | Remaining div attributes are forwarded. |

## Accessibility and keyboard

### Accessibility

- Warning and danger default to role="alert" (assertive); info and success default to role="status" (polite). Both can be overridden.
- The icon container is aria-hidden while the body keeps full semantics; the dismiss button's accessible name comes from dismissLabel.
- Body text uses fg.primary and titles use the matching status color, all at ≥ 4.5:1 contrast on the soft background (covered by the gate).
- The action area can hold a link or button with at least 8px spacing; the dismiss button has a 24px hit area.
- If an alert appears asynchronously, the live region announces it when inserted into the DOM; static alerts do not interrupt screen readers.

### Keyboard

- **`Tab`**: Move between the action button and dismiss button
- **`Enter` + `Space`**: Trigger the action or dismiss the alert

## Do / Don't

### Recommended

- Put the conclusion in the title ("Build failed") and the cause and next step in the body.
- Offer an action for recoverable issues (Retry / View logs); dismissing only hides the alert and does not resolve it.
- Show only one alert of each kind at a time to avoid stacked banners.

### Avoid

- Don't put forms that need user input in an Alert; use a Dialog or an inline form.
- Don't use the danger tone for ordinary notices; it dilutes genuinely dangerous signals.
- Don't auto-dismiss critical errors; let the user dismiss them or clear them after resolving the issue.

---

[Back to docs index](/llms.txt)
