# NavList

Grouped navigation list for sidebars and tables of contents, with numbered group headings, two-column indexes, and current-item marking.

## Live demo

Switch the column count within groups: one column for long labels and reading-oriented lists, two columns for component indexes, arranged in row-major order inside narrow sidebars.

```
<NavList aria-label="Docs navigation">
  <NavListGroup index="01" label="Start">
    <NavListLink href="/" current>Overview</NavListLink>
  </NavListGroup>
  <NavListGroup index="02" label="Components · Actions" columns={2}>
    <NavListLink href="/components/button">Button</NavListLink>
    <NavListLink href="/components/icon-button">IconButton</NavListLink>
  </NavListGroup>
</NavList>
```

## States

- **Current item · aria-current=page**
- **Two-column index · narrow sidebar**
- **Right-side meta**
- **Long label · single-line ellipsis**

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| aria-label / aria-labelledby | string | — | Navigation landmarks must have an accessible name; forwarded to the root <nav>. |
| className / …rest | HTMLAttributes<HTMLElement> | — | Style class and remaining attributes are forwarded to the root nav; ref points to the nav. |

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| label | ReactNode | — | Group heading; rendered as a monospace uppercase micro-label with a 1px guide line extending to the container edge, and used as the list's aria-labelledby. |
| index | string | — | Optional number (such as "02") shown in monospace before the group heading to establish directory order. |
| columns | 1 \| 2 | 1 | Number of item columns in the group; two columns use a fixed-width grid, and DOM order is row-major reading order. |

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| current | boolean | false | Current page; sets aria-current="page" and shows a surface background with a 2px inset accent bar. |
| meta | ReactNode | — | Right-aligned metadata slot (count, shortcut, or short badge) in small monospace type; excluded from the link name. |
| href / onClick / …rest | AnchorHTMLAttributes<HTMLAnchorElement> | — | Native anchor attributes are forwarded to <a>; the outer <li> is rendered by the component and ref points to <a>. |

## Accessibility

### Accessibility

- The root element is a named <nav> landmark, such as aria-label="Site directory"; each group list is a <ul> associated with its group heading via aria-labelledby.
- The current page automatically gets aria-current="page", so screen readers announce the position; never hand-roll only a visual highlight.
- All interaction uses native links: Tab order matches DOM order, and the 2px inset accent bar marks the active item without relying on color alone.
- The two-column grid flows in row-major order so DOM order matches visual order; long labels are visually truncated while the full text remains the accessible name.
- The focus ring is a 2px inset focus.ring outline; group headings and the right guide line are purely decorative and excluded from the accessible name.

### Keyboard

- **`Tab`**: Move focus in order across PageHeader, search, and navigation links.
- **`Enter`**: Open the currently focused link.

## Do / Don't

### Recommended

- Use NavList for site or app directories, settings sections, and documentation sidebars; keep each group to 2–10 items with short, clear group headings.
- Group directories with many components by domain and enable columns={2}, and check truncation in a narrow 240px sidebar.
- Mark the current item with the current prop so styling and aria-current stay in sync.

### Avoid

- Don't put commands or actions in NavList — use Menu or Button; this is for navigation only.
- Don't pile extra decorative icons into group headings; numbers, monospace headings, and guide lines are enough for orientation.
- Don't stack more than two levels of NavList directories on the same page; nested navigation adds keyboard and screen reader burden.

---

[Back to docs index](/llms.txt)
