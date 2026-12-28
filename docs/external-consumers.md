# External consumer report — VisibleUI `0.7.0-beta.1`

Date: 2026-12-25 · Packages: `@visible-ui/react`, `@visible-ui/tokens`, `@visible-ui/icons`, `@visible-ui/charts` at `0.7.0-beta.1` (packed from the repository; owner deferred npm publication for this closeout, so tarballs are the verified install path).

Two independent git repositories were created **outside** this monorepo (no workspace links, no `apps/*-smoke` reuse) and consumed the packed tarballs through npm overrides:

| Consumer | Path | Stack | Command | Result |
| --- | --- | --- | --- | --- |
| Vite SPA | `~/Self/visible-ui-consumers/vite-ledger` (git `b7e4ee4`) | Vite 8, React 19.3, TypeScript 7 | `npm install && npm run build` | PASS — CSS 92.65 kB raw / 12.80 kB gzip · JS 455.78 kB raw / 148.87 kB gzip |
| Next App Router | `~/Self/visible-ui-consumers/next-ledger` (git `77cf4b9`) | Next 16.5.3, React 19.3, TypeScript 5.9 | `npm install && npm run build` | PASS — static `/` prerendered, Server Component importing `@visible-ui/react/badge` + client island `SettingsForm` |

Scenarios covered: Vite consumer renders Card + Field/FieldControl/FieldDescription + TextField + Switch + Button with ToastProvider (form submit toast) + DataTable (search/sort/paging) + LineChart (`@visible-ui/charts/web`, `/styles.css`); Next consumer renders a Server Component page with `Badge` and a `"use client"` island using `Field`, `FieldControl`, `FieldDescription`, `FieldLabel`, `Card` and `Button`.

## Findings

1. **Non-blocking friction (TypeScript 7 / strict side-effect CSS imports)**: importing `@visible-ui/tokens/css`, `@visible-ui/react/styles.css` and `@visible-ui/charts/styles.css` requires ambient CSS module declarations in the consumer (`declare module "@visible-ui/react/styles.css";`). Both repos include a small `*.d.ts`. Recommendation: ship or document a `styles.d.ts` / add type declarations for CSS exports (tracked under v0.7/v0.8 docs polish).
2. **npm publication deferred**: both consumers install from tarballs + npm `overrides`. When registry publication is resumed (`npm login`, publish `0.7.0-beta.1`), re-run `npm install @visible-ui/react@0.7.0-beta.1 @visible-ui/tokens@0.7.0-beta.1` without overrides; this report must then be re-verified against the registry.
3. **No blocking package bugs found**: exports, types, CSS variables, charts `/web` and subpaths resolved in both clean repos. Next 16 + React 19 accepted the `"use client"` subpath boundaries.
4. **Bundle note**: Vite bundle includes React DOM + charts + all imported components (~149 kB gzip); a later slice can measure subpath-only imports in these repos.

## Unresolved / not verified

- npm registry install from published packages (blocked by `npm login`).
- Real Windows/Linux hosts, Safari/Firefox manual interaction and screen-reader passes are not covered by these repos.
- Next consumer uses a subset (no charts) in this round; Vite covers the full scenario.
