# Theme Contract v1

Status: shipped in v0.7 (M2). Applies to `@visible-ui/tokens` + `@visible-ui/react` (`styles.css`). React Native keeps its generated theme; the override layers below are Web CSS first.

## Defaults: Visible

Visible is the only default theme: warm paper / warm black surfaces, muted slate-violet accent, square corners, hairline borders, no shadows, Light / Dark switched by `data-mode="light" | "dark"` on `<html>` or any ancestor. Nothing below changes the default output unless a consumer opts in.

All values originate from `packages/tokens/tokens/visible.tokens.json` → `@visible-ui/tokens` CSS variables. Component styles only read semantic variables and `--vis-<component>-*` aliases.

## Public variables

These names are a public contract (semver-stable within the 0.x line; renames require a deprecation note in this file and the changelog). The full catalogue is `packages/tokens/generated/manifest.json`; the stable override surface is:

| Layer | Variables | How to override |
| --- | --- | --- |
| Semantic colour (Light/Dark) | `--vis-color-bg-*`, `--vis-color-fg-*`, `--vis-color-border-*`, `--vis-color-accent-*`, `--vis-color-focus-ring`, `--vis-color-status-*`, `--vis-color-chart-*` | Set on a themed root for each mode, e.g. `[data-mode="light"] { … }` and `[data-mode="dark"] { … }` |
| Typography | `--vis-font-family-*`, `--vis-font-size-*`, `--vis-font-leading-*`, `--vis-font-weight-*`, `--vis-font-tracking-*` | Same root/container scope |
| Space | `--vis-space-0 … --vis-space-16` | Same root/container scope |
| Shape | `--vis-radius-none/xs/sm/md/lg/xl/full`; opt-in `data-shape` attribute | Variables or `data-shape="soft"` |
| Motion | `--vis-motion-duration-*`, `--vis-motion-ease-*` | Root/container scope |
| Focus | `--vis-focus-width`, `--vis-focus-offset`; ring colour `--vis-color-focus-ring` | Root/container scope |
| Shadow | `--vis-shadow-none`; opt-in `--vis-shadow-raised`, `--vis-shadow-overlay` (default `var(--vis-shadow-none)`) | Root/container scope |
| Component aliases | `--vis-<component>-*` (see architecture §3) | Closest scope; wins over semantic variables |

Precedence: **component-level `--vis-<component>-*` variable → public semantic variable → DTCG default**. Consumer CSS is unlayered and therefore beats the library's `@layer vis-components`; if you use layers yourself, place overrides in a layer declared after `vis-components` or leave them unlayered.

Portal boundary: Dialog, Drawer, Menu, Popover, Tooltip, Select and Combobox copy the nearest trigger-subtree `data-mode`, `data-density` and `data-shape` into their portals, so compact density and soft shape reach portaled popups. Caller-defined brand variables on a subtree do not cross the portal boundary — set brand variables on `<html>` / `<body>` (or pass `portalContainer` to keep an overlay inside the themed subtree). Toast follows the document/portal root.

## Brand overrides

Override the accent family, focus ring and chart series for each mode. The contract-tested example is the **Ledger** brand fixture in `packages/tokens/test/fixtures/ledger-brand.json` (cobalt accent + cool chart series), applied in `apps/docs/src/content/foundations/theming.ts` and checked by `pnpm check:contrast` (Visible 194 pairs + Ledger 194 pairs = 388 checks).

Required brand keys per mode: `accent.default`, `accent.hover`, `accent.active`, `accent.soft`, `accent.softHover`, `accent.border`, `accent.fg`, `accent.on`, `focus.ring`, `chart.series.1` … `chart.series.5`.

Contrast responsibility: the gate verifies Visible and the Ledger fixture. Custom brand values must keep normal text ≥ 4.5:1 and graphical/UI/focus boundaries ≥ 3:1 against their surfaces in both modes. `@visible-ui/tokens` contrast fixtures are the template for adding another brand check.

## Density — `data-density`

Set `data-density="comfortable"` (default, unchanged) or `"compact"` on any ancestor. Compact derives sizes from shared component variables, without changing typography tokens or default layouts:

| Control | comfortable | compact |
| --- | --- | --- |
| Button / IconButton | sm 32 · md 36 · lg 40px | sm 28 · md 32 · lg 36px |
| Field control / TextField | sm 32 · md 36px | sm 28 · md 32px |
| TextArea | min-height 68px, padding 8×10 | min-height 56px, padding 6×8 |
| Select | sm 32 · md 36px | sm 28 · md 32px |
| Combobox | sm 32 · md 36px | sm 28 · md 32px |
| NumberField | sm 32 · md 36px (step 28/32) | sm 28 · md 32px (step 24/28) |
| Checkbox | 16px box | 14px box |
| Switch | 36×20px, thumb 14px | 32×18px, thumb 12px |
| Tabs trigger | 36px, padding 12px | 32px, padding 10px |
| Table / DataTable cells | 10px × 14px (DataTable compact cells 6×10) | 8px × 10px (DataTable 6×10) |

DataTable precedence: the `density` prop on `DataTable` (`"compact"` or `"comfortable"`) overrides an ancestor density; omitting it inherits the ancestor setting. Covered controls: Button, IconButton, TextField, TextArea, Select, Combobox, NumberField, Checkbox, Switch, Tabs, Table, DataTable. Other components (Badge, Card, Alert, overlays) keep their fixed scale in v0.7.

## Shape — `data-shape`

- `data-shape="sharp"` (default): `--vis-radius-xs/sm/md/lg/xl` = 0px; `--vis-radius-full` stays 9999px.
- `data-shape="soft"`: radius tokens become `xs 2px · sm 4px · md 6px · lg 8px · xl 10px`; components using `--vis-radius-*` follow automatically (buttons, fields, selects, tabs, tables, cards, popups, badges). Scrollbar thumbs and any bespoke hard edge stay square.
- Individual `--vis-radius-*` variables remain overridable for exact brand control.

## Shadow — opt-in variables

Default is flat: `--vis-shadow-raised` and `--vis-shadow-overlay` resolve to `var(--vis-shadow-none)` (`0px 0px 0px 0px #00000000`).

- `--vis-shadow-raised` applies to `Card`.
- `--vis-shadow-overlay` applies to Dialog, Drawer, Menu, Popover, Tooltip, Select listbox, Combobox popup and Toast.
- Set the variables on a theme scope (often together with a brand override) to opt in; never required.

## Boundaries

- No theme presets, no runtime CSS-in-JS, no second colour source. New brand values belong in consumer CSS or contrast-tested fixtures, not hard-coded in component CSS.
- LTR only; RTL is a separate direction-support project.
- `@visible-ui/native` continues to consume the generated DTCG theme; density/shape/shadow Web layers are not claimed for React Native in v0.7.
- Verification: `pnpm check:contrast` (388 pairs), React tests, docs `/foundations/theming` live demos (Light/Dark, compact, soft, Ledger brand), E2E geometry/axe and visual baselines.
