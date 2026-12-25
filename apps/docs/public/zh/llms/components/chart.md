# Chart

两级图表建立在一套平台无关的 Scene 引擎上：预设覆盖 90% 常规报表需求，可组合原语用于自定义图表，Web 与 React Native 共用同一套 DTCG 色板。

## 实时示例

下面的示例全部由 @visible-ui/charts/core 的同一套数据模型、比例尺与 Scene 构建器驱动；Light / Dark 跟随文档站主题切换。

### 折线图 · 双序列

宽度自适应，数值轴对齐刻度；支持键盘十字线、读屏数据表与悬停提示。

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

### 堆叠柱状图 · 格式化

正负堆叠共用一条零基线；横向布局会把分类移到纵轴。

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

### 环形图 · 中心合计

扇区角度与占比来自径向模型；零值扇区自动跳过，小扇区保留发丝间隙。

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

### 高级组合

Chart + ChartPlot + 标记与预设共用同一套比例尺和 Scene 构建器；可以用 CustomMark 返回平台无关的 Scene 原语。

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

### 密集数据 · 自动切换 Canvas 渲染

1,200 个数据点超过 SVG 图元预算，同一个 LineChart 会自动切到 Canvas 2D（data-renderer="canvas"），API 不变；Web 端始终不加载 Skia。

## 两级 API，一个 Scene

基础预设只是对同一套模型、比例尺、命中测试与 Scene 契约的薄组合；高级原语直接暴露这些能力。

### 基础预设

Sparkline、LineChart、AreaChart、BarChart（分组、堆叠、横向）与 DonutChart；每个预设都支持 loading / error / empty 插槽、legend / tooltip 开关、xFormat / yFormat、renderer 覆盖与 onPointClick。

### 高级原语

Chart 或 RadialChart 提供模型、色板与交互上下文；ChartPlot 负责绘图层；CartesianGrid、XAxis、YAxis、LineMark、AreaMark、BarMark、ArcMark、CustomMark、Legend、ChartTooltip 可自由组合；useChart、useScales、useNearestPoint 暴露同一上下文。

## 状态与槽位

所有预设共用同一套状态模型：加载、错误与空状态会替换绘图区；数据到达后，图例、提示与网格可独立开关，不需要替换图表组件。

- loading —— 安静的加载提示（本地化，可用 loadingLabel 覆盖），此时不挂载绘图区。
- error —— 以 role="alert" 呈现错误信息；可在文案或图表外层提供重试操作。
- empty —— 数据对已声明序列没有有限值时显示；可用 empty 传入自定义内容。
- slots —— legend、tooltip、grid、xAxis、yAxis 开关；Donut 另提供 centerLabel、centerValue 与 showCenter。
- renderer —— "auto" 在 600 个 Scene 图元以内选 SVG，超出后选 Canvas 2D；可用 "svg" 或 "canvas" 强制指定。

## Props

| Prop | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| data | readonly Datum[] | — | 数据行数组，字段名由 xKey 与各序列 key 指定。 |
| xKey | string | — | 分类或连续 x 轴使用的字段名。 |
| series | readonly { key; label?; color? }[] | — | 声明的序列；颜色默认取图表系列令牌。 |
| height | number | 280（原生 260） | 图表高度（CSS px / 设备无关 pt）。 |
| stacked / layout | boolean / "vertical" \| "horizontal" | false / "vertical" | 柱状与面积堆叠及方向；横向会把分类放到 y 轴。 |
| loading / error / empty | boolean / ReactNode / ReactNode | — | 加载 / 错误 / 空状态插槽；错误带 role=alert，空状态使用本地化文案。 |
| legend / tooltip / grid | boolean | auto / true / true | 按需关闭图例、提示或网格，不需要替换组件。 |
| xFormat / yFormat | TickFormatter / ValueFormatter | — | 统一格式化坐标轴刻度、提示、摘要与数据表。 |
| renderer | "auto" \| "svg" \| "canvas" | "auto" | 仅 Web；自动模式在图元预算以内用 SVG，超出后用 Canvas。 |
| downsampling | boolean | true | 对长折线 / 面积序列执行保持形状的 LTTB 降采样。 |
| onPointClick | (info: ChartPointInfo) => void | — | 指针或键盘激活当前数据点时调用。 |
| ariaLabel / description / locale | string | 自动生成 / en-US | 无障碍名称、覆盖描述与数字 / 日期区域设置。 |

## 无障碍与键盘

### 无障碍

- 根节点是带名称的分组；绘图区可聚焦，并朗读自动生成的摘要或传入的描述。
- 方向键在数据点之间移动，Home / End 跳到首尾，Enter / Space 触发 onPointClick，Escape 清除当前点；live region 会同步朗读提示内容。
- 始终渲染视觉隐藏的描述与数据表，供读屏浏览；数值使用与图形一致的格式化器。
- 图表不单靠颜色区分：图例与提示会标注每个序列，隐藏摘要会给出各序列范围。

### 键盘

- **`←` + `→`**: 移动当前数据点（↑ / ↓ 同样可用）。
- **`Home` + `End`**: 跳到第一个或最后一个数据点。
- **`Enter` + `Space`**: 对当前数据点触发 onPointClick。
- **`Esc`**: 清除当前数据点与提示。

## 性能

- Core 只在数据、尺寸或主题变化时构建一次确定性 Scene；悬停与键盘覆盖层是独立图层，十字线移动不会重建基础图形。
- 长折线 / 面积序列使用 LTTB 降采样（约每像素两个采样）；600 个图元以内走 SVG，超出后走 Canvas 2D，DPR 上限 2。
- Canvas 把基础图形与交互覆盖层画在两张画布上；ResizeObserver 只在宽度真的变化时才触发重建。
- React Native 使用 Skia v3（Graphite）单画布渲染；静态图形渲染为 Skia 原语，同一套 Scene 契约也服务于两端的 CustomMark。

## Do / Don't

### 推荐

- 使用语义化的序列 key 并补充 label；同时传入 xFormat / yFormat，让提示、数据表与坐标轴保持一致。
- 分类名较长时使用横向柱状图；表达随时间构成时使用堆叠面积 / 堆叠柱状图。
- 需要自定义图形或混合图形时使用高级原语；返回 Scene 原语，图表即可在 Web 与移动端迁移。

### 避免

- 不要在图表内部写死颜色；从 color.chart.* 令牌派生，才能同时守住 Light / Dark 与对比度。
- 不要使用 3D、渐变、阴影或圆角柱——这些会破坏 VisibleUI 的编辑式锐利体系。
- 不要把上千个原始节点全部塞进 SVG；先降采样或让渲染器预算自动切到 Canvas。

## 移动端（React Native）

与 Web 相同的两级图表 API，由 @visible-ui/charts/native 画在单张 Skia v3 画布上：基础预设覆盖常规报表，高级原语用共享 Scene 构建器组合自定义图表。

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
