# Chart

The same two-tier chart API as Web, rendered by @visible-ui/charts/native on one Skia v3 Canvas. Basic presets cover routine reporting; advanced primitives compose custom charts from shared Scene builders.

Preview · React Native scope: 14 components + theme, not Web parity; Android device and screen-reader verification pending.

PLATE 15ChartREACT NATIVE · PREVIEW

Live line chart with two series.#chart

## Requirements and install

- react-native-skia@^3 (Graphite; package renamed from @shopify/react-native-skia v2).
- React Native ≥ 0.79 with the New Architecture, React ≥ 19; iOS 15.1+; Android minSdk 26 + Vulkan 1.1.
- Development Build required (Expo Go does not ship Skia v3); Jest uses react-native-skia/jestEnv.js + jestSetup.js.

**terminal**

```
pnpm add @visible-ui/charts react-native-skia@^3
```

## Basic chart

Import a preset from @visible-ui/charts/native. The chart fills its container width via onLayout and follows useColorScheme unless mode is passed.

**Traffic.tsx**

```
import { LineChart } from "@visible-ui/charts/native";

const traffic = [
  { month: "Jan", desktop: 120, mobile: 64 },
  { month: "Feb", desktop: 148, mobile: 82 },
];

<LineChart
  data={traffic}
  xKey="month"
  series={[
    { key: "desktop", label: "Desktop" },
    { key: "mobile", label: "Mobile" },
  ]}
  height={240}
  yFormat={(value) => `${value}k`}
  onPointClick={({ datum }) => console.log(datum)}
/>
```

## Advanced composition

Chart and ChartPlot evaluate mark declarations outside the Skia Canvas and translate one shared Scene into Skia elements; CustomMark can return Scene primitives for both platforms.

**Composed.tsx**

```
import {
  Chart, ChartPlot, CartesianGrid, XAxis, YAxis,
  LineMark, AreaMark, Legend, ChartTooltip,
} from "@visible-ui/charts/native";

<Chart data={traffic} xKey="month" series={series} includeZero height={240}>
  <ChartPlot>
    <CartesianGrid />
    <XAxis />
    <YAxis />
    <AreaMark seriesKey="desktop" />
    <LineMark seriesKey="mobile" />
  </ChartPlot>
  <Legend />
  <ChartTooltip />
</Chart>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| data / xKey / series | readonly Datum[] / string / SeriesSpec[] | — | Same model as Web: rows, category or continuous x key and declared series. |
| width / height | number | measured / 260 | Width is measured with onLayout unless passed explicitly; height defaults to 260 (240 for radial). |
| stacked / layout / includeZero | boolean / "vertical" \| "horizontal" / boolean | — | Bar and area stacking, bar orientation and optional zero baseline. |
| mode | "light" \| "dark" | useColorScheme() | Overrides the system appearance; palette comes from the generated native theme. |
| xFormat / yFormat / locale | TickFormatter / ValueFormatter / string | — | Formats axes, tooltips and accessibility announcements together. |
| legend / tooltip / grid / axes | boolean | true | Toggle individual chrome without replacing components (Chart primitives replace these with marks/components). |
| loading / error / empty | boolean / ReactNode / ReactNode | — | Native state views; error carries accessibilityRole="alert". |
| onPointClick | (info: ChartPointInfo) => void | — | Invoked on tap release or accessibility activate action. |

## Touch, keyboard alternatives and accessibility

- The plot is an adjustable accessibility element; VoiceOver / TalkBack increment and decrement actions move between data points, activate calls onPointClick, and accessibilityValue announces the active point.
- Drag or tap on the plot selects the nearest datum; static marks stay memoized while the overlay (crosshair / active dots / arc outline) updates.
- Charts never rely on color alone: legends, tooltip rows and generated summaries include series labels; native has no hidden DOM table, so the summary lives in accessibilityLabel / accessibilityHint / accessibilityValue.
- No chart animation runs by default, so reduce-motion needs no special branch; overlays switch instantly.

## Performance notes

Core builds the same deterministic Scene as Web; native renders it with Skia v3 Graphite on one Canvas. Long line/area series are LTTB-downsampled before translation.

Benchmarks in packages/charts/bench cover core scaling / Scene build / downsampling and Web renderer choices. Native first-paint and device frame timings require a Development Build on a simulator or device and are recorded separately — see the verification status below.

## Verification status

Tokens, API, accessibility attributes, touch targets and state transitions are covered by unit tests and the apps/native-smoke gallery. iOS device rendering, component screenshots, a screen recording, App Launch lifecycle timing and 1 s CPU/memory samples were captured on a physical iPhone 12 (iOS 27.2.1) and are stored in apps/native-smoke/evidence and docs/internal/research/charts-perf/device-ios.md; Android device rendering, VoiceOver/TalkBack spoken interaction, native per-frame profiling and screen-reader recordings remain unverified in the verification record.

## Mobile (React Native)

The same two-tier chart API as Web, rendered by @visible-ui/charts/native on one Skia v3 Canvas. Basic presets cover routine reporting; advanced primitives compose custom charts from shared Scene builders.

Preview · React Native scope: 14 components + theme, not Web parity; Android device and screen-reader verification pending.

PLATE 15ChartREACT NATIVE · PREVIEW

Live line chart with two series.#chart

## Requirements and install

- react-native-skia@^3 (Graphite; package renamed from @shopify/react-native-skia v2).
- React Native ≥ 0.79 with the New Architecture, React ≥ 19; iOS 15.1+; Android minSdk 26 + Vulkan 1.1.
- Development Build required (Expo Go does not ship Skia v3); Jest uses react-native-skia/jestEnv.js + jestSetup.js.

**terminal**

```
pnpm add @visible-ui/charts react-native-skia@^3
```

## Basic chart

Import a preset from @visible-ui/charts/native. The chart fills its container width via onLayout and follows useColorScheme unless mode is passed.

**Traffic.tsx**

```
import { LineChart } from "@visible-ui/charts/native";

const traffic = [
  { month: "Jan", desktop: 120, mobile: 64 },
  { month: "Feb", desktop: 148, mobile: 82 },
];

<LineChart
  data={traffic}
  xKey="month"
  series={[
    { key: "desktop", label: "Desktop" },
    { key: "mobile", label: "Mobile" },
  ]}
  height={240}
  yFormat={(value) => `${value}k`}
  onPointClick={({ datum }) => console.log(datum)}
/>
```

## Advanced composition

Chart and ChartPlot evaluate mark declarations outside the Skia Canvas and translate one shared Scene into Skia elements; CustomMark can return Scene primitives for both platforms.

**Composed.tsx**

```
import {
  Chart, ChartPlot, CartesianGrid, XAxis, YAxis,
  LineMark, AreaMark, Legend, ChartTooltip,
} from "@visible-ui/charts/native";

<Chart data={traffic} xKey="month" series={series} includeZero height={240}>
  <ChartPlot>
    <CartesianGrid />
    <XAxis />
    <YAxis />
    <AreaMark seriesKey="desktop" />
    <LineMark seriesKey="mobile" />
  </ChartPlot>
  <Legend />
  <ChartTooltip />
</Chart>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| data / xKey / series | readonly Datum[] / string / SeriesSpec[] | — | Same model as Web: rows, category or continuous x key and declared series. |
| width / height | number | measured / 260 | Width is measured with onLayout unless passed explicitly; height defaults to 260 (240 for radial). |
| stacked / layout / includeZero | boolean / "vertical" \| "horizontal" / boolean | — | Bar and area stacking, bar orientation and optional zero baseline. |
| mode | "light" \| "dark" | useColorScheme() | Overrides the system appearance; palette comes from the generated native theme. |
| xFormat / yFormat / locale | TickFormatter / ValueFormatter / string | — | Formats axes, tooltips and accessibility announcements together. |
| legend / tooltip / grid / axes | boolean | true | Toggle individual chrome without replacing components (Chart primitives replace these with marks/components). |
| loading / error / empty | boolean / ReactNode / ReactNode | — | Native state views; error carries accessibilityRole="alert". |
| onPointClick | (info: ChartPointInfo) => void | — | Invoked on tap release or accessibility activate action. |

## Touch, keyboard alternatives and accessibility

- The plot is an adjustable accessibility element; VoiceOver / TalkBack increment and decrement actions move between data points, activate calls onPointClick, and accessibilityValue announces the active point.
- Drag or tap on the plot selects the nearest datum; static marks stay memoized while the overlay (crosshair / active dots / arc outline) updates.
- Charts never rely on color alone: legends, tooltip rows and generated summaries include series labels; native has no hidden DOM table, so the summary lives in accessibilityLabel / accessibilityHint / accessibilityValue.
- No chart animation runs by default, so reduce-motion needs no special branch; overlays switch instantly.

## Performance notes

Core builds the same deterministic Scene as Web; native renders it with Skia v3 Graphite on one Canvas. Long line/area series are LTTB-downsampled before translation.

Benchmarks in packages/charts/bench cover core scaling / Scene build / downsampling and Web renderer choices. Native first-paint and device frame timings require a Development Build on a simulator or device and are recorded separately — see the verification status below.

## Verification status

Tokens, API, accessibility attributes, touch targets and state transitions are covered by unit tests and the apps/native-smoke gallery. iOS device rendering, component screenshots, a screen recording, App Launch lifecycle timing and 1 s CPU/memory samples were captured on a physical iPhone 12 (iOS 27.2.1) and are stored in apps/native-smoke/evidence and docs/internal/research/charts-perf/device-ios.md; Android device rendering, VoiceOver/TalkBack spoken interaction, native per-frame profiling and screen-reader recordings remain unverified in the verification record.
---

[Back to docs index](/llms.txt)
