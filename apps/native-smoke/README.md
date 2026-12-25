# VisibleUI Native Smoke Fixture

Minimal Expo + React Native gallery used to validate `@visible-ui/native` and
`@visible-ui/charts/native` (Skia v3). It is a component verification fixture,
not a product app.

## Requirements

- Node 24+, pnpm 11+
- Expo SDK 58 / React Native 0.88 / React 19 (New Architecture)
- iOS 15.1+ or Android minSdk 26 with Vulkan 1.1
- `react-native-skia@^3` (Graphite). **Expo Go does not ship Skia v3** — use a
  Development Build. Android builds also need the NDK.

## Run

```bash
# build workspace packages first (from the repository root)
pnpm --filter @visible-ui/tokens build
pnpm --filter @visible-ui/native build
pnpm --filter @visible-ui/charts build

cd apps/native-smoke
pnpm install --ignore-workspace   # standalone Expo fixture (excluded from the root workspace)
pnpm exec tsc --noEmit
pnpm test                         # Jest-expo + RNTL + react-native-skia Jest env
pnpm build                        # expo export --platform ios --platform android
```

`metro.config.js` pins resolution to the fixture's pnpm store
(`node_modules/.pnpm/node_modules`) with `disableHierarchicalLookup = true`, and
`babel-preset-expo` is a direct devDependency: without both, the Xcode bundle
phase / `expo export` resolved two copies of `react-native` (two `AppRegistry`
instances) and the app crashed at launch with
`Invariant Violation: "main" has not been registered`.

`jest.config.js` uses `jest-expo` + `@testing-library/react-native` and
`jest.env.js` (which extends `jest-expo`'s native environment to load CanvasKit
and applies `react-native-skia/jestSetup.js`). It maps linked `@visible-ui/*`
ESM dist entries and pins React / React Native / Skia to the fixture so only
one instance is loaded. `pnpm-workspace.yaml` only records the approved
`@parcel/watcher` build script for pnpm 11.

### Physical iOS device

Requires a paired iPhone with Developer Mode enabled and an Apple Development
signing identity/team (the build below used team `7NZP53ZJ4D`; replace it and
the bundle identifier with your own values).

```bash
cd apps/native-smoke
npx expo prebuild --platform ios
(cd ios && pod install)
xcodebuild -workspace ios/VisibleUINativeSmoke.xcworkspace \
  -scheme VisibleUINativeSmoke -configuration Release \
  -destination 'id=<device-udid>' \
  -allowProvisioningUpdates DEVELOPMENT_TEAM=<team-id> CODE_SIGN_STYLE=Automatic build
xcrun devicectl device install app --device <device-udid> \
  "$HOME/Library/Developer/Xcode/DerivedData/VisibleUINativeSmoke-*/Build/Products/Release-iphoneos/VisibleUINativeSmoke.app"
xcrun devicectl device process launch --device <device-udid> dev.visibleui.nativesmoke
```

The generated `ios/` directory is ignored and can be removed after building.
`expo run:ios --device <udid> --configuration Release --no-bundler` is an
equivalent alternative once the Xcode project has a signing team.

## What it covers

- Theme: `NativeThemeProvider` + `useNativeTheme`, Light/Dark from the shared
  DTCG tokens, hairline width and 44pt / 48dp minimum touch targets.
- Batch 1 primitives: Button, IconButton, Badge, Card (+ header/title/description/
  content/footer), Field, TextField, TextArea, Checkbox, Switch.
- Batch 2 overlays: Tabs, Dialog, Sheet (bottom sheet with drag handle), Toast.
- Charts (Skia v3): LineChart, BarChart, DonutChart and the advanced
  Chart/ChartPlot/LineMark composition.

## Verification status (2026-12-25)

- `pnpm exec tsc --noEmit` → passes.
- `pnpm test` (Jest 30.5.2 / jest-expo 58.0.18 / @testing-library/react-native
  14.1.1 / test-renderer 1.3.0 / react-native-skia Jest env + CanvasKit) →
  **2 suites, 3 tests pass**: the gallery renders and triggers Toast from
  Preview; Dialog opens and closes via its close button; LineChart, BarChart and
  DonutChart render as adjustable accessible summaries (accessible labels and
  value text present).
- `pnpm build` (`expo export --platform ios --platform android`) → passes:
  iOS bundle 873 modules / 2.1 MB `.hbc`, Android bundle 871 modules / 2.1 MB
  `.hbc` (Expo 58.1.5, RN 0.88.2, React 19.3.0, react-native-skia 3.15.1,
  babel-preset-expo 58.0.32; `@visible-ui/*` linked from the built workspace
  packages). The earlier 1,725 / 1,721-module bundles came from the duplicate
  React Native resolution fixed above.
- **Real iOS device (iPhone 12 / iPhone13,2, iOS 27.2.1, Xcode 27.2)**: Release
  `xcodebuild` succeeded with 0 errors / 2 warnings, installed via
  `xcrun devicectl device install app`, launched and rendered the gallery.
  Device Hub screen mirroring + synthetic pointer events exercised the app on
  the physical phone:
  - verified: scroll through the full gallery; Tabs switch (Overview → Activity);
    Dialog open + Cancel; Sheet open + drag-handle dismiss; Toast trigger/display;
    touch/drag on Line/Bar/Donut charts moves the crosshair and shows tooltips;
    system Light → Dark appearance updates the app live; Skia v3 charts render
    via Canvas on device; status bar switches content style.
  - captured in `evidence/`:
    `ios-gallery-light.png`, `ios-gallery-dark.png` (top gallery),
    `ios-charts-light.png` (bar / donut / advanced Chart composition),
    `ios-charts-dark.png` (line + stacked bar, dark),
    `ios-chart-tooltips-dark.png`, `ios-charts-tooltips-dark.png` (crosshair /
    tooltips after touch on device),
    `ios-dialog-light.png`, `ios-sheet-light.png`, `ios-toast-light.png`,
    `ios-interactions.mp4` (25.5 s, 808×1600 H.264 screen recording of the
    physical device via Device Hub: scroll, Tabs/Charts, Dialog, Sheet, drag
    dismiss, charts).
- **Not verified**: VoiceOver/TalkBack spoken interaction and real screen-reader
  gestures; AppState background/offscreen stop-drawing behaviour; reduced-motion
  handling on device; Android physical device; native per-frame FPS / JS-UI
  thread profiling and Animation Hitches (App Launch lifecycle 145.37 ms and
  1 s Activity Monitor CPU/memory/thread samples were recorded in
  `docs/internal/research/charts-perf/device-ios.md`). The fixture is excluded from root
  `pnpm check`; see `docs/internal/blueprint-platforms.md` §9.3.
