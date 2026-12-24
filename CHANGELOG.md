# Changelog

VisibleUI milestones follow the Forge blueprints in `docs/blueprint-*.md`; package versions remain `0.1.0` and are not published to npm yet. Version notes are grouped by milestone (v0.5 is the current docs/AI-readable milestone).

## Unreleased — 2026-12-23 · 滚动、导航、代码块与文档体验

- **Added** `ScrollArea` (`@visible-ui/react/scroll-area`): native wheel/touch/keyboard scrolling in an inner viewport with a token-styled drawn scrollbar (8px gutter, centred 4px hairline thumb; vertical, horizontal or both), pointer drag, rail click, ResizeObserver/MutationObserver metric updates, `--vis-scroll-area-*` variables, and `scrollbar="visible" | "hidden"` (hidden keeps native scrolling and keyboard access while hiding the rail and gutter).
- **Added** `NavList` / `NavListGroup` / `NavListLink` (`@visible-ui/react/nav-list`): grouped navigation with numbered mono labels and trailing hairlines, 1/2-column item grids, current-page accent rule + `aria-current="page"`, optional `meta`, native anchors and `<nav>`/`<ul>` landmarks.
- **Added** `CodeBlock` (`@visible-ui/react/code-block`): syntax highlighting for TSX/TS, CSS, bash, JSON and HTML (auto-detected or explicit), focusable horizontal-scroll `pre`, copy button with visible Copied/Failed feedback and polite `role="status"` announcement; `copyLabel` / `copiedLabel` / `copyFailedLabel`, `onCopy(code)`, `copyResetDelay`; provider messages `codeCopy`, `codeCopied`, `codeCopyFailed`.
- **Changed** docs shell rebuilt on these components: sidebar and main content scroll with `ScrollArea` (sidebar uses `scrollbar="hidden"`), the nav uses grouped 2-column `NavList` with numbered section labels, all code demos and code blocks use `CodeBlock`, route chunks preload on hover/focus and idle, hash navigation uses a transition that keeps the previous page until the next chunk is ready (no mid-page skeleton flash), route changes fade in with a 2px progress line, and the lazy-load fallback skeleton mirrors the real page header/section/card layout.
- **Changed** docs information architecture: “开始” is three pages — 简介 (`overview`), 快速开始 (`start/quick-start`, now includes environment, install, CSS entry, Next.js/RSC and package layout), 组件索引 (`start/components`); all four task patterns live on one 模式 page (`patterns`) switched with `Tabs` (`keepMounted`; old `#/patterns/<task>` hashes select the matching tab).
- **Changed** every page header lead is now one concise sentence; `.docs-body` max-width is 1600px and the page column is 960px.
- **Docs** added CodeBlock page and updated ScrollArea props, contract variable rows, regenerated `llms.txt` + 39 Markdown pages (116 internal links), README/architecture/CHANGELOG counts, docs screenshots and visual baselines.
- **No new runtime dependency or token/theme change.** Component count 29 → 30; budgets updated to JS ≤ 88 kB / 20 kB gzip, CSS ≤ 75 kB / 10 kB gzip (actual 81.81 / 18.95 and 65.86 / 8.62); tests 143 unit, 128 contrast pairs, 144 E2E (87 axe checks), 47 visual baselines.

## v0.5 — 2026-12-23 · 跨端判定与 AI 可读文档

- **Added** `llms.txt` index and per-page Markdown under `apps/docs/public/llms/` generated from the docs single source (`apps/docs/src/nav.ts` + rendered docs pages).
- **Added** `apps/docs/scripts/generate-llms.mjs` with `pnpm docs:generate` (write) and `pnpm docs:check` (`--check`: stale/missing/extra files + internal link validation); wired into root `pnpm check`.
- **Added** `docs/adr-v0.5-gate.md`, `docs/blueprint-v0.5.md` and this changelog.
- **Docs** updated to v0.5 labels; Contracts page documents the AI-readable docs entry; README/CONTRIBUTING/architecture/roadmap synced.
- **Deferred (not implemented, per ADR)**: RN component slice (`@visible-ui/native` remains theme-only), universal runtime/Tailwind/NativeWind, eject/registry/CLI, MCP server and Agent Skills — each has explicit re-evaluation triggers in `docs/adr-v0.5-gate.md`.
- **No runtime dependency, component API, token or theme changes.** Tests: 133 unit, 128 contrast, 136 E2E (83 axe checks), 47 visual baselines, `docs:check` 37 pages + 105 internal links.

### Migration / rollback (v0.4 → v0.5)

- No code migration required for consumers. Generated docs are additive static files; do not hand-edit them — change docs sources and run `pnpm --filter @visible-ui/docs build && pnpm docs:generate`.
- To roll back v0.5, remove the `docs:check` step from `pnpm check`, delete generated `apps/docs/public/llms*` and the generator/ADR/blueprint files; no package/runtime rollback is needed.

## v0.4 — 2026-12-23 · 任务闭环与 Pattern

- **Added** `Combobox` (single/multiple, async loading/error, client filter, chips, clear, keyboard/Esc focus return, inert mirror for outside aria-hidden regions), `NumberField` (step/min/max/format/locale, disabled/read-only/required/error, Field integration), `Toast` (`ToastProvider`, `useToast`, live-region viewport, auto-dismiss, undo action, promise, CSS motion), `Drawer`/Sheet (four placements, focus trap/restore, Esc/backdrop/scroll lock, portal mode), and `DataTable` composition layer (search, filters, sorting/aria-sort, pagination, selection/indeterminate, density, empty/loading/error/retry).
- **Added** docs component pages for the 5 new components and 4 Pattern pages: `patterns/settings` (pilot task page), `patterns/form-errors`, `patterns/confirm-undo`, `patterns/table-toolbar`.
- **Added** `packages/react/test/forms.test.tsx` running integrations with React Hook Form 7.94.0 and TanStack Form 1.33.6 (devDependencies only).
- **Changed** CI size budgets after adding 5 components: JS ≤ 80 kB min / 17 kB gzip, CSS ≤ 70 kB min / 9 kB gzip (actual 67.22/14.68, 58.60/7.29); all 27 component modules keep `"use client"` and subpath exports.
- **Fixed** Base UI Combobox `aria-hidden-focus` (mirror `inert` while open), Toast close visibility/limited stacking, NumberField ref target and DataTable selection header naming; see `docs/blueprint-v0.4.md` §4.5.
- **Deferred** DatePicker/Calendar, OTP/Password, Command Palette and virtualization (not triggered; triggers recorded in `docs/blueprint-v0.4.md` §2.3).
- **Tests** 111 → 133 unit, 102 → 136 E2E (83 axe checks), 33 → 47 visual baselines; Chrome keyboard checklist 10/10, WebKit/Firefox DOM-click smoke passed.

### Migration (v0.3 → v0.4)

- Existing root imports and `@visible-ui/react/<component>` paths remain compatible; new paths: `/combobox`, `/number-field`, `/toast` (exports `ToastProvider`/`useToast` + parts), `/drawer`, `/data-table`.
- Wrap app (optional) with `<VisibleUIProvider>` for localized built-in labels and `<ToastProvider>` where toasts are used. New message keys: `numberFieldDecrement`, `numberFieldIncrement`, `comboboxClear`, `comboboxToggle`, `comboboxRemove`, `toastDismiss`, `toastRegion`.
- Add explicit `import "@visible-ui/react/styles.css"` once; no Tailwind/PostCSS config.

## v0.3 — 2026-12-23 · 基础契约

- **Added** per-component subpath exports and multi-entry build preserving module-level `"use client"`; `VisibleUIProvider` lightweight copy provider; `Field`/`Fieldset` family over Base UI; CSS cascade layers `@layer vis-tokens, vis-base, vis-components, vis-utils` with `--vis-<component>-*` variables; white-box contract (`docs/architecture.md`), RSC/consumer fixtures and `scripts/check-size.mjs` size/tree-shaking/RSC gates.
- **Changed** docs base reset moved into `@layer vis-base`; docs 26 → 28 routes (`foundations/contracts`, `components/field`).
- **Tests** 98 → 111 unit, 96 → 102 E2E (62 axe checks), 28 → 33 visual baselines; budgets introduced JS ≤45/8.5, CSS ≤48/6.5 (later adjusted in v0.4).

### Migration (v0.2 → v0.3)

- Root imports remain supported; prefer subpath imports (`@visible-ui/react/button`, `/field`, `/provider`) for tree-shaking and RSC boundaries.
- Import `@visible-ui/react/styles.css` explicitly if not already; place consumer base resets in `@layer vis-base` so they don't override component colors.

## v0.2 — 2026-12-22 · 浮层与结构切片

- **Added** `Popover`, `Menu`, `Accordion`, `Table` semantic primitives + docs pages; portal `data-mode` inheritance; docs 22 → 26 routes, 21 components.

## v0.1 — 2026-12-22 · 视觉与令牌基线

- **Added** DTCG single token source (`@visible-ui/tokens`), `@visible-ui/icons` + `VisibleMark`, 13→21 React components with Base UI primitives, `@visible-ui/native` generated theme, self-built docs showcase, Playwright/axe/visual baselines and 128-pair contrast gate. Unified single theme `Visible` (Light / Dark), 0 radius, hairline flat surfaces.

## Rollback

- Each milestone is a local commit chain; use `git revert <merge/commit>` or check out the previous milestone commit for a full rollback.
- Package artifacts are generated (`pnpm build`) and not published; no database/data migration exists. Generated docs (`apps/docs/public/llms*`) are reproducible via `pnpm docs:generate`. For any CSS/override regression, pin `--vis-*` component variables or wrap a subtree with `data-mode`; theme presets are intentionally unsupported.
