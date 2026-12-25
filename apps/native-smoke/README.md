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

The library packages are covered by `pnpm --filter @visible-ui/native test` and
`pnpm --filter @visible-ui/charts test` (jsdom + mocked RN/Skia primitives).
Running this fixture on an iOS simulator / Android emulator and capturing
device screenshots or recordings has not been executed in this environment;
the Blueprint verification record lists that as an open evidence item.
