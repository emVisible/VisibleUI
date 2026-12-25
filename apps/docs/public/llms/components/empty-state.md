# EmptyState

Structured empty placeholder with a decorative icon, heading, supporting copy and an optional action area for lists, tables and search results.

PLATE 21EmptyStateWEB · REACT 19

Icon, title, description and one primary recovery action.#empty-state

## Playground

Trigger the action to show the post-creation state; reset returns to the empty state.

## States

- **With action**
- **Title only**
- **Custom icon**
- **After action**

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| title | ReactNode | — | Required heading text. |
| description / icon | ReactNode | — | Supporting copy and decorative icon (aria-hidden wrapper). |
| action | ReactNode | — | Primary or secondary actions rendered under the copy. |
| headingLevel | 1–6 | 2 | Heading element level for the document outline. |
| children | ReactNode | — | Extra action content appended beside `action`. |

## Accessibility & keyboard

### Accessibility

- The title renders as a real heading at the chosen level; pick a level that fits the surrounding page outline.
- The icon wrapper is aria-hidden so decorative glyphs are not announced.
- Actions are real Buttons or links inside the action area, keeping normal focus order after the description.
- When the state replaces a loading region, announce the change with a live region owned by the caller.

## Do / Don't

### Recommended

- Explain why the area is empty and what the user can do next.
- Keep one primary action when possible.
- Match the heading level to the page structure.

### Avoid

- Don't use as a generic marketing hero.
- Don't include multiple competing primary buttons.
- Don't rely on the icon alone to communicate the state.

---

[Back to docs index](/llms.txt)
