# Contributing to VisibleUI

VisibleUI is a token-first design system (v0.5 AI-readable docs & contracts baseline) with one unified theme (**Visible**, Light / Dark only).
Thanks for helping keep it small, consistent and accessible.

## Setup

Requirements: Node >= 22 (developed on Node 24), pnpm 11.

```bash
pnpm install
pnpm dev          # docs site at http://localhost:4173
pnpm build        # tokens → icons → react → native → charts → RSC/consumer fixtures → docs
pnpm test         # unit tests: tokens + icons + react + charts + native (+ native theme node tests)
pnpm test:e2e     # builds everything, then runs Playwright against the docs app
```

Playwright uses the locally installed Google Chrome by default (`channel: "chrome"`). In CI
(`CI=true`) it uses bundled Chromium; locally run `pnpm exec playwright install chromium` in
`apps/docs` and set `PW_CHANNEL=chromium` to do the same. The GitHub Actions workflow
(`.github/workflows/check.yml`) runs `pnpm check` on every push and pull request; screenshot
pixel comparison is skipped there because baselines are captured on macOS/Chrome (visual flows
and all other assertions still run).

## Repository layout

| Path | Purpose |
| --- | --- |
| `packages/tokens` | DTCG token source (`tokens/visible.tokens.json`), zero-dependency build script, contrast gate, generated CSS / TS / RN theme / manifest |
| `packages/icons` | Curated Lucide icons + `VisibleMark`, decorative by default |
| `packages/react` | 30 React 19 components: Base UI behavior primitives + own CSS using `--vis-*` variables only |
| `packages/native` | React Native theme (root entry pure data), `/theme` provider/hook and 14 component subpaths (static primitives, gestures/overlays via RN Modal/Animated/PanResponder, accessible touch targets) |
| `packages/charts` | `@visible-ui/charts`: platform-neutral `/core`, `/web` SVG+Canvas renderer, `/native` Skia v3 renderer, benchmarks (`bench/`) and engine tests |
| `apps/docs` | Vite + React docs site, Playwright / axe / visual tests |
| `apps/consumer-smoke` | Minimal Vite consumer proving per-component imports, tree-shaking and zero-config CSS |
| `apps/rsc-smoke` | Minimal Next.js App Router fixture proving RSC/client boundaries |
| `docs/` | Architecture contract, roadmap Blueprint, v0.1–v0.5 blueprints/ADR, research record |

## Ground rules

1. **One token source.** Edit `packages/tokens/tokens/visible.tokens.json`, then run
   `pnpm build:tokens`. Never edit files under `packages/tokens/generated/` by hand.
2. **No raw colors in component CSS.** `packages/react/src/styles/visible-ui.css` may only reference
   `var(--vis-*)` tokens (plus Base UI positioner runtime variables). The styles unit test enforces it.
3. **One theme, two modes.** Visible is the only theme; Light and Dark are selected with
   `data-mode="light" | "dark"`. Do not add theme presets or skins. Portaled layers
   (`Select`, `Dialog`, `Tooltip`) read the nearest ancestor `data-mode` from their trigger and stamp
   it on the portal layer so subtree theming works; preserve that behavior in changes.
4. **Sharp and flat surfaces.** Radius tokens are `0` and there are no shadows — hierarchy comes
   from `bg.canvas` → `bg.surface` → `bg.raised` plus 1px hairlines, inset accent bars or underlines.
   The accent is muted slate-violet; headings use serif 500, sans carries UI/body, mono carries data
   and micro labels. Do not reintroduce rounded corners, soft shadows, gradients or bright accents.
5. **Behavior comes from Base UI.** Focus management, keyboard interaction and ARIA come from
   `@base-ui/react` primitives; VisibleUI owns markup classes, tokens, states and docs. Follow the
   public white-box contract in [docs/architecture.md](docs/architecture.md): exported slots +
   stable `.vis-*` classes, public `data-*` states, no leaking Base UI internals, and `render`
   delegation only where inherited from Base UI. Do not redesign component APIs ad hoc.
6. **Mark assets stay in sync.** The mark lives in `VisibleMark`
   (`packages/icons/src/index.tsx`, 48×24 viewBox, four-band path); `apps/docs/public/favicon.svg`
   and `docs/assets/icon.svg` are the square paper app seal (`#F7F6F4` tile, `#1A1917` glyph) with
   the same geometry. If the mark changes, re-trace or update the path in all three places and
   regenerate visual baselines.
7. **Accessibility is a gate, not a polish step.** New color pairings must pass
   `pnpm check:contrast` (WCAG 2.2 AA: text >= 4.5:1, non-text/focus >= 3:1), and pages must have no
   critical or serious axe violations.
8. **Keep the surface honest.** No fake data, no silent fallbacks, no placeholder text shipped as UI.

## Adding or changing a component

- Build the behavior on a Base UI primitive when one exists (dialog, tabs, select, checkbox, switch,
  tooltip); otherwise use a native element with explicit ARIA wiring.
- Add `"use client"` at the top of every component module that uses hooks/context/forwardRef or
  client APIs; the build keeps module boundaries for Next/RSC consumers.
- Style it in `packages/react/src/styles/visible-ui.css` inside the `vis-components` layer with
  component-scoped `vis-*` classes, `--vis-<component>-*` override variables and token variables;
  keep states on `data-*` attributes. Write built-in copy through `VisibleUIProvider` messages
  (local props win) instead of adding new hardcoded defaults. Consumer base resets belong in
  `@layer vis-base` (as `apps/docs/src/docs.css` does); unlayered element rules outrank every
  named layer and can override component colors.
- Export the component and its prop types from `packages/react/src/index.ts`, add its subpath to
  `packages/react/package.json` exports and document the `--vis-<component>-*` variables in
  `docs/architecture.md`.
- Add unit tests in `packages/react/test/` covering render, keyboard, states and accessibility wiring.
  When touching `Field` / `NumberField` / `Combobox`, also keep the React Hook Form and TanStack Form
  integration test (`test/forms.test.tsx`) passing; form state stays in the application/library, not
  in VisibleUI.
- Add a docs page under `apps/docs/src/pages/components/` with the standard sections: live demo,
  states, Props, accessibility & keyboard, Do / Don't. Register it in `apps/docs/src/nav.ts`,
  `apps/docs/src/i18n/nav.ts`, `apps/docs/src/routes.ts`, `apps/docs/src/App.tsx` and
  `apps/docs/tests/helpers.ts`; task-level composites belong under `apps/docs/src/pages/patterns/`.
  The copyable AI style prompt lives at `apps/docs/src/content/start/style-prompt.ts`; keep the
  component inventory and contract references aligned when exports or tokens change.
- Reuse existing public pieces instead of inventing parallel APIs: destructive confirmation reuses
  `Dialog` with `role="alertdialog"` (no second confirm modal), Toast action/promise lives in
  `ToastProvider`/`useToast`, and `DataTable` composes `Table` primitives rather than replacing
  `Table`. Do not add a JS animation library, form-state library, or virtualization dependency
  without a real trigger and a decision record. RN components, universal runtime/Tailwind,
  eject/registry/MCP/Skills remain deferred per `docs/adr-v0.5-gate.md` until its triggers are met.
- **Generated docs are a projection, never hand-edited.** `apps/docs/public/llms.txt` and
  `apps/docs/public/llms/**/*.md` are generated by `apps/docs/scripts/generate-llms.mjs` from
  `apps/docs/src/nav.ts` + rendered docs pages. Change docs sources (and nav metadata), then run
  `pnpm build && pnpm docs:generate`; `pnpm docs:check` (inside `pnpm check`) fails on stale,
  missing/extra files or dead internal links.
- Add a `minor` changeset (`pnpm changeset`). The four publishable packages are in a Changesets
  fixed group and always version together; `@visible-ui/docs` is private.

## Tests, contrast and visual baselines

```bash
pnpm typecheck                           # React source/tests + docs source/tests
pnpm check:contrast                      # 128 pairings across Light and Dark
pnpm check:size                          # package budgets + Button-only tree-shaking + consumer/RSC markers
pnpm --filter @visible-ui/rsc-smoke build # Next App Router fixture
pnpm --filter @visible-ui/react test     # Vitest + Testing Library (jsdom), 137 tests / 25 files
pnpm docs:generate                       # regenerate public/llms.txt + zh/llms.txt and 80 Markdown pages
pnpm docs:check                          # fail on stale/missing/extra generated docs or dead internal links
pnpm check:style-prompt                  # validate style prompt token/path/export/command refs, length and English CJK
pnpm check:seo                           # validate static heads, canonical/hreflang, JSON-LD, sitemap, robots, 404
pnpm check:i18n                          # English routes CJK-free + Chinese copy present
pnpm test:e2e                            # Playwright docs tests incl. platform switch, mobile docs axe and 60 visual baselines
pnpm --filter @visible-ui/charts bench   # chart core benchmark → bench/latest.json + baseline trend check
# desktop smoke (standalone fixture): cd apps/desktop-smoke && pnpm install --ignore-workspace && pnpm build:renderer && ELECTRON_BIN=<electron> pnpm smoke
```

Visual baselines live in `apps/docs/tests/visual.spec.ts-snapshots/` (56 files) and were captured on macOS
with Chrome 159 (1280x860, plus 390x844 mobile). Rendering differs slightly across operating systems;
regenerate baselines on your platform with:

```bash
cd apps/docs && pnpm exec playwright test tests/visual.spec.ts --update-snapshots
```

Review every changed screenshot before committing it.

## Bilingual docs & translations

The docs site ships English at `/` and Simplified Chinese at `/zh`. Source copy is authored in typed
content modules under `apps/docs/src/content/**/*.ts`:

```ts
const en = { metaTitle: "Separator", metaDescription: "…", lead: "…", /* every visible string */ };
const zh: typeof en = { metaTitle: "Separator", metaDescription: "…", lead: "…" };
export const separatorCopy = { en, "zh-CN": zh };
```

- Page components read copy with `const copy = pickCopy(useDocsLocale(), xxxCopy)`; keep one
  interactive implementation for both locales — never duplicate page logic for the other language.
- **Every key** must exist in both locales (`typeof en` makes missing keys a type error). English
  copy must not contain CJK characters; Chinese copy preserves the existing concise editorial voice.
  Keep API names, code identifiers, tokens and CSS class names unchanged; translate only prose,
  sample labels/comments, aria labels, placeholders and demo messages.
- When adding a route: add the nav item in `apps/docs/src/nav.ts`, add the slug to
  `apps/docs/src/routes.ts`, add bilingual entries to `apps/docs/src/i18n/nav.ts`, create
  `apps/docs/src/content/<slug>.ts` with `metaTitle`/`metaDescription`, add the page component to
  `apps/docs/src/App.tsx` loaders, then run `pnpm build && pnpm docs:generate && pnpm check`.
- Internal links use `routePath(locale, slug)` from `apps/docs/src/routes.ts`; never hard-code `#/`.
- Terminology (full table: `docs/i18n/glossary.md`): component 组件 · token 令牌 · pattern 模式 · primitive 原语 · slot 槽位 · state 状态 ·
  variant 变体 · focus ring 焦点环 · code block 代码块 · copy 文案 · props Prop（保留）.
- Gates: `pnpm typecheck`, `pnpm check:i18n`, `pnpm check:seo`, `pnpm check:style-prompt`,
  `pnpm docs:check`, and `pnpm check` must stay green. Do not hand-edit generated
  `apps/docs/public/llms*` or `dist/**`; regenerate them.
- **Style prompt stays in sync.** `apps/docs/src/content/start/style-prompt.ts` holds the copyable
  full and compact prompts; facts come from the token manifest and navigation through
  `apps/docs/src/stylePromptFacts.ts`. When you rename token paths, add/remove component exports,
  change docs paths or rename root check commands, run `pnpm check:style-prompt` and update the prompt
  prose (and its matching en / zh-CN rules) before committing. The gate rejects unknown `--vis-*`
  variables, missing paths/exports/commands, missing required sections, length budget violations and
  CJK in the English prompt. The authoritative rules remain the token source, Contracts page and
  component docs — never duplicate a second full spec into the prompt.
- `SITE_URL` (for example `https://docs.example.com`) feeds canonical/hreflang/sitemap absolute URLs;
  local builds default to `http://localhost:4173`. See `docs/seo.md` for production setup.

## Changelog & releases

`pnpm changeset` records changes; `pnpm changeset version` applies them. Releases are not automated
yet and nothing is published from this repository by default.

## License

The license is not decided yet — see `LICENSE`. Do not assume an open-source license until the
project owner replaces that placeholder.

## Multi-platform contribution notes (v0.6)

- **Architecture authority:** [`docs/architecture.md`](docs/architecture.md) §9 and [`docs/internal/blueprint-platforms.md`](docs/internal/blueprint-platforms.md). One token source, two renderers, three carriers: Web/desktop share `@visible-ui/react` + `@visible-ui/charts/web`; mobile uses `@visible-ui/native` + `@visible-ui/charts/native` (Skia v3 optional peer, static primitives stay dependency-light).
- **Tokens:** chart tokens live under `color.semantic.<mode>.chart.*` in `visible.tokens.json`; update `check-contrast.mjs` when adding any series/axis/text role. Never hard-code colors inside charts or native components.
- **Charts:** geometry/scales/downsampling/Scene belong in `packages/charts/src/core`; renderers only translate the Scene. Web renderer auto-uses SVG under 600 primitives and Canvas above; run `pnpm --filter @visible-ui/charts bench` when touching core/scene/thresholds and update the baseline/report only with measured justification. Native marks are evaluated outside the Skia Canvas (`ChartPlot` inspects mark declarations) because Skia's reconciler has its own root; `CustomMark` returns platform-neutral Scene primitives.
- **Native:** static components must not import Skia/Reanimated/Gesture Handler; keep `@visible-ui/native` root pure data (theme provider/hook live at `/theme`); every new component needs a `package.json` export, subpath build output, accessibility/touch tests in `packages/native/test`, and a mobile doc entry in `apps/docs/src/mobile/content.ts` + `MOBILE_DOC_SLUGS`.
- **Docs platform switch:** lives in the site header (`PlatformSwitch`, `?platform=mobile`) and swaps only the content pane; never add a Mobile sidebar group; new supported pages must be added to `MOBILE_DOC_SLUGS`, `src/mobile/content.ts`, and axe coverage. Run `pnpm --filter @visible-ui/docs build && pnpm docs:generate` after docs changes.
- **Fixtures:** `apps/native-smoke` and `apps/desktop-smoke` are standalone (excluded from the root pnpm workspace). Do not add production app logic there; record evidence/limitations honestly (`apps/desktop-smoke/smoke-result.json`, Blueprint verification record).
