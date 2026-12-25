# Changelog

VisibleUI follows semantic versioning. For the full engineering changelog (historical increments, verification counts, task logs), see [docs/internal/CHANGELOG-full.md](docs/internal/CHANGELOG-full.md).

## 0.7.0-beta.1 — in preparation

First public beta. Builds on the v0.6 multi-platform foundation (30 Web components, 14 React Native Preview components, `@visible-ui/charts` for Core / Web / Native, bilingual docs and the desktop WebView guide).

### Added

- **MIT license** and release packaging for `@visible-ui/tokens`, `@visible-ui/icons`, `@visible-ui/react`, `@visible-ui/charts` and `@visible-ui/native` (`0.7.0-beta.1`), with Changesets prerelease flow and `check:pack` release gate.
- **Optional `portalContainer`** on Dialog, Drawer, Menu, Popover, Tooltip, Toast, Select and Combobox: mount portals into an element, ShadowRoot or ref instead of `document.body` ([ADR](docs/adr-portal-container.md)).
- **Docs Specimen completion round**: 7 of 8 overlay/popup specimens now render their real open surface inside the plate (Dialog, Drawer, Menu, Popover, Tooltip, Toast, Select; Combobox stays closed because Base UI modal Combobox hides the rest of the page from assistive tech when open). The component index became a 38-card live contact sheet with inert, aria-hidden live previews rendered after mount. Added `tests/specimens-all.spec.ts`: 38-page geometry, 7 open overlays, 38-card index checks, 38 pages × Light/Dark axe (0 critical/serious), index axe, and 76 new plate visual baselines; `@visible-ui/react` Select gained optional controlled `open/defaultOpen/onOpenChange` props. LLM generator now skips index previews; llms regenerated (100 pages, 308 links). Still open: 5-person blind review (needs real people), M6 external consumers/manual a11y and M7 final gate.
- **Docs Specimen rollout (partial)**: every one of the 38 component pages now opens with a `SpecimenPlate` (4 pilot + 7 P0 hand-composed; 27 pages use shared `CatalogSpecimen` + bilingual captions) and all Playground code blocks default to collapsed with an accessible toggle; English demo headings become “Playground”. LLMs regenerated (100 pages) with specimen captions. Still pending: open-state specimens for the remaining 7 overlays, the live contact-sheet component index, full 38-page geometry/axe gates and the 5-person blind review.
- **DataTable boundary & task recipes**: documented the DataTable boundary in `docs/adr-datatable-boundary.md` (light task-level table in core; heavy grid — sorting, column visibility, pinned columns, etc. — delegated to `@tanstack/react-table`). The docs Patterns page now adds four live tabs: sign-in & workspace security, Table CRUD (DataTable + Dialog + Toast), Theme switch (brand/density/shape/shadow) and TanStack grid (sorting, column visibility, pinned column using VisibleUI `Table` primitives; `@tanstack/react-table` is a docs-only devDependency).
- **P0 business components**: added `RadioGroup` (+ `RadioGroupItem`, optional `RadioCard`), `Slider` (single/range), `Progress`, `Avatar`, `EmptyState`, `Breadcrumb` and `Pagination` with subpath exports, token-only styles, localized ARIA copy in `VisibleUIProvider` (en-US / zh-CN), unit tests and bilingual docs pages; `DataTable` now reuses `Pagination` for its footer. Docs grows to 50 routes / 100 pages / 100 llms pages with 38 component pages (31 existing + 7 P0); style prompt facts updated to 37 React components; React package budgets updated after measuring (JS ≤110 kB / 25.5 kB gzip, CSS ≤90 kB / 11.5 kB gzip).
- **Theme Contract v1**: `data-density="comfortable|compact"` across controls and tables (DataTable prop wins over ancestor), `data-shape="sharp|soft"` radius opt-in, `--vis-shadow-raised` / `--vis-shadow-overlay` opt-in shadow variables (default flat), brand override example (Ledger) documented at `/foundations/theming` and checked by the contrast gate (Visible 194 + Ledger 194 = 388 pairs).
- **Docs Specimen pilot**: a live, numbered specimen plate at the top of Button, Badge, TextField and Dialog pages (including a real open-state Dialog rendered inside its plate), with collapsed Playground code.
- **Consumer Quick start** rewritten around `pnpm add @visible-ui/tokens @visible-ui/react` → import CSS → render the first component; Chrome/Chromium docs checks now include specimen geometry and light/dark specimen baselines.
- **Chart, Native and Desktop guides** from v0.6 are included in the first public beta: `Web / 移动端` docs switch, platform support matrix, Skia v3 Preview notes, and `@visible-ui/charts` with benchmarks.

### Preview / limitations

- `@visible-ui/native` and `@visible-ui/charts/native` are **Preview** — 14 components + theme/chart scope, not Web parity.
- First npm publication is pending registry authentication; tarballs produced by `pnpm pack` are the fallback for offline verification.
- React 19+ only. Auto-generated `llms.txt` / per-page Markdown mirror the docs.
