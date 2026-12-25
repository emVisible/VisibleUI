const en = {
  metaTitle: "Chart",
  metaDescription:
    "Two chart tiers sharing one Scene engine: Sparkline, Line, Area, Bar and Donut presets plus composable Chart primitives on Web SVG/Canvas and React Native Skia v3.",
  eyebrow: "COMPONENTS · DATA",
  title: "Chart",
  lead: "Two chart tiers on one platform-neutral Scene engine — presets for 90% of reporting needs, composable primitives for custom charts, with the same DTCG palette on Web and React Native.",
  demoTitle: "Live demos",
  demoDescription:
    "Every demo below is driven by the same core model, scale and scene builders documented in @visible-ui/charts/core. Light / Dark follows the docs theme toggle.",
  lineTitle: "Line chart · two series",
  lineDescription:
    "Responsive width, tick-aligned value axis, keyboard crosshair and a screen-reader data table.",
  lineCode: `<LineChart
  data={traffic}
  xKey="month"
  series={[
    { key: "desktop", label: "Desktop" },
    { key: "mobile", label: "Mobile" },
  ]}
  height={260}
  yFormat={(value) => \`\${value}k\`}
  ariaLabel="Monthly sessions"
/>`,
  barTitle: "Stacked bars · formatting",
  barDescription:
    "Stacked positives and negatives share one zero baseline; horizontal layout moves categories onto the y axis.",
  barCode: `<BarChart
  data={traffic}
  xKey="month"
  series={series}
  stacked
  height={260}
  yFormat={(value) => \`\${value}k\`}
/>`,
  donutTitle: "Donut · center total",
  donutDescription:
    "Slice angles and shares come from the radial model; zero-value slices are skipped and small slices keep a hairline gap.",
  donutCode: `<DonutChart
  data={devices}
  labelKey="device"
  valueKey="share"
  width={280}
  height={260}
  centerLabel="Share"
  locale="en-US"
/>`,
  advancedTitle: "Advanced composition",
  advancedDescription:
    "Chart + ChartPlot + marks share the same scales and Scene builders as the presets. Add a CustomMark to emit platform-neutral Scene primitives.",
  advancedCode: `<Chart data={traffic} xKey="month" series={series} includeZero>
  <ChartPlot>
    <CartesianGrid />
    <XAxis />
    <YAxis />
    <AreaMark seriesKey="desktop" />
    <LineMark seriesKey="mobile" />
  </ChartPlot>
  <Legend />
  <ChartTooltip />
</Chart>`,
  denseTitle: "Dense data · automatic Canvas renderer",
  denseDescription:
    "1,200 points exceed the SVG primitive budget, so the same LineChart switches to Canvas 2D (data-renderer=\"canvas\") without changing its API. Web never loads Skia.",
  apiTitle: "Two tiers, one Scene",
  apiDescription:
    "Basic presets are thin compositions over the same model, scales, hit testing and Scene contract as the advanced primitives.",
  basicApiTitle: "Basic presets",
  basicApi:
    "Sparkline, LineChart, AreaChart, BarChart (grouped, stacked, horizontal) and DonutChart. Every preset accepts loading / error / empty slots, legend / tooltip switches, xFormat / yFormat, a renderer override and onPointClick.",
  advancedApiTitle: "Advanced primitives",
  advancedApi:
    "Chart or RadialChart provide the model, palette and interaction context; ChartPlot draws marks; CartesianGrid, XAxis, YAxis, LineMark, AreaMark, BarMark, ArcMark, CustomMark, Legend and ChartTooltip compose freely. useChart, useScales and useNearestPoint expose the same context.",
  statesTitle: "States and slots",
  statesDescription:
    "Every preset shares the same state model. Loading, error and empty states replace the plot; after data arrives, legend, tooltip and grid can be toggled independently without changing the chart component.",
  statesItems: [
    "loading — quiet status line (localized, overridable with loadingLabel); the plot is not mounted yet.",
    "error — renders role=\"alert\" with your message; pass a retry action in the message or around the chart.",
    "empty — used when data has no finite values for the declared series; custom copy via the empty prop.",
    "slots — legend, tooltip, grid, xAxis and yAxis switches; Donut additionally exposes centerLabel, centerValue and showCenter.",
    "renderer — \"auto\" picks SVG below 600 Scene primitives and Canvas 2D above; force with \"svg\" or \"canvas\".",
  ],
  propsTitle: "Props",
  propsCaption: "Chart props",
  props: [
    { name: "data", type: "readonly Datum[]", description: "Rows keyed by xKey and each series key." },
    { name: "xKey", type: "string", description: "Field used for the category or continuous x axis." },
    { name: "series", type: "readonly { key; label?; color? }[]", description: "Declared series; colors default to the chart series tokens." },
    { name: "height", type: "number", default: "280 (260 native)", description: "Chart height in CSS px / density-independent pt." },
    { name: "stacked / layout", type: "boolean / \"vertical\" | \"horizontal\"", default: "false / \"vertical\"", description: "Bar/Area stacking and orientation; horizontal puts categories on y." },
    { name: "loading / error / empty", type: "boolean / ReactNode / ReactNode", description: "Quiet state slots; error renders role=alert and empty uses the localized copy." },
    { name: "legend / tooltip / grid", type: "boolean", default: "auto / true / true", description: "Toggle documentation chrome without replacing the chart." },
    { name: "xFormat / yFormat", type: "TickFormatter / ValueFormatter", description: "Format axis ticks, tooltips, summaries and data tables together." },
    { name: "renderer", type: "\"auto\" | \"svg\" | \"canvas\"", default: "\"auto\"", description: "Web only. Auto uses SVG up to the primitive budget and Canvas above it." },
    { name: "downsampling", type: "boolean", default: "true", description: "Visual-preserving LTTB sampling for long line/area series." },
    { name: "onPointClick", type: "(info: ChartPointInfo) => void", description: "Pointer / keyboard activation of the active datum." },
    { name: "ariaLabel / description / locale", type: "string", default: "generated / en-US", description: "Accessible name, override description and number/date locale." },
  ],
  a11yTitle: "Accessibility and keyboard",
  a11yItems: [
    "Root is a labelled group; the plot is focusable and announces the generated summary or your description.",
    "Arrow keys move across data points, Home / End jump, Enter / Space activate onPointClick and Escape clears the active point; the live region mirrors the tooltip.",
    "A visually hidden description plus data table is always rendered for screen readers; values are formatted with the same formatters as the visual chart.",
    "Charts never rely on color alone: legends and tooltips label every series, and hidden summaries spell out series ranges.",
  ],
  keys: [
    { keys: ["←", "→"], action: "Move the active point (↑ / ↓ also work)." },
    { keys: ["Home", "End"], action: "Jump to the first or last datum." },
    { keys: ["Enter", "Space"], action: "Activate onPointClick for the active datum." },
    { keys: ["Esc"], action: "Clear the active point and tooltip." },
  ],
  perfTitle: "Performance",
  perfItems: [
    "Core builds a deterministic Scene once per data / size / theme change; hover and keyboard overlays are a separate layer, so moving the crosshair never rebuilds the base scene.",
    "Long line and area series use LTTB downsampling (about two samples per pixel); SVG is used under 600 primitives and Canvas 2D above it with DPR capped at 2.",
    "Canvas paints the base scene and the interaction overlay on separate canvases; ResizeObserver only triggers a rebuild when width actually changes.",
    "React Native uses Skia v3 (Graphite) with one Canvas; static marks render as Skia primitives and the same Scene contract feeds CustomMark on both platforms.",
  ],
  dos: [
    "Pass semantic series keys and label them; reuse xFormat / yFormat so tooltips, tables and axes agree.",
    "Choose horizontal bars for long category names and stacked area/bar for composition over time.",
    "Use the advanced primitives when a product needs a custom mark or mixed marks; return Scene primitives so the chart can move between Web and native.",
  ],
  donts: [
    "Do not hard-code colors inside charts; derive them from color.chart.* tokens so Light / Dark and contrast stay intact.",
    "Do not use 3D, gradients, shadows or rounded bars — they break the VisibleUI editorial system.",
    "Do not render thousands of raw SVG nodes: let the renderer budget switch to Canvas or downsample first.",
  ],
};

const zh: typeof en = {
  metaTitle: "Chart 图表",
  metaDescription:
    "两级图表 API 共用同一套 Scene 引擎：Sparkline、Line、Area、Bar、Donut 预设，以及可组合的 Chart 原语；Web 使用 SVG/Canvas，React Native 使用 Skia v3。",
  eyebrow: "组件 · 数据展示",
  title: "Chart",
  lead: "两级图表建立在一套平台无关的 Scene 引擎上：预设覆盖 90% 常规报表需求，可组合原语用于自定义图表，Web 与 React Native 共用同一套 DTCG 色板。",
  demoTitle: "实时示例",
  demoDescription:
    "下面的示例全部由 @visible-ui/charts/core 的同一套数据模型、比例尺与 Scene 构建器驱动；Light / Dark 跟随文档站主题切换。",
  lineTitle: "折线图 · 双序列",
  lineDescription: "宽度自适应，数值轴对齐刻度；支持键盘十字线、读屏数据表与悬停提示。",
  lineCode: `<LineChart
  data={traffic}
  xKey="month"
  series={[
    { key: "desktop", label: "Desktop" },
    { key: "mobile", label: "Mobile" },
  ]}
  height={260}
  yFormat={(value) => \`\${value}k\`}
  ariaLabel="Monthly sessions"
/>`,
  barTitle: "堆叠柱状图 · 格式化",
  barDescription: "正负堆叠共用一条零基线；横向布局会把分类移到纵轴。",
  barCode: `<BarChart
  data={traffic}
  xKey="month"
  series={series}
  stacked
  height={260}
  yFormat={(value) => \`\${value}k\`}
/>`,
  donutTitle: "环形图 · 中心合计",
  donutDescription: "扇区角度与占比来自径向模型；零值扇区自动跳过，小扇区保留发丝间隙。",
  donutCode: `<DonutChart
  data={devices}
  labelKey="device"
  valueKey="share"
  width={280}
  height={260}
  centerLabel="Share"
  locale="en-US"
/>`,
  advancedTitle: "高级组合",
  advancedDescription:
    "Chart + ChartPlot + 标记与预设共用同一套比例尺和 Scene 构建器；可以用 CustomMark 返回平台无关的 Scene 原语。",
  advancedCode: `<Chart data={traffic} xKey="month" series={series} includeZero>
  <ChartPlot>
    <CartesianGrid />
    <XAxis />
    <YAxis />
    <AreaMark seriesKey="desktop" />
    <LineMark seriesKey="mobile" />
  </ChartPlot>
  <Legend />
  <ChartTooltip />
</Chart>`,
  denseTitle: "密集数据 · 自动切换 Canvas 渲染",
  denseDescription:
    "1,200 个数据点超过 SVG 图元预算，同一个 LineChart 会自动切到 Canvas 2D（data-renderer=\"canvas\"），API 不变；Web 端始终不加载 Skia。",
  apiTitle: "两级 API，一个 Scene",
  apiDescription:
    "基础预设只是对同一套模型、比例尺、命中测试与 Scene 契约的薄组合；高级原语直接暴露这些能力。",
  basicApiTitle: "基础预设",
  basicApi:
    "Sparkline、LineChart、AreaChart、BarChart（分组、堆叠、横向）与 DonutChart；每个预设都支持 loading / error / empty 插槽、legend / tooltip 开关、xFormat / yFormat、renderer 覆盖与 onPointClick。",
  advancedApiTitle: "高级原语",
  advancedApi:
    "Chart 或 RadialChart 提供模型、色板与交互上下文；ChartPlot 负责绘图层；CartesianGrid、XAxis、YAxis、LineMark、AreaMark、BarMark、ArcMark、CustomMark、Legend、ChartTooltip 可自由组合；useChart、useScales、useNearestPoint 暴露同一上下文。",
  statesTitle: "状态与槽位",
  statesDescription:
    "所有预设共用同一套状态模型：加载、错误与空状态会替换绘图区；数据到达后，图例、提示与网格可独立开关，不需要替换图表组件。",
  statesItems: [
    "loading —— 安静的加载提示（本地化，可用 loadingLabel 覆盖），此时不挂载绘图区。",
    "error —— 以 role=\"alert\" 呈现错误信息；可在文案或图表外层提供重试操作。",
    "empty —— 数据对已声明序列没有有限值时显示；可用 empty 传入自定义内容。",
    "slots —— legend、tooltip、grid、xAxis、yAxis 开关；Donut 另提供 centerLabel、centerValue 与 showCenter。",
    "renderer —— \"auto\" 在 600 个 Scene 图元以内选 SVG，超出后选 Canvas 2D；可用 \"svg\" 或 \"canvas\" 强制指定。",
  ],
  propsTitle: "Props",
  propsCaption: "Chart 参数",
  props: [
    { name: "data", type: "readonly Datum[]", description: "数据行数组，字段名由 xKey 与各序列 key 指定。" },
    { name: "xKey", type: "string", description: "分类或连续 x 轴使用的字段名。" },
    { name: "series", type: "readonly { key; label?; color? }[]", description: "声明的序列；颜色默认取图表系列令牌。" },
    { name: "height", type: "number", default: "280（原生 260）", description: "图表高度（CSS px / 设备无关 pt）。" },
    { name: "stacked / layout", type: "boolean / \"vertical\" | \"horizontal\"", default: "false / \"vertical\"", description: "柱状与面积堆叠及方向；横向会把分类放到 y 轴。" },
    { name: "loading / error / empty", type: "boolean / ReactNode / ReactNode", description: "加载 / 错误 / 空状态插槽；错误带 role=alert，空状态使用本地化文案。" },
    { name: "legend / tooltip / grid", type: "boolean", default: "auto / true / true", description: "按需关闭图例、提示或网格，不需要替换组件。" },
    { name: "xFormat / yFormat", type: "TickFormatter / ValueFormatter", description: "统一格式化坐标轴刻度、提示、摘要与数据表。" },
    { name: "renderer", type: "\"auto\" | \"svg\" | \"canvas\"", default: "\"auto\"", description: "仅 Web；自动模式在图元预算以内用 SVG，超出后用 Canvas。" },
    { name: "downsampling", type: "boolean", default: "true", description: "对长折线 / 面积序列执行保持形状的 LTTB 降采样。" },
    { name: "onPointClick", type: "(info: ChartPointInfo) => void", description: "指针或键盘激活当前数据点时调用。" },
    { name: "ariaLabel / description / locale", type: "string", default: "自动生成 / en-US", description: "无障碍名称、覆盖描述与数字 / 日期区域设置。" },
  ],
  a11yTitle: "无障碍与键盘",
  a11yItems: [
    "根节点是带名称的分组；绘图区可聚焦，并朗读自动生成的摘要或传入的描述。",
    "方向键在数据点之间移动，Home / End 跳到首尾，Enter / Space 触发 onPointClick，Escape 清除当前点；live region 会同步朗读提示内容。",
    "始终渲染视觉隐藏的描述与数据表，供读屏浏览；数值使用与图形一致的格式化器。",
    "图表不单靠颜色区分：图例与提示会标注每个序列，隐藏摘要会给出各序列范围。",
  ],
  keys: [
    { keys: ["←", "→"], action: "移动当前数据点（↑ / ↓ 同样可用）。" },
    { keys: ["Home", "End"], action: "跳到第一个或最后一个数据点。" },
    { keys: ["Enter", "Space"], action: "对当前数据点触发 onPointClick。" },
    { keys: ["Esc"], action: "清除当前数据点与提示。" },
  ],
  perfTitle: "性能",
  perfItems: [
    "Core 只在数据、尺寸或主题变化时构建一次确定性 Scene；悬停与键盘覆盖层是独立图层，十字线移动不会重建基础图形。",
    "长折线 / 面积序列使用 LTTB 降采样（约每像素两个采样）；600 个图元以内走 SVG，超出后走 Canvas 2D，DPR 上限 2。",
    "Canvas 把基础图形与交互覆盖层画在两张画布上；ResizeObserver 只在宽度真的变化时才触发重建。",
    "React Native 使用 Skia v3（Graphite）单画布渲染；静态图形渲染为 Skia 原语，同一套 Scene 契约也服务于两端的 CustomMark。",
  ],
  dos: [
    "使用语义化的序列 key 并补充 label；同时传入 xFormat / yFormat，让提示、数据表与坐标轴保持一致。",
    "分类名较长时使用横向柱状图；表达随时间构成时使用堆叠面积 / 堆叠柱状图。",
    "需要自定义图形或混合图形时使用高级原语；返回 Scene 原语，图表即可在 Web 与移动端迁移。",
  ],
  donts: [
    "不要在图表内部写死颜色；从 color.chart.* 令牌派生，才能同时守住 Light / Dark 与对比度。",
    "不要使用 3D、渐变、阴影或圆角柱——这些会破坏 VisibleUI 的编辑式锐利体系。",
    "不要把上千个原始节点全部塞进 SVG；先降采样或让渲染器预算自动切到 Canvas。",
  ],
};

export const chartCopy = { en, "zh-CN": zh };
