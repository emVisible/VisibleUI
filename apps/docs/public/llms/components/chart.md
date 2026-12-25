# Chart

Two chart tiers on one platform-neutral Scene engine — presets for 90% of reporting needs, composable primitives for custom charts, with the same DTCG palette on Web and React Native.

## Live demos

Every demo below is driven by the same core model, scale and scene builders documented in @visible-ui/charts/core. Light / Dark follows the docs theme toggle.

### Line chart · two series

Responsive width, tick-aligned value axis, keyboard crosshair and a screen-reader data table.

```
<LineChart
  data={traffic}
  xKey="month"
  series={[
    { key: "desktop", label: "Desktop" },
    { key: "mobile", label: "Mobile" },
  ]}
  height={260}
  yFormat={(value) => `${value}k`}
  ariaLabel="Monthly sessions"
/>
```

### Stacked bars · formatting

Stacked positives and negatives share one zero baseline; horizontal layout moves categories onto the y axis.

```
<BarChart
  data={traffic}
  xKey="month"
  series={series}
  stacked
  height={260}
  yFormat={(value) => `${value}k`}
/>
```

### Donut · center total

Slice angles and shares come from the radial model; zero-value slices are skipped and small slices keep a hairline gap.

```
<DonutChart
  data={devices}
  labelKey="device"
  valueKey="share"
  width={280}
  height={260}
  centerLabel="Share"
  locale="en-US"
/>
```

### Advanced composition

Chart + ChartPlot + marks share the same scales and Scene builders as the presets. Add a CustomMark to emit platform-neutral Scene primitives.

```
<Chart data={traffic} xKey="month" series={series} includeZero>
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

### Dense data · automatic Canvas renderer

1,200 points exceed the SVG primitive budget, so the same LineChart switches to Canvas 2D (data-renderer="canvas") without changing its API. Web never loads Skia.

## Two tiers, one Scene

Basic presets are thin compositions over the same model, scales, hit testing and Scene contract as the advanced primitives.

### Basic presets

Sparkline, LineChart, AreaChart, BarChart (grouped, stacked, horizontal) and DonutChart. Every preset accepts loading / error / empty slots, legend / tooltip switches, xFormat / yFormat, a renderer override and onPointClick.

### Advanced primitives

Chart or RadialChart provide the model, palette and interaction context; ChartPlot draws marks; CartesianGrid, XAxis, YAxis, LineMark, AreaMark, BarMark, ArcMark, CustomMark, Legend and ChartTooltip compose freely. useChart, useScales and useNearestPoint expose the same context.

## States and slots

Every preset shares the same state model. Loading, error and empty states replace the plot; after data arrives, legend, tooltip and grid can be toggled independently without changing the chart component.

- loading — quiet status line (localized, overridable with loadingLabel); the plot is not mounted yet.
- error — renders role="alert" with your message; pass a retry action in the message or around the chart.
- empty — used when data has no finite values for the declared series; custom copy via the empty prop.
- slots — legend, tooltip, grid, xAxis and yAxis switches; Donut additionally exposes centerLabel, centerValue and showCenter.
- renderer — "auto" picks SVG below 600 Scene primitives and Canvas 2D above; force with "svg" or "canvas".

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| data | readonly Datum[] | — | Rows keyed by xKey and each series key. |
| xKey | string | — | Field used for the category or continuous x axis. |
| series | readonly { key; label?; color? }[] | — | Declared series; colors default to the chart series tokens. |
| height | number | 280 (260 native) | Chart height in CSS px / density-independent pt. |
| stacked / layout | boolean / "vertical" \| "horizontal" | false / "vertical" | Bar/Area stacking and orientation; horizontal puts categories on y. |
| loading / error / empty | boolean / ReactNode / ReactNode | — | Quiet state slots; error renders role=alert and empty uses the localized copy. |
| legend / tooltip / grid | boolean | auto / true / true | Toggle documentation chrome without replacing the chart. |
| xFormat / yFormat | TickFormatter / ValueFormatter | — | Format axis ticks, tooltips, summaries and data tables together. |
| renderer | "auto" \| "svg" \| "canvas" | "auto" | Web only. Auto uses SVG up to the primitive budget and Canvas above it. |
| downsampling | boolean | true | Visual-preserving LTTB sampling for long line/area series. |
| onPointClick | (info: ChartPointInfo) => void | — | Pointer / keyboard activation of the active datum. |
| ariaLabel / description / locale | string | generated / en-US | Accessible name, override description and number/date locale. |

## Accessibility and keyboard

### Accessibility

- Root is a labelled group; the plot is focusable and announces the generated summary or your description.
- Arrow keys move across data points, Home / End jump, Enter / Space activate onPointClick and Escape clears the active point; the live region mirrors the tooltip.
- A visually hidden description plus data table is always rendered for screen readers; values are formatted with the same formatters as the visual chart.
- Charts never rely on color alone: legends and tooltips label every series, and hidden summaries spell out series ranges.

### Keyboard

- **`←` + `→`**: Move the active point (↑ / ↓ also work).
- **`Home` + `End`**: Jump to the first or last datum.
- **`Enter` + `Space`**: Activate onPointClick for the active datum.
- **`Esc`**: Clear the active point and tooltip.

## Performance

- Core builds a deterministic Scene once per data / size / theme change; hover and keyboard overlays are a separate layer, so moving the crosshair never rebuilds the base scene.
- Long line and area series use LTTB downsampling (about two samples per pixel); SVG is used under 600 primitives and Canvas 2D above it with DPR capped at 2.
- Canvas paints the base scene and the interaction overlay on separate canvases; ResizeObserver only triggers a rebuild when width actually changes.
- React Native uses Skia v3 (Graphite) with one Canvas; static marks render as Skia primitives and the same Scene contract feeds CustomMark on both platforms.

## Do / Don't

### Recommended

- Pass semantic series keys and label them; reuse xFormat / yFormat so tooltips, tables and axes agree.
- Choose horizontal bars for long category names and stacked area/bar for composition over time.
- Use the advanced primitives when a product needs a custom mark or mixed marks; return Scene primitives so the chart can move between Web and native.

### Avoid

- Do not hard-code colors inside charts; derive them from color.chart.* tokens so Light / Dark and contrast stay intact.
- Do not use 3D, gradients, shadows or rounded bars — they break the VisibleUI editorial system.
- Do not render thousands of raw SVG nodes: let the renderer budget switch to Canvas or downsample first.

## Mobile (React Native)

The same two-tier chart API as Web, rendered by @visible-ui/charts/native on one Skia v3 Canvas. Basic presets cover routine reporting; advanced primitives compose custom charts from shared Scene builders.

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
