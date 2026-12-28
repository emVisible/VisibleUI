# Chart 图表

与 Web 相同的两级图表 API，由 @visible-ui/charts/native 画在单张 Skia v3 画布上：基础预设覆盖常规报表，高级原语用共享 Scene 构建器组合自定义图表。

Preview · React Native 范围：14 个组件 + 主题，不与 Web 对齐；Android 真机与读屏验证待补。

PLATE 15Chart 图表REACT NATIVE · PREVIEW

两条系列的实时折线图。#chart

## 要求与安装

- react-native-skia@^3（Graphite；包名已从 @shopify/react-native-skia v2 迁移）。
- React Native ≥ 0.79 且启用新架构、React ≥ 19；iOS 15.1+；Android minSdk 26 + Vulkan 1.1。
- 需要 Development Build（Expo Go 不包含 Skia v3）；Jest 需配置 react-native-skia/jestEnv.js 与 jestSetup.js。

**终端**

```
pnpm add @visible-ui/charts react-native-skia@^3
```

## 基础图表

从 @visible-ui/charts/native 导入预设；组件通过 onLayout 撑满容器宽度，默认跟随 useColorScheme，也可显式传 mode。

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

## 高级组合

Chart / ChartPlot 在 Skia Canvas 之外求值标记声明，把同一份 Scene 翻译成 Skia 图元；CustomMark 返回 Scene 原语即可两端复用。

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

| Prop | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| data / xKey / series | readonly Datum[] / string / SeriesSpec[] | — | 模型与 Web 相同：数据行、分类或连续 x 字段以及声明的序列。 |
| width / height | number | 实测 / 260 | 不传 width 时用 onLayout 实测；高度默认 260（径向 240）。 |
| stacked / layout / includeZero | boolean / "vertical" \| "horizontal" / boolean | — | 柱状与面积堆叠、柱状方向以及是否包含零基线。 |
| mode | "light" \| "dark" | useColorScheme() | 覆盖系统外观；色板来自同源生成的 native 主题。 |
| xFormat / yFormat / locale | TickFormatter / ValueFormatter / string | — | 同时格式化坐标轴、提示与无障碍播报。 |
| legend / tooltip / grid / axes | boolean | true | 预设可单独开关；高级组合改用对应的 Legend / ChartTooltip / 网格与坐标轴组件。 |
| loading / error / empty | boolean / ReactNode / ReactNode | — | 原生状态视图；错误态带 accessibilityRole="alert"。 |
| onPointClick | (info: ChartPointInfo) => void | — | 松手点按或无障碍激活动作时调用。 |

## 触控、替代键盘与无障碍

- 绘图区是 adjustable 无障碍元素；VoiceOver / TalkBack 的增高 / 降低动作移动数据点，activate 触发 onPointClick，accessibilityValue 朗读当前点。
- 在绘图区点按或拖动会选中最近的数据点；交互时静态图形保持缓存，只更新覆盖层（十字线 / 当前点 / 当前扇区描边）。
- 图表不只靠颜色传达信息：图例、提示与摘要都包含序列名；原生端没有隐藏 DOM 表格，摘要放在 accessibilityLabel / accessibilityHint / accessibilityValue 中。
- 图表默认不播放动画，因此减弱动效无需额外分支，覆盖层即时切换。

## 性能说明

Core 与 Web 构建同一份确定性 Scene，原生端用 Skia v3 Graphite 在单张 Canvas 上渲染；长折线 / 面积序列在翻译前先做 LTTB 降采样。

packages/charts/bench 覆盖 Core 的比例尺 / Scene 构建 / 降采样与 Web 渲染器选择；原生首绘与真机帧耗时需要 Development Build 在模拟器或真机上实测并单独记录——见下方验证状态。

## 验证状态

令牌、API、无障碍属性、触控目标与状态切换由单元测试和 apps/native-smoke 画廊覆盖。iOS 真机（iPhone 12，iOS 27.2.1）渲染、组件截图、录屏、App Launch 生命周期与 1s CPU/内存采样已采集于 apps/native-smoke/evidence 与 docs/internal/research/charts-perf/device-ios.md；Android 真机渲染、VoiceOver/TalkBack 读屏交互、原生逐帧性能剖析与读屏录屏仍标注为未验证。

## 移动端（React Native）

与 Web 相同的两级图表 API，由 @visible-ui/charts/native 画在单张 Skia v3 画布上：基础预设覆盖常规报表，高级原语用共享 Scene 构建器组合自定义图表。

Preview · React Native 范围：14 个组件 + 主题，不与 Web 对齐；Android 真机与读屏验证待补。

PLATE 15Chart 图表REACT NATIVE · PREVIEW

两条系列的实时折线图。#chart

## 要求与安装

- react-native-skia@^3（Graphite；包名已从 @shopify/react-native-skia v2 迁移）。
- React Native ≥ 0.79 且启用新架构、React ≥ 19；iOS 15.1+；Android minSdk 26 + Vulkan 1.1。
- 需要 Development Build（Expo Go 不包含 Skia v3）；Jest 需配置 react-native-skia/jestEnv.js 与 jestSetup.js。

**终端**

```
pnpm add @visible-ui/charts react-native-skia@^3
```

## 基础图表

从 @visible-ui/charts/native 导入预设；组件通过 onLayout 撑满容器宽度，默认跟随 useColorScheme，也可显式传 mode。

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

## 高级组合

Chart / ChartPlot 在 Skia Canvas 之外求值标记声明，把同一份 Scene 翻译成 Skia 图元；CustomMark 返回 Scene 原语即可两端复用。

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

| Prop | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| data / xKey / series | readonly Datum[] / string / SeriesSpec[] | — | 模型与 Web 相同：数据行、分类或连续 x 字段以及声明的序列。 |
| width / height | number | 实测 / 260 | 不传 width 时用 onLayout 实测；高度默认 260（径向 240）。 |
| stacked / layout / includeZero | boolean / "vertical" \| "horizontal" / boolean | — | 柱状与面积堆叠、柱状方向以及是否包含零基线。 |
| mode | "light" \| "dark" | useColorScheme() | 覆盖系统外观；色板来自同源生成的 native 主题。 |
| xFormat / yFormat / locale | TickFormatter / ValueFormatter / string | — | 同时格式化坐标轴、提示与无障碍播报。 |
| legend / tooltip / grid / axes | boolean | true | 预设可单独开关；高级组合改用对应的 Legend / ChartTooltip / 网格与坐标轴组件。 |
| loading / error / empty | boolean / ReactNode / ReactNode | — | 原生状态视图；错误态带 accessibilityRole="alert"。 |
| onPointClick | (info: ChartPointInfo) => void | — | 松手点按或无障碍激活动作时调用。 |

## 触控、替代键盘与无障碍

- 绘图区是 adjustable 无障碍元素；VoiceOver / TalkBack 的增高 / 降低动作移动数据点，activate 触发 onPointClick，accessibilityValue 朗读当前点。
- 在绘图区点按或拖动会选中最近的数据点；交互时静态图形保持缓存，只更新覆盖层（十字线 / 当前点 / 当前扇区描边）。
- 图表不只靠颜色传达信息：图例、提示与摘要都包含序列名；原生端没有隐藏 DOM 表格，摘要放在 accessibilityLabel / accessibilityHint / accessibilityValue 中。
- 图表默认不播放动画，因此减弱动效无需额外分支，覆盖层即时切换。

## 性能说明

Core 与 Web 构建同一份确定性 Scene，原生端用 Skia v3 Graphite 在单张 Canvas 上渲染；长折线 / 面积序列在翻译前先做 LTTB 降采样。

packages/charts/bench 覆盖 Core 的比例尺 / Scene 构建 / 降采样与 Web 渲染器选择；原生首绘与真机帧耗时需要 Development Build 在模拟器或真机上实测并单独记录——见下方验证状态。

## 验证状态

令牌、API、无障碍属性、触控目标与状态切换由单元测试和 apps/native-smoke 画廊覆盖。iOS 真机（iPhone 12，iOS 27.2.1）渲染、组件截图、录屏、App Launch 生命周期与 1s CPU/内存采样已采集于 apps/native-smoke/evidence 与 docs/internal/research/charts-perf/device-ios.md；Android 真机渲染、VoiceOver/TalkBack 读屏交互、原生逐帧性能剖析与读屏录屏仍标注为未验证。
---

[返回文档索引](/zh/llms.txt)
