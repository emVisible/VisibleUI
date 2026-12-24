# Changelog

VisibleUI milestones follow the Forge blueprints in `docs/blueprint-*.md`; package versions remain `0.1.0` and are not published to npm yet. Version notes are grouped by milestone (v0.5 is the current docs/AI-readable milestone).

## Unreleased — 2026-12-24 · 风格提示词（Style prompt）

- **Added** `风格提示词 / Style prompt` docs page under `01 开始` at `/start/style-prompt` and `/zh/start/style-prompt` (`apps/docs/src/pages/start/StylePromptPage.tsx`, bilingual `apps/docs/src/content/start/style-prompt.ts`): three usage steps, tabbed **Full** and **Compact** copyable prompts, four coverage cards, authority/limits note and related links. Prompt blocks use the existing `CodeBlock` copy button with visible/announced feedback and a docs-scoped wrapped, height-limited reading area; no component API change.
- **Added** `apps/docs/src/stylePromptFacts.ts`: derives key semantic color values, type/space/radius/focus/motion tokens, the 30-component inventory and subpaths from the token manifest and navigation so the prompt cannot silently fork from the design tokens.
- **Added** `pnpm check:style-prompt` (`apps/docs/scripts/check-style-prompt.mjs`, wired into `pnpm check`): validates token/CSS-variable references (258 definitions), repository paths, `@visible-ui/react` subpath exports, `pnpm` commands, 7-section structure and required rule markers in both locales, prompt length budgets, English prompt free of CJK (existing `check:i18n` skips `<pre>`) and Chinese completeness. Tested against broken path/command mutations before restoring.
- **Docs / tests**: 40 routes × 2 locales → 80 prerendered HTML pages, `sitemap.xml` 80 URLs, `llms.txt` + 80 Markdown pages (244 internal links, including `/llms/start/style-prompt.md` and `/zh/llms/start/style-prompt.md` with both prompts); docs copy test covers Tabs keyboard switching + clipboard contents for both prompts; axe checks 168 (40 routes × 2 locales × Light/Dark + 8 overlays) 0 critical/serious; visual baselines 56 (all 53 refreshed for the new sidebar entry + 3 for the new page zh Light/Dark and en Light); E2E 233 passed. Unit tests remain 150 (React 135 / 25 files).
- **Changed** the introduction page (`/` and `/zh`): the hero lead is now a single plain tagline ("简约锐利的现代 UI 组件库。" / "A sharp, minimal modern UI component library."); the "VisibleUI" title uses a VisibleMark-inspired four-band reveal (four horizontal slices enter alternately from left and right, lock into the word, then a centered 2px accent hairline draws outward; hover tints the bands in sequence; `prefers-reduced-motion` supported); the bottom GitHub Star callout stays minimal and bilingual. Refreshed the affected overview visual baselines.
- **Docs sync**: README (English/Chinese), `docs/architecture.md`, `CONTRIBUTING.md` (style-prompt maintenance rule + check command), `docs/seo.md`, and `docs/blueprint-style-prompt.md` (confirmed v1.0 execution record). No runtime dependencies, component APIs, tokens, themes or package sizes changed (JS 84.40 kB raw / 19.88 kB gzip; CSS 65.86 kB raw / 8.62 kB gzip).

## Unreleased — 2026-12-24 · 首屏渐显、ScrollArea 自动隐藏与文档滚动条对齐

- **Changed** Visible Field entrance: the shader gains a 2.6s `uIntro` progress (per-ribbon staggered rise + fade-in, accent/hairlines and grain fading in later) while the canvas opacity fades over 1.4s; hero lead, badges, actions and the bottom-right eyebrow enter with staggered 620ms reveal animations. `prefers-reduced-motion` renders the final static frame immediately; no hard background pop on first load.
- **Added** `ScrollArea` auto-hide: `autoHide` defaults to `true` with `autoHideDelay={1200}`; the 4px hairline thumb stays visible during scroll, drag, rail click, resize and content changes, then fades to transparent via the base motion token (`data-scrollbar-visible`); `autoHide={false}` keeps it always visible. Added unit tests for idle/scroll/resume and disabled states; docs Props/a11y copy updated.
- **Changed** docs scroll surfaces aligned to VisibleUI: `docs-table-wrap` tables (Props tables, Colors, Typography, Badge, Contracts, Tokens catalog) and the style-prompt blocks now scroll inside `ScrollArea` (tokens catalog uses `axis="both"`, style prompt keeps a sticky copy header inside a vertical `ScrollArea`); removed native `overflow: auto` from `.docs-table-wrap` / `.docs-token-table` / `.docs-prompt .vis-code-block__pre`. Component-internal overflow surfaces (CodeBlock `pre`, Select/Combobox popups, Menu, Dialog/Drawer panels, Table wrap, Tabs list, TextArea) now use token-styled 4px square scrollbars matching `ScrollArea` via `--vis-color-border-strong` / accent tokens. Refreshed affected visual baselines (30 files; main page scrollbar now auto-hidden before capture).
- **Tests/docs**: unit tests 150 → 152 (React 137 / 25 files); `pnpm check` all green (235 E2E, 168 axe, 56 visual baselines; JS 85.17 kB raw / 20.09 kB gzip ≤ 90/21, CSS 67.62 / 8.80 ≤ 75/10). No new runtime dependencies.

## Unreleased — 2026-12-24 · Visible Field 首页循环动效

- **Added** `apps/docs/src/components/HeroField.tsx`: a dependency-free WebGL1 fragment-shader background for the introduction hero — four VisibleMark-inspired ribbons (widest top, tapered down, centre dip) on a mathematically seamless 24s loop (integer phase harmonics + 24-step grain/dither), 1px contour hairlines, pointer-reactive aperture, slow light sweep, and runtime token colors that follow Light/Dark `data-mode`.
- **Engineering / accessibility**: DPR capped at 2; pauses off-screen (`IntersectionObserver`) and on hidden tabs; renders one deterministic static frame for `prefers-reduced-motion`; rebuilds after WebGL context loss and falls back silently when WebGL is unavailable; canvas is `aria-hidden`. Per product decision there is no visible pause button — reduced-motion static frame remains, while WCAG 2.2.2 explicit pause is no longer provided (recorded as a known limitation in the research report). The hero is framed as a hairline editorial stage (full-bleed on mobile); title four-band reveal and intro tagline remain intact; the hero eyebrow now sits faded at the bottom-right.
- **Research / tests / docs**: added `docs/research/hero-loop/REPORT.md` + `EVIDENCE.md` (Raycast blinds/blinds-template observations, Scrolltide/iart loop & performance rules, WCAG 2.2.2, prefers-reduced-motion); new E2E tests verify the looping canvas frames (no visible controls) and reduced-motion static fallback; visual baselines for overview pages use the reduced-motion static frame; README/architecture/CHANGELOG updated. No runtime dependencies added; docs packages sizes unchanged.

## Unreleased — 2026-12-23 · 双语、语言契约、静态预渲染与 SEO/GEO 地基

- **Added** `ScrollArea` (`@visible-ui/react/scroll-area`), `NavList` / `NavListGroup` / `NavListLink` (`@visible-ui/react/nav-list`), `CodeBlock` (`@visible-ui/react/code-block`) and locale exports (`@visible-ui/react/locale/en`, `/locale/zh-cn`, root `enUS` / `zhCN`); 30 components total, no new runtime dependency.
- **Added** component locale contract: `VisibleUIProvider` takes explicit `locale` (BCP 47, default `en-US`) with built-in `en-US` / `zh-CN` packs; merge order component props > `messages` > locale pack > English defaults; `useLocale()` feeds `NumberField` formatting; `DataTable`, `Select`, `Combobox`, `CodeBlock`, `NumberField`, `Toast` and all other component-owned copy now resolve through the same chain without hard-coded English.
- **Changed** docs shell rebuilt on VisibleUI components: sidebar/main `ScrollArea` (sidebar `scrollbar="hidden"`), grouped 2-column `NavList` with numbered locale-pure group labels (`02 基础` / `02 Foundations`), `CodeBlock` for every code sample/demo with copy feedback, route prefetch + transitions + matching skeleton, widened content column, one tabbed `Patterns` page with four task tabs (`keepMounted`); header shows only brand, language switch and mode toggle, sidebar footer meta is removed, and the hairline footer links to GitHub source and the locale `llms.txt`.
- **Added** bilingual docs: 39 routes × 2 locales (`/` English root, `/zh/...` Simplified Chinese) with typed copy modules (`apps/docs/src/content/**`), localized nav/chrome/demos/code samples, `EN / 中文` language switch preserving the current page; old `#/slug`, `#/patterns/<tab>` and `/overview`/`/start/installation` aliases resolve to canonical paths.
- **Added** static prerender + SEO/GEO foundation: Vite SSR + Node prerender (no browser needed in build) writes 78 static HTML pages, English/Chinese 404 pages, `sitemap.xml` (78 URLs with hreflang alternates), `robots.txt`; each page carries `html lang`, title/description, canonical, Open Graph/Twitter, bidirectional `hreflang` + `x-default`, Markdown alternate/`describedby` links and truthful JSON-LD (`WebSite`, `SoftwareApplication`, `TechArticle`, `BreadcrumbList`); `SITE_URL` parameterises production URLs.
- **Added** bilingual llms: `pnpm docs:generate` writes `/llms.txt` + 39 English Markdown pages and `/zh/llms.txt` + 39 Chinese pages; `docs:check` validates 78 pages + 2 indexes and 234 internal links; `check:seo` and `check:i18n` gates wired into `pnpm check`.
- **Added** gates: `apps/docs` typecheck; 5 locale unit tests; English route/language switch/legacy URL E2E coverage; 8 open-overlay axe checks plus all 39 routes × 2 locales × Light/Dark axe (164 checks); 53 visual baselines (47 Chinese + 6 English representative pages).
- **Docs** updated README (English/Chinese), CONTRIBUTING (translation workflow), `docs/architecture.md`, `docs/blueprint-i18n.md` §4 verification record, and new `docs/seo.md` Search Console/Bing handoff checklist. Component count 30; budgets JS ≤ 90 kB / 21 kB gzip, CSS ≤ 75 kB / 10 kB gzip (actual 84.40 / 19.88 and 65.86 / 8.62); tests 150 unit, 128 contrast pairs, 227 E2E (164 axe checks), 53 visual baselines. **Deferred**: RTL/direction support, extra locale packs, full i18n runtime/LanguageSwitcher component, Search Console submission & Lighthouse run (owner account/URL required).
- **Fixed / Changed** (2026-12-24 optimization round): `/llms.txt`, `/zh/llms.txt` and every generated Markdown page now send `charset=utf-8` (`apps/docs/vite.config.ts` dev/preview middleware + `apps/docs/vercel.json` headers), fixing mojibake when opened directly in a browser; `ScrollArea` batches scroll/observer metric updates into one animation frame and skips unchanged style/dataset writes; portal `data-mode` sync unified on `usePortalMode` (now also updates live while Dialog/Drawer/Select/Combobox/Tooltip stay open); added `pnpm typecheck` (React source + tests, docs) to `pnpm check` and a GitHub Actions workflow running `pnpm check`; architecture/seo docs updated with current budgets and UTF-8 header notes.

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
