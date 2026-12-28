# Icons

Visible Icons is a fully owned line set: 72 icons drawn on a 24px grid with a 1.5px stroke, square caps and zero radius, plus the VisibleMark glyph.

## Geometry

One 24×24 master covers every icon. The 20×20 live area keeps a 2px safe margin, axis-aligned edges land on whole pixels at 24px, and round or diagonal shapes receive a 0.25–0.5px optical correction.

Grid24 × 2420 × 20 live area · 2px safe margin

Stroke1.5 pxCentered · butt caps · miter joins

Radius0Square corners · 45° diagonals first

Library72 + 1Line icons + VisibleMark · MIT

## Usage

Import named icons from @visible-ui/icons. Icons inherit currentColor and default to 24px; pass size for 16, 20, 24 or 32. Decorative icons stay aria-hidden, while an aria-label or aria-labelledby exposes the icon with role="img".

**Actions.tsx**

```
import { Search, CircleCheck, Trash } from "@visible-ui/icons";

export function Actions() {
  return (
    <>
      <Search size={20} />
      <CircleCheck size={20} aria-label="Saved" />
      <Trash size={16} />
    </>
  );
}
```

### Accessibility

- Icons are decorative by default (aria-hidden). Pass aria-label or aria-labelledby when the icon is the only label; it becomes role="img".
- Icon-only controls use IconButton or another control with an accessible name and a touch target of at least 40px.
- Icons inherit currentColor. Keep meaningful icons at body or stronger text contrast (4.5:1 recommended; WCAG 1.4.11 requires 3:1).
- RTL: metadata marks directional icons (arrows, chevrons, panels, undo) as mirror; runtime mirroring is not enabled yet.

## Icon browser

Search by name, tag or use case, filter by category, switch the preview size and open an icon for its description, metadata and copy-ready React or SVG snippets.

## Raw SVG and manifest

Every icon also ships as a raw SVG file and as metadata in manifest.json for non-React consumers, tooling and search. aliases only exist for renamed icons (Trash2 → Trash, MousePointer2 → MousePointer).

**icons.ts**

```
import searchSvg from "@visible-ui/icons/svg/search.svg?raw";
import manifest from "@visible-ui/icons/manifest.json";

console.log(manifest.icons.length); // 72
console.log(manifest.icons[0].title.en);
```

## Rules of use

### Recommended

- Use Visible Icons for interface actions, status and navigation; keep sizes to 16 / 20 / 24 / 32.
- Give icon-only buttons an accessible name and a 40px or larger target.
- Pair icons with text labels for destructive or ambiguous actions.

### Avoid

- Don't mix icons from other libraries into the same surface; the 1.5px square grammar is the system.
- Don't recolor icons with low-contrast decorative colors or add fills, shadows or stroke overrides.
- Don't stretch, rotate or place brand logos in the 24px icon grid.

---

[Back to docs index](/llms.txt)
