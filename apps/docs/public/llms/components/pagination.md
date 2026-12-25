# Pagination

Page controls with previous/next buttons, numbered pages, ellipses, aria-current and localised labels — controlled or uncontrolled.

PLATE 33PaginationWEB · REACT 19

Twelve pages with the current page and boundary controls.#pagination

## Playground

Click a page or use previous/next; the current page is announced with aria-current and reported in the status line.

## States

- **First page**
- **Middle pages**
- **Last page**
- **Wider siblings**

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| page / defaultPage | number | 1 | Controlled current page or initial uncontrolled page. |
| totalPages | number | — | Total number of pages; renders nothing when 0. |
| onPageChange | (page) => void | — | Called with the clamped next page. |
| siblingCount | number | 1 | Number of page buttons shown on each side of the current page. |
| label / previousLabel / nextLabel / getPageLabel | string / function | — | Localised labels; defaults come from VisibleUIProvider messages. |

## Accessibility & keyboard

### Accessibility

- Wraps controls in a nav landmark named Pagination in English, localized through provider copy, with native buttons in tab order.
- The current page button carries aria-current="page" and data-active for visual emphasis.
- Previous/next buttons disable at the boundaries and use localised aria-labels.
- Ellipses are decorative spans (aria-hidden); page buttons announce "Page N" in English or the localized provider equivalent.

## Do / Don't

### Recommended

- Use for long result sets with stable page sizes.
- Keep siblingCount at 1 for compact layouts.
- Provide translated labels via the provider or props.

### Avoid

- Don't render pagination for a single page.
- Don't use it as a stepper for multi-step forms.
- Don't remove the current-page aria-current marker.

---

[Back to docs index](/llms.txt)
