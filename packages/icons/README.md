# @visible-ui/icons

**Visible Icons** — a fully owned set of 72 line icons drawn on a 24px grid, plus the `VisibleMark` brand glyph. Zero third-party icon paths; MIT licensed.

Version `0.7.0-beta.1` · MIT. Docs: <https://github.com/emVisible/VisibleUI>.

## Geometry

- 24×24 canvas, 20×20 live area (2px safe margin)
- 1.5px centered stroke, `butt` caps, `miter` joins, 0 radius
- 0.25 coordinate grid; 45° diagonals preferred; 2px minimum gap
- `currentColor`, no fills, gradients or shadows

## React

```tsx
import { Search, Trash, CircleCheck } from "@visible-ui/icons";

<Search />                       {/* 24px, decorative (aria-hidden) */}
<Search size={16} />             {/* 16 / 20 / 24 / 32 */}
<Search aria-label="Search" />   {/* role="img", exposed to assistive tech */}
```

All icons forward refs, accept native `<svg>` props and default to `size={24}`. `Trash2` and `MousePointer2` remain as deprecated aliases of `Trash` and `MousePointer`. `VisibleMark` is the 2:1 brand lockup (`viewBox="0 0 48 24"`).

## Raw SVG and manifest

```ts
import searchSvg from "@visible-ui/icons/svg/search.svg?raw";
import manifest from "@visible-ui/icons/manifest.json";
```

The package also exports `iconNames`, `IconName`, `IconProps` and `IconComponent`. Source files live in `packages/icons/icons/<name>.svg` + `<name>.json`; see `packages/icons/icons/README.md` for the authoring rules.

## License

MIT © VisibleUI contributors. All icon geometry is original to this repository.
