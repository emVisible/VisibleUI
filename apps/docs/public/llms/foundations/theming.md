# Theming

Visible stays the default theme. Theme Contract v1 adds a small, public override layer — brand variables, density, shape and optional shadow — without theme presets or a runtime style engine.

## Theme Contract v1

Every colour, font, space, radius, shadow and motion value comes from @visible-ui/tokens. Components read semantic variables; you override those variables in ordinary CSS. Precedence is component-level --vis-<component>-* variables, then public semantic variables, then the DTCG defaults.

### Defaults (Visible)

0 radius, no shadow, warm paper / warm black, muted slate-violet accent, Light & Dark via data-mode. Never changes unless you opt in.

### Brand overrides

Accent family, focus ring and chart series 1–5. Scope by [data-mode="light"] / [data-mode="dark"] and verify contrast; the Ledger example below is checked by the contrast gate.

### Density — data-density

"comfortable" (default, unchanged) or "compact". Compact tightens control heights, field paddings and table cells for data-dense products.

### Shape — data-shape

"sharp" (default, 0 radius) or "soft" (radius tokens become 2 / 4 / 6 / 8 / 10px). Components using --vis-radius-* follow automatically.

### Shadow — opt-in variables

--vis-shadow-raised (Card) and --vis-shadow-overlay (Dialog, Drawer, Menu, Popover, Tooltip, Select, Combobox, Toast) default to var(--vis-shadow-none).

## Ledger — brand + compact + soft + shadow

One wrapper demonstrates all four opt-ins together in the current mode. Switch Light / Dark in the header to see both contrast-checked palettes; nothing here edits component CSS.

Save changesPreviewCancelReconciled

Workspace slug

### Quarterly ledger

The same components, re-themed through public variables only.

Auto-approve invoices

Weekly digest

The same components, re-themed through public variables only.

## Copy the Ledger overrides

Paste these variables into your stylesheet (or scope them to a product container), then add data-density / data-shape only where needed. The fixture lives in packages/tokens/test/fixtures/ledger-brand.json and runs through the same contrast pairs as Visible.

**ledger-theme.css**

```
/* Ledger brand overrides — scoped by mode so Light and Dark are both contrast-checked. */
[data-mode="light"] {
  --vis-color-accent-default: #2457C5;
  --vis-color-accent-hover: #1D49A8;
  --vis-color-accent-active: #163B89;
  --vis-color-accent-soft: #EAF0FB;
  --vis-color-accent-soft-hover: #DCE7F8;
  --vis-color-accent-border: #A9C0EA;
  --vis-color-accent-fg: #1A459F;
  --vis-color-accent-on: #FFFFFF;
  --vis-color-focus-ring: #2457C5;
  --vis-color-chart-series-1: #2457C5;
  --vis-color-chart-series-2: #0F766E;
  --vis-color-chart-series-3: #9A5B13;
  --vis-color-chart-series-4: #B42318;
  --vis-color-chart-series-5: #475467;
  --vis-shadow-raised: 0 12px 32px rgba(15, 23, 42, 0.10);
  --vis-shadow-overlay: 0 16px 40px rgba(15, 23, 42, 0.18);
}

[data-mode="dark"] {
  --vis-color-accent-default: #7CA2FF;
  --vis-color-accent-hover: #99B7FF;
  --vis-color-accent-active: #B5CBFF;
  --vis-color-accent-soft: #16213A;
  --vis-color-accent-soft-hover: #1E2C4B;
  --vis-color-accent-border: #3D5A9A;
  --vis-color-accent-fg: #B9CDFF;
  --vis-color-accent-on: #071127;
  --vis-color-focus-ring: #8FB0FF;
  --vis-color-chart-series-1: #7EA6FF;
  --vis-color-chart-series-2: #4FD1C5;
  --vis-color-chart-series-3: #E3B341;
  --vis-color-chart-series-4: #F97066;
  --vis-color-chart-series-5: #A7B4C8;
  --vis-shadow-raised: 0 12px 32px rgba(0, 0, 0, 0.45);
  --vis-shadow-overlay: 0 16px 44px rgba(0, 0, 0, 0.60);
}

/* Opt-in density / shape on any wrapper; default comfort + sharp stay unchanged. */
<div data-density="compact" data-shape="soft">…</div>
```

## Density

Put data-density="compact" on any ancestor. The default comfortable layout is untouched; explicit DataTable density="comfortable" wins over an ancestor compact setting.

comfortable (default)

Save changesPreview

Workspace slug

compact

Save changesPreview

Workspace slug

- Covered controls: Button, IconButton, TextField, TextArea, Select, Combobox, NumberField, Checkbox, Switch, Tabs, Table and DataTable.
- Compact values are derived from shared component variables: controls drop by 4px (sm 28, md 32, lg 36), paddings tighten by 2–4px, table cells use 6–8px vertical padding.
- DataTable prop precedence: density="compact" or density="comfortable" on the component overrides the surrounding density; omit it to inherit.

## Shape, shadow and boundaries

data-shape="soft" maps the radius scale without changing any colour. Shadow is never on by default; set --vis-shadow-raised / --vis-shadow-overlay only when your brand needs elevation.

sharp (default)

### Quarterly ledger

The same components, re-themed through public variables only.

Save changesReconciled

soft

### Quarterly ledger

The same components, re-themed through public variables only.

Save changesReconciled

- Radius scale — sharp: xs 0 · sm 0 · md 0 · lg 0 · xl 0; soft: 2 · 4 · 6 · 8 · 10px. --vis-radius-full stays 9999px for dots.
- Shadow defaults — --vis-shadow-raised and --vis-shadow-overlay both resolve to var(--vis-shadow-none) until you override them.
- Boundaries — variable names are a semver-stable public contract; contrast for custom brand values is your responsibility (the gate checks Visible and the Ledger fixture: 194 + 194 pairs). Portals carry data-mode, data-density and data-shape from the trigger subtree; put brand variables on html/body or use portalContainer to theme portaled content. No theme presets, no runtime CSS-in-JS, no RTL claim; LTR only.

Authoritative contract and variable catalogue: docs/theme-contract.md · contrast fixture: packages/tokens/test/fixtures/ledger-brand.json.

---

[Back to docs index](/llms.txt)
