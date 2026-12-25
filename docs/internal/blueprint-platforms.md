---
status: confirmed v1.0
date: 2026-12-24
tier: standard
---

# VisibleUI 多端扩展 Blueprint（Mobile · Charts · Desktop）

> 依据：2026-12-24 多轮讨论与确认、[`docs/internal/research/mobile-reacticx/REPORT.md`](research/mobile-reacticx/REPORT.md)（Skia v3、图表、桌面端决策以本 Blueprint 为准，旧调研里的 Skia v2 / `@shopify/react-native-skia` 口径在 MP-T1 修正）、[`docs/architecture.md`](../architecture.md)、[`docs/roadmap.md`](../roadmap.md)。
> 定位：**一个源，两套渲染器，三种载体**——VisibleUI 从 Web 组件库扩展为可支撑一系列产品的多端设计系统；Web 现有 30 个组件的 API 与视觉不回归。
> 状态：**confirmed v1.0（2026-12-24 主人「都OK」并指令「forge，高质量撰写源码」）。**

## 1. Goals & Non-Goals

### 1.1 目标

1. **共享源**：DTCG 令牌（`@visible-ui/tokens`）继续作为唯一颜色/间距/字体/动效来源，新增图表语义令牌并纳入对比度门禁；契约、i18n 文案、图标几何、图表 core 为跨端共享层。
2. **移动端原语（`@visible-ui/native`）**：从“只有主题”扩展为 Package-first 的 RN 组件库，iOS + Android 先行；`apps/native-smoke` 作为最小 Expo 验证夹具（非业务应用）。
3. **图表（`@visible-ui/charts`）**：独立包，子路径 `/core`、`/web`、`/native`；**基础图表**覆盖 90% 常规需求，**高级图表**提供可组合自定义能力，两者共用同一 Scene 契约；性能是架构约束并有可复跑基准。
4. **桌面端**：macOS / Windows / Linux 以 **WebView 壳（Electron 先行）复用 Web 渲染器**交付；新增 `apps/desktop-smoke` 验证夹具、桌面接入指南与平台支持矩阵；Tauri 按需后续验证。
5. **文档**：侧栏不新增「Mobile」分组；共享页面右侧正文顶部提供 `Web / 移动端` 切换；在 `05 数据展示` 新增 `Chart` 条目，在 `01 开始` 新增桌面端指南与平台矩阵；双语、llms、视觉基线与门禁同步。

### 1.2 非目标（本 Blueprint 不做）

- 不改 Web 30 个组件的视觉、API 与行为；不做新主题预设；不牺牲现有 `pnpm check` 与体积预算。
- 不做 universal runtime / 单代码同构（React Native Web、NativeWind、Tamagui 类）；不做 Reacticx 式 copy-in CLI / registry；不做业务试点应用。
- **不做 Blur / 玻璃拟态**；不做 Skia v2（`@shopify/react-native-skia`）；Web 图表不用 Skia / CanvasKit（约 2.9 MB gzip WASM）。
- 不承诺原生桌面工具包（AppKit / WinUI / GTK）、RN Windows、RN Linux；不承诺 macOS Catalyst / tvOS（延后，实测后再定）。
- 图表首批不做 Scatter、K 线、Heatmap、Radar、Sankey；Native 不追求一次覆盖 Web 全部 30 个组件。
- 本轮不发 npm、不 push；包版本策略沿用仓库现状，由主人另行决定发版。

## 2. Success Criteria

| 维度 | 验收口径 |
| --- | --- |
| 架构方向 | 一个 DTCG 源；DOM 与 RN 两套渲染器；桌面复用 DOM；`charts/core` 零平台依赖且 web/native 渲染器只翻译同一 Scene |
| 图表 API | 基础预设（Sparkline / Line / Area / Bar 含分组·堆叠·横向 / Donut）可直接用；高级 `<Chart>` + 原语 + hooks 可组合出同等与自定义图表；自定义 mark 只写 Scene 原语即可双端渲染 |
| 图表性能 | 有 100 / 1,000 / 10,000 点与 20 / 100 柱基准夹具；Web 与 Native 实测结果分开记录并形成可执行预算/阈值；禁止先编造性能数字 |
| 移动端组件 | 第一批 10 个原语 + 第二批 4 个手势/浮层组件（Tabs / Dialog / Sheet / Toast）完成，子路径导出、RNTL 测试、Light/Dark、触控/读屏/减动效证据齐全；静态原语零 Skia / Reanimated / GH 依赖 |
| 移动端真实验证 | `apps/native-smoke` 可构建/运行；Skia v3 的 Development Build、Android minSdk 26 + Vulkan 1.1、iOS 15.1+ 写清；模拟器/真机证据与未验证设备如实记录 |
| 桌面端 | `apps/desktop-smoke` 在 macOS 本机可启动并渲染 `@visible-ui/react` + `@visible-ui/charts/web`，Electron 安全基线落地；桌面接入指南与平台矩阵双语发布；Windows/Linux 未实跑前标注未验证 |
| 文档 | 侧栏仅新增 `Chart` 与 `桌面端` 两项；`Web / 移动端` 切换位于右侧正文顶部，`?platform=mobile` 可深链/刷新保持、键盘可达、axe 0 critical/serious；llms 双语文档与视觉基线同步 |
| 回归与交付 | `pnpm check` 全绿（含新增 charts/native 门禁）；Web 原组件与体积预算不回归；工作区干净、仅本地提交（不 push）；未验证项逐条列明 |

## 3. Technical Approach

### 3.1 架构与包职责

| 包 / 夹具 | 平台与载体 | 职责 |
| --- | --- | --- |
| `@visible-ui/tokens` | 全部 | DTCG 单一源 → CSS 变量 / TS / native theme / 新增 `color.chart.*`；对比度门禁 |
| `@visible-ui/icons` | 全部（按需适配） | 图标几何/路径来源；不新增第二套图标 |
| `@visible-ui/react` | 浏览器、Electron、未来 Tauri | Web DOM 组件；**绝不 import Node / Electron API**；本轮不改其 API/视觉 |
| `@visible-ui/native` | React Native（iOS/Android 先行） | 主题 + RN 组件（子路径导出 `./button` 等）；静态原语只用 RN 原生 `View/Text/Pressable/TextInput` + 令牌样式 |
| `@visible-ui/charts` | 全端 | `./core` 纯 TS（数据、比例尺、布局、降采样、Scene、可访问性摘要）；`./web` DOM 渲染器；`./native` Skia v3 渲染器；固定版本组 |
| `apps/docs` | 文档站 | 平台切换、Chart 页、桌面指南/平台矩阵、llms 生成、E2E/axe/视觉基线 |
| `apps/native-smoke` | Expo 开发构建 | 最小验证画廊 + RNTL 测试入口 + 性能基准宿主；不是业务应用 |
| `apps/desktop-smoke` | Electron | 验证 `@visible-ui/react` + `@visible-ui/charts/web` 在桌面壳渲染；最小安全配置 |

依赖边界：`@visible-ui/charts` 的 `./core` 零运行时依赖；`./web` 只依赖 React/DOM（不引入 Skia/CanvasKit/第三方图表库）；`./native` 的 `react-native`、`react-native-skia@^3`（以及交互用的 Reanimated / Gesture Handler）通过 `peerDependenciesMeta` 标为可选 peer，由使用端按导入的子路径安装。`@visible-ui/native` 保持现有 `getNativeTheme` / `themes` 导出兼容；`react`、`react-native` 为 peer，Skia / Reanimated / Worklets / Gesture Handler 只允许出现在需要它们的子路径（图表与浮层），不进入基础原语依赖。

### 3.2 关键选择（主选 / 备选 / 理由）

| 决策 | 主选 | 备选 / 拒绝 | 理由 |
| --- | --- | --- | --- |
| 跨端架构 | 一个源 + 两套渲染器（DOM / RN）+ 桌面 WebView 壳 | universal runtime 单代码同构 | 保住 Web CSS/契约与原生交互质量；不被单一运行时生态与版本节奏绑架 |
| 桌面端 | Electron 先行验证；组件 = `@visible-ui/react` + `/charts/web` | 原生桌面工具包 / RN Windows / RN Linux | WebView 壳复用同一套组件；原生工具包成本爆炸且 Skia v3 无 Windows 官方支持 |
| 图表分发 | 独立 `@visible-ui/charts`，`/core` `/web` `/native` | 塞进 react 或 native 主包 | Web 包体积余量很小；独立包与 core 单测/基准更干净 |
| 图表 API | 一档基础预设 + 二档高级组合，共用 Scene/hooks | 两套平行实现 | 基础覆盖大多数需求，高级可组合自定义；避免双份比例尺/命中/无障碍逻辑 |
| Web 图表渲染 | SVG（少点数/静态）+ Canvas 2D（大点数/动态），阈值实测决定 | Canvas-only / Skia WASM | 零重依赖、小图轻；Skia WASM 体积与加载成本不适合 Web |
| Native 图形/图表 | `react-native-skia@^3`（Graphite）可选 peer | Skia v2 / 仅 SVG / 不做 | 用户指定 v3；v3 支持 iOS/Android/macOS/Catalyst/tvOS，要求 RN ≥ 0.79 + 新架构；Expo Go 不带 v3 |
| Native 动效/手势 | 静态原语零动画依赖；浮层按需 peer Reanimated 4 + Gesture Handler | 全包强制依赖 / copy-in | 少而准；手势跑 UI thread；Package-first 可版本升级 |
| 文档平台切换 | 同 slug 右侧正文切换，`?platform=mobile` | 新增 `/mobile` 路由分区 / 改侧栏 | 用户要求侧栏不变；可深链、不复制路由与 SEO 真源 |
| 图表文档入口 | 现有 `05 数据展示` 新增 `Chart` 条目（A） | B 仅索引链接 / C 只 README | 用户已选 A；不新增 Mobile 分组 |

### 3.3 图表设计（`@visible-ui/charts`）

- **唯一数据通路**：`data → core（归一化 → 比例尺/tick → 堆叠/布局 → 降采样 → Scene）→ 渲染器翻译`。渲染器不写比例尺、堆叠、命中与文案逻辑；Web 与 Native 输出同一组语义与无障碍摘要。
- **Scene 契约**：平台无关的线 / 路径 / 区域 / 矩形 / 弧 / 文本 / 组 / 裁剪原语；静态基础层与交互覆盖层（十字线、悬停点、Tooltip）分离；Scene 确定性可快照。
- **两档 API**：
  - 基础：Sparkline、Line、Area、Bar（分组 / 堆叠 / 横向）、Donut；统一 slots：tooltip / legend / empty / loading / error、formatter、colorBy；不堆布尔开关。
  - 高级：`Chart` + 轴 / 网格 / marks（Line / Area / Bar / Arc）/ 图例 / Tooltip / 十字线 / 选中 + hooks（比例尺、最近点、布局等）；自定义 mark 只返回 Scene 原语即可两端渲染。
  - 首批范围：Sparkline / Line / Area / Bar / Donut；Scatter 延后。高级原语必须能组合出全部基础预设。
- **交互与无障碍**：键盘焦点与可读摘要、十字线/Tooltip、数据表模型；数据携带可读标题/单位/单位格式；不只靠颜色区分类别（形态/直接标注/图例配合）；reduced motion 直接终态。
- **性能策略（原则，具体阈值与预算由实测决定）**：
  - Core：按像素桶/LTTB 等降采样；大数据先减点；纯函数、可单测、可基准。
  - Web：阈值以下 SVG，以上 Canvas 2D；ResizeObserver 响应尺寸、DPR ≤ 2；静态布局/Scene 缓存；交互走轻量覆盖层，不因悬停每帧重渲整图；rAF 合帧；离屏/隐藏停画。
  - Native：单 Skia Canvas；静态 Scene 录制/缓存，交互叠加层用 Reanimated shared value + Gesture Handler 驱动，不因每帧手势触发 React 重渲；AppState 后台/离屏停画；`Skia.gpu.isAvailable` 不可用时不静默空白，给可访问摘要/降级态。
  - Skia v3 安装事实写入文档：`react-native-skia@^3`、New Architecture、RN ≥ 0.79、React ≥ 19、iOS 15.1+、Android minSdk 26 + Vulkan 1.1、Development Build（Expo Go 不支持）、Android 需 NDK、Jest 用 `react-native-skia/jestEnv.js` 配置。
- **视觉与令牌**：保持 VisibleUI——0 圆角柱/框、发丝网格/轴、无渐变/阴影/3D、暖纸/暖黑、等宽轴标签与 tabular 数字；新增 `color.chart.*`（系列、网格、轴、标签、选中/悬停、提示面）全部由 DTCG 同源派生并进对比度门禁（文本 ≥ 4.5:1、图形/边界 ≥ 3:1 按 WCAG 1.4.11）；无硬编码颜色。

### 3.4 Native（`@visible-ui/native`）

- **视觉底线**：0 圆角、发丝线、平面层级、暖纸/暖黑、灰紫强调、衬线标题 + 无衬线正文 + 等宽数据；不仿 iOS/Android 皮肤，不引入阴影/玻璃/渐变；原生感来自交互与无障碍。
- **主题**：沿用 DTCG 生成的 RN 主题，`useColorScheme()` 默认跟随系统 Light/Dark；提供可选 Provider/hook 覆盖；不复制颜色表。`getNativeTheme` / `themes` 保持兼容。
- **触控与排版规范**：最小命中区 iOS 44×44pt / Android 48×48dp（`hitSlop` / 最小尺寸，不靠视觉放大）；Dynamic Type（`allowFontScaling` 默认开启、合理缩放不裁切）；安全区与键盘避让（由具体组件/文档约定）；`AccessibilityInfo` / Reanimated `useReducedMotion` 处理减动效。
- **无障碍**：`accessibilityRole` / `accessibilityState` / `accessibilityLabel` / 错误关联 / 读屏顺序；RNTL 测试覆盖关键状态；VoiceOver / TalkBack 的手工证据如实记录（未测即标注）。
- **组件切片**：
  - 第一批（10 个原语，零 Skia/Reanimated/GH）：Button、IconButton、Badge、Card、Separator、Field、TextField、TextArea、Checkbox、Switch。
  - 第二批（手势与浮层，按需引入可选 peer）：Tabs、Dialog、Sheet、Toast；统一浮层/焦点/安全区/键盘避让/减动效/无障碍。
  - 其余 Web 组件（Menu、Popover、Tooltip、Select、Combobox、NumberField、Accordion、DataTable、Table、ScrollArea 等）列为后续按真实需求排期，不声称已支持。
- **打包**：子路径导出（如 `@visible-ui/native/button`）；`sideEffects: false` 可 tree-shake；包测试、类型检查与构建接入根门禁；`apps/native-smoke` 记录实测依赖版本（Expo 58 / RN 0.88 / React 19.3 / Skia 3.15.x / RNTL + Jest；Skia v3 要求 RN ≥ 0.79 + 新架构）。

### 3.5 桌面端（Electron 先行）

- **定位**：桌面 UI 主体复用 `@visible-ui/react` + `@visible-ui/charts/web`；壳负责窗口/标题栏、菜单、托盘、快捷键、文件、自动更新、签名与分发；UI 包不依赖 Node/Electron API。
- **Electron 安全基线**：`contextIsolation: true`、`sandbox: true`、`nodeIntegration: false`，preload 只暴露最小白名单；桌面壳不把 Node 能力带进渲染层。
- **平台矩阵**：按引擎而非只看 OS——Chromium（Chrome / Electron / WebView2）、WebKit（Safari / WKWebView / WebKitGTK）分别记录实测状态；当前仅 Chrome 159 / macOS 已验证；Electron macOS 由 MP-T27 实测；Windows / Linux Electron 只有运行手册与未验证标注，直到真实环境跑过；Tauri 2（WKWebView / WebView2 / WebKitGTK）延后且不写“支持”。
- **文档**：`01 开始` 新增桌面端指南页（`/start/desktop`）：Electron 接入步骤、安全配置、主题跟随、键盘/悬停/字体注意、Tauri 边界说明、支持矩阵与验证状态；组件页不新增第三档，桌面复用 Web 档。

### 3.6 文档与信息架构

- 侧栏仅新增：`05 数据展示 → Chart`、`01 开始 → 桌面端`；无 Mobile 分组，其余侧栏与路由不动。
- 共享组件页（仅已支持 Mobile 的组件）、`快速开始` 与 `Chart` 页：右侧正文顶部提供 `Web / 移动端` 切换，默认 Web；切到移动端只换右侧内容（安装/依赖、RN 用法、触控/读屏/减动效、录屏、Skia 要求等），侧栏高亮不动。
- 平台切换状态写入 URL query `?platform=mobile`（同 slug），刷新与深链保持；使用 tab 语义与键盘支持；默认 Web 静态预渲染，`canonical` 不产生重复路由；视觉基线覆盖切换后的移动档。
- 平台支持矩阵：按「平台/引擎 × 组件/图表能力 × 验证状态」列出 `已验证 / 已实现未实测 / 计划中 / 不支持`；未支持组件不显示空壳 Mobile 档。
- llms 生成同步：同页输出 Web 与移动档内容（含平台要求与差异）、桌面指南；`docs:check` 校验平台分档与站内链接。

## 4. Milestones

| 里程碑 | 内容 | 退出条件 |
| --- | --- | --- |
| M1 口径与共享地基 | MP-T1–MP-T4 | 旧口径修正；charts 包骨架/导出/令牌门禁；`apps/native-smoke` 与 RN 测试底座可跑 |
| M2 Charts Core | MP-T5–MP-T7 | core 数据/比例尺/布局/降采样/Scene/a11y 摘要/两档 API 契约完成并有单测快照 |
| M3 Charts Web 与文档切换 | MP-T8–MP-T13 | SVG/Canvas Web 渲染、基础+高级图表、Web 基准、平台切换基础、Chart Web 文档完成 |
| M4 Charts Native | MP-T14–MP-T18 | Native 主题/契约、Skia v3 渲染、交互/无障碍、双端基准与证据、Chart 移动档完成 |
| M5 Native 组件 | MP-T19–MP-T26 | 第一批 10 原语 + 第二批 4 浮层完成；smoke 画廊/录屏；移动档文档与矩阵更新 |
| M6 桌面端验证 | MP-T27–MP-T28 | Electron 夹具 macOS 实跑；桌面指南与平台矩阵发布 |
| M7 总验收 | MP-T29–MP-T30 | 全量门禁、回归、文档/版本/变更记录与未验证项清单完成；工作区干净（本地提交，不 push） |

## 5. Task List

### M1 · 口径与共享地基

- [x] MP-T1 对齐多端口径 | Acceptance: 修正 `docs/internal/research/mobile-reacticx/REPORT.md` 中 Skia v2 / `@shopify/react-native-skia` 旧口径为 `react-native-skia@^3` 与现有决策（Skia 可选 peer、Blur 不做、桌面=WebView 壳、charts 独立包与两档 API）；`docs/architecture.md` 同步多端架构/包职责；无自相矛盾声明 | M1
- [x] MP-T2 建立 `@visible-ui/charts` 包骨架与子路径门禁 | Acceptance: 包加入 Changesets 固定版本组；`./core` `./web` `./native` 可构建并生成类型声明；`/core` 零运行时依赖；`/web` 产物不含 `react-native`/`react-native-skia`；`peerDependenciesMeta` 标注可选 peer；新增 changeset；`pnpm --filter @visible-ui/charts build/test/typecheck` 可运行 | M1
- [x] MP-T3 图表语义令牌 `color.chart.*` 与对比度门禁 | Acceptance: DTCG 源新增图表系列/网格/轴/标签/选中/提示面语义色并同步生成 CSS/TS/native；对比度门禁覆盖 Light/Dark 文本 ≥ 4.5:1、图形/边界 ≥ 3:1；docs 令牌/颜色页同步；图表代码无硬编码色 | M1
- [x] MP-T4 `apps/native-smoke` 最小 Expo 验证夹具与 RN 测试底座（**完成**：夹具/README/锁文件已交付；独立安装、`tsc --noEmit`、`pnpm test`（Jest 30.5.2 / jest-expo 58.0.18 / RNTL 14.1.1 / test-renderer 1.3.0 / react-native-skia Jest env + CanvasKit，2 suites / 3 tests）全部通过；`expo export` iOS 873 modules / Android 871 modules（各 2.1 MB `.hbc`）；真机 iPhone 12 Release 构建、安装、运行、截图/录屏通过） | Acceptance: 最小 Expo Dev Build 夹具只含验证画廊/测试入口与基准宿主（非业务应用）；实测并记录依赖版本（Expo 58 / RN 0.88 / React 19.3 / RNTL + Jest + 必要时的 Skia v3 Jest 配置）；`expo export`（或等价构建检查）与样例 RNTL 测试通过；Development Build 运行方式写入 README | M1

### M2 · Charts Core

- [x] MP-T5 Core 数据模型、比例尺/tick、堆叠/布局与降采样 | Acceptance: 纯 TS 实现数值/时间/分类比例尺、nice ticks、空值断点、分组/堆叠/横向布局、按像素桶降采样；单测覆盖空数据、单点、全零、负值、大/小数、跨刻度时间与降采样保形 | M2
- [x] MP-T6 平台无关 Scene 契约与可访问性摘要模型 | Acceptance: 文档化 Scene 原语（线/路径/区域/矩形/弧/文本/组/裁剪）与静态层/交互层约定；core 从数据生成 Scene、可访问性摘要/数据表模型（含空/载/错）；确定性快照测试；一个自定义 mark 示例只依赖 Scene 原语；契约写入架构或独立 charts 文档 | M2
- [x] MP-T7 两档 API 契约与公共状态 | Acceptance: 明确基础预设（Sparkline/Line/Area/Bar/Donut）与高级 `<Chart>` + 轴/网格/marks/图例/Tooltip/十字线/hooks 的关系；统一 slots（tooltip/legend/empty/loading/error）、formatter、colorBy、受控/非受控与交互状态；评审冻结后作为 web/native 唯一依据 | M2

### M3 · Charts Web 与文档切换

- [x] MP-T8 Charts/web 渲染底座（SVG + Canvas 2D） | Acceptance: DOM 渲染器将 Scene 输出为 SVG（小/静态）或 Canvas 2D（大/动态），切换阈值由 MP-T11 实测确定并可显式覆盖；ResizeObserver 响应尺寸、DPR ≤ 2、rAF 合帧、离屏/隐藏停画；无 Skia/CanvasKit/第三方图表库；SSR/RSC 安全 | M3
- [x] MP-T9 基础图表预设 | Acceptance: Sparkline、Line、Area、Bar（分组/堆叠/横向）、Donut 可独立导入并渲染；空/载/错状态、主题切换、slots 替换（tooltip/legend/empty/loading）正确；数据/比例尺/格式化复用 core；单测与文档示例一致 | M3
- [x] MP-T10 高级组合原语、hooks 与交互层 | Acceptance: `<Chart>` + 轴/网格/Line/Area/Bar/Arc marks/图例/Tooltip/十字线/选中 + hooks 可组合出全部基础预设与一个自定义 mark；十字线/Tooltip 走独立覆盖层不重绘基础 marks；键盘可达与读屏摘要；reduced motion 直接终态 | M3
- [x] MP-T11 Charts 性能基准（Core/Web）与基线记录 | Acceptance: 可复跑基准覆盖 100/1,000/10,000 点与 20/100 柱；记录测试环境、渲染/更新耗时、降采样收益与 SVG→Canvas 阈值依据；结果写入验证记录；预算/阈值由实测确定并接入门禁或趋势对比（不先编数字） | M3
- [x] MP-T12 Docs 平台切换基础与「快速开始」移动档 | Acceptance: 同 slug 右侧正文顶部 `Web / 移动端` 切换（`?platform=mobile`，默认 Web，刷新/深链保持，不移动侧栏高亮）；tab 语义/键盘/无布局跳动；移动档覆盖 RN 安装、peer 依赖、Development Build、Skia 边界；复用组件供组件页/Chart 页使用；双语、llms、docs 校验通过；仅对已支持 Mobile 的页面展示切换 | M3
- [x] MP-T13 Chart 文档页（Web 档）与侧栏入口 | Acceptance: `05 数据展示` 新增 `Chart` 条目（不新增 Mobile 分组）；页面展示基础/高级两档用法、状态、令牌、无障碍/键盘、性能说明与 Web 安装（无 Skia 依赖）；英文双语文案无 CJK 泄漏；llms、SEO/i18n、axe 与视觉基线同步；移动档由 MP-T18 补齐 | M3

### M4 · Charts Native

- [x] MP-T14 Native 主题与基础契约层 | Acceptance: `@visible-ui/native` 保持 `getNativeTheme`/`themes` 兼容；按系统配色跟随 Light/Dark 并支持可选 Provider 覆盖；无第二份颜色表；统一触控最小尺寸（iOS 44pt / Android 48dp）、hairline、Dynamic Type、读屏、减动效与样式约定；契约测试通过；静态原语入口不引入 Skia/Reanimated/GH | M4
- [x] MP-T15 Charts/native Skia v3 渲染器（**完成**：实现与 mock/Vitest 测试通过；fixture 中 Jest-expo + RNTL + react-native-skia Jest 环境（CanvasKit + `jestSetup.js`）测试通过：Line/Bar/Donut 渲染为可访问 adjustable 摘要；真机 iPhone 12 上 Line/Bar/Donut/高级 Chart 组合均经 Skia Canvas 实际渲染（截图/录屏见 §9.1）） | Acceptance: `/native` 用 `react-native-skia@^3` 将同一 Scene 画到 Skia Canvas；静态层录制/缓存；子路径按需加载；`/core` `/web` 不受影响；RNTL + Skia Jest 环境测试通过；peer 范围写入 package 与文档；Expo Go 不可用说明到位 | M4
- [ ] MP-T16 Charts/native 交互与无障碍（**部分完成**：触控选择/无障碍 adjustable 动作/AppState 后台停画/Skia 不可用可访问降级已实现并由 mock 测试覆盖；真机触摸交互已验证：滚动、Tabs 切换、Dialog 开/关、Sheet 打开 + 拖拽把手关闭、Toast、图表触摸拖动出现十字线与 Tooltip 并计入截图/录屏；未用 Reanimated/GH，离屏停画未单独实现；VoiceOver/TalkBack 实机读屏动作、AppState 后台停画、减动效未在真机验证） | Acceptance: 十字线/scrub/选中由 Reanimated shared value + Gesture Handler 驱动轻量覆盖层，不因每帧手势触发 React 重渲整图；触控目标与 `accessibilityLabel/Role`/摘要可用；减动效、AppState 后台/离屏停画；不支持环境不静默空白（显示可访问摘要/降级态） | M4
- [ ] MP-T17 Charts Native 性能基准与真机/模拟器证据（**部分完成**：Core 基准 + Web 渲染器阈值证据已记录在 `docs/internal/research/charts-perf/REPORT.md`；真机 Skia v3 渲染已通过截图/录屏确认，并补 `xcrun xctrace` 观测（`docs/internal/research/charts-perf/device-ios.md`）：App Launch 生命周期 145.37 ms（`Initial Frame Rendering` 3.16 ms）、Activity Monitor 1s 采样 Memory 峰值 72.88 MiB / Real Mem 峰值 103.31 MiB / 滚动样本 CPU 11.7–14.4% / 18–19 线程；仍缺逐帧 FPS、JS/UI 线程帧剖析、Animation Hitches、多轮冷启统计与 Android 真机） | Acceptance: 同一基准夹具在 `apps/native-smoke` 可运行；记录设备/模拟器、系统、版本下的首绘、交互帧表现、JS/UI 线程与内存观测；与 Web 结果分开陈述；未覆盖的 Android/iOS 硬件明确列为未验证；结果写入验证记录或 `docs/internal/research/charts-perf/` | M4
- [x] MP-T18 Chart 页移动档、录屏与平台矩阵（**完成**：Chart 移动档文档、Skia v3/Development Build/Vulkan 要求与验证状态已上线；iOS 真机（iPhone 12 / iOS 27.2.1）截图 9 张 + 25.5s 录屏已采集于 `apps/native-smoke/evidence/`；Android 真机与真实读屏未验证已在 §9.3 列明） | Acceptance: Chart 页 `Web / 移动端` 移动档补齐安装（peer 依赖/Development Build）、Skia v3 平台最低要求（Android minSdk 26 + Vulkan 1.1、iOS 15.1+）、两档 API 原生用法、触控/读屏/减动效/性能说明、模拟器/真机录屏与未验证项；llms 双语与平台矩阵同步 | M4

### M5 · Native 组件

- [x] MP-T19 Native 基础原语 A：Button / IconButton / Badge | Acceptance: 按 Web 命名/语义对应实现子路径导出；Pressable/Text 原生实现 + 令牌样式；禁用/加载/按压/选中/状态、读屏标签、44pt/48dp 命中区、Light/Dark、Dynamic Type 测试通过；无 Skia/Reanimated/GH 依赖；RNTL + smoke 画廊验证 | M5
- [x] MP-T20 Native 基础原语 B：Card / Separator | Acceptance: Card 组合式结构（标题/正文/页脚等，与 Web 惯例对齐）与 Separator 发丝线实现；子路径导出、触控/层级/主题/读屏测试通过；无额外运行时依赖 | M5
- [x] MP-T21 Native 表单原语：Field / TextField / TextArea | Acceptance: Label/Description/Error/Required/Disabled 关联语义、输入/多行行为、焦点/键盘避让/安全区、错误读屏提示、Dynamic Type 与 Light/Dark 测试通过；子路径导出；无额外运行时依赖 | M5
- [x] MP-T22 Native 开关原语：Checkbox / Switch | Acceptance: 受控/非受控、禁用、读屏角色/状态、44pt/48dp 命中区、主题与 Dynamic Type 测试通过；子路径导出；无额外运行时依赖 | M5
- [x] MP-T23 Native 浮层地基 | Acceptance: 可选 peer（Reanimated 4 / Worklets / Gesture Handler）与使用约定写入 package/文档；统一 overlay host、焦点/读屏顺序、安全区、键盘避让、减动效和 AppState 约定；基础原语入口不被牵连 | M5
- [x] MP-T24 Native Tabs / Dialog | Acceptance: 复合组件 API（与 Web 心智一致）；键盘/读屏角色与状态、焦点归还、减动效、Light/Dark 测试通过；仅相关子路径引入可选 peer；smoke 画廊验证 | M5
- [x] MP-T25 Native Sheet / Toast | Acceptance: 手势拖拽/关闭/弹簧过渡（可中断、减动效直接终态）、安全区/键盘避让、读屏与焦点管理、Toast 队列/超时/操作按钮测试通过；仅相关子路径引入可选 peer；无 Blur | M5
- [x] MP-T26 Native 文档移动档与证据（**完成**：14 个组件移动档文档 + 集成进 16 个页面的平台切换与 axe 通过；iOS 真机（iPhone 12 / iOS 27.2.1）9 张截图 + 25.5s 录屏已采集于 `apps/native-smoke/evidence/`（gallery Light/Dark、charts Light/Dark、tooltips、dialog、sheet、toast）；VoiceOver/TalkBack、Android 真机等未验证项已在 §9.3 列明） | Acceptance: Button/IconButton/Badge/Card/Separator/Field/TextField/TextArea/Checkbox/Switch/Tabs/Dialog/Sheet/Toast 的共享组件页补齐移动档（Props/用法/触控/读屏/减动效/依赖要求 + 截图或录屏）；平台矩阵状态与未验证项更新；llms 双语、axe 与视觉基线通过 | M5

### M6 · 桌面端验证

- [x] MP-T27 `apps/desktop-smoke` Electron 验证夹具 | Acceptance: 最小 Electron 应用加载 `@visible-ui/react` + `@visible-ui/charts/web` 页面；`contextIsolation: true`、`sandbox: true`、`nodeIntegration: false` + 最小 preload；macOS 本机可启动并产出截图/控制台无错误证据；Windows/Linux 运行说明与未验证标注写清；UI 包不新增 Node/Electron 依赖 | M6
- [x] MP-T28 桌面端接入指南与平台支持矩阵 | Acceptance: `01 开始` 新增 `桌面端`（`/start/desktop`）双语页：Electron 接入/安全基线/主题与字体/键盘悬停/打包边界、Tauri 定位与未验证声明、平台×能力×验证状态矩阵（Chromium/WebKit、Windows/Linux/macOS、Web/Mobile/Charts）；Chart/快速开始/组件页链接到它；llms、SEO/i18n、axe、视觉基线通过；侧栏只新增该页 | M6

### M7 · 总验收

- [x] MP-T29 多端全量门禁与回归 | Acceptance: 根脚本纳入 charts/native 单测、类型检查、构建与 `check:size`（或独立 `check:charts` / `check:native` 并在 README 记录）；`pnpm check` 全绿；新增/刷新 docs 视觉基线；README/CONTRIBUTING/architecture/roadmap/CHANGELOG/changeset 同步；Web 原 30 组件 API/视觉/体积预算不回归 | M7
- [x] MP-T30 最终验证记录与交付收尾 | Acceptance: 在本 Blueprint 记录真实命令、环境、测试计数、基准结果与未验证项（真实设备/系统/读屏/浏览器引擎、Windows/Linux Electron、Tauri 等）；无临时产物；工作区干净；本地提交（不 push，等待主人明确指令） | M7

## 6. Acceptance Criteria（整体）

1. 第 1–5 节所有目标与任务验收有可复查证据；未实现/未验证项显式列出，不冒充通过。
2. `pnpm check` 与新增多端门禁全绿；Web 现有测试、axe、llms、对比度、体积与视觉基线的变化都有记录。
3. `@visible-ui/charts` 的 `/core` `/web` `/native` 均从同一 Scene 契约出发；基础预设与高级原语可组合且有双端测试/基准/文档。
4. `@visible-ui/native` 子路径组件、`apps/native-smoke` 与文档移动档一致；Skia v3 与 Reanimated/GH 只在按需子路径，不污染基础原语。
5. 桌面端以 WebView 壳复用 Web 渲染器；Electron 夹具 macOS 实跑证据；平台矩阵如实标注 Windows/Linux/Tauri 状态。
6. 侧栏只新增 `Chart` 与 `桌面端` 两项；平台切换在右侧正文顶部、URL 可深链、键盘可达、双语与 llms 同步。

## 7. Risks & Assumptions

- **范围大、跨端链路长**：按 M1→M7 依赖顺序推进，每个里程碑先冻结契约（Scene/两档 API、native 主题/浮层约定）再写渲染器/组件；不在 M2 之前写渲染实现。
- **Skia v3 新且门槛高**：Graphite/Dawn 要求 New Architecture、RN ≥ 0.79、iOS 15.1+、Android minSdk 26 + Vulkan 1.1、Development Build；Expo Go 不可用；实际 Android 设备/模拟器可用性未知，未测硬件与平台必须列未验证。测试固定实测通过的 `3.x` 版本范围，不把 v2 `@shopify/react-native-skia` 混入。
- **真机/读屏验证边界**：本机环境已覆盖 macOS/Chrome、Electron 与一台 iPhone 12 真机；Android 真机、VoiceOver/TalkBack 实机读屏、Windows/Linux Electron、Tauri、Safari/Firefox 等未跑过就不写“已验证”。
- **性能判断纪律**：不先许愿 60fps 或毫秒数；先写可复跑基准、记录环境与结果，再定阈值与预算；避免把实验室数据外推成所有设备。
- **桌面端跨平台差异**：Electron 统一 Chromium 风险最低；Tauri 存在 WKWebView / WebView2 / WebKitGTK 三引擎差异，延后且需单独验证；UI 包不得依赖 Node/Electron，以免锁死未来壳。
- **文档切换与 SEO**：`?platform=mobile` 默认 Web 预渲染，canonical 不分裂；llms 与普通文档、视觉基线、测试同步，不让移动档成为孤岛。
- **体积与依赖**：charts/web 不能把 Skia/CanvasKit/第三方图表库带进 Web；charts/native 的可选 peer 需在 package 中正确声明 `peerDependenciesMeta`，确认 `/core` `/web` 使用端无需安装 RN/Skia。
- **假设**：主人 2026-12-24 确认「全部 OK」的四项方向——桌面=WebView 壳为主、Electron 先行、Native iOS+Android 先行、文档 `Web / 移动端` 两档 + 桌面指南与平台矩阵；其余细节可由本 Blueprint 约束下在执行中测试调整，偏航按 L1/L2/L3 处理。

## 8. Change Log

- **v0.1** 2026-12-24 — Shape 初稿（draft）：汇总多轮决策（Package-first、Skia v3 可选 peer、Blur 不做、charts 独立包 `/core /web /native` 两档 API + 首批图表、Native 首批组件切片、桌面 Electron 先行、文档平台切换与侧栏边界），形成 M1–M7 与 MP-T1–MP-T30 任务/验收/V&V 计划；等待主人 `blueprint confirmed` 后定稿为 v1.0 进入 Forge。
- **v1.0** 2026-12-24 — 主人确认 Blueprint 并指令进入 Forge；状态改为 confirmed v1.0，按 MP-T1–MP-T30 执行。

## 9. Forge 执行与验证记录（2026-12-24）

### 9.1 环境与实测命令

- 环境：macOS arm64（Apple M4 / 10 核），Node v24.22.0，pnpm 11.7.0，Chrome 159（Playwright `channel: "chrome"`），Electron 45.0.0（本机既有二进制，经 `ELECTRON_BIN` 复用；fixture 的 `electron@45.8.2` 二进制下载超时，未安装到 fixture），真机 iPhone 12（iPhone13,2，iOS 27.2.1，Xcode 27.2，Apple Development 团队 `7NZP53ZJ4D`，有线配对 + Developer Mode 已启用）。
- 单测：`pnpm test` → **226** 通过：tokens 6、icons 5、react 137（25 文件）、charts 55（3 文件：core 29、web 18、native 8）、native 组件 19（1 文件）+ native theme 4（Node test）。`pnpm typecheck` 全绿（react / charts / native / docs）。
- 对比度：`pnpm check:contrast` → **194 / 194** 通过（新增 chart 系列/轴/十字线/标签/边界配对，Light/Dark 均满足）。
- 构建：`pnpm build` 全绿；docs `prerender` 生成 **84** 静态页（42 路由 × 2 语言）+ 404 + sitemap（84 URL）+ robots。
- docs：`pnpm docs:generate` → 84 篇 Markdown + 2 个索引（移动端页面含 `## Mobile (React Native)` / `## 移动端（React Native）` 章节）；`pnpm docs:check` → **84 页 + 2 索引一致，254 条站内链接有效**；`check:seo` 84 页通过；`check:i18n` 42 路由 × 2 语言通过；`check:style-prompt` 通过（30 个 `@visible-ui/react` 组件、271 CSS 变量、94 引用；Chart 属于独立 charts 包，不计入 React 提示词清单）。
- 体积/边界：`pnpm check:size` 通过。React 基线保持 JS 85.17/90 kB raw、20.09/21 gzip，CSS 67.62/75 kB raw、8.80/10 gzip；Charts `/core` 36.96/40 kB raw · 10.55/12 gzip、`/web` 82.83/90 · 21.82/24、`/native` 78.18/85 · 21.17/23、`charts.css` 3.30/4 · 0.95/1.2；Native 全部 JS 52.67/60 · 11.61/13，最大子路径 Sheet 15.88/18 · 4.70/5.5；`/core` 不含 React、`/web` 不含 RN、`/native` 不含 DOM/React DOM；native 14 组件 + theme 子路径输出齐全、根入口保持纯数据、静态原语不引入 Skia/Reanimated/GH。
- docs E2E（`pnpm --filter @visible-ui/docs exec playwright test`，运行于本仓库 dev server；preview 预览在 clean URL 与 SSR 上存在仓库既有环境限制，已在未验证项注明）：**251 passed** —— 42 路由双语渲染/无横向溢出/旧 hash 重定向/搜索与主题切换；axe **193 次检查 0 critical/serious**（42 路由 ×2 语言 ×2 模式 =168 + 8 个打开浮层 + 17 个移动档页面检查）；**60 张视觉基线**（既有基线全部刷新 + 4 张新增：chart light/dark、desktop guide、platform mobile button）；平台切换 6 条测试（切换/URL/刷新保持/侧栏 42 项不变/键盘/语言切换保留/不支持页无切换/Chart 页/Desktop 页/移动档全部 axe）；交互回归覆盖原有组件、Pattern、CodeBlock、风格提示词复制等。
- 跨引擎烟雾（`pnpm --filter @visible-ui/docs check:cross-browser`，2026-12-25 新增）：Chrome 159.0.8154.113、Firefox 162.0.1、WebKit 27.2 三个引擎各 11 项检查、共 **33 项全部 PASS**、0 页面错误——首页与 Visible Field、Button 页与右侧平台切换点击、Chart 页 5 张图表（SVG + 密集 Canvas 自动切换）、键盘 Tooltip、深/浅色切换、Chart 移动档、Desktop 指南、无横向溢出；仍不等于真实 Safari/Firefox 手工指针/输入法与真实读屏验收。
- 浏览器交互更新耗时（`pnpm --filter @visible-ui/docs bench:charts-ui`，结果 `docs/internal/research/charts-perf/ui-results.json`）：Chrome 159 / 1280×900 / 60 次迭代，keydown → tooltip/live region 更新 → 一帧 rAF；SVG 折线中位 33.4 ms（p95 36.1）、SVG 柱状 33.3 ms（p95 35.0）、1,200 点 Canvas 折线 33.4 ms（p95 36.5）；中位数接近两帧等待量级，三者差异 <1 ms，说明交互覆盖层开销不随 6→1,200 点明显增长；含等待帧时间，不是纯 JS/GPU 剖析，也未测低端设备。
- 图表基准：`pnpm --filter @visible-ui/charts bench` → 记录于 [`docs/internal/research/charts-perf/REPORT.md`](research/charts-perf/REPORT.md) 与 `results.json`；基线 `packages/charts/bench/baseline.json`。环境 Apple M4：line-100 0.1521 ms、line-1000 1.2187 ms、line-10000（LTTB→1,160 点）13.7254 ms、line-10000 raw 16.9506 ms（6 次迭代，噪声大）、20/100 柱 0.0441/0.1519 ms、donut 0.0113 ms；渲染器证据：100 点 158 图元→SVG，1,000 点 1,064 图元→Canvas，10,000 点（降采样后 1,209 图元）→Canvas，预算 600 由实测支撑。降采样核心耗时收益不稳定，确定收益是输出点数 −88%。
- 桌面端：`apps/desktop-smoke` 在 macOS 上以 Electron 45.0.0 运行冒烟通过（`ELECTRON_BIN=… pnpm smoke`）：`smoke-result.json` 检查全 true（ready、securePreload：`contextIsolation/sandbox` 且无 Node access、3 个 `.vis-button`、Card、2 个 `.vis-chart`、渲染器 `svg`、宽度 998、`consoleErrors=[]`），截图 `screenshots/desktop-smoke.png`；渲染工作区包的已构建 dist（单一 React 实例 alias 修复重复 hook 报错后通过）。
- 原生端：`packages/charts` 的 native 测试用 jsdom + mock `react-native` / `react-native-skia` 验证基础预设、高级组合、无障碍 `adjustable` 动作/aria-valuetext（mock 映射）、Skia 元素翻译；`packages/native` 用 jsdom + mock RN 验证主题 Provider、14 个组件、按钮 loading/busy、Field 错误关联、Checkbox mixed、Tabs、Dialog/Sheet 关闭、Toast 队列/计时/操作、触控尺寸 token（minTouchTarget 44 / hairline 1 / 0 圆角）。
- Fixture Jest/RNTL/Skia 环境（2026-12-25）：`apps/native-smoke` 接入 `jest@30.5.2`、`jest-expo@58.0.18`、`@testing-library/react-native@14.1.1`、`test-renderer@1.3.0`、`@types/jest@30.0.0`，配置 `jest.config.js` + `jest.env.js`（继承 jest-expo nativeEnvironment，加载 CanvasKit WASM 并应用 `react-native-skia/jestSetup.js`；映射 workspace ESM dist 与单一 React/RN/Skia 实例）；`pnpm test` → **2 suites / 3 tests passed**（gallery 渲染 + Preview 触发 Toast；Dialog 打开并通过关闭按钮关闭；Line/Bar/Donut 渲染出可访问 adjustable 摘要）；`tsc --noEmit` 通过；`expo export` 维持 iOS 873 / Android 871 modules（各 2.1 MB `.hbc`）。<br>真机 `apps/native-smoke`（2026-12-25）：根因修复——旧 bundle 因 Metro 解析出两份 `react-native`/`AppRegistry`（1,725 modules）导致 iOS 启动即崩 `Invariant Violation: "main" has not been registered`；`metro.config.js` 固定 `nodeModulesPaths` 到 fixture 的 `.pnpm/node_modules` 并设 `disableHierarchicalLookup = true`，同时把 `babel-preset-expo@58.0.32` 列为直接 devDependency（Xcode `Bundle React Native code and images` 阶段需要），之后 `expo export` 为 iOS **873 modules / 2.1 MB `.hbc`**、Android **871 modules / 2.1 MB `.hbc`**，`tsc --noEmit` 通过。真机 iPhone 12（iPhone13,2，iOS 27.2.1，Xcode 27.2，团队 `7NZP53ZJ4D`）：`xcodebuild -workspace ios/VisibleUINativeSmoke.xcworkspace -scheme VisibleUINativeSmoke -configuration Release -destination id=00008101-000879893441001E -allowProvisioningUpdates DEVELOPMENT_TEAM=7NZP53ZJ4D CODE_SIGN_STYLE=Automatic build` → **Build Succeeded**（0 error / 2 warnings）；`devicectl device install app` + `process launch` 成功。通过 macOS Device Hub 真机镜像窗口（`iPhone`，iOS 27.2.1）发送真实触控/拖拽验收：整页滚动、Tabs 切换（Overview → Activity，截图 OCR 确认 “Activity panel content.”）、Dialog 打开 + Cancel 关闭、Sheet 打开 + 拖拽把手关闭、Toast 触发/显示（4s 自动消失）、Line/Bar/Donut/高级 Chart 触摸拖动出现十字线与 Tooltip、系统 Light→Dark 实时切换（并验证状态栏浅色文字），Skia v3 图元在真机 Canvas 上实际渲染；证据 `apps/native-smoke/evidence/`：9 张设备截图（`ios-gallery-light.png`、`ios-gallery-dark.png`、`ios-charts-light.png`、`ios-charts-dark.png`、`ios-chart-tooltips-dark.png`、`ios-charts-tooltips-dark.png`、`ios-dialog-light.png`、`ios-sheet-light.png`、`ios-toast-light.png`）+ 25.5s 录屏 `ios-interactions.mp4`（808×1600 H.264，macOS Device Hub 窗口录制，含 iPhone 外框与设备标题；`devicectl device capture screen-record` 对该设备返回不支持 error 1001，且录屏无声）。未测 VoiceOver/TalkBack 实机读屏、AppState 后台/离屏停画、减动效、Android 真机；原生逐帧 FPS/JS-UI 线程剖析未采（已补 App Launch 生命周期与 1s 粒度 CPU/内存/线程观测，见下条）。
- 真机性能观测（2026-12-25，`docs/internal/research/charts-perf/device-ios.md`）：iPhone 12 / iOS 27.2.1 Release 构建，`xcrun xctrace record --template 'App Launch'` → 生命周期从 0.483217s 到 `Initial Frame Rendering` 结束 0.628590s 合计 **145.37 ms**（`Initial Frame Rendering` 3.16 ms，`Foreground – Active` 0.630842s 开始；单次采样，原生阶段不等于 React 内容首绘）；`Activity Monitor` 16s（1s 采样，期间 3 次滚动拖拽）：首秒 30.9% CPU / 311.87 ms CPU time，`Memory` 峰值 72.88 MiB（稳定 ≈67.4 MiB）、`Real Mem` 峰值 103.31 MiB、`Real Private Mem` 11–30 MiB 波动、线程 18–19（空闲 14–15），滚动样本 CPU 11.7–14.4%（6 核 A14 总量）、空闲 0.0–0.3%；样本含 Device Hub 镜像编码开销；仍缺逐帧 FPS、JS/UI 线程帧剖析、Animation Hitches、多轮冷启统计与 Android 真机。

- 根门禁：`pnpm check` 的非 E2E 阶段全部通过（单测 226、对比度 194、构建/预渲染 84、typecheck、check:size、docs:check、check:style-prompt、check:seo、check:i18n）；首次合并运行中 E2E 250/251 通过，1 条既有 dialog 读屏测试在 `waitForTimeout` 处遇到浏览器上下文意外关闭（单独重跑通过），随后独立完整重跑 E2E **251 / 251 passed**（4.9m）。在最终清理后的工作区再次完整运行 `pnpm check`：**exit 0 全绿**（`pnpm check` 内 E2E 251 passed，5.0m）。末尾清理 charts 未使用的可选 peer（仅保留 `react` / `react-native` / `react-native-skia` 为可选 peer，移除未使用的 `@visible-ui/native`、`@visible-ui/tokens`、Reanimated/GH peer 声明）后重新执行 `pnpm install`、`pnpm typecheck`、`pnpm test`（226 通过）、`pnpm check:size`、`pnpm docs:check` 全部通过。
### 9.2 任务完成状态

- **已完成（[x]）**：MP-T1、T2、T3、T4、T5、T6、T7、T8、T9、T10、T11、T12、T13、T14、T15、T18、T19、T20、T21、T22、T23、T24、T25、T26、T27、T28、T29、T30。
- **部分完成（保持 [ ]，原因见 §9.3）**：MP-T16（触控/读屏动作/AppState 后台停画/Skia 不可用降级已实现并由 mock 测试覆盖；真机触摸交互/Sheet 拖拽/Dialog/Toast/图表十字线 tooltip 已录屏验证；未用 Reanimated/GH，离屏停画未单独实现；VoiceOver/TalkBack 实机读屏动作、AppState 后台停画、减动效未验）、MP-T17（Core 基准与 Web 阈值已记录；真机渲染已确认，并补 App Launch 生命周期 145.37 ms / `Initial Frame Rendering` 3.16 ms 与 Activity Monitor 1s CPU/内存/线程观测（`docs/internal/research/charts-perf/device-ios.md`）；逐帧 FPS、JS/UI 线程帧剖析、Animation Hitches、多轮冷启统计与 Android 真机未测）。

### 9.3 偏差与未验证项（不得当成完成）

1. **原生浮层未引入 Reanimated 4 / Gesture Handler**：Sheet/Dialog/Toast 使用 RN 内置 `Modal` / `Animated` / `PanResponder` 与 `AccessibilityInfo` 减弱动效监听；因此 `@visible-ui/native` 仅 peer `react` / `react-native`，未声明或拉取 Reanimated/GH。原因：保持静态包轻量与无需 Babel/原生插件即可用；后续若真实拖拽帧率不达标再按需引入。
2. **Native 图表交互不用 Reanimated shared value**：直接使用 RN responder 事件 + 状态选择最近点/扇区，静态 Scene 主体不变、覆盖层独立重绘；无障碍用 `accessibilityRole="adjustable"` + increment/decrement/activate actions 与 `accessibilityValue`。AppState 后台暂停渲染已实现；离屏暂停未单独实现（RN 视图在滚动中默认保持挂载）。
3. **`apps/native-smoke` 已做真机渲染与交互验证，仍有未覆盖项**：独立安装（`--ignore-workspace`，lock 与 `.gitignore` 已提交）、`tsc --noEmit`、`expo export --platform ios --platform android` 通过（修复后 iOS 873 modules / Android 871 modules，各 2.1 MB `.hbc`）。真机 iPhone 12（iPhone13,2，iOS 27.2.1，Xcode 27.2）Release `xcodebuild` 成功（0 error / 2 warnings）、`devicectl` 安装启动成功；通过 Device Hub 镜像窗口发送真实触控，验证了滚动、Tabs 切换、Dialog 开/Cancel 关、Sheet 开/拖拽把手关闭、Toast、图表触摸十字线/Tooltip 与 Light↔Dark 实时切换；截图与录屏见 `apps/native-smoke/evidence/`（9 张 PNG + 25.5s `ios-interactions.mp4`）。此前 iOS 启动即崩的根因是 Metro 解析出两份 `react-native`/`AppRegistry`（1,725 modules），已用 `metro.config.js` 固定 pnpm store + `disableHierarchicalLookup = true` 并补 `babel-preset-expo` 直接依赖修复；最终验收全部在真机完成、未使用模拟器。录屏通过 macOS Device Hub 窗口 `screencapture -v -l` 采集（含 iPhone 外框、设备标题与蓝色镜像指示，`xcrun devicectl device capture screen-record` 对该设备返回 error 1001 不支持，录屏无声）。仍未验证：VoiceOver/TalkBack 实机读屏与 adjustable 操作、AppState 后台/离屏停画、减动效、软键盘交互、Android 真机、原生首绘/帧耗时/内存采样；`packages/native` / `packages/charts` 的 226 单测 + mock 不能替代这些项目。`apps/native-smoke/README.md` 给出运行命令与本次实测记录。
4. **Electron 版本**：fixture 的 `electron@^45.0.0` postinstall（45.8.2 二进制）从 GitHub CDN 下载极慢（3 分钟仅 ~7.6MB）已中止；冒烟用本机既有 Electron 45.0.0 二进制（`ELECTRON_BIN`）实际运行并通过。Windows/Linux Electron 与 Tauri（WKWebView/WebView2/WebKitGTK）未运行；Tauri 仍属延后项。
5. **图表性能**：Web 端已补 Chrome 桌面交互更新耗时（keydown → tooltip/live 更新 → rAF：SVG 33.4/33.3 ms、Canvas 33.4 ms 中位，p95 35–36.5 ms；见 `docs/internal/research/charts-perf/REPORT.md` §5），但包含帧等待、不是纯 JS/GPU 剖析，也未测低端设备与内存；Core 基准只在 Apple M4 单机 Node 24 上采样。原生 Skia 真机渲染已由截图/录屏确认，并补 App Launch 生命周期（145.37 ms；`Initial Frame Rendering` 3.16 ms）与 Activity Monitor 1s 采样（`Memory` 峰值 72.88 MiB、`Real Mem` 峰值 103.31 MiB、滚动样本 11.7–14.4% CPU、18–19 线程；见 `device-ios.md`，含镜像编码开销）；逐帧 FPS、JS/UI 线程帧剖析、Animation Hitches、多轮冷启统计与 Android 真机仍未测。
6. **预览服务器 clean URL（2026-12-25 已修复）**：`apps/docs/vite.config.ts` 的 `cleanUrlPreviewMiddleware` 在 `vite preview` 启动时把无扩展名路径解析到预渲染的 `<path>/index.html`（含 `/zh/...`），缺失路由返回对应语言的 `404.html` 且带 404 状态；`/`、`/zh/` 与 `.txt/.md` 静态资源仍走原中间件。此前 `vite preview` 对 `/components/button`、`/zh/components/button` 回退到根 `index.html`，CI（Ubuntu + Chromium）直接预览会触发 SSR/客户端 hydration 文本不一致（#418）；修复后在 `vite preview` 上用 `CI=1` 跑全量 Playwright：**251 passed**（含 `tests/docs.spec.ts` 16 条、全部英文路由/404/语言切换与 60 视觉基线的流程；CI 下按配置跳过像素对比）。公开部署按 `vercel.json` / 静态目录索引配置即可。
7. **未验证项（更新）**：Chrome / Firefox 162 / WebKit 27.2 的自动跨引擎烟雾均已通过（33 项检查、0 页面错误），但真实 Safari/Firefox 应用手工指针/输入法/可视化差异与真实读屏（VoiceOver/NVDA/JAWS/TalkBack）仍未人工验收；`apps/native-smoke` 已在 iOS 真机完成 Release 构建/安装/触控交互/截图/录屏（iPhone 12，iOS 27.2.1），并采 App Launch 生命周期与 1s 粒度 CPU/内存/线程观测，但 VoiceOver/TalkBack 实机读屏、AppState 后台/离屏停画、减动效、Android 真机、软键盘、原生逐帧 FPS / JS-UI 线程帧剖析仍未验；npm 发布（包仍 0.1.0、未发版）待后续 Shape 裁决。
8. **样式细节/文案**：本轮无 Blur/Skia Web WASM；Chart 属于独立 charts 包，`check:style-prompt` 的 30 组件清单仍指 `@visible-ui/react`；`apps/docs/src/content/start/style-prompt.ts` 未把 charts 包写入提示词（后续若需要单独补充）。
9. **收口裁决（2026-12-25）**：主人决定推迟 MP-T16/T17 的剩余设备/性能验证（VoiceOver/TalkBack 实机、AppState 后台/离屏停画、减动效、逐帧 FPS/JS-UI 线程剖析、Animation Hitches、多轮冷启、Android 真机），按现状收尾并交付；28/30 完成、2 项部分完成与全部未验证项保持列明，不视为通过。
- **v1.1** 2026-12-24 — Forge 执行：M1–M7 实现并验证；新增 charts（core/web/native + 基准）、native 14 组件 + theme Provider、docs 平台切换/Chart/Desktop/移动档/llms、两个独立夹具与 Electron 冒烟；226 单测、194 对比度、251 E2E、60 视觉基线；部分任务（设备/Expo/原生性能/录屏）保持未勾选并在 §9.3 列出；未 push。
- **v1.2** 2026-12-24 — 最终清理 charts 未使用可选 peer 后复跑 `pnpm check` exit 0 全绿（251 E2E）；Blueprint 验证记录补全，工作区本地提交（未 push）。
- **v1.3** 2026-12-25 — 真机验证：修复 Metro 重复 React Native（873/871 modules）、`apps/native-smoke` 在 iPhone 12 (iOS 27.2.1) Release 构建/安装/触控验收，采集 9 张设备截图 + 25.5s 录屏；MP-T18、MP-T26 勾选为完成，MP-T4/T15/T16/T17 保留部分完成并写明剩余项；未 push。
- **v1.4** 2026-12-25 — 收尾：`apps/native-smoke` 补 Jest-expo + RNTL + react-native-skia Jest 环境（CanvasKit）测试通过（2 suites / 3 tests），MP-T4、MP-T15 勾选为完成；补真机 `xcrun xctrace` 观测（App Launch 生命周期 145.37 ms / Initial Frame Rendering 3.16 ms；Activity Monitor 1s: Memory 峰值 72.88 MiB、Real Mem 峰值 103.31 MiB、滚动 11.7–14.4% CPU、18–19 线程），记录于 `docs/internal/research/charts-perf/device-ios.md`，MP-T17 保持部分完成；剩余部分完成项仅 MP-T16、MP-T17；未 push。
- **v1.5** 2026-12-25 — 收口裁决：主人决定推迟 MP-T16/T17 剩余设备/性能验证，按现状收尾并 push；交付状态 28/30 完成 + 2 项部分完成（未验证项保持列明）。
- **v1.6** 2026-12-25 — 修复 GitHub CI：重新生成 32 个过期 llms 页面（16 个移动档页面 × 中英）；`vite preview` 增加 clean URL 中间件（预渲染目录索引 + 本地化 404），本地用 preview 跑全量 Playwright 251 passed；新增 `docs/internal/shape-v0.7.md` 20/10 路线 shaping 草案（待裁决）。
