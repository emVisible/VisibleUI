# VisibleUI Desktop Smoke Fixture

Minimal Electron app that proves `@visible-ui/react` and
`@visible-ui/charts/web` run unchanged inside a desktop WebView shell
(Chromium). It is a verification fixture, not a product app.

## Layout

- `electron/main.mjs` — secure `BrowserWindow` (`contextIsolation: true`,
  `sandbox: true`, `nodeIntegration: false`), hosts `dist/index.html` and
  implements the automated smoke assertions + screenshot capture.
- `electron/preload.cjs` — minimal sandboxed preload, exposes only the platform
  name via `contextBridge` (no Node APIs).
- `renderer/` — React 19 entry that imports the built workspace packages
  (`packages/react/dist`, `packages/charts/dist/web.js`, token CSS) through
  Vite, plus `App.jsx` showing Button, Card, TextField, Badge, LineChart and
  BarChart with a Light/Dark toggle.
- `smoke-result.json` + `screenshots/desktop-smoke.png` — recorded evidence
  from the macOS run (macOS arm64, Electron/Chromium).

## Run

```bash
# from the repository root: build the workspace packages first
pnpm build:tokens
pnpm --filter @visible-ui/react build
pnpm --filter @visible-ui/charts build

cd apps/desktop-smoke
pnpm install --ignore-workspace    # standalone fixture; excluded from the root workspace
pnpm build:renderer               # bundle renderer from built workspace dist
pnpm smoke                         # runs Electron sandboxed + writes smoke-result.json + screenshot
pnpm start                         # interactive window
```

`ELECTRON_BIN=/path/to/Electron node scripts/smoke.mjs` reuses an existing
Electron binary when the package postinstall download is unavailable.

`pnpm build:renderer` bundles the renderer with Vite; `pnpm smoke` requires
`dist/index.html` to exist.

## Verification status

- Verified locally on macOS with Electron 45.0.0 (Chromium) via `ELECTRON_BIN`
  (the 45.8.2 binary postinstall download was unavailable/slow): 3 buttons,
  Card, 2 charts (`data-renderer="svg"`), preload exposes no Node access, zero
  console errors, screenshot captured in `screenshots/desktop-smoke.png` and
  checks in `smoke-result.json`.
- Windows and Linux Electron are **not verified** here; run the same fixture
  on those hosts before claiming support. Tauri 2 is deferred until each system
  WebView (WKWebView / WebView2 / WebKitGTK) is validated separately.
