# Breadcrumb

Hierarchical navigation trail: a labelled nav landmark, ordered list, current-page marker and router-friendly links with custom separators.

PLATE 28BreadcrumbWEB · REACT 19

Four-level trail ending in the current page.#breadcrumb

## Playground

Ancestors are links; the final crumb is marked aria-current=page and is not focusable.

## States

- **Default**
- **Custom separator**
- **Router render**
- **Current only**

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| label | string | — | Accessible name for the nav landmark; defaults to provider copy. |
| BreadcrumbLink · href / current | string / boolean | — | Anchor target, or aria-current=page for the current crumb. |
| BreadcrumbLink · render | ReactElement | — | Custom link element (router Link) receiving merged props. |
| BreadcrumbSeparator · children | ReactNode | "/" | Decorative separator, aria-hidden. |
| …rest | HTMLAttributes | — | Forwarded on nav, list items and links. |

## Accessibility & keyboard

### Accessibility

- Wraps the trail in a nav landmark with an accessible name (Breadcrumb in English by default, localized via provider copy).
- The last crumb uses aria-current="page" and renders as text, not a link.
- Separators are aria-hidden and excluded from the tab order.
- Links remain ordinary anchors (or the provided router element), keeping browser focus and context-menu behaviour.

## Do / Don't

### Recommended

- Keep trails short and representative of the hierarchy.
- Use sentence case and link ancestor pages only.
- Pass your router link via render to avoid full reloads.

### Avoid

- Don't use for step-by-step wizards — use Tabs or a dedicated stepper.
- Don't make the current page a link.
- Don't use icon-only crumbs without labels.

---

[Back to docs index](/llms.txt)
