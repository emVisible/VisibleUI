# Changelog

VisibleUI follows semantic versioning. For the full engineering changelog (historical increments, verification counts, task logs), see [docs/internal/CHANGELOG-full.md](docs/internal/CHANGELOG-full.md).

## 0.7.0-beta.1 — in preparation

First public beta. Builds on the v0.6 multi-platform foundation (30 Web components, 14 React Native Preview components, `@visible-ui/charts` for Core / Web / Native, bilingual docs and the desktop WebView guide).

### Added

- **MIT license** and release packaging for `@visible-ui/tokens`, `@visible-ui/icons`, `@visible-ui/react`, `@visible-ui/charts` and `@visible-ui/native` (`0.7.0-beta.1`), with Changesets prerelease flow and `check:pack` release gate.
- **Optional `portalContainer`** on Dialog, Drawer, Menu, Popover, Tooltip, Toast, Select and Combobox: mount portals into an element, ShadowRoot or ref instead of `document.body` ([ADR](docs/adr-portal-container.md)).
- **Theme Contract v1**: `data-density="comfortable|compact"` across controls and tables (DataTable prop wins over ancestor), `data-shape="sharp|soft"` radius opt-in, `--vis-shadow-raised` / `--vis-shadow-overlay` opt-in shadow variables (default flat), brand override example (Ledger) documented at `/foundations/theming` and checked by the contrast gate (Visible 194 + Ledger 194 = 388 pairs).
- **Docs Specimen pilot**: a live, numbered specimen plate at the top of Button, Badge, TextField and Dialog pages (including a real open-state Dialog rendered inside its plate), with collapsed Playground code.
- **Consumer Quick start** rewritten around `pnpm add @visible-ui/tokens @visible-ui/react` → import CSS → render the first component; Chrome/Chromium docs checks now include specimen geometry and light/dark specimen baselines.
- **Chart, Native and Desktop guides** from v0.6 are included in the first public beta: `Web / 移动端` docs switch, platform support matrix, Skia v3 Preview notes, and `@visible-ui/charts` with benchmarks.

### Preview / limitations

- `@visible-ui/native` and `@visible-ui/charts/native` are **Preview** — 14 components + theme/chart scope, not Web parity.
- First npm publication is pending registry authentication; tarballs produced by `pnpm pack` are the fallback for offline verification.
- React 19+ only. Auto-generated `llms.txt` / per-page Markdown mirror the docs.
