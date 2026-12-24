# Link

Inline text link that adds a decorative icon and screen reader hint to external links automatically.

## Live demo

Switch tone and external mode to see the underline, icon, and accessible name change.

```
<Link href="/components/button">Button component docs</Link>

<Link
  href="https://github.com/emVisible/VisibleUI"
  external
  externalHint="(opens in a new tab)"
>
  GitHub repository
</Link>
```

## States

- **default**
- **subtle**
- **external**
- **Inline in body**
- **Long label wrapping**
- **Subtle hint (subtle + body text)**

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| external | boolean | false | Adds an external-link icon, default target="_blank" / rel="noopener noreferrer", and a screen reader hint. |
| externalHint | string | "(opens in a new tab)" | Screen reader hint for external links; merged into aria-label when children are plain text. |
| tone | "default" \| "subtle" | "default" | default uses accent.fg; subtle uses fg.secondary for secondary inline links. |
| href | string | — | Native anchor destination URL. |
| target / rel | string | — | Passed through as-is for internal links; secure defaults apply when external is set. |
| aria-label | string | — | Overrides the accessible name; when omitted, composed from the text and external hint. |
| …rest | AnchorHTMLAttributes<HTMLAnchorElement> | — | Remaining native a attributes are forwarded. |

## Accessibility & keyboard

### Accessibility

- Renders a native <a>; use it only for navigation. Actions such as opening dialogs, submitting, or deleting belong in Button.
- The underline is always present (1px line, 3px offset) and darkens on hover, so link semantics never rely on color alone.
- With external, adds a decorative icon (aria-hidden) and a screen reader hint; plain-text children get an aria-label of "text (opens in a new tab)" automatically.
- The accessible name matches the visible text (WCAG 2.5.3); keep the same meaning when using a custom externalHint.
- Focus ring is 2px with a 2px offset; accent.fg meets ≥ 4.5:1 contrast on canvas, surface, and raised layers (covered by the contrast gate).

### Keyboard

- **`Tab`**: Focus the link
- **`Enter`**: Open the link

## Do / Don't

### Recommended

- Write link text that names the destination, such as "View token reference" or "GitHub repository".
- Use external on outbound links to get new-tab behavior, an icon, and a screen reader hint automatically.
- Keep the default underline on inline links so they stand out clearly from surrounding text.

### Avoid

- Don't use Link to trigger actions (opening dialogs, submitting forms) — use Button.
- Don't remove the underline or rely on the muted purple color alone to distinguish links.
- Don't use context-free text like "Click here" or "Learn more".

---

[Back to docs index](/llms.txt)
