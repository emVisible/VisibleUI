# Avatar

Compact identity mark showing a square image, derived initials or custom fallback; falls back automatically when the image fails to load.

PLATE 14AvatarWEB · REACT 19

Image, initials and custom fallback across sm / md / lg sizes.#avatar

## Playground

Image avatars use alt text; initial avatars derive their label from `name` and shorten to the first and last initials.

## States

- **Small**
- **Medium**
- **Large**
- **Broken image**

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| src / alt | string | — | Image source and accessible name; alt="" marks the avatar decorative. |
| name | string | — | Derives up to two initials and the default accessible name. |
| fallback | ReactNode | — | Custom fallback content used when no image or the image fails. |
| size | "sm" \| "md" \| "lg" | "md" | 24 / 32 / 40px square frame. |
| …rest | HTMLAttributes<HTMLSpanElement> | — | Forwarded to the outer span. |

## Accessibility & keyboard

### Accessibility

- With an image, the inner <img> uses alt (or name when alt is omitted); a missing/broken image swaps to initials.
- Without alt or name the avatar is decorative: aria-hidden and not announced.
- Initials are uppercase and square-cornered to match VisibleUI geometry; the accessible name comes from the full name, not the initials.
- Avatar is non-interactive; wrap it in a button or link when it opens a profile.

## Do / Don't

### Recommended

- Use alt for informative avatars and alt="" for purely decorative ones.
- Use name for initials fallback so the accessible name is complete.
- Wrap in a button or link when it navigates.

### Avoid

- Don't rely on initials for screen readers when the full name is available.
- Don't use as a status indicator — pair with Badge.
- Don't load unbounded external images without fallback.

---

[Back to docs index](/llms.txt)
