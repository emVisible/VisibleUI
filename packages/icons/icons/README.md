# Visible Icons source

Each icon is one `<name>.svg` and one `<name>.json` in this folder. These files are the single source of truth for `@visible-ui/icons`: React components, raw `svg/` files and `manifest.json` are generated from them.

## SVG subset

- Root attributes are fixed (1.5px stroke, butt caps, miter joins, 0 radius, currentColor, 24×24 viewBox).
- Allowed children: `path`, `circle`, `line`, `rect`, `polyline`, `polygon`.
- Allowed path commands: `M`, `L`, `H`, `V`, `A`, `C`, `Z` (absolute). No transforms, fills, gradients, masks, `rx`/`ry` or groups.
- All numbers sit on a 0.25 grid. Stroke centerlines stay inside `[2.5, 21.5]` (live area `[2, 22]` minus half of the 1.5px stroke, allowing 0.25px optical correction).
- Axis-aligned lines place their outer edge on an integer pixel at 24px (`n ± 0.75`); diagonals prefer 45°.
- Allowed categories: `navigation`, `action`, `status`, `object`, `file`, `people`, `time`, `device`, `appearance`.

## Metadata

Every `.json` validates against [`../schema/icon.schema.json`](../schema/icon.schema.json). `origin` must be `"original"`; `author`/`created`/`updated` are required. `aliases` are legacy PascalCase export names only. `direction` is `neutral` or `mirror` (RTL).

## Workflow

```bash
pnpm --filter @visible-ui/icons lint
pnpm --filter @visible-ui/icons build
pnpm --filter @visible-ui/icons test
```

Do not copy, trace or adapt third-party icon paths. Draw from scratch on the 24px grid; reference only concepts and naming. Do not add third-party brand logos.
