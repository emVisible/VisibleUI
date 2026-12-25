# VisibleUI

**A token-first cross-platform design system with one unified theme — Visible (Light / Dark).**

English · [简体中文](#简体中文)

| Light | Dark |
| --- | --- |
| ![VisibleUI docs in Light mode](docs/assets/overview-light.png) | ![VisibleUI docs in Dark mode](docs/assets/overview-dark.png) |

One source of truth for design tokens, 30 accessible React 19 Web components, 14 React Native components, a two-tier charts package for Web and React Native Skia v3, and a documentation site built with VisibleUI itself.
Visual style: square corners, 1px hairline borders, flat surfaces without shadows, warm paper and warm black, a muted slate-violet accent, serif 500 display, sans UI, mono micro labels.

> **Status:** v0.6 multi-platform Forge · 30 Web components + `@visible-ui/native` (theme provider + 14 subpath components) + `@visible-ui/charts` (`/core`, `/web`, `/native` Skia v3) + docs `Web / 移动端` platform switch + desktop WebView guide. Task IDs, deviations and the verification record live in [docs/blueprint-platforms.md](docs/blueprint-platforms.md); v0.5 ADR deferrals are superseded for the native/charts slice while eject/registry/MCP/Skills remain deferred. Packages are versioned `0.7.0-beta.1` under the MIT license; the first npm publish is pending account authentication (not yet on the registry).

## Visual system

- **Shape:** radius tokens are `0` — every panel, button, input, badge and overlay is square. No shadows at all; elevation is expressed with three flat surface steps (`bg.canvas` → `bg.surface` → `bg.raised`) plus a 1px border.
- **Color:** warm paper in Light (`#F7F6F4` canvas, `#F0EFEC` surface, `#FFFFFF` raised, ink `#1A1917`) and warm black in Dark (`#0E0E0D` canvas, `#151514` surface, `#1E1E1C` raised, ink `#EBE8E2`). One muted slate-violet accent (`#696179` / `#A99FC0`) carries action and selection; olive, ochre and brick carry status.
- **Type:** serif 500 for display and headings, sans for UI and body, mono for code, data, badges and micro labels. Section labels are uppercase mono with wide tracking.
- **States:** active navigation and selected options use a 2px inset accent bar; tabs use a 2px accent underline; alerts use a 3px left tone rule; badges are outlined mono tags.
- **Motion:** 140ms for color and borders, 220ms for overlays, 320ms for large layout moves, using three easing tokens (`ease.out`, `ease.standard`, `ease.inOut`). Reduced motion collapses transitions to 0.01ms.
- **Complete tokens:** 197 leaves cover type (11–48px), the 0-radius scale, `shadow.none`, focus geometry (`focus.width` / `focus.offset`) and layer order (`layer.sticky` / `overlay` / `modal` / `popover` / `tooltip`). Component CSS consumes them instead of magic numbers.

## Highlights

- **One token source.** `packages/tokens/tokens/visible.tokens.json` (DTCG 2025.10 compatible) generates CSS variables, TypeScript, a React Native theme and a manifest. Component CSS never contains raw color literals.
- **One theme, two modes.** `Visible` is the only theme; Light and Dark are selected with `data-mode="light" | "dark"` and `color-scheme` follows. No theme presets or skins.
- **Accessible React components.** Behavior (focus management, keyboard interaction, ARIA) comes from Base UI primitives; markup, tokens, states and CSS are VisibleUI's own. Portaled layers inherit the nearest ancestor `data-mode`. White-box slots, `data-*` states and prop/ref/render merge rules are a documented contract ([docs/architecture.md](docs/architecture.md)).
- **RSC-ready and tree-shakable by default.** All 30 components ship subpath exports (`@visible-ui/react/button`, `/field`, `/combobox`, `/toast`, `/drawer`, `/data-table`…), modules keep `"use client"` boundaries for Next App Router, and the root import stays compatible. Styles are one explicit `@visible-ui/react/styles.css` import — no Tailwind or PostCSS config, no runtime CSS-in-JS.
- **Performance gates in CI.** Package budgets: JS ≤ 90 kB min / 21 kB gzip, CSS ≤ 75 kB min / 10 kB gzip. A Button-only consumer build is checked for unused component leakage, while the Vite and Next fixtures consume built package artifacts and assert new subpath markers.
- **Task-loop forms & feedback.** `Field`/`Fieldset`, `NumberField` (steps, min/max, formatting, disabled/read-only), `Combobox` (single/multiple, async search, loading/error, chips), `ToastProvider`/`useToast` (queue, live region, undo action, promise), `Drawer` (four placements, bottom Sheet, focus trap/scroll lock) and `DataTable` (search, filters, sorting, pagination, selection, density, empty/loading/error) — all without a form-state or JS animation library.
- **Layout & navigation primitives.** `ScrollArea` keeps native wheel/touch/keyboard scrolling in an inner viewport and draws a token-styled 4px hairline scrollbar that fades out after 1.2s idle by default (vertical, horizontal or both; `autoHide` / `autoHideDelay` tune it; `scrollbar="hidden"` hides the rail while native scrolling stays available; drag, rail click, `--vis-scroll-area-*` variables); `NavList` renders indexed, grouped navigation with mono labels, trailing hairlines, 1/2-column grids, current-page accent rules and an optional meta slot. The docs shell uses both for its sidebar and main scroller.
- **CodeBlock with syntax highlighting.** `CodeBlock` tokenizes TSX/TS, CSS, bash, JSON and HTML (auto-detected or explicit), renders an accessible focusable pre with token colors, and ships a copy button with visible Copied/Failed feedback, a polite live region and `codeCopy` / `codeCopied` / `codeCopyFailed` provider messages; `onCopy` receives the raw source.
- **Locale contract without an i18n runtime.** `VisibleUIProvider` accepts an explicit BCP 47 `locale` (default `en-US`) with built-in `en-US` / `zh-CN` packs (`@visible-ui/react/locale/en`, `/locale/zh-cn`), partial `messages` overrides and local props on top. All component-owned copy — including DataTable, Select, Combobox, CodeBlock, NumberField and Toast — resolves through one chain; `useLocale()` feeds `NumberField` formatting. Explicit locale on the server keeps SSR markup stable; no runtime dependency, no RTL claim yet.
- **Patterns as first-class docs.** Four task-level patterns run real interactions: Settings task page, Form errors & submission (RHF/TanStack/RSC action), Confirm & undo (alertdialog + toast action), and Table toolbar/filter (`DataTable`). `VisibleUIProvider` overrides built-in copy for Alert/Dialog/Drawer/Link/NumberField/Combobox/Toast while local props still win.
- **Multi-platform foundation (v0.6).** `@visible-ui/native` ships the same semantic colors, spacing, radii (0), typography and motion as React Native-ready values plus `NativeThemeProvider` / `useNativeTheme` (`@visible-ui/native/theme`) and 14 component subpaths (Button, IconButton, Badge, Card, Field, TextField, TextArea, Checkbox, Switch, Tabs, Dialog, Sheet, Toast) with 44pt / 48dp touch targets, Dynamic Type-friendly token sizes, accessibility roles/state and reduced-motion aware overlays. `@visible-ui/charts` adds a platform-neutral core (scales, layout, LTTB downsampling, Scene, summaries + hit testing), a Web renderer (SVG under 600 primitives, Canvas 2D above it, DPR ≤ 2) and a React Native Skia v3 renderer, with two API tiers — presets (Sparkline, Line, Area, Bar, Donut) and composable primitives (Chart, ChartPlot, marks, CustomMark, Legend, ChartTooltip, hooks). Desktop reuses the Web renderer inside an Electron/Tauri WebView shell; `apps/desktop-smoke` verifies Electron on macOS.
- **Copyable style prompt for AI.** The \`风格提示词 / Style prompt\` page (\`/start/style-prompt\`, \`/zh/start/style-prompt\`) ships a full and a compact prompt for AI coding tools: visual grammar, token/CSS contracts, component state and accessibility rules, patterns and copy tone, the repository merge map and a self-check. Prompt facts (semantic values, type/space/motion scales, the 30-component inventory and subpaths) come from the live token manifest and navigation, and \`pnpm check:style-prompt\` validates referenced tokens, paths, exports and commands plus CJK-free English and prompt length.
- **Visible Field hero loop.** The introduction hero frames a dependency-free WebGL layer: four VisibleMark-inspired ink ribbons drift and breathe over a seamless 24s loop, traced by 1px contour lines, with a pointer-reactive aperture, a slow light sweep, token-derived Light/Dark colors, grain/dither, off-screen/hidden pausing, a static frame under reduced motion and silent fallback without WebGL.
- **Bilingual, prerendered docs.** A Vite + React 19 documentation site built with VisibleUI itself: 42 routes in English (`/`) and Simplified Chinese (`/zh`) — 84 prerendered pages — with path-based routing, live playgrounds, search, Light/Dark switching and a mobile drawer. Shared component pages, Quick start and the Chart page carry a right-hand `Web / Mobile` platform switch (`?platform=mobile`) with `tablist` semantics, arrow/Home/End keys and deep-link/reload persistence; the sidebar is unchanged apart from adding `Chart` and `Desktop`. Every page carries title/description/canonical/OG, bidirectional `hreflang` + `x-default`, Markdown alternate/describedby links and truthful JSON-LD; `sitemap.xml` and `robots.txt` are generated at build time. Every page carries title/description/canonical/OG, bidirectional `hreflang` + `x-default`, Markdown alternate/describedby links and truthful JSON-LD; `sitemap.xml` and `robots.txt` are generated at build time (set `SITE_URL` for production URLs).
- **AI-readable by default.** `pnpm docs:generate` builds 84 Markdown pages (42 per language, including the style prompt page, Chart, Desktop and a `## Mobile (React Native)` section on every mobile-supported page) + `/llms.txt` and `/zh/llms.txt`; `pnpm docs:check` fails on stale/missing/extra files or dead internal links (254 links validated) and runs inside `pnpm check`. No MCP server or Agent Skills are built until a real call pattern is observed.
- **Verifiable quality.** 194-pair WCAG 2.2 contrast gate (including `color.chart.*`), 152 React/icon/token tests + 55 chart tests + 19 native component tests + 4 native theme tests, Playwright E2E (bilingual routing, platform switch, mobile docs axe, desktop guide, interaction, keyboard, scrollbars, code blocks, style prompt copy, Visible Field loop/reduced-motion, axe-core, 60 visual baselines), docs llms/SEO/i18n/style-prompt gates, chart benchmarks and an Electron desktop smoke fixture.

## Packages

| Package | Path | Contents |
| --- | --- | --- |
| `@visible-ui/tokens` | `packages/tokens` | DTCG source, zero-dependency build script, contrast gate; outputs `tokens.css`, `tokens.ts`, `native.ts`, `native.json`, `manifest.json` |
| `@visible-ui/icons` | `packages/icons` | Curated icons on a 24px grid + the `VisibleMark` glyph; bundled, `currentColor`, decorative by default |
| `@visible-ui/react` | `packages/react` | 30 React components, root + per-component subpath exports (`dist/components/*` with `"use client"`), `dist/visible-ui.css`, type declarations |
| `@visible-ui/native` | `packages/native` | DTCG-generated RN theme (root entry pure data), `@visible-ui/native/theme` provider/hook, 14 component subpaths (Button, IconButton, Badge, Card, Field, TextField, TextArea, Checkbox, Switch, Tabs, Dialog, Sheet, Toast); peer `react` + `react-native` only |
| `@visible-ui/charts` | `packages/charts` | Chart core (`/core`, pure TS), Web renderer (`/web`, SVG + Canvas 2D), Native Skia v3 renderer (`/native`, optional peer `react-native-skia@^3`), two API tiers, benchmark + baseline |
| `@visible-ui/docs` (private) | `apps/docs` | Documentation site (42 routes × 2 languages, platform switch), generated `/llms.txt` + `/llms/**/*.md`, Playwright / axe / visual tests |
| `apps/native-smoke` / `apps/desktop-smoke` (standalone fixtures, excluded from root workspace) | `apps/*` | Expo gallery for native components + charts; Electron smoke app for Web components + charts with `smoke-result.json` + screenshot |

## Quick start

Consumer requirements: **React 19 and React DOM 19** (peer dependencies supplied by your app). Node.js ≥ 22 and pnpm 11 are only needed for repository tooling.

```bash
pnpm add @visible-ui/tokens @visible-ui/react
```

```tsx
import "@visible-ui/tokens/css";
import "@visible-ui/react/styles.css";
import { VisibleUIProvider } from "@visible-ui/react/provider";
import { ToastProvider } from "@visible-ui/react/toast";
import { Button } from "@visible-ui/react/button";
import { Field, FieldControl, FieldError, FieldLabel } from "@visible-ui/react/field";

export function Settings() {
  return (
    <VisibleUIProvider locale="en-US">
      <ToastProvider>
        <div data-mode="dark">
          <Field name="workspace">
            <FieldLabel required>Workspace name</FieldLabel>
            <FieldControl placeholder="Ametrine" required />
            <FieldError match={false}>Workspace name is required.</FieldError>
          </Field>
          <Button loading>Save changes</Button>
        </div>
      </ToastProvider>
    </VisibleUIProvider>
  );
}
```

Set `data-mode` on `<html>` (recommended) or on any subtree root; without it the Light tokens apply. Portaled layers (Select listbox, Dialog, Tooltip) carry the nearest ancestor `data-mode` with them. See the [Quick start page](https://github.com/emVisible/VisibleUI/blob/main/apps/docs/src/content/start/quick-start.ts) in the docs for Next.js RSC, on-demand subpaths, copy overrides, Theme Contract v1 and React Native Preview notes.

Current release line: `0.7.0-beta.1`, MIT licensed. Repository development (`pnpm install`, `pnpm build`, tests) is documented in [CONTRIBUTING.md](CONTRIBUTING.md); npm publication of the first beta is pending registry authentication — if your registry does not serve it yet, use `pnpm pack` tarballs from the repository the same way.

React Native Preview theme (the separate `@visible-ui/native` package):

```ts
import { getNativeTheme } from "@visible-ui/native";

const theme = getNativeTheme("dark");
theme.colors.bgCanvas;        // same semantic token as Web
theme.colors.bgRaised;        // overlay surface (flat, use with a 1px border)
theme.spacing[4];             // 16 (number)
theme.radius.md;              // 0 (number) — square by default
theme.typography.family.sans; // string[] fallback stack
theme.motion.duration.base;   // 220 (ms)
```

## Components

| Group | Components |
| --- | --- |
| Actions | `Button`, `IconButton` |
| Forms | `TextField`, `TextArea`, `Select`, `Combobox`, `NumberField`, `Checkbox`, `Switch` |
| Form foundation | `Field` (`FieldLabel`, `FieldControl`, `FieldDescription`, `FieldError`), `Fieldset` (`FieldsetLegend`) |
| Typography & data | `Link` (inline underline, external hint), `Badge`, `CodeBlock`, `Kbd`, `Table` (`TableHeader`, `TableBody`, `TableFooter`, `TableRow`, `TableHead`, `TableCell`, `TableCaption`) |
| Feedback & disclosure | `Alert`, `Toast` (`ToastProvider`, `useToast`, `ToastTitle`, `ToastDescription`, `ToastAction`, `ToastClose`), `Card` (`CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter`), `Separator`, `Skeleton`, `ScrollArea`, `Accordion` (`AccordionItem`, `AccordionHeader`, `AccordionTrigger`, `AccordionPanel`) |
| Navigation & overlays | `NavList` (`NavListGroup`, `NavListLink`), `Tabs` (`TabsList`, `TabsTrigger`, `TabsContent`), `Dialog` (`DialogTrigger`, `DialogContent`, `DialogHeader`, `DialogTitle`, `DialogDescription`, `DialogBody`, `DialogFooter`, `DialogClose`), `Drawer` (`DrawerTrigger`, `DrawerContent`, `DrawerHeader`, `DrawerTitle`, `DrawerDescription`, `DrawerBody`, `DrawerFooter`, `DrawerClose`), `Popover` (`PopoverTrigger`, `PopoverContent`, `PopoverTitle`, `PopoverDescription`, `PopoverClose`), `Menu` (`MenuTrigger`, `MenuContent`, `MenuItem`, `MenuSeparator`), `Tooltip` (`TooltipProvider`) |
| Data composition | `DataTable` (composed on `Table` + `TextField` + `Select` + `Checkbox` + `Button` + `Skeleton`) |

Every component page in the docs includes a live demo, states, props, accessibility & keyboard notes, and Do / Don't.

## Documentation

```bash
pnpm dev          # http://localhost:4173
```

Path routes: `/` (English introduction), `/zh` (Chinese introduction), `/start/{quick-start,style-prompt,components}`, `/foundations/{colors,typography,motion,tokens,contracts}`, `/components/{button,field,combobox,number-field,icon-button,link,text-field,text-area,select,checkbox,switch,badge,code-block,kbd,table,data-table,alert,toast,card,separator,skeleton,scroll-area,nav-list,popover,menu,accordion,tabs,dialog,drawer,tooltip}`, and one tabbed patterns page `/patterns`. Chinese pages mirror the same paths under `/zh/...`; legacy `#/slug` links redirect to path URLs.

- The mode switch only toggles `data-mode` and persists to `localStorage`; the initial mode follows `prefers-color-scheme`.
- The tokens page filters the full manifest and resolves semantic colors for the current mode; the colors page computes contrast ratios live.
- On screens ≤ 960px the sidebar becomes a drawer (Escape or backdrop closes it).
- **Static, bilingual docs:** `pnpm build` prerenders all 40 routes in English and Chinese (`dist/**/index.html`), plus `404.html`, `zh/404.html`, `sitemap.xml` and `robots.txt`. `SITE_URL` supplies canonical/hreflang/sitemap URLs (defaults to `http://localhost:4173` locally). `pnpm check:seo` validates metadata/JSON-LD/alternates and `pnpm check:i18n` validates CJK-free English pages and Chinese copy parity.
- **AI-readable docs:** after `pnpm build`, `pnpm docs:generate` writes `apps/docs/public/llms.txt` + `apps/docs/public/llms/<slug>.md` (40 English pages) and `zh/llms.txt` + `zh/llms/<slug>.md` (40 Chinese pages); `pnpm docs:check` verifies generated files and internal links (244 links). Do not hand-edit generated files. No MCP/Skills yet.

## Scripts

| Command | Description |
| --- | --- |
| `pnpm build:tokens` | Generate CSS / TS / RN / manifest from the DTCG source |
| `pnpm check:contrast` | WCAG 2.2 contrast gate (128 pairs) |
| `pnpm test` | Unit tests: tokens 6, icons 5, react 137, native 4 (152 total) |
| `pnpm build` | Build tokens → icons → react → native → RSC/consumer fixtures → docs |
| `pnpm typecheck` | Type-check React source + tests and docs source/tests |
| `pnpm check:size` | Package size budgets, Button-only tree-shaking, RSC boundary and prerender checks |
| `pnpm check` | Full gate (same as CI): tests, contrast, build, typecheck, size check, docs llms/style-prompt/SEO/i18n checks and E2E |
| `pnpm docs:generate` | Regenerate both `llms.txt` indexes + 80 Markdown docs from the built docs app |
| `pnpm docs:check` | Verify generated docs are not stale and all internal links resolve |
| `pnpm check:style-prompt` | Validate style prompt token/path/export/command references, sections, lengths and CJK-free English |
| `pnpm check:seo` | Validate prerendered heads, canonical/hreflang, JSON-LD, sitemap, robots and 404 |
| `pnpm check:i18n` | Validate English pages have no leftover CJK and Chinese copy is present |
| `pnpm test:e2e` | Build, then run the 235 Playwright tests |
| `pnpm dev` | Start the docs dev server on port 4173 |
| `pnpm changeset` | Record a change (the four publishable packages form a fixed group) |

Playwright uses the locally installed Google Chrome by default (`channel: "chrome"`), so no browser download is required. In CI (`CI=true`) it uses bundled Chromium and runs `pnpm check`; screenshot pixel comparison is skipped there because baselines are captured on macOS/Chrome, while visual flows and all other assertions still run. Locally run `pnpm exec playwright install chromium` in `apps/docs` and set `PW_CHANNEL=chromium` to use bundled Chromium.

## Quality (v0.5, verified)

| Gate | Result |
| --- | --- |
| Token tests (`packages/tokens`) | 6 / 6 — DTCG structure, alias resolution, Light/Dark semantics, contrast, sharp geometry (0 radius, no shadows, flat raised surface), display/focus/layer tokens, RN parity |
| Contrast gate | 128 / 128 pairs pass (text ≥ 4.5:1, non-text and focus ring ≥ 3:1) |
| Icon tests | 5 / 5 — 24px grid, `currentColor`, decorative default, `aria-label`, `VisibleMark` geometry (2:1, 2× width from `size`) |
| React tests | 137 / 137 across 25 files — behavior, white-box contract, locale packs + message merge order, complete component copy coverage, Field/Fieldset, NumberField, Combobox, Toast, Drawer/Sheet, DataTable, React Hook Form + TanStack Form integration, focus trap, portal mode inheritance, CSS layers/component variables and token-only CSS |
| Native tests | 4 / 4 — manifest parity, numeric scales, inlined build output |
| Docs E2E | 235 / 235 — all 40 routes in both languages; English route overflow/language switch/legacy URL flows; interaction, keyboard, scrollbar, code-copy, style-prompt copy and Visible Field loop/reduced-motion flows; llms.txt/Markdown UTF-8 response headers; 168 axe checks (40 routes × 2 locales × Light/Dark plus 8 open-overlay checks) with 0 critical or serious findings; 56 screenshot baselines (49 Chinese + 7 English) including mobile |
| Size, RSC & consumer | JS 85.17 kB raw / 20.09 kB gzip ≤ 90 / 21; CSS 67.62 kB raw / 8.80 kB gzip ≤ 75 / 10; 30 component modules keep `"use client"`; Button-only Vite build 237.65 kB JS / 67.85 kB CSS with 0 unused markers; consumer main fixture 526.86 kB JS / 67.85 kB CSS exercising Field/Combobox/NumberField/Toast/Drawer/DataTable/NavList/ScrollArea/CodeBlock; Next App Router build and prerender markers pass |
| AI-readable docs | 80 Markdown pages (40 per language) + `/llms.txt` and `/zh/llms.txt` generated from the docs single source; `pnpm docs:check` PASS (stale/extra/missing files 0; **244 internal links valid**); prerender/SEO/i18n gates added |
| Style prompt gate | `pnpm check:style-prompt` PASS — en + zh-CN full/compact prompts, 30 components, 258 CSS variables, 94 references verified; `/llms/start/style-prompt.md` and its Chinese mirror carry both prompts; copy button E2E verified |
| Build | `pnpm build` green: tokens, icons, react (multi-entry `dist` + CSS + d.ts), native, RSC/consumer fixtures, docs (route-level code splitting; `/llms.txt` + `/llms/**` copied to dist) |

See [docs/blueprint-v0.5.md](docs/blueprint-v0.5.md) §4 for v0.5 verification evidence and known gaps (v0.4 evidence in [docs/blueprint-v0.4.md](docs/blueprint-v0.4.md) §4; v0.3 in [docs/roadmap.md](docs/roadmap.md) §9).

### Multi-platform verification (v0.6 Forge, 2026-12-24)

| Gate | Result |
| --- | --- |
| Unit tests | **226** — tokens 6, icons 5, react 137 (25 files), charts 55 (core 29, web 18, native 8), native components 19 + native theme 4 (Node) |
| Contrast | **194 / 194** pairs (added `color.chart.*` series/axis/chart text and non-text pairs) |
| Docs | 42 routes × 2 languages = **84 prerendered pages**; `docs:generate` 84 Markdown pages + 2 indexes; `docs:check` 84 pages + 2 indexes, **254 internal links**; SEO/i18n/style-prompt gates pass (style prompt stays 30 React components; Chart is in `@visible-ui/charts`) |
| Chart package | `/core` 36.96/40 kB raw · 10.55/12 kB gzip; `/web` 82.83/90 · 21.82/24; `/native` 78.18/85 · 21.17/23; CSS 3.30/4 · 0.95/1.2; `/core` React-free, `/web` RN-free, `/native` DOM-free |
| Native package | Total JS 52.67/60 · 11.61/13; largest subpath Sheet 15.88/18 · 4.70/5.5; 15 subpath outputs (theme + 14 components); root pure data; no Skia/Reanimated/GH imports in static primitives |
| Docs E2E | **251 passed** on the repo dev server: 42 routes bilingual, platform switch (URL/reload/sidebar unchanged/keyboard/language), desktop guide, mobile guides; **193 axe checks** (168 routes+modes + 8 open overlay + 17 mobile guides) 0 critical/serious; **60 visual baselines** (all refreshed + 4 new) |
| Cross-engine smoke | Chrome 159 / Firefox 162.0.1 / WebKit 27.2: **33 checks PASS** (overview, platform switch click, 5 charts incl. SVG + dense Canvas, keyboard tooltip, dark mode, mobile chart guide, desktop guide, no overflow), 0 page errors — `pnpm --filter @visible-ui/docs check:cross-browser` |
| Chart UI update latency | Chrome 159, 60 iterations: SVG line 33.4 ms median / 36.1 p95; SVG bar 33.3 / 35.0; 1,200-pt Canvas line 33.4 / 36.5 (keydown → tooltip update → rAF; includes frame waits, not low-end GPU profiling) — `docs/research/charts-perf/ui-results.json` |
| Chart benchmark (Apple M4) | line-100 0.152 ms, line-1000 1.219 ms, line-10000 (LTTB → 1,160 points) 13.73 ms vs raw 16.95 ms; 20/100 bars 0.044/0.152 ms; donut 0.011 ms; 100 points → SVG (158 primitives), 1,000+ points → Canvas (budget 600) — see [docs/research/charts-perf/REPORT.md](docs/research/charts-perf/REPORT.md) |
| Desktop smoke | `apps/desktop-smoke` on macOS (Electron 45.0.0 reused via `ELECTRON_BIN`): secure preload, 3 `.vis-button`, Card, 2 charts, zero console errors, screenshot in `apps/desktop-smoke/screenshots/desktop-smoke.png` |

Full execution record, deviations and unverified items: [docs/blueprint-platforms.md](docs/blueprint-platforms.md) §9.

## Project structure

```
VisibleUI/
├─ packages/
│  ├─ tokens/          DTCG JSON → CSS / TS / RN / manifest + contrast gate
│  ├─ icons/           curated icons + VisibleMark
│  ├─ react/           Base UI primitives + own sharp CSS (30 components)
│  ├─ native/          RN theme + /theme provider/hook + 14 component subpaths
│  └─ charts/          core / web (SVG+Canvas) / native (Skia v3) + benchmarks
├─ apps/docs/          Vite + React docs site and Playwright tests
├─ apps/native-smoke/  standalone Expo gallery fixture (not a product app)
├─ apps/desktop-smoke/ standalone Electron smoke fixture + captured evidence
├─ docs/               research, blueprints (v0.1–v0.6), README assets
├─ .changeset/         Changesets fixed group for the five publishable packages
└─ CONTRIBUTING.md     workflow, ground rules, baseline updates
```

## Boundaries and not yet verified

- v0.6 boundary: RN component slice, charts and desktop guide are now implemented per [docs/blueprint-platforms.md](docs/blueprint-platforms.md) (superseding the v0.5 deferral for that slice). Still deferred: universal runtime/Tailwind/NativeWind, eject/registry/CLI, MCP server, Agent Skills; not planned: native desktop toolkits, RN Windows/Linux, Blur/glass, theme presets, self-owned form-state library; form state stays in React Hook Form / TanStack Form / app code. Tauri is documented but deferred until per-WebView validation.
- v0.5 AI docs generation and `docs:check` need the built docs `dist` plus local Chrome (same as existing E2E); external `http(s)` links are not fetched, only internal links are validated. Real external agent telemetry does not exist; local 3-query retrieval acceptance is recorded in [docs/blueprint-v0.5.md](docs/blueprint-v0.5.md) §4.2.
- `pnpm check` ran on macOS with Node 24 / pnpm 11 and Chrome 159. Safari pointer interaction, Firefox pointer interaction (DOM-click smoke only) and real screen readers (VoiceOver/NVDA/JAWS/TalkBack) are not yet verified as automated gates; v0.4 manual checklist and smoke record are in [docs/blueprint-v0.4.md](docs/blueprint-v0.4.md) §4.
- Native components and charts are verified by unit tests with mocked RN / Skia primitives plus a real-device smoke run of `apps/native-smoke` (iPhone 12, iOS 27.2.1): Release build, install and launch passed, and touch-driven checks covered scrolling, Tabs, Dialog, drag-dismissed Sheet, Toast, chart crosshair/tooltips and Light↔Dark switching, with 9 device screenshots and a 25.5 s recording in `apps/native-smoke/evidence/` (`ios-gallery-light.png`, `ios-gallery-dark.png`, `ios-charts-light.png`, `ios-charts-dark.png`, `ios-chart-tooltips-dark.png`, `ios-charts-tooltips-dark.png`, `ios-dialog-light.png`, `ios-sheet-light.png`, `ios-toast-light.png`, `ios-interactions.mp4`). `apps/native-smoke` TypeScript and `expo export` (iOS 873 modules / Android 871 modules, 2.1 MB `.hbc` each) pass after pinning Metro to a single React Native copy with `metro.config.js` + `babel-preset-expo`; its Jest-expo + RNTL + react-native-skia CanvasKit test harness passes (2 suites / 3 tests). Still unverified: VoiceOver/TalkBack spoken interactions, AppState background stop-drawing, reduced motion, Android physical device rendering and native per-frame FPS / JS-UI thread profiling (App Launch lifecycle 145.37 ms and 1 s CPU/memory/thread samples are recorded in [docs/research/charts-perf/device-ios.md](docs/research/charts-perf/device-ios.md)). Electron smoke is verified on macOS only; Windows/Linux Electron and Tauri are unverified. See [docs/blueprint-platforms.md](docs/blueprint-platforms.md) §9.3.
- Visual baselines were captured on macOS + Chrome 159. Regenerate them on other platforms as described in [CONTRIBUTING.md](CONTRIBUTING.md).
- Packages are versioned `0.7.0-beta.1` under the MIT license ([LICENSE](LICENSE)); npm publish is pending account authentication and not yet on the registry.

## Research and blueprint

- [docs/research/REPORT.md](docs/research/REPORT.md) — decision report and recommended architecture (unified theme §6.3, v0.1 scope §6.8)
- [docs/research/EVIDENCE.md](docs/research/EVIDENCE.md) — evidence ledger
- [docs/research/PLAN-TODO.md](docs/research/PLAN-TODO.md) — research plan and decision cards
- [docs/architecture.md](docs/architecture.md) — white-box component contract, CSS layers/component variables, i18n and Field boundaries
- [docs/blueprint-v0.1.md](docs/blueprint-v0.1.md) — v0.1 Forge blueprint, tasks and verification evidence
- [docs/blueprint-v0.2.md](docs/blueprint-v0.2.md) — v0.2 overlay & structure slice (Popover, Menu, Accordion, Table)
- [docs/blueprint-v0.4.md](docs/blueprint-v0.4.md) — v0.4 task-loop blueprint, pilot page, conditional-control decisions and verification evidence
- [docs/adr-v0.5-gate.md](docs/adr-v0.5-gate.md) — v0.5 gate decision: RN slice/distribution deferred, AI-readable docs implemented
- [docs/blueprint-v0.5.md](docs/blueprint-v0.5.md) — v0.5 Forge blueprint, generation rules and retrieval/verification evidence
- [docs/blueprint-platforms.md](docs/blueprint-platforms.md) — v0.6 multi-platform Blueprint, tasks, deviations and verification record
- [docs/research/charts-perf/REPORT.md](docs/research/charts-perf/REPORT.md) — chart core benchmark and renderer threshold evidence
- [docs/research/charts-perf/device-ios.md](docs/research/charts-perf/device-ios.md) — iPhone 12 xctrace App Launch + Activity Monitor observations
- [docs/research/docs-specimen/REPORT.md](docs/research/docs-specimen/REPORT.md) — 2026-12 docs component-visibility research: Reacticx + comparator teardown and the Specimen-first proposal
- [docs/shape-v0.7.md](docs/shape-v0.7.md) — confirmed v1.0 shaping for the next direction (20/10 route, including Docs Specimen §4.4; nine decisions resolved as 1A–9A)
- [docs/blueprint-v0.7.md](docs/blueprint-v0.7.md) — v0.7 Blueprint draft (M1–M7 · V7-T01–V7-T35: release, theme contract, P0 components, Docs Specimen, external consumers; pending `blueprint confirmed`)
- [CHANGELOG.md](CHANGELOG.md) — milestone history, migrations and rollback notes
- [docs/roadmap.md](docs/roadmap.md) — Shape roadmap blueprint: v0.3 foundation, v0.4 task loop, v0.5 cross-platform/ecosystem
- [docs/research/roadmap-2026-12/REPORT.md](docs/research/roadmap-2026-12/REPORT.md) — 2026-12 roadmap research: white-box contracts, RSC/performance, v0.3–v0.5 route
- [docs/research/roadmap-2026-12/EVIDENCE.md](docs/research/roadmap-2026-12/EVIDENCE.md) — roadmap evidence ledger
- [CONTRIBUTING.md](CONTRIBUTING.md) — local development, component checklist, baseline updates

## License

MIT © 2026 VisibleUI contributors — see [LICENSE](LICENSE).

---

## 简体中文

**一个统一主题（Visible · Light / Dark）的令牌优先跨端设计系统。**

一个主题，两种模式。直角、发丝线、无阴影的平面系统：暖纸与暖黑、克制的灰紫强调、衬线 500 标题、无衬线界面与等宽微标签。

> **状态：** v0.6 多端扩展 Forge · 30 个 Web 组件 + `@visible-ui/native`（主题 Provider + 14 个子路径组件）+ `@visible-ui/charts`（`/core`、`/web`、Skia v3 `/native`）+ 文档右侧 `Web / 移动端` 切换 + 桌面 WebView 指南；任务 ID、偏差与验证记录见 [docs/blueprint-platforms.md](docs/blueprint-platforms.md)；eject/registry/MCP/Skills 仍延后；包版本 `0.7.0-beta.1` · MIT 许可证（见 [LICENSE](LICENSE)）；npm 首次发布待账号认证，尚未上线。

### 视觉系统

- **形状：** 圆角令牌全部为 `0`，面板、按钮、输入框、徽标与浮层一律直角；完全不用阴影，层次只由三层平面底色（`bg.canvas` → `bg.surface` → `bg.raised`）加 1px 边框表达。
- **颜色：** Light 是暖纸（画布 `#F7F6F4`、表面 `#F0EFEC`、浮起 `#FFFFFF`、墨色 `#1A1917`），Dark 是暖黑（画布 `#0E0E0D`、表面 `#151514`、浮起 `#1E1E1C`、墨色 `#EBE8E2`）。唯一强调色是克制的灰紫（`#696179` / `#A99FC0`）；状态色用橄榄、赭石与砖红。
- **字体：** 衬线 500 用于展示与标题，无衬线用于界面与正文，等宽用于代码、数据、徽标与微标签；分区标题采用大写等宽 + 宽字距。
- **状态：** 激活导航与选中项用 2px 内嵌强调色竖线；标签页用 2px 强调色下划线；提示条用 3px 左侧状态色条；徽标是等宽描边标签。
- **动效：** 换色与边框 140ms、浮层 220ms、大布局 320ms，由三条缓动令牌（`ease.out`、`ease.standard`、`ease.inOut`）控制；减少动效偏好下过渡缩短为 0.01ms。
- **完整令牌：** 197 个令牌叶子覆盖字号（11–48px）、0 圆角尺度、`shadow.none`、焦点几何（`focus.width` / `focus.offset`）与层级顺序（`layer.sticky` / `overlay` / `modal` / `popover` / `tooltip`）；组件 CSS 直接消费令牌，不再散落魔法数字。

### 特性

- **单一令牌源。** `packages/tokens/tokens/visible.tokens.json`（DTCG 2025.10 兼容）生成 CSS 变量、TypeScript、React Native 主题与清单；组件 CSS 不出现裸色值。
- **统一主题 Visible。** 只有 Light / Dark 两种模式，通过 `data-mode` 切换，不设主题预设。
- **可访问的 React 组件。** 焦点、键盘与 ARIA 行为来自 Base UI 原语；标记、令牌、状态与 CSS 完全自有；Portal 弹层自动继承最近祖先的 `data-mode`。白盒槽位、`data-*` 状态与 props/ref/render 合并规则写入 [docs/architecture.md](docs/architecture.md) 契约。
- **默认支持 RSC 与按需裁剪。** 全部 30 个组件提供子路径导出（`@visible-ui/react/button`、`/field`、`/combobox`、`/toast`、`/drawer`、`/data-table`…），模块保留 `"use client"` 边界供 Next App Router 使用，根入口保持兼容。样式只需显式 `import "@visible-ui/react/styles.css"`，无需 Tailwind/PostCSS 配置，也没有运行时 CSS-in-JS。
- **CI 性能门禁。** 整包预算：JS ≤ 90 kB min / 21 kB gzip，CSS ≤ 75 kB min / 10 kB gzip；只导入 Button 的消费构建检查未使用组件泄漏，Vite 与 Next 夹具直接消费打包产物并断言新子路径标记。
- **任务闭环表单与反馈。** `Field`/`Fieldset`、`NumberField`（步进/范围/格式化/禁用/只读）、`Combobox`（单选/多选、异步搜索、loading/错误、标签）、`ToastProvider`/`useToast`（队列、live region、撤销 action、promise）、`Drawer`（四方向、底部 Sheet、焦点陷阱/滚动锁）与 `DataTable`（搜索、筛选、排序、分页、选择、密度、空/载/错状态）——不依赖表单状态库或 JS 动画库。
- **布局与导航原语。** `ScrollArea` 在内部 viewport 保留原生滚轮、触摸与键盘滚动，由组件绘制 4px 直角发丝滑块，默认静止 1.2s 后透明淡出、滚动时立即出现（纵向、横向或双向；`autoHide` / `autoHideDelay` 可调；`scrollbar="hidden"` 隐藏轨道且保留原生滚动；支持拖动、点击轨道定位与 `--vis-scroll-area-*` 变量）；`NavList` 提供编号分组导航：等宽组标题与引导线、1 / 2 列索引网格、当前页强调条与可选 `meta` 位。文档站自身的侧栏与主滚动区域都由这两个组件构建。
- **带语法高亮的 CodeBlock。** `CodeBlock` 内置 TSX/TS、CSS、bash、JSON 与 HTML 的词法着色（自动识别或显式指定），输出可聚焦的 pre，并提供复制按钮、可见的已复制/失败反馈、polite live region 与 `codeCopy` / `codeCopied` / `codeCopyFailed` 文案键；`onCopy` 收到原始源码。
- **轻量 locale 契约，无 i18n 运行时。** `VisibleUIProvider` 接受显式 BCP 47 `locale`（默认 `en-US`），内置 `en-US` / `zh-CN` 语言包（`@visible-ui/react/locale/en`、`/locale/zh-cn`），并保留局部 `messages` 覆写与组件 props 最高优先级；DataTable、Select、Combobox、CodeBlock、NumberField、Toast 等全部组件自有文案都走同一覆盖链，`useLocale()` 为 `NumberField` 提供默认格式化 locale。SSR 显式传 locale 保持服务端/客户端标记一致；零新增运行时依赖，暂不宣称 RTL 支持。
- **模式（Pattern）文档。** 4 个任务级模式带真实交互：设置页任务页、表单错误与提交（RHF/TanStack/RSC action）、确认与撤销（alertdialog + Toast action）、表格工具栏与筛选（`DataTable`）。`VisibleUIProvider` 可集中覆写 Alert/Dialog/Drawer/Link/NumberField/Combobox/Toast 内置文案，组件局部 props 始终优先。
- **跨端主题。** `@visible-ui/native` 由同一令牌源生成 React Native 主题（颜色、间距、圆角 0、字体栈、数值化字重 / 行高 / 时长与缓动元组）。
- **给 AI 的可复制风格提示词。** 「风格提示词 / Style prompt」页（`/start/style-prompt`、`/zh/start/style-prompt`）提供完整版与精简版提示词：视觉语法、令牌/CSS 契约、组件状态与无障碍规则、模式与文案调性、仓库合入规格及完成前自检。提示词里的语义色值、字号/间距/动效刻度、30 个组件清单与子路径来自真实 manifest 与导航；`pnpm check:style-prompt` 校验引用的令牌、路径、子路径导出、命令、章节、长度与英文无 CJK。
- **Visible Field 首页循环动效。** 简介页 hero 使用零依赖 WebGL 层：四条取自 VisibleMark 的墨带在 24 秒无缝循环里缓慢流动、呼吸，配 1px 发丝轮廓线、指针光圈、缓慢光扫与颗粒抖动；颜色只取自 Light/Dark 语义令牌，离屏/隐藏暂停、减少动效静态帧与无 WebGL 静默降级。
- **双语、静态预渲染文档站。** Vite + React 19 文档站，使用 VisibleUI 自身：40 条路由提供英文（`/`）与简体中文（`/zh`），路径路由 + 构建期逐页静态 HTML 预渲染，语言切换保留当前页面；包含实时示例、搜索、Light / Dark 切换与移动端抽屉。每页输出 title/description/canonical/OG、双向 `hreflang` + `x-default`、Markdown alternate/describedby 链接与真实 JSON-LD；构建期生成 `sitemap.xml` 与 `robots.txt`（生产环境设置 `SITE_URL`）。
- **默认 AI 可读（v0.5）。** `pnpm docs:generate` 从 docs 单一源生成 80 页 Markdown（每语言 40 页，含风格提示词页）+ `/llms.txt` 与 `/zh/llms.txt`；`pnpm docs:check` 校验生成物过期/缺失/多余与站内死链（已校验 244 条站内链接），并接入 `pnpm check`。MCP/Agent Skills 在出现真实调用需求前不做。
- **可验证的质量。** 128 组 WCAG 2.2 对比度门禁、152 条单元测试、235 条 Playwright 测试（双语路由、交互、键盘、滚动条、代码复制、风格提示词复制、Visible Field 循环/减少动效、axe-core、56 张截图基线）、docs llms / SEO / i18n / 风格提示词门禁。

### 包结构

| 包 | 路径 | 内容 |
| --- | --- | --- |
| `@visible-ui/tokens` | `packages/tokens` | DTCG 源、零依赖构建脚本、对比度门禁；产物 `tokens.css` / `tokens.ts` / `native.ts` / `native.json` / `manifest.json` |
| `@visible-ui/icons` | `packages/icons` | 精选图标（24px 网格）+ `VisibleMark` 标志；已内联、`currentColor`、默认装饰性 |
| `@visible-ui/react` | `packages/react` | 30 个 React 组件、根入口 + 按组件子路径导出（`dist/components/*`，保留 `"use client"`）、`dist/visible-ui.css`、类型声明 |
| `@visible-ui/native` | `packages/native` | 同一令牌源生成的 React Native 主题（v0.1 仅主题） |
| `@visible-ui/docs`（私有） | `apps/docs` | 文档站、生成的 `/llms.txt` + `/llms/**/*.md` agent 文档、Playwright / axe / 截图测试 |

### 快速开始

消费者要求：**React 19 与 React DOM 19**（作为 peerDependencies 由应用提供）。Node.js ≥ 22 与 pnpm 11 仅用于本仓库工具链。

```bash
pnpm add @visible-ui/tokens @visible-ui/react
```

```tsx
import "@visible-ui/tokens/css";
import "@visible-ui/react/styles.css";
import { VisibleUIProvider } from "@visible-ui/react/provider";
import { ToastProvider } from "@visible-ui/react/toast";
import { Button } from "@visible-ui/react/button";
import { Field, FieldControl, FieldError, FieldLabel } from "@visible-ui/react/field";

export function Settings() {
  return (
    <VisibleUIProvider locale="zh-CN">
      <ToastProvider>
        <div data-mode="dark">
          <Field name="workspace">
            <FieldLabel required>工作区名称</FieldLabel>
            <FieldControl placeholder="Ametrine" required />
            <FieldError match={false}>请填写工作区名称。</FieldError>
          </Field>
          <Button loading>保存更改</Button>
        </div>
      </ToastProvider>
    </VisibleUIProvider>
  );
}
```

在 `<html>`（推荐）或任意子树根设置 `data-mode`；未设置时使用 Light。文档站「快速开始」页包含 Next.js RSC、按需子路径、文案覆写、Theme Contract v1 与 React Native Preview 说明。

当前发布线：`0.7.0-beta.1`，MIT 许可证。仓库开发（`pnpm install`、`pnpm build`、测试）见 [CONTRIBUTING.md](CONTRIBUTING.md)；首次 npm 发布待注册表认证；若当前注册表尚不可安装，可按同样方式使用仓库 `pnpm pack` 的 tarball。

React Native Preview 主题（独立的 `@visible-ui/native` 包）：

```ts
import { getNativeTheme } from "@visible-ui/native";

const theme = getNativeTheme("dark");
theme.colors.bgCanvas;        // 与 Web 相同的语义令牌
theme.colors.bgRaised;
theme.spacing[4];
theme.radius.md;
theme.typography.family.sans;
theme.motion.duration.base;
```

### 组件

| 分组 | 组件 |
| --- | --- |
| 操作 | `Button`、`IconButton` |
| 表单 | `TextField`、`TextArea`、`Select`、`Combobox`、`NumberField`、`Checkbox`、`Switch` |
| 表单底座 | `Field`（`FieldLabel`、`FieldControl`、`FieldDescription`、`FieldError`）、`Fieldset`（`FieldsetLegend`） |
| 排印与数据 | `Link`（行内下划线、外链提示）、`Badge`、`CodeBlock`、`Kbd`、`Table`（`TableHeader`、`TableBody`、`TableFooter`、`TableRow`、`TableHead`、`TableCell`、`TableCaption`） |
| 反馈与披露 | `Alert`、`Toast`（`ToastProvider`、`useToast`、`ToastTitle`、`ToastDescription`、`ToastAction`、`ToastClose`）、`Card`（`CardHeader`、`CardTitle`、`CardDescription`、`CardContent`、`CardFooter`）、`Separator`、`Skeleton`、`ScrollArea`、`Accordion`（`AccordionItem`、`AccordionHeader`、`AccordionTrigger`、`AccordionPanel`） |
| 导航与浮层 | `NavList`（`NavListGroup`、`NavListLink`）、`Tabs`（`TabsList`、`TabsTrigger`、`TabsContent`）、`Dialog`（`DialogTrigger`、`DialogContent`、`DialogHeader`、`DialogTitle`、`DialogDescription`、`DialogBody`、`DialogFooter`、`DialogClose`）、`Drawer`（`DrawerTrigger`、`DrawerContent`、`DrawerHeader`、`DrawerTitle`、`DrawerDescription`、`DrawerBody`、`DrawerFooter`、`DrawerClose`）、`Popover`（`PopoverTrigger`、`PopoverContent`、`PopoverTitle`、`PopoverDescription`、`PopoverClose`）、`Menu`（`MenuTrigger`、`MenuContent`、`MenuItem`、`MenuSeparator`）、`Tooltip`（`TooltipProvider`） |
| 数据组合 | `DataTable`（组合 `Table` + `TextField` + `Select` + `Checkbox` + `Button` + `Skeleton`） |

每个组件文档页固定包含：实时示例、状态、Props、无障碍与键盘、Do / Don't。

### 文档站

```bash
pnpm dev          # http://localhost:4173
```

路径路由：`/`（英文简介）、`/zh`（中文简介）、`/start/{quick-start,desktop,style-prompt,components}`、`/foundations/{colors,typography,motion,tokens,contracts}`、`/components/{button,field,combobox,number-field,icon-button,link,text-field,text-area,select,checkbox,switch,badge,chart,code-block,kbd,table,data-table,alert,toast,card,separator,skeleton,scroll-area,nav-list,popover,menu,accordion,tabs,dialog,drawer,tooltip}`，以及用 Tabs 切换四类任务的单一模式页 `/patterns`；共享组件页、快速开始与 Chart 页右侧提供 `Web / 移动端` 平台切换（`?platform=mobile`）。中文页面使用 `/zh/...` 镜像同一路径；旧 `#/slug` 链接会跳转到路径 URL。

- 模式切换只改 `data-mode` 并持久化到 `localStorage`；初始模式跟随 `prefers-color-scheme`。
- 令牌页可筛选完整清单并按当前模式解析语义色；颜色页实时计算对比度。
- 屏幕 ≤ 960px 时侧栏收为抽屉，支持 Esc 与遮罩关闭。
- **双语静态预渲染文档：** `pnpm build` 为全部 42 条路由预渲染英文与中文 HTML（84 页，`dist/**/index.html`），并生成 `404.html`、`zh/404.html`、`sitemap.xml`、`robots.txt`。`SITE_URL` 提供 canonical/hreflang/sitemap 绝对 URL（本地默认 `http://localhost:4173`）。`pnpm check:seo` 校验元数据/JSON-LD/语言交替，`pnpm check:i18n` 校验英文页面无中文残留与中文文案存在。
- **AI 可读文档：** 先 `pnpm build`，再 `pnpm docs:generate` 写入 `apps/docs/public/llms.txt` + `apps/docs/public/llms/<slug>.md`（英文 42 页）与 `zh/llms.txt` + `zh/llms/<slug>.md`（中文 42 页；支持移动端的页面附带 `## 移动端（React Native）` 章节）；`pnpm docs:check` 校验生成物与站内链接（254 条）；不要手改生成物。暂不做 MCP/Skills。

### 脚本

| 命令 | 说明 |
| --- | --- |
| `pnpm build:tokens` | 由 DTCG JSON 生成 CSS / TS / RN / manifest |
| `pnpm check:contrast` | WCAG 2.2 对比度门禁（194 组，含 `color.chart.*`） |
| `pnpm test` | 单元测试：tokens、icons、react、charts（55）、native（19 + theme 4） |
| `pnpm build` | 依次构建 tokens → icons → react → native → charts → RSC/消费夹具 → docs |
| `pnpm typecheck` | 类型检查 React、charts、native 与 docs 源码/测试 |
| `pnpm check:size` | 整包体积门禁、Button-only 裁剪、RSC 边界与预渲染检查 |
| `pnpm check` | 总门禁（与 CI 相同）：单测、对比度、构建、类型检查、体积检查、docs llms/风格提示词/SEO/i18n 校验与 E2E |
| `pnpm docs:generate` | 从已构建 docs 重新生成两种语言的 `llms.txt` 与 84 页 Markdown |
| `pnpm docs:check` | 校验生成文档不过期、无死链 |
| `pnpm check:style-prompt` | 校验风格提示词的令牌/路径/导出/命令引用、章节、长度与英文无 CJK |
| `pnpm --filter @visible-ui/charts bench` | 图表 Core 基准（写入 `bench/latest.json` 并按基线做 2.5× 趋势比较） |
| `ELECTRON_BIN=… pnpm --dir apps/desktop-smoke smoke` | Electron 桌面冒烟（生成 `smoke-result.json` 与截图；需先 `build:renderer`） |
| `pnpm test:e2e` | 构建后运行 Playwright 测试（42 路由 × 双语 + 平台切换/移动档 axe/桌面指南 + 视觉基线） |
| `pnpm dev` | 启动文档开发服务器（4173） |
| `pnpm changeset` | 记录变更（四个可发布包为固定版本组） |

Playwright 默认使用本机 Google Chrome（`channel: "chrome"`），无需下载浏览器。CI（`CI=true`）使用 bundled Chromium 并运行 `pnpm check`，其中跳过 macOS/Chrome 截图基线的像素对比（视觉流程与其他断言照常执行）。本地若已安装 Playwright Chromium，可在 `apps/docs` 下以 `PW_CHANNEL=chromium` 运行。

### 质量验证（v0.5 实测）

| 门禁 | 结果 |
| --- | --- |
| 令牌测试 | 6 / 6 —— DTCG 结构、别名解析、双模式语义、对比度、锐利几何（0 圆角、无阴影、平面浮起层）、显示字号 / 焦点 / 层级令牌、RN 同源 |
| 对比度门禁 | 128 / 128 组通过（文本 ≥ 4.5:1，非文本与焦点环 ≥ 3:1） |
| 图标测试 | 5 / 5 —— 24px 网格、`currentColor`、装饰性默认、`aria-label`、`VisibleMark` 几何（2:1、`size` 推导双倍宽度） |
| React 测试 | 137 / 137（25 个文件）—— 行为、白盒契约、locale 语言包与覆盖链、组件文案完整覆盖、Field/Fieldset、NumberField、Combobox、Toast、Drawer/Sheet、DataTable、React Hook Form + TanStack Form 集成、焦点陷阱、Portal 模式继承、CSS 级联层/组件变量、CSS 仅引用令牌 |
| Native 测试 | 4 / 4 —— 与 manifest 一致、数值尺度、构建内联 |
| 文档 E2E | 235 / 235 —— 40 条路由覆盖双语；英文路由溢出/语言切换/旧 URL 兼容；交互、键盘、滚动条、代码复制、风格提示词复制与 Visible Field 循环/减少动效流程；llms.txt/Markdown UTF-8 响应头；168 次 axe（40 路由 × 2 语言 × Light/Dark + 8 个打开态检查）0 critical/serious；56 张截图基线（中文 49 + 英文 7，含移动端） |
| 体积、RSC 与消费夹具 | JS 85.17 kB 原始 / 20.09 kB gzip ≤ 90 / 21；CSS 67.62 kB 原始 / 8.80 kB gzip ≤ 75 / 10；30 个组件模块保留 `"use client"`；Button-only Vite 构建 237.65 kB JS / 67.85 kB CSS、未使用标记 0；消费主夹具 526.86 kB JS / 67.85 kB CSS，覆盖 Field/Combobox/NumberField/Toast/Drawer/DataTable/NavList/ScrollArea/CodeBlock；Next App Router 构建与预渲染标记通过 |
| AI 可读文档 | 从 docs 单一源生成 80 页 Markdown（每语言 40 页）+ `/llms.txt` 与 `/zh/llms.txt`；`pnpm docs:check` PASS（stale/多余/缺失 0；**244 条站内链接有效**）；新增预渲染 / SEO / i18n 门禁 |
| 风格提示词门禁 | `pnpm check:style-prompt` PASS —— en + zh-CN 完整版/精简版提示词、30 个组件、258 个 CSS 变量、94 条引用已验证；`/llms/start/style-prompt.md` 与中文镜像包含两版提示词；复制按钮已由 E2E 验证 |
| 构建 | `pnpm build` 全绿：tokens、icons、react（多入口 `dist` + CSS + d.ts）、native、RSC/消费夹具、docs（按页面懒加载；`/llms.txt` + `/llms/**` 复制进 dist） |

更细的证据与已知未验证项见 [docs/blueprint-v0.5.md](docs/blueprint-v0.5.md) §4（v0.4 证据见 [docs/blueprint-v0.4.md](docs/blueprint-v0.4.md) §4；v0.3 见 [docs/roadmap.md](docs/roadmap.md) §9）。

### 多端扩展验证（v0.6 Forge，2026-12-24）

| 门禁 | 结果 |
| --- | --- |
| 单元测试 | **226** —— tokens 6、icons 5、react 137（25 文件）、charts 55（core 29 / web 18 / native 8）、native 组件 19 + native theme 4（Node） |
| 对比度 | **194 / 194** 组（新增 `color.chart.*` 系列 / 轴 / 文字 / 图形配对） |
| 文档 | 42 路由 × 2 语言 = **84 静态页**；`docs:generate` 84 篇 Markdown + 2 索引；`docs:check` 84 页 + 2 索引、**254 条站内链接**；SEO / i18n / 风格提示词门禁通过（提示词清单仍为 30 个 React 组件，Chart 属于独立 charts 包） |
| 图表包 | `/core` 36.96/40 kB raw · 10.55/12 kB gzip；`/web` 82.83/90 · 21.82/24；`/native` 78.18/85 · 21.17/23；CSS 3.30/4 · 0.95/1.2；`/core` 无 React、`/web` 无 RN、`/native` 无 DOM |
| Native 包 | JS 合计 52.67/60 · 11.61/13；最大子路径 Sheet 15.88/18 · 4.70/5.5；15 个子路径输出（theme + 14 组件）；根入口纯数据；静态原语不引入 Skia/Reanimated/GH |
| 文档 E2E | 仓库 dev server 上 **251 passed**：42 路由双语、平台切换（URL / 刷新 / 侧栏不变 / 键盘 / 语言切换）、桌面指南、移动档；**193 次 axe**（168 路由×模式 + 8 打开浮层 + 17 移动档页面）0 critical/serious；**60 张视觉基线**（全部刷新 + 4 张新增） |
| 图表基准（Apple M4） | line-100 0.152 ms、line-1000 1.219 ms、line-10000（LTTB → 1,160 点）13.73 ms vs raw 16.95 ms；20/100 柱 0.044/0.152 ms；donut 0.011 ms；100 点 → SVG（158 图元），1,000+ 点 → Canvas（预算 600）；详见 [docs/research/charts-perf/REPORT.md](docs/research/charts-perf/REPORT.md) |
| 桌面冒烟 | `apps/desktop-smoke` macOS（经 `ELECTRON_BIN` 复用 Electron 45.0.0）：安全 preload、3 个 `.vis-button`、Card、2 个图表、0 控制台错误，截图见 `apps/desktop-smoke/screenshots/desktop-smoke.png` |

完整执行记录、偏差与未验证项见 [docs/blueprint-platforms.md](docs/blueprint-platforms.md) §9。

### 边界与未验证项

- v0.6 边界：RN 组件切片、图表与桌面指南已按 [docs/blueprint-platforms.md](docs/blueprint-platforms.md) 实现（取代 v0.5 在该切片上的延后记录）；仍延后：universal runtime/Tailwind/NativeWind、eject/registry/CLI、MCP server、Agent Skills；不做：原生桌面工具包、RN Windows/Linux、Blur/玻璃、多主题预设、自建表单状态库（表单状态仍由 React Hook Form / TanStack Form / 应用管理）；Tauri 只写说明，逐 WebView 验证前延后。
- v0.5 文档生成与 `docs:check` 需要已构建的 docs `dist` 与本机 Chrome（与现有 E2E 相同）；外部 `http(s)` 链接不做网络抓取，只校验站内链接；无真实外部 agent 遥测，仅记录 [docs/blueprint-v0.5.md](docs/blueprint-v0.5.md) §4.2 的本地 3 问检索验收。
- `pnpm check` 在本机 macOS（Node 24 / pnpm 11）与 Chrome 159 上运行；Safari/Firefox 真实指针交互（仅 DOM-click smoke）与真实读屏（VoiceOver/NVDA/JAWS/TalkBack）未作为自动门禁；v0.4 人工清单与 smoke 记录见 [docs/blueprint-v0.4.md](docs/blueprint-v0.4.md) §4。
- Native 组件与图表已由 mock RN/Skia 的单元测试验证，并在 `apps/native-smoke` 的 iOS 真机（iPhone 12，iOS 27.2.1）完成 Release 构建、安装与运行：触控验收覆盖滚动、Tabs、Dialog 开关、Sheet 拖拽关闭、Toast、图表十字线/Tooltip 与 Light↔Dark 实时切换，9 张设备截图 + 25.5s 录屏已保存于 `apps/native-smoke/evidence/`（`ios-gallery-light/dark.png`、`ios-charts-light/dark.png`、`ios-chart-tooltips-dark.png`、`ios-charts-tooltips-dark.png`、`ios-dialog-light.png`、`ios-sheet-light.png`、`ios-toast-light.png`、`ios-interactions.mp4`）；`tsc --noEmit` 与 `expo export`（修复重复 React Native 后 iOS 873 modules / Android 871 modules，各 2.1MB `.hbc`）通过。仍未验证：VoiceOver/TalkBack 实机读屏与操作、AppState 后台/离屏停画、减动效、Android 真机渲染、原生逐帧 FPS/JS-UI 线程剖析（已采 App Launch 生命周期 145.37ms 与 1s 粒度 CPU/内存/线程，见 [docs/research/charts-perf/device-ios.md](docs/research/charts-perf/device-ios.md)）。Electron 冒烟仅在 macOS 验证；Windows/Linux Electron 与 Tauri 未验证。详见 [docs/blueprint-platforms.md](docs/blueprint-platforms.md) §9.3。
- 截图基线在本机 macOS + Chrome 159 上生成；其他系统需按 [CONTRIBUTING.md](CONTRIBUTING.md) 重新生成。
- 包版本为 `0.7.0-beta.1`、MIT 许可证（见 [LICENSE](LICENSE)）；npm 首次发布待账号登录认证，尚未上线 npm。

### 调研与蓝本

- [docs/research/REPORT.md](docs/research/REPORT.md) —— 决策报告与推荐架构（统一主题 §6.3、v0.1 范围 §6.8）
- [docs/research/EVIDENCE.md](docs/research/EVIDENCE.md) —— 证据账本
- [docs/research/PLAN-TODO.md](docs/research/PLAN-TODO.md) —— 研究计划与决策问题卡
- [docs/architecture.md](docs/architecture.md) —— 白盒组件契约、CSS 级联层/组件变量、i18n 与 Field 边界
- [docs/blueprint-v0.1.md](docs/blueprint-v0.1.md) —— v0.1 Forge 蓝本、任务与验证证据
- [docs/blueprint-v0.2.md](docs/blueprint-v0.2.md) —— v0.2 浮层与结构切片（Popover、Menu、Accordion、Table）
- [docs/blueprint-v0.4.md](docs/blueprint-v0.4.md) —— v0.4 任务闭环 Blueprint、试点任务页、条件控件决策与验证证据
- [docs/adr-v0.5-gate.md](docs/adr-v0.5-gate.md) —— v0.5 进入门判定：RN 切片/分发延后、AI 可读文档实现
- [docs/blueprint-v0.5.md](docs/blueprint-v0.5.md) —— v0.5 Forge Blueprint、生成规则与检索/验证证据
- [CHANGELOG.md](CHANGELOG.md) —— 里程碑变更、迁移与回退说明
- [docs/roadmap.md](docs/roadmap.md) —— Shape 路线 Blueprint：v0.3 基础契约、v0.4 任务闭环、v0.5 跨端与生态
- [docs/research/roadmap-2026-12/REPORT.md](docs/research/roadmap-2026-12/REPORT.md) —— 2026-12 路线调研：白盒契约、RSC/性能、v0.3–v0.5 主线
- [docs/research/roadmap-2026-12/EVIDENCE.md](docs/research/roadmap-2026-12/EVIDENCE.md) —— 路线调研证据账本
- [docs/blueprint-platforms.md](docs/blueprint-platforms.md) —— v0.6 多端扩展 Blueprint、任务与验证记录
- [docs/research/charts-perf/REPORT.md](docs/research/charts-perf/REPORT.md) —— 图表 Core 基准与渲染器阈值证据
- [CONTRIBUTING.md](CONTRIBUTING.md) —— 本地开发、组件新增流程与截图基线更新
