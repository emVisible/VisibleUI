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
pnpm install                 # standalone Expo fixture (excluded from the root workspace)
pnpm start                   # Expo dev server for a Development Build
npx expo run:ios             # or: npx expo run:android
pnpm build                   # expo export --platform ios --platform android
```

The fixture is intentionally excluded from the root pnpm workspace so its
Metro/Expo dependency tree does not affect the library's test and build gates.

## What it covers

- Theme: `NativeThemeProvider` + `useNativeTheme`, Light/Dark from the shared
  DTCG tokens, hairline width and 44pt / 48dp minimum touch targets.
- Batch 1 primitives: Button, IconButton, Badge, Card (+ header/title/description/
  content/footer), Field, TextField, TextArea, Checkbox, Switch.
- Batch 2 overlays: Tabs, Dialog, Sheet (bottom sheet with drag handle), Toast.
- Charts (Skia v3): LineChart, BarChart, DonutChart and the advanced
  Chart/ChartPlot/LineMark composition.

## Verification status

- `pnpm exec tsc --noEmit` → passes.
- `pnpm build` (`expo export --platform ios --platform android`) → passes:
  iOS bundle 1,725 modules / 3.5 MB `.hbc`, Android bundle 1,721 modules / 3.5 MB `.hbc`
  (Expo 58.1.5, RN 0.88.2, React 19.3.0, react-native-skia 3.15.1; `@visible-ui/*`
  linked from the built workspace packages).
- Native iOS simulator build was attempted twice on the booted iPhone 15 Pro
  (Xcode 27.2): prebuild + CocoaPods install succeeded on the second attempt, but
  `xcodebuild` compiling the Release app consumed disk down to ~1.2 GB free
  (system started at 7.7 GB, Pods + DerivedData took ~6.5 GB). It was aborted for
  disk safety and the generated `ios/` + `DerivedData/VisibleUINativeSmoke-*`
  directories were removed (disk restored to ~5.8 GB). No simulator screenshot or
  screen recording has been captured yet; real rendering, VoiceOver and device
  performance remain unverified (see `docs/blueprint-platforms.md` §9.3).
- The library packages are covered by `pnpm --filter @visible-ui/native test` and
  `pnpm --filter @visible-ui/charts test` (jsdom + mocked RN/Skia primitives) and
  their shared Node tests.
