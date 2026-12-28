# Tokens

A single DTCG token source that build scripts project into CSS variables, TypeScript, the React Native theme and a manifest.

## Generation pipeline

A zero-dependency build script resolves aliases, expands semantic colors and emits four outputs; any token change flows from here to every platform. All radii are 0 and the only shadow is shadow.none—hierarchy comes from bg.canvas / bg.surface / bg.raised and 1px borders. Focus geometry (focus.width / focus.offset) and layer.* tokens mean dimensions beyond color, typography, spacing and motion are no longer scattered magic numbers.

SOURCE**visible.tokens.json**DTCG 2025.10 · primitive + semantic (Light / Dark)

`tokens.css`CSS variables and data-mode selectors

`tokens.ts`primitives / semanticColors / scales / manifest

`native.ts · native.json`React Native theme (colors, spacing, radii, typography, motion)

`manifest.json`Full token manifest consumed by docs and tools

## Common commands

**Terminal**

```
pnpm build:tokens     # generate CSS variables / TS / RN theme / manifest
pnpm check:contrast   # WCAG 2.2 contrast gate
pnpm test             # tokens + react + native unit tests
pnpm build            # build all packages and the docs site
pnpm test:e2e         # Playwright / axe / screenshot baselines
```

## React Native theme

The same JSON generates the React Native theme and 14 Preview components in @visible-ui/native (plus the /theme provider); @visible-ui/charts/native is also Preview. Sizes, weights, leading and durations are converted to numbers, while font families stay as fallback arrays.

**theme.ts**

```
import { getNativeTheme } from "@visible-ui/native";

const theme = getNativeTheme("dark");
theme.colors.bgCanvas;          // same semantic tokens as Web
theme.spacing[4];               // 16 (number)
theme.radius.md;                // 0 (square, number)
theme.typography.family.sans;   // string[], for RN per-platform fallback
theme.motion.duration.base;     // 220 (ms)
```

## Token catalog

Shows the current mode's semantic colors plus all primitive / scale tokens by default. Type a keyword to filter by path, CSS variable, value or description.

173 / 173 tokens · current mode light

| Token path | CSS variable | Current value | Type |
| --- | --- | --- | --- |
| color.neutral.0 | --vis-color-neutral-0 | #FFFFFF | color |
| color.neutral.25 | --vis-color-neutral-25 | #FCFBF9 | color |
| color.neutral.50 | --vis-color-neutral-50 | #F7F6F4 | color |
| color.neutral.100 | --vis-color-neutral-100 | #F0EFEC | color |
| color.neutral.150 | --vis-color-neutral-150 | #E8E6E1 | color |
| color.neutral.200 | --vis-color-neutral-200 | #DCD9D2 | color |
| color.neutral.300 | --vis-color-neutral-300 | #C7C3BA | color |
| color.neutral.400 | --vis-color-neutral-400 | #A8A39A | color |
| color.neutral.500 | --vis-color-neutral-500 | #878178 | color |
| color.neutral.600 | --vis-color-neutral-600 | #6B665D | color |
| color.neutral.700 | --vis-color-neutral-700 | #5C5852 | color |
| color.neutral.800 | --vis-color-neutral-800 | #3A3733 | color |
| color.neutral.900 | --vis-color-neutral-900 | #1A1917 | color |
| color.neutral.950 | --vis-color-neutral-950 | #0F0F0F | color |
| color.violet.50 | --vis-color-violet-50 | #F2F0F6 | color |
| color.violet.100 | --vis-color-violet-100 | #E9E6F1 | color |
| color.violet.200 | --vis-color-violet-200 | #D6D0E3 | color |
| color.violet.300 | --vis-color-violet-300 | #BDB4D0 | color |
| color.violet.400 | --vis-color-violet-400 | #A99FC0 | color |
| color.violet.500 | --vis-color-violet-500 | #8E84A6 | color |
| color.violet.600 | --vis-color-violet-600 | #696179 | color |
| color.violet.700 | --vis-color-violet-700 | #58516A | color |
| color.violet.800 | --vis-color-violet-800 | #47415A | color |
| color.violet.900 | --vis-color-violet-900 | #353046 | color |
| color.violet.950 | --vis-color-violet-950 | #1F1B2A | color |
| color.green.50 | --vis-color-green-50 | #EEF3EC | color |
| color.green.100 | --vis-color-green-100 | #DDE8DA | color |
| color.green.200 | --vis-color-green-200 | #C3D6BE | color |
| color.green.300 | --vis-color-green-300 | #A3BF9C | color |
| color.green.400 | --vis-color-green-400 | #88A881 | color |
| color.green.500 | --vis-color-green-500 | #6F8F68 | color |
| color.green.600 | --vis-color-green-600 | #5A7954 | color |
| color.green.700 | --vis-color-green-700 | #476341 | color |
| color.green.800 | --vis-color-green-800 | #374F32 | color |
| color.green.900 | --vis-color-green-900 | #283B24 | color |
| color.amber.50 | --vis-color-amber-50 | #F6F0E4 | color |
| color.amber.100 | --vis-color-amber-100 | #EDE2CC | color |
| color.amber.200 | --vis-color-amber-200 | #DFCDAA | color |
| color.amber.300 | --vis-color-amber-300 | #CDB183 | color |
| color.amber.400 | --vis-color-amber-400 | #B99460 | color |
| color.amber.500 | --vis-color-amber-500 | #A17B46 | color |
| color.amber.600 | --vis-color-amber-600 | #866235 | color |
| color.amber.700 | --vis-color-amber-700 | #6E4F28 | color |
| color.amber.800 | --vis-color-amber-800 | #573D1F | color |
| color.amber.900 | --vis-color-amber-900 | #3F2C16 | color |
| color.red.50 | --vis-color-red-50 | #F7E9E7 | color |
| color.red.100 | --vis-color-red-100 | #EFD5D1 | color |
| color.red.200 | --vis-color-red-200 | #E2B7B2 | color |
| color.red.300 | --vis-color-red-300 | #D4928B | color |
| color.red.400 | --vis-color-red-400 | #C56F66 | color |
| color.red.500 | --vis-color-red-500 | #B4564D | color |
| color.red.600 | --vis-color-red-600 | #9C433C | color |
| color.red.700 | --vis-color-red-700 | #833630 | color |
| color.red.800 | --vis-color-red-800 | #6A2B27 | color |
| color.red.900 | --vis-color-red-900 | #4F201D | color |
| color.semantic.light.bg.canvas | --vis-color-bg-canvas | #F7F6F4 | color |
| color.semantic.light.bg.surface | --vis-color-bg-surface | #F0EFEC | color |
| color.semantic.light.bg.subtle | --vis-color-bg-subtle | #E8E6E1 | color |
| color.semantic.light.bg.raised | --vis-color-bg-raised | #FFFFFF | color |
| color.semantic.light.bg.hover | --vis-color-bg-hover | #DCD9D2 | color |
| color.semantic.light.bg.selected | --vis-color-bg-selected | #E9E6F1 | color |
| color.semantic.light.bg.overlay | --vis-color-bg-overlay | #1A191799 | color |
| color.semantic.light.fg.primary | --vis-color-fg-primary | #1A1917 | color |
| color.semantic.light.fg.secondary | --vis-color-fg-secondary | #5C5852 | color |
| color.semantic.light.fg.tertiary | --vis-color-fg-tertiary | #6B665D | color |
| color.semantic.light.fg.disabled | --vis-color-fg-disabled | #878178 | color |
| color.semantic.light.fg.inverse | --vis-color-fg-inverse | #FCFBF9 | color |
| color.semantic.light.border.subtle | --vis-color-border-subtle | #DCD9D2 | color |
| color.semantic.light.border.default | --vis-color-border-default | #C7C3BA | color |
| color.semantic.light.border.strong | --vis-color-border-strong | #A8A39A | color |
| color.semantic.light.border.control | --vis-color-border-control | #878178 | color |
| color.semantic.light.accent.default | --vis-color-accent-default | #696179 | color |
| color.semantic.light.accent.hover | --vis-color-accent-hover | #58516A | color |
| color.semantic.light.accent.active | --vis-color-accent-active | #47415A | color |
| color.semantic.light.accent.soft | --vis-color-accent-soft | #F2F0F6 | color |
| color.semantic.light.accent.softHover | --vis-color-accent-soft-hover | #E9E6F1 | color |
| color.semantic.light.accent.border | --vis-color-accent-border | #BDB4D0 | color |
| color.semantic.light.accent.fg | --vis-color-accent-fg | #58516A | color |
| color.semantic.light.accent.on | --vis-color-accent-on | #FFFFFF | color |
| color.semantic.light.focus.ring | --vis-color-focus-ring | #6E6680 | color |
| color.semantic.light.status.successFg | --vis-color-status-success-fg | #476341 | color |
| color.semantic.light.status.successSoft | --vis-color-status-success-soft | #EEF3EC | color |
| color.semantic.light.status.successBorder | --vis-color-status-success-border | #A3BF9C | color |
| color.semantic.light.status.warningFg | --vis-color-status-warning-fg | #6E4F28 | color |
| color.semantic.light.status.warningSoft | --vis-color-status-warning-soft | #F6F0E4 | color |
| color.semantic.light.status.warningBorder | --vis-color-status-warning-border | #CDB183 | color |
| color.semantic.light.status.dangerFg | --vis-color-status-danger-fg | #833630 | color |
| color.semantic.light.status.dangerSoft | --vis-color-status-danger-soft | #F7E9E7 | color |
| color.semantic.light.status.dangerBorder | --vis-color-status-danger-border | #D4928B | color |
| color.semantic.light.status.infoFg | --vis-color-status-info-fg | #58516A | color |
| color.semantic.light.status.infoSoft | --vis-color-status-info-soft | #F2F0F6 | color |
| color.semantic.light.status.infoBorder | --vis-color-status-info-border | #BDB4D0 | color |
| color.semantic.light.chart.series.1 | --vis-color-chart-series-1 | #696179 | color |
| color.semantic.light.chart.series.2 | --vis-color-chart-series-2 | #476341 | color |
| color.semantic.light.chart.series.3 | --vis-color-chart-series-3 | #6E4F28 | color |
| color.semantic.light.chart.series.4 | --vis-color-chart-series-4 | #833630 | color |
| color.semantic.light.chart.series.5 | --vis-color-chart-series-5 | #5C5852 | color |
| color.semantic.light.chart.grid | --vis-color-chart-grid | #DCD9D2 | color |
| color.semantic.light.chart.axis | --vis-color-chart-axis | #878178 | color |
| color.semantic.light.chart.label | --vis-color-chart-label | #5C5852 | color |
| color.semantic.light.chart.labelMuted | --vis-color-chart-label-muted | #6B665D | color |
| color.semantic.light.chart.crosshair | --vis-color-chart-crosshair | #6B665D | color |
| color.semantic.light.chart.selection | --vis-color-chart-selection | #E9E6F1 | color |
| color.semantic.light.chart.surface | --vis-color-chart-surface | #FFFFFF | color |
| color.semantic.light.chart.border | --vis-color-chart-border | #878178 | color |
| font.family.sans | --vis-font-family-sans | "Source Sans 3", "PingFang SC", ui-sans-serif, system-ui, sans-serif | fontFamily |
| font.family.serif | --vis-font-family-serif | "Noto Serif SC", "Songti SC", "STSong", serif | fontFamily |
| font.family.mono | --vis-font-family-mono | "JetBrains Mono", "SF Mono", ui-monospace, "Menlo", monospace | fontFamily |
| font.size.xs | --vis-font-size-xs | 11px | dimension |
| font.size.sm | --vis-font-size-sm | 12px | dimension |
| font.size.md | --vis-font-size-md | 13px | dimension |
| font.size.base | --vis-font-size-base | 14px | dimension |
| font.size.lg | --vis-font-size-lg | 15px | dimension |
| font.size.xl | --vis-font-size-xl | 17px | dimension |
| font.size.2xl | --vis-font-size-2xl | 20px | dimension |
| font.size.3xl | --vis-font-size-3xl | 24px | dimension |
| font.size.4xl | --vis-font-size-4xl | 32px | dimension |
| font.size.5xl | --vis-font-size-5xl | 40px | dimension |
| font.size.6xl | --vis-font-size-6xl | 48px | dimension |
| font.leading.tight | --vis-font-leading-tight | 1.2 | number |
| font.leading.snug | --vis-font-leading-snug | 1.3 | number |
| font.leading.normal | --vis-font-leading-normal | 1.45 | number |
| font.leading.relaxed | --vis-font-leading-relaxed | 1.55 | number |
| font.leading.loose | --vis-font-leading-loose | 1.7 | number |
| font.leading.prose | --vis-font-leading-prose | 1.8 | number |
| font.weight.regular | --vis-font-weight-regular | 400 | fontWeight |
| font.weight.medium | --vis-font-weight-medium | 500 | fontWeight |
| font.weight.semibold | --vis-font-weight-semibold | 600 | fontWeight |
| font.tracking.tight | --vis-font-tracking-tight | -0.02em | number |
| font.tracking.normal | --vis-font-tracking-normal | 0em | number |
| font.tracking.wide | --vis-font-tracking-wide | 0.1em | number |
| space.0 | --vis-space-0 | 0px | dimension |
| space.1 | --vis-space-1 | 4px | dimension |
| space.2 | --vis-space-2 | 8px | dimension |
| space.3 | --vis-space-3 | 12px | dimension |
| space.4 | --vis-space-4 | 16px | dimension |
| space.5 | --vis-space-5 | 20px | dimension |
| space.6 | --vis-space-6 | 24px | dimension |
| space.8 | --vis-space-8 | 32px | dimension |
| space.10 | --vis-space-10 | 40px | dimension |
| space.12 | --vis-space-12 | 48px | dimension |
| space.16 | --vis-space-16 | 64px | dimension |
| radius.none | --vis-radius-none | 0px | dimension |
| radius.xs | --vis-radius-xs | 0px | dimension |
| radius.sm | --vis-radius-sm | 0px | dimension |
| radius.md | --vis-radius-md | 0px | dimension |
| radius.lg | --vis-radius-lg | 0px | dimension |
| radius.xl | --vis-radius-xl | 0px | dimension |
| radius.full | --vis-radius-full | 9999px | dimension |
| shadow.none | --vis-shadow-none | 0px 0px 0px 0px #00000000 | shadow |
| motion.duration.instant | --vis-motion-duration-instant | 0ms | duration |
| motion.duration.fast | --vis-motion-duration-fast | 140ms | duration |
| motion.duration.base | --vis-motion-duration-base | 220ms | duration |
| motion.duration.slow | --vis-motion-duration-slow | 320ms | duration |
| motion.ease.out | --vis-motion-ease-out | cubic-bezier(0.16, 1, 0.3, 1) | cubicBezier |
| motion.ease.standard | --vis-motion-ease-standard | cubic-bezier(0.2, 0.7, 0.2, 1) | cubicBezier |
| motion.ease.inOut | --vis-motion-ease-in-out | cubic-bezier(0.65, 0, 0.35, 1) | cubicBezier |
| focus.width | --vis-focus-width | 2px | dimension |
| focus.offset | --vis-focus-offset | 2px | dimension |
| layer.sticky | --vis-layer-sticky | 50 | number |
| layer.overlay | --vis-layer-overlay | 1000 | number |
| layer.modal | --vis-layer-modal | 1001 | number |
| layer.popover | --vis-layer-popover | 1100 | number |
| layer.tooltip | --vis-layer-tooltip | 1200 | number |
| layout.breakpoint.sm | --vis-layout-breakpoint-sm | 640px | dimension |
| layout.breakpoint.md | --vis-layout-breakpoint-md | 768px | dimension |
| layout.breakpoint.lg | --vis-layout-breakpoint-lg | 1024px | dimension |
| layout.breakpoint.xl | --vis-layout-breakpoint-xl | 1280px | dimension |
| layout.breakpoint.2xl | --vis-layout-breakpoint-2xl | 1440px | dimension |
| layout.contentMax | --vis-layout-content-max | 672px | dimension |
| layout.pageMax | --vis-layout-page-max | 1152px | dimension |
| layout.sidebarWidth | --vis-layout-sidebar-width | 240px | dimension |
| layout.headerHeight | --vis-layout-header-height | 56px | dimension |

[Theme Contract v1: brand overrides, density, shape and opt-in shadow →](/foundations/theming)

---

[Back to docs index](/llms.txt)
