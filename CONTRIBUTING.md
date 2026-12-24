# Contributing to VisibleUI

VisibleUI is a token-first design system (v0.5 AI-readable docs & contracts baseline) with one unified theme (**Visible**, Light / Dark only).
Thanks for helping keep it small, consistent and accessible.

## Setup

Requirements: Node >= 22 (developed on Node 24), pnpm 11.

```bash
pnpm install
pnpm dev          # docs showcase at http://localhost:4173
pnpm build        # tokens → icons → react → native → RSC/consumer fixtures → docs
pnpm test         # unit tests: tokens + icons + react + native
pnpm test:e2e     # builds everything, then runs Playwright against the docs app
```

Playwright uses the locally installed Google Chrome by default (`channel: "chrome"`).
To use Playwright's bundled Chromium instead, run `pnpm exec playwright install chromium` in
`apps/docs` and set `PW_CHANNEL=chromium` when running the e2e tests.

## Repository layout

| Path | Purpose |
| --- | --- |
| `packages/tokens` | DTCG token source (`tokens/visible.tokens.json`), zero-dependency build script, contrast gate, generated CSS / TS / RN theme / manifest |
| `packages/icons` | Curated Lucide icons + `VisibleMark`, decorative by default |
| `packages/react` | 27 React 19 components: Base UI behavior primitives + own CSS using `--vis-*` variables only |
| `packages/native` | React Native theme generated from the same token source (v0.1: theme only) |
| `apps/docs` | Self-built Vite + React docs showcase, Playwright / axe / visual tests |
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
4. **Sharp and flat (Axis × Stoa).** Radius tokens are `0` and there are no shadows — hierarchy comes
   from `bg.canvas` → `bg.surface` → `bg.raised` plus 1px hairlines, inset accent bars or underlines.
   The accent is muted slate-violet; headings use serif 500, sans carries UI/body, mono carries data
   and micro labels. Do not reintroduce rounded corners, soft shadows, gradients or bright accents.
5. **Behavior comes from Base UI.** Focus management, keyboard interaction and ARIA come from
   `@base-ui/react` primitives; VisibleUI owns markup classes, tokens, states and docs. Follow the
   public white-box contract in [docs/architecture.md](docs/architecture.md): exported slots +
   stable `.vis-*` classes, public `data-*` states, no leaking Base UI internals, and `render`
   delegation only where inherited from Base UI. Do not redesign component APIs ad hoc.
6. **Brand assets stay in sync.** The layered-V mark lives in `VisibleMark`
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
  states, Props, accessibility & keyboard, Do / Don't. Register it in `apps/docs/src/nav.ts` and
  `apps/docs/src/App.tsx`; task-level composites belong under `apps/docs/src/pages/patterns/`.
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
pnpm check:contrast                      # 128 pairings across Light and Dark
pnpm check:size                          # package budgets + Button-only tree-shaking + consumer/RSC markers
pnpm --filter @visible-ui/rsc-smoke build # Next App Router fixture
pnpm --filter @visible-ui/react test     # Vitest + Testing Library (jsdom), 118 tests / 22 files
pnpm docs:generate                       # regenerate public/llms.txt + 37 Markdown pages from built docs
pnpm docs:check                          # fail on stale/missing/extra generated docs or dead internal links
pnpm test:e2e                            # Playwright docs tests incl. axe and 47 visual baselines
```

Visual baselines live in `apps/docs/tests/visual.spec.ts-snapshots/` (47 files) and were captured on macOS
with Chrome 159 (1280x860, plus 390x844 mobile). Rendering differs slightly across operating systems;
regenerate baselines on your platform with:

```bash
cd apps/docs && pnpm exec playwright test tests/visual.spec.ts --update-snapshots
```

Review every changed screenshot before committing it.

## Changelog & releases

`pnpm changeset` records changes; `pnpm changeset version` applies them. Releases are not automated
yet and nothing is published from this repository by default.

## License

The license is not decided yet — see `LICENSE`. Do not assume an open-source license until the
project owner replaces that placeholder.
