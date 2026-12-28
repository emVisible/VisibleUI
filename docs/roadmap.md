---
status: confirmed v1.0
date: 2026-12-23
tier: standard
---

# VisibleUI 路线 Blueprint（v0.3 → v0.4 → v0.5）

> 依据：[`research/roadmap-2026-12/REPORT.md`](internal/research/roadmap-2026-12/REPORT.md)、[`research/roadmap-2026-12/EVIDENCE.md`](internal/research/roadmap-2026-12/EVIDENCE.md)、初研 [`research/REPORT.md`](internal/research/REPORT.md) / [`research/EVIDENCE.md`](internal/research/EVIDENCE.md)、[`blueprint-v0.2.md`](internal/blueprint-v0.2.md)。
> 本文同时是「完整路线文档」与 v0.3 的 Shape Blueprint：v0.3 写成可执行任务；v0.4 / v0.5 写全目标、范围、技术选择、里程碑、任务与验收，但都带进入门，未过门不启动。
> 状态：**confirmed v1.0**（2026-12-23 主人指令 `forge`）。给接手 LLM / 合作者：先读本文摘要与附录 A，完整证据链在 `research/` 下两份 EVIDENCE。
>
> **2026-12-24 后续：** v0.6 多端扩展（`@visible-ui/native` 组件、`@visible-ui/charts`、桌面 WebView 指南与平台切换文档）已按 [`blueprint-platforms.md`](internal/blueprint-platforms.md) 进入 Forge；其中 RN 切片/图表部分取代本文件 v0.5 的 defer 记录，eject/registry/MCP/Skills 仍延后。

## 摘要（给接手者的一页上下文）

**定位**：VisibleUI 不做「80+ 组件的通用企业组件库」，而做 **「契约清晰、性能默认、白盒可组合、每个模式都有真实验收」的编辑式 Web 设计系统**。组件数量是结果，不是起点；下一阶段的价值在架构边界、性能默认值、表单/数据闭环与可验证文档。

**不可交换的独有特点**：
1. 单一主题 `Visible`（Light / Dark），不做多主题预设；
2. Axis × Stoa 锐利编辑风：0 圆角、发丝边框、无阴影、暖纸/暖黑、灰紫强调、衬线 500 展示 + 等宽数据；
3. DTCG 单一 token 源 → CSS / TS / RN theme，配 128 组对比度门禁；
4. Base UI 行为原语 + 自有 token-only CSS，零运行时样式注入；
5. 自建 Vite + React 陈列室，固定「实时示例 / 状态 / Props / 无障碍与键盘 / Do-Don't」+ Playwright/axe/严格视觉基线；
6. 个人多仓长期复用：小而准、低依赖、可检查，不变成 Tailwind/universal/企业平台的重型插件。

**当前基线（v0.2，commit `73c4c37`）**：21 个 React 组件；98 条单测（react 83、tokens 6、icons 5、native 4）；128 组对比度；96 条 E2E（26 路由、axe 0 critical/serious、28 张视觉基线）；`@visible-ui/react` JS 36.54 kB / 6.85 kB gzip，CSS 40.49 kB / 5.43 kB gzip；`@visible-ui/icons` 42.69 kB / 9.29 kB gzip；`@visible-ui/native` 5.84 kB / 1.69 kB gzip。已知未验证：仅 Chrome 159 / macOS；Native 仅主题数据；真实读屏、Safari/Firefox 未测。

**当前最贵的缺口（不是组件数量）**：无 `"use client"` 边界且 Vite 单入口打成单个 `dist/index.js`；`exports` 只有 `.` 与 `./styles.css`，无单组件 subpath；无单组件导入体积实测/CI 预算；无 Next App Router/RSC 夹具；无 Field/Fieldset 字段语义层；Alert/Dialog/Link 默认英文文案硬编码；CSS 无 `@layer` 与公开组件变量契约；docs 无 llms.txt/结构化导出；无 Toast/Drawer/Combobox/DataTable 等任务闭环组件；RN 只有 token。

**推荐方向 A「契约先行的白盒 Web 设计系统」**：v0.3 先补契约/边界/门禁（不铺组件），v0.4 用真实任务驱动表单/浮层/数据/Pattern 闭环，v0.5 按真实移动端与分发需求决定 RN 切片与 AI/生态能力。方向 B（copy-to-own 唯一分发）、C（universal runtime）、D（企业大而全）的收益/代价见 §1.3 与附录 A。

---

## 1. 目标与非目标

### 1.1 路线总览

| 阶段 | 主线 | 进入条件 | 退出 / 验收 | 内容深度 |
|---|---|---|---|---|
| **v0.3 基础契约** | RSC/客户端边界、保留模块与 subpath 导出、单组件导入/体积门禁、白盒组件契约、CSS `@layer`/组件变量、轻量 i18n、Field/Fieldset 表单底座、Next/Vite 消费验证 | v0.2 已验收；本文确认 | §6 中 v0.3 验收全部通过 | 可执行任务（本轮） |
| **v0.4 任务闭环** | 以一个真实任务页为验收对象，补 Combobox/NumberField/Toast/Drawer/Sheet/DataTable 组合与 Pattern 文档；高级控件按需内部接 React Aria | v0.3 全部退出门通过；选定真实任务页；确认高级行为层策略 | §6 中 v0.4 验收全部通过；真实任务页不写行为补丁 | 可执行任务（过门后另开 Forge） |
| **v0.5 跨端与生态** | 按真实需求决定 RN 组件切片；按调用频率决定 Markdown/`llms.txt`/MCP/eject/registry；统一 token 与 API 语义 | 两个以上真实移动端应用需要组件，或多次跨仓 customization/分发需求；完成判定 | §6 中 v0.5 验收全部通过；无触发则记录 defer | 可执行任务（过门后另开 Forge） |

### 1.2 v0.3 目标（本轮）

| # | 目标 | 可核对方向 |
|---|---|---|
| G1 | 放大独有特点，不改视觉语言 | 单一主题、Axis × Stoa、DTCG 单一源、Base UI + 自有 CSS、零运行时、文档即陈列室全部保留 |
| G2 | RSC / SSR 默认可用 | 客户端模块有 `"use client"` 边界；构建保留模块边界；Next App Router 夹具可由 Server Component 直接消费 |
| G3 | 性能成为默认属性 | 单组件导入真实裁剪；整包 JS/CSS gzip 预算进入 CI；CSS 继续只走原生 CSS + 变量；不引入运行时 CSS-in-JS |
| G4 | 白盒组合成为公共契约 | slots、状态 data 属性、`className`/`style`/`ref`/`render` 合并规则写清；新组件不再做不可拆黑盒 |
| G5 | 表单与文案不再各写一遍 | Field/Fieldset 字段语义层基于 Base UI（不自建表单状态库）；默认文案集中可覆写 |
| G6 | 文档、测试与后续路线可继续 | 新契约/表单/i18n 有文档页与验收；v0.4/v0.5 的进入门和任务写清，不偷跑 |

### 1.3 v0.4 目标（任务闭环）

| # | 目标 | 可核对方向 |
|---|---|---|
| G7 | 真实任务跑通 | 选定一个真实任务页（设置表单 / 数据表筛选 / 类似真实自用页面），用 VisibleUI 无需行为补丁完成；空/载/错/成功/禁用状态齐全 |
| G8 | 表单与反馈闭环 | Field/Fieldset 之上补 Combobox（异步/多选）、NumberField、Toast、Drawer/Sheet；原生校验、服务端错误、pending 状态、RHF/TanStack 集成说明；不绑定表单状态库 |
| G9 | 数据展示不污染核心 | `Table` 保持纯语义；DataTable 以组合/Pattern 方式提供排序/筛选/分页；虚拟滚动仅在真实大数据用例出现后引入；键盘/读屏/密度/空态/错误态可验收 |
| G10 | Pattern 成为一等公民 | 新增 Settings、表单错误、破坏性确认/撤销、表格工具栏/筛选/空错态、命令面板等任务级 Pattern 文档；每页有真实 demo、键盘/读屏、Do/Don't、性能/状态注意 |
| G11 | 高级控件边界明确 | 日期/日历/OTP/Password/Command palette 等条件型控件仅在试点需要时做；若 Base UI 不足，内部用 React Aria 适配，对外仍是 VisibleUI API，不泄漏双行为 API |
| G12 | 延续性能与无障碍门禁 | 新组件遵守 CSS 动画/reduced-motion/零运行时；体积预算、axe、视觉基线、RSC 边界、subpath 导入全部继续过 |

### 1.4 v0.5 目标（跨端与生态，按证据触发）

| # | 目标 | 可核对方向 |
|---|---|---|
| G13 | 跨端一致性有契约 | RN 组件若启动：共享 DTCG token、平台尺寸/字号、状态语义与 API 命名；原生触控目标/读屏/reduced-motion/性能实测；不把「同 token」误说成「同像素」 |
| G14 | 生产级移动端证据 | 核心 RN 组件切片（Button/Text/Field/Card/Badge/Tabs/Sheet/Toast 等最小集）在真实/模拟 Expo/RN 新架构环境（Reanimated 4）验证；记录 bundle/渲染/交互/空白/错误态证据与未验证项 |
| G15 | AI 可读与可发现 | 从 docs 单一源生成 Markdown 页面与 `llms.txt`，有 stale 检查；只有真实 agent 调用需求出现才做 MCP/Agent Skills，不先造平台 |
| G16 | 分发选择有数据 | 若多仓出现复制/深度定制需求，按真实频次评估 eject/registry/copy 方案；实现最小 eject 产出时包含组件/样式/依赖/许可证/版本说明；不把 copy-to-own 变成唯一模式 |
| G17 | 可维护性与回退 | 所有新能力有清晰目录/导出/版本/回退说明；没有触发的分支明确记录 defer，而不是半成品残留 |

### 1.5 非目标（跨版本明确不做）

- **v0.3 不做**：Toast、Drawer/Sheet、Combobox/Autocomplete、NumberField、DatePicker、DataTable 高级功能、图表；这些属于 v0.4+（条件型组件见 1.3）。
- **v0.4 不做**：全量 75–80 个组件；重型 DataGrid/图表/看板/Rich Text/文件上传/完整命令面板平台；自建表单状态库；多主题；RN 组件；copy-to-own CLI/Registry/MCP。
- **v0.5 不做（除非真实触发并重新 Shape）**：universal runtime 作为默认地基；Tailwind/NativeWind/UniWind/Tamagui 作为核心依赖；全语言包；SaaS 级 Figma/DSM 同步；npm 自动发布；universal 一套代码强推双端。
- **不改变**：现有视觉语言（0 圆角 / 发丝边框 / 平面层级 / 暖纸暖黑 / 灰紫 / 衬线 500 + 等宽数据）；单一主题和 128 组对比度门禁；零运行时 CSS 方向；独立包结构（tokens/icons/react/native/docs）不拆散；不自动 push（需主人明确指令）。
- **不追求**：为了“高级”而引入运行时 CSS-in-JS、复杂配置/主题系统、大量第三方依赖、无真实场景的组件库存或平台服务。

### 1.6 候选池（不是任务，未排期）

以下来自初研组件目录与本轮路线但不进入 v0.3–v0.5 任务列表；只有真实场景出现时另开 Shape：Breadcrumb、Pagination、RadioGroup、Slider、ToggleGroup、Progress、Spinner、Avatar、HoverCard、ContextMenu/Menubar、DatePicker/Calendar、TimePicker、OTP/Password（可选）、FileUpload、Tree/Resizable/Sidebar/AppShell、Charts、Kanban、Rich Text、完整 Command Palette、拖拽排序、多语言包、高对比主题。

---

## 2. 成功标准（可验收）

### 2.1 v0.3（本轮）

| # | 成功标准 | 判据 |
|---|---|---|
| SC1 | RSC 边界生效 | `apps/rsc-smoke`（Next App Router）从 Server Component 导入并渲染组件构建通过；构建产物中客户端模块保留 `"use client"`；现有 21 组件导出与使用方式不回归 |
| SC2 | 单组件导入真实裁剪且可零配置安装 | 最小消费者只导入一个组件（如 `Button` subpath）生产构建不含未使用组件代码；根入口仍可导入；无需 Tailwind/PostCSS 配置即可用样式（自动或明确文档契约，在 §8 记录） |
| SC3 | 性能预算进 CI | 整包门槛：JS ≤ 45 kB min / 8.5 kB gzip、CSS ≤ 48 kB min / 6.5 kB gzip（超出须 §8 记录并经确认）；消费夹具与 docs 产物体积进入 `pnpm check`；现有 `check:contrast` 128 组通过 |
| SC4 | 白盒契约可核对 | 架构/CONTRIBUTING 写明 slots、状态 data、`className`/`style`/`ref`/`render` 合并规则；Button/Card/Dialog/Menu/Field 代表性测试通过；新代码不泄漏 Base UI 细节 |
| SC5 | CSS 契约可核对 | `visible-ui.css` 使用文档化的 `@layer` 顺序；`--vis-<component>-*` 变量有清单/示例；消费者覆盖测试通过；视觉基线仅因有意变更更新 |
| SC6 | 表单底座可用 | Field/Fieldset/FieldLabel/FieldDescription/FieldError 可组成完整表单示例（必填、错误、描述、禁用、服务端错误、RHF/TanStack 集成说明）；axe 0 critical/serious，键盘/焦点/ARIA 关联通过单测与 E2E |
| SC7 | i18n 入口可用 | 全局 messages/Provider 可覆写 Alert 的 Dismiss、Dialog 的 Close、Link 的 externalHint；单组件 props 优先；默认英文兼容现有测试 |
| SC8 | 文档与回归完整 | 新契约/表单/i18n/CSS 均有文档页；26 路由扩展后的路由/侧栏/搜索/固定章节/E2E/axe/视觉基线更新且全绿；`pnpm check` 全绿 |
| SC9 | 真实消费验证 | 最小 Vite 消费夹具 + `apps/rsc-smoke` 均使用打包产物（非源码路径/别名）完成一个含 Field 表单、错误态、文案覆写的页面；记录构建与体积结果 |

### 2.2 v0.4（任务闭环）

| # | 成功标准 | 判据 |
|---|---|---|
| SC10 | 真实任务页可用 | 选定任务页（设置表单 / 数据表工具栏 / 筛选页等）用组件库完成，不写行为补丁；空/载/错/成功/禁用/pending 状态齐全；键盘路径与读屏预期达标 |
| SC11 | 表单闭环完整 | Combobox（单/多选、异步/空/错/loading、键盘、Esc/焦点归还）、NumberField（步进/格式/校验/禁用）、Field 集成可用；RHF/TanStack Form 示例可运行；服务端错误/原生约束验证有测试 |
| SC12 | 反馈与浮层可用 | Toast（`role/status`、`aria-live`、队列/自动关闭/暂停、可关闭、action/promise 若做）与 Drawer/Sheet（placement、焦点陷阱/归还、Esc/遮罩、滚动锁、reduced-motion）通过单测、交互与 axe；CSS 动画无 JS 动画库 |
| SC13 | 数据组合可扩展 | `Table` 语义不变；DataTable 组合层支持排序/筛选/分页（按试点需要），保留空/载/错/选中/密度/键盘；大数据虚拟滚动仅在触发时引入且说明方案来源；无未授权重型依赖 |
| SC14 | 条件型控件决策落地 | 对 DatePicker/Calendar/OTP/Password/Command palette 等给出「实现或延后」记录；若实现，内部使用 React Aria 或评审通过的方案，外部 API 仍是 VisibleUI；日期/语言/键盘/读屏有测试 |
| SC15 | Pattern 文档完整 | 至少新增：Settings 页、表单错误/提交、破坏性确认/撤销、数据表工具栏/筛选/空错态、命令面板（若试点需要）；每页含实时可交互示例、状态、Props/契约、键盘/读屏、Do/Don't、性能/边界 |
| SC16 | 回归与发布门 | 新组件/页面的 Light/Dark 与关键状态截图基线经人工核对；axe 0 critical/serious；人工 a11y 清单（NVDA/VoiceOver 等可执行部分）与 Safari/Firefox smoke 记录；`pnpm check` 全绿；README/CONTRIBUTING/验证记录更新 |

### 2.3 v0.5（跨端与生态）

| # | 成功标准 | 判据 |
|---|---|---|
| SC17 | 跨端判定有据 | 记录真实移动端/分发需求、触发条件、选定方案（独立 RN adapter 优先；universal runtime 需实测 benchmark/包体后才可改选）与未选理由 |
| SC18 | RN 切片可运行 | 若启动：最小组件集共享生成 token 与 API 语义；在 Expo/RN 新架构（Reanimated 4 若用动画）真实/模拟环境渲染、交互、读屏/触控目标/减动效通过；有 bundle/渲染/内存/性能数据与未验证项 |
| SC19 | AI 可读产物不漂移 | 从 docs 单一源生成 Markdown 页面 + `llms.txt`（含标题/摘要/链接/分组）；CI 有 stale/链接校验；只有真实调用需求才加 MCP/Skills；生成物与源一致 |
| SC20 | 分发能力有门槛 | eject/registry/copy 能力仅在多仓需求达到决策阈值后实现；最小 eject 产出可独立编译/使用并带依赖/许可证/版本说明；否则记录 defer，不留下半套工具链 |
| SC21 | 文档与版本收口 | README 中英、CHANGELOG/迁移说明、验证记录、未验证项、回退说明完整；全部自动门禁通过；工作区干净（提交按主人指令，push 需明确授权） |

---

## 3. 技术方案

### 3.1 UX 方向（单一可执行选择）

**方向：继续 Axis × Stoa 的「克制的锐利编辑工具」**——平面层级（`bg.canvas → bg.surface → bg.raised` + 1px 发丝边框）、0 圆角、无阴影、暖纸/暖黑、单一灰紫强调、衬线 500 展示 + 无衬线 UI + 等宽数据。依据：初研 §6.3 与 v0.2 验证（L1–L5）；Rams 的克制/诚实、Vignelli 的信息组织作规范性方向；WCAG/APG/视觉基线作现代门槛。

- 新组件/状态只使用既有 token；不新增视觉主题或装饰风格；不引入新的圆角/阴影/动效性格。
- 交互状态优先 `:focus-visible`、`data-*` 与语义属性；动效只用 CSS transition/keyframes + `prefers-reduced-motion`；高频交互短/轻。
- Field/Fieldset、Toast、Drawer、DataTable 都沿用既有的间距/字体/表面/状态色，不因组件类型改变设计语言。
- 文档与组件呈现遵循「一页回答用途/状态/API/无障碍/Do-Don't」；Pattern 文档同理。

### 3.2 架构决策（主选 + 备选 + 理由）

| 领域 | 主选 | 备选 | 理由 |
|---|---|---|---|
| 行为层（v0.3） | 继续 Base UI 1.10（Form/Field/Fieldset 等薄封装） | 复杂国际化/日期/表格能力内部接 React Aria，不暴露第二套公共 API | 已落地且具备 Field/Form 原生验证与 `render` 合并；避免双行为层膨胀 |
| 构建与 RSC（v0.3） | 多入口输出（每组件入口 + 根入口），保留每个客户端模块的 `"use client"`；`exports` 增加 per-component subpath，保留根入口与 `./styles.css` | 若多入口异常：改 `preserveModules` 保留源模块边界，或 `tsc` ESM + 现有 CSS 流程；都必须过 Next 夹具与体积门禁 | 单入口打成 `dist/index.js` 无法按组件保留 RSC 边界，也没有明确按需导入面 |
| 样式 / CSS（v0.3） | 原生 CSS + DTCG token 变量；`@layer vis-tokens, vis-base, vis-components, vis-utils`；组件变量统一 `--vis-<component>-*` | 若层迁移导致外部覆盖/视觉回归不可接受：保留无层 CSS 但发布变量与覆盖文档，并在 §8 记录 | 零运行时已被 Mantine/HeroUI/Ant/Chakra 的演化与现状支持；级联层让覆盖可预测 |
| CSS 拆分（v0.3–v0.4） | 保持单份 `visible-ui.css`（当前约 5.43 kB gzip），JS 按组件；CSS 体积超 8 kB gzip 或真实消费证明需要再拆 | 若拆：按组件生成 CSS 入口但保留整体 `styles.css` 兼容别名 | 当前体积小，拆 CSS 的构建/版本成本大于收益；先解决 JS/RSC 边界 |
| 表单底座（v0.3） | Field/Fieldset/Label/Description/Error 语义组件薄封装 Base UI；原生约束验证、服务端错误、RHF/TanStack Form 集成文档 | Base UI 包装异常时按原生 ARIA/HTML 语义实现同一公共 API | 不自建表单状态库，先把字段语义与关联收口 |
| i18n（v0.3） | 轻量 `VisibleUIProvider`（或等价可选入口）承载默认 messages；单组件 props 优先；不内置语言包 | Provider 成本过高时先独立 messages 模块 + props 默认值，后续再加 Provider | 当前仅三条硬编码文案；先定集中覆写与优先级，不提前做 locale 框架 |
| 高级控件（v0.4） | 优先 Base UI 能力（Combobox、NumberField 等）；缺项内部适配 React Aria Components / 已评审方案，对外统一 VisibleUI API | 若自定义行为无法过 a11y/键盘/E2E 门禁，则缩小该控件范围或延后，不发布半成品 | 复用行为原语、避免双 API；高级控件先服从验收而非数量 |
| 数据表（v0.4） | `Table` 保语义；DataTable 为组合层/Pattern；排序/筛选/分页按真实任务；大列表虚拟化条件触发，优先复用成熟 headless 库（如 TanStack Table/Virtual）而非自造 | 若引入新依赖无法通过体积/维护评估，则保持 Pattern 文档 + 原生 Table 组合示例 | 避免把 DataGrid 复杂度污染核心；先验证真实任务收益 |
| 跨端（v0.5） | Web-first + 独立 RN adapter 共享 DTCG token 与组件语义/命名，分别实现平台交互；不默认押 universal runtime | 若多个应用需要大量同构交互且真实 benchmark 证明收益，再单独评估 Tamagui/UniWind 类方案，需新 ADR | 当前无 RN 组件需求证据；universal runtime 依赖/性能/版本成本高 |
| 文档 / AI（v0.4–v0.5） | 沿用 Vite 文档站与固定章节；v0.4 结构化 docs 数据（页面/示例/Props），v0.5 生成 Markdown/`llms.txt` 并做 stale 检查 | 仅当 agent 真实频繁查询时再评估 MCP/Agent Skills/registry；eject 仅作为可选出口 | 文档站是旗舰陈列室与验收场；先单一源与内容质量，后工具链 |
| 分发（v0.5） | 版本化 npm/workspace 包为主（当前模式）；copy/eject 作为可选出口 | 若有大量外部仓想完全拥有源码，再评估 shadcn/gluestack 式 registry/CLI；需独立 ADR | 避免多仓源码复制漂移（初研 A8 已有 token 漂移教训） |

### 3.3 技术要点与边界

- **RSC 边界**：凡是使用 hooks/context/forwardRef/客户端 API 的组件模块标记 `"use client"`；不为了“server-safe”强行改变现有公开 API；`apps/rsc-smoke` 由 Server Component 直接导入并渲染客户端组件，验证消费者无需补边界包装；`"use client"` 指令必须保留在构建产物对应模块/入口。
- **导出与样式**：根入口继续可用并保持既有 CSS 行为；`@visible-ui/react/<component>` 作为显式按需入口；subpath 是否自动带上样式在基线任务中实测后固定并写入 README/docs。所有导出有类型声明；零配置安装（不需要 Tailwind/PostCSS 配置）需由消费夹具验证。
- **CSS 覆盖**：`@layer` 顺序、组件变量、消费者覆盖规则写入架构文档与测试；覆盖优先用变量/`className`，不依赖 `!important` 或深层权重。
- **性能与指标**：整包 min/gzip 预算；单组件导入真实裁剪；docs/消费夹具检查构建与 lab 指标；Core Web Vitals 75 分位阈值（LCP ≤ 2.5s、INP ≤ 200ms、CLS ≤ 0.1）作为真实消费页观测目标，不用整包大小代替用户体验结论。
- **无障碍与 i18n 底线**：WCAG 2.2 AA：正文对比 ≥4.5:1（现有 128 组门禁）、非文本/焦点 ≥3:1、目标 ≥24×24 CSS px（增强 44×44）；`:focus-visible`、APG 键盘、错误/描述关联、`lang`/`dir`、逻辑属性；Toast/progress 等动态内容有合适 live region 语义。
- **动效**：只用 CSS transition/keyframes，不引入 Framer Motion 等 JS 动画库；尊重 `prefers-reduced-motion`；进入/退出短，高频交互几乎不动；测试覆盖 reduced-motion。
- **跨端**：共享 token 生成物与语义名；Web 与 RN 的尺寸/字体/触控/滚动/平台权限差异写清，不承诺像素级同构；RN 新架构 + Reanimated 4 只在 RN 动画切片中评估使用。
- **测试环境边界**：现有 E2E 仍以 Chrome 159/macOS 为主；Safari/Firefox 与真实读屏软件不作为自动门禁的既成事实，而是人工清单与后续证据；记录已测/未测，不冒充已验证。

### 3.4 可行性检查（Shape 结论）

| 轨道 | 关键假设 | 最小证明 | 结论 / 触发条件 |
|---|---|---|---|
| 技术 — RSC/构建（v0.3） | Vite/Rolldown 多入口或保留模块能保留 `"use client"`、树摇有效、根导出兼容、样式可用 | M1 的多入口 spike + Next App Router 夹具 + 单组件消费构建 | 待验证（中高信心）；失败按备选方案切换并 §8 记录 |
| 技术 — CSS 层（v0.3） | `@layer` 迁移不改变既有视觉与消费者覆盖 | 迁移后视觉基线 + 覆盖测试 + 对比度门禁 | 待验证（中信心）；失败则退回变量契约方案 |
| 技术 — 表单（v0.3–v0.4） | Base UI Field/Fieldset/Combobox/NumberField 语义可薄封装且保持可访问性 | 表单/控件示例 + 单测 + axe/E2E + RHF/TanStack 集成 | 中高信心；Base UI 缺项才内部适配 React Aria，双行为 API 不暴露 |
| 技术 — DataTable（v0.4） | 语义 Table + 组合层 + 条件引入 headless 库可覆盖试点且不爆预算 | 试点页排序/筛选/分页 + 状态/键盘/性能与体积记录 | 中信心；虚拟滚动仅在真实大数据触发；不引入重型 DataGrid 核心 |
| 技术 — RN/生态（v0.5） | 真实移动端需求成立时独立 adapter 可共享 token/语义；AI 文档可由 docs 源生成 | 需求证据 + Expo/模拟或真机渲染 + bundle/交互/无障碍记录；docs 生成 stale 检查 | 触发后再测；无触发则记录 defer，不默认做 universal/Registry/MCP |
| 业务/定位 | 个人多仓需要共享版本化组件而非每仓复制源码 | 初研 A8 漂移案例 + 当前多包结构 + 消费夹具 | 支持方向 A；copy-to-own 只作未来可选 eject/registry |
| 竞争/替代 | 当前不采用 universal runtime / 企业大而全更合适 | 调研报告 §4/§6 路线表与 benchmark 局限（I15） | 支持；需求变化时按 v0.5 门重评 |

---

## 4. 里程碑与路线门

### M1 基线与交付边界（v0.3）

任务见 §5 的 S1 组。**退出条件**：RSC/Next 夹具通过；单组件导入裁剪与样式契约有实测；整包与消费构建预算进入 CI；现有单测、docs 构建、E2E、axe、视觉基线不回归。

### M2 契约、底座与文档（v0.3）

任务见 §5 的 S2 组。**退出条件**：CSS 层/变量、白盒组件契约、i18n 入口、Field/Fieldset 底座全部有实现、测试与文档；新页面 Light/Dark/错误/禁用态视觉与 axe 基线经人工核对；原有 26 路由无回归。

### M3 总体验收与发布证据（v0.3）

任务见 §5 的 S3 组。**退出条件**：最小 Vite 消费夹具 + `apps/rsc-smoke` 使用打包产物完成表单/错误/文案覆盖页面；`pnpm check` 全绿；README 中英、CONTRIBUTING、验证记录、版本说明同步；工作区干净；提交完成（push 等主人明确指令）。

### 进入门 G-v0.4（任务闭环）

**必须同时满足**：v0.3 全部退出门通过；选定一个真实任务页作为验收对象（例如设置表单/数据表筛选/真实自用页面）；写出该页的任务清单与验收（另开 v0.4 Blueprint）；确认高级控件的行为层边界（Base UI 优先，React Aria 仅内部适配）。**未满足则不做 v0.4 组件。**

### M4 表单、反馈与高级控件（v0.4）

任务见 §5 v0.4 · M4 组。**退出条件**：任务页所需表单控件（Combobox/NumberField 等）与 Toast/Drawer/Sheet 达到验收；高级控件边界决策落地；不引入表单状态库或 JS 动画库；体积预算与 a11y/E2E 持续通过。

### M5 数据组合、Pattern 与发布（v0.4）

任务见 §5 v0.4 · M5 组。**退出条件**：DataTable 组合层/条件虚拟化与任务页跑通；Pattern 文档（Settings、表单错误、破坏性确认/撤销、表格工具栏/空错态、命令面板按需）齐全；人工 a11y/跨浏览器记录；`pnpm check` 全绿；v0.4 发布记录与未验证项写清。

### 进入门 G-v0.5（跨端与生态）

**触发条件（任一）**：至少两个真实移动端应用/页面需要 VisibleUI 组件（不是只换 token）；或出现多次跨仓深度定制/复制分发需求且版本化包无法满足；或 AI agent 真实频繁消费 docs/组件 API 需要机器可读入口。**先输出需求/替代方案 ADR，再启动 Shape；不满足则记录 defer。**

### M6 跨端契约与 AI 可读产物（v0.5）

任务见 §5 v0.5 · M6 组。**退出条件**：若 RN 触发：核心组件在真实/模拟新架构环境可运行，有 token/API 契约、a11y/触控/减动效/性能记录；若未触发：记录 defer 与重评条件。Markdown/`llms.txt` 生成与 stale 检查通过（若 docs 源结构化已完成）。

### M7 生态分发与发布收口（v0.5）

任务见 §5 v0.5 · M7 组。**退出条件**：分发能力按门槛实现或记录 defer；真实消费与证据齐全；README/CHANGELOG/迁移/回退说明完整；`pnpm check` 全绿；不自动 push/发布。

---

## 5. 任务清单

> 规则：每条任务只属于一个里程碑；`Acceptance:` 为完成判据；`M1/M2/...` 是 owner milestone；未确认前不进入 Forge。v0.4/v0.5 任务以进入门通过为前提。

### v0.3 · M1 — 基线与交付边界

- [x] S1-T1 基线测量与构建方案验证 | Acceptance: 记录当前整包与根入口单组件消费的 JS/CSS gzip 基线；用最小夹具验证多入口/保留模块与 `"use client"` 保留方案并选定主/备方案写入 §8；现有构建与测试不回归 | M1
- [x] S1-T2 RSC 客户端边界与 Next 夹具 | Acceptance: 使用客户端能力的组件模块带 `"use client"`；`apps/rsc-smoke` 在 Next App Router 下从 Server Component 导入并渲染组件构建通过；打包产物保留模块级指令；现有单测与 docs 构建通过 | M1
- [x] S1-T3 组件 subpath exports 与单组件导入证明 | Acceptance: 根入口保持兼容；21 个组件均有显式 subpath 可导入且类型声明可解析；只导入 Button 的最小消费生产构建不含未使用组件代码且无需 Tailwind/PostCSS 即可用样式（契约写入文档） | M1
- [x] S1-T4 体积预算与 CI 门禁 | Acceptance: 整包 JS ≤ 45 kB min / 8.5 kB gzip、CSS ≤ 48 kB min / 6.5 kB gzip；最小消费夹具与 docs 产物体积进入 `pnpm check`；超出预算需 §8 记录；基线通过 | M1

### v0.3 · M2 — 契约、底座与文档

- [x] S2-T1 CSS 级联层与组件变量契约 | Acceptance: `visible-ui.css` 使用文档化的 `@layer` 顺序；定义并文档化 `--vis-<component>-*` 可覆写变量；消费者覆盖测试通过；视觉基线与 128 组对比度门禁通过（仅因有意变更更新） | M2
- [x] S2-T2 白盒组件契约与一致性测试 | Acceptance: 架构/CONTRIBUTING 写清 slots、`data-state`/状态属性、`className`/`style`/`ref`/`render` 合并规则；Button/Card/Dialog/Menu/Field 代表性测试通过；新增组件不泄漏 Base UI 内部细节 | M2
- [x] S2-T3 轻量 i18n 文案入口 | Acceptance: 提供全局 messages/可见 Provider 入口；Alert 的 Dismiss、Dialog 的 Close、Link 的 externalHint 可集中覆写，且单组件 props 优先；默认英文行为兼容；默认/全局/局部覆盖均有测试 | M2
- [x] S2-T4 Field/Fieldset 表单底座 | Acceptance: 新增 Field/Fieldset/FieldLabel/FieldDescription/FieldError（基于 Base UI）；示例覆盖必填、错误、描述、禁用、服务端错误、RHF/TanStack 集成说明；单元测试与 axe 通过 | M2
- [x] S2-T5 文档页与契约说明 | Acceptance: 新增/更新文档路由覆盖 Field/Fieldset、完整表单示例、i18n、CSS 层/变量、白盒组件契约；固定章节/侧栏/搜索/路由 E2E 更新且通过；Props/API 与实现一致 | M2
- [x] S2-T6 视觉、交互与无障碍基线 | Acceptance: 新页面 Light/Dark、错误、禁用态截图基线经人工核对；交互与 axe 用例全绿（0 critical/serious）；既有 26 路由与 28 张基线无意外回归 | M2

### v0.3 · M3 — 总体验收与发布证据

- [x] S3-T1 真实消费夹具验证（Vite + Next） | Acceptance: 最小 Vite 消费夹具与 `apps/rsc-smoke` 均使用打包产物完成一个含 Field 表单、错误态、文案覆写的页面；记录构建与导入/体积结果；不依赖源码路径或 tsconfig 别名 | M3
- [x] S3-T2 总门禁与发布文档 | Acceptance: `pnpm check`（含新增 RSC/消费夹具/体积门禁）全绿；README 中英、CONTRIBUTING、Blueprint §4 验证记录与版本说明同步；工作区干净；本地提交完成（push 需主人明确指令） | M3

### v0.4 · M4 — 表单、反馈与高级控件（进入门 G-v0.4 通过后）

- [x] S4-T1 任务闭环选型与高级行为层决策 | Acceptance: 写出选定真实任务页、所需组件/状态/验收清单与设计记录；明确 Base UI 与内部 React Aria 的边界、回退方案；记录不做的候选与理由 | M4
- [x] S4-T2 Combobox / Autocomplete | Acceptance: 支持单选/多选、受控/非受控、异步加载/空态/错态/loading、键盘导航/搜索/清空/Esc/焦点归还；ARIA/读屏语义、触控目标、axe 0 serious、单元与交互测试通过；体积符合预算 | M4
- [x] S4-T3 NumberField 与表单流程补全 | Acceptance: 步进/输入格式/最小最大/禁用/无效/必填语义可用；与 Field/Fieldset 集成；给出 RHF 与 TanStack Form 可运行示例（含字段错误、pending、服务端错误、RSC action 注意）；单测与 axe 通过 | M4
- [x] S4-T4 Toast 与 Drawer / Sheet | Acceptance: Toast 有合适 live region/role、队列/自动关闭/暂停/关闭/可选 action 与 promise、键盘与焦点行为；Drawer/Sheet 支持 placement、焦点陷阱/归还、Esc/遮罩/滚动锁、reduced-motion；全部 CSS 动画、无 JS 动画库；a11y/交互/E2E/视觉通过 | M4
- [x] S4-T5 数据表组合能力（排序/筛选/分页，虚拟滚动条件触发） | Acceptance: `Table` 语义核心不变；组合层/Pattern 支持试点所需排序/筛选/分页、空/载/错/选中/密度/键盘与读屏；若引入虚拟化或 headless 数据库，记录选型/体积/许可/回退；E2E/性能记录通过 | M5
- [x] S4-T6 条件型高级控件决策与实现 | Acceptance: 对 DatePicker/Calendar/OTP/Password/Command palette 等按试点需求逐项决策；需要者实现并隐藏内部行为库（如 React Aria）、处理 locale/日历/键盘/读屏；未需要者写入延后清单与触发条件；不产生半成品 API | M5
- [x] S4-T7 Pattern 文档与任务模板 | Acceptance: 至少交付 Settings、表单错误/提交、破坏性确认/撤销、表格工具栏/筛选/空错态、命令面板（若试点需要）页面；每页有实时 demo、状态、契约/Props、键盘/读屏、Do/Don't、性能与边界；路由/搜索/导航更新 | M5
- [x] S4-T8 回归、人工 a11y 与跨浏览器 smoke | Acceptance: 新页面/状态 Light/Dark 视觉基线经人工核对；axe 0 critical/serious；形成并执行人工键盘/读屏（NVDA/VoiceOver 可执行部分）与 Safari/Firefox smoke 记录；未测项明确列出；`pnpm check` 全绿 | M5
- [x] S4-T9 真实任务页试点与 v0.4 发布验收 | Acceptance: 选定真实任务页用组件库完成且无行为补丁；空/载/错/成功/pending/键盘/读屏路径验收；记录性能/体积/依赖/已知限制并更新 README/CONTRIBUTING/BluePrint 验证记录；工作区干净 | M5

### v0.5 · M6 — 跨端契约与 AI 可读产物（进入门 G-v0.5 通过后）

- [x] S6-T1 跨端需求判定与 RN 公共契约 | Acceptance: 记录真实移动端使用场景/数量与需求证据；比较独立 RN adapter 与 universal runtime（含真实性能/包体/维护成本），输出 ADR；若未触发则记录 defer 与重评条件，不做半成品 | M6
- [x] S6-T2 RN 核心组件切片（条件启动） | Acceptance: 仅在触发时执行：共享 DTCG token 与语义/API 命名；最小集（Button/Text/Field/Card/Badge/Tabs/Sheet/Toast 视需求）在 Expo/RN 新架构真实或模拟环境运行；触控目标/读屏/reduced-motion/空错态/性能与 bundle 记录；使用 Reanimated 4 时说明动画边界 | M6
- [x] S6-T3 文档 Markdown / llms.txt 生成与校验 | Acceptance: 从 docs 单一源生成每页 Markdown 与 `llms.txt`（含标题/摘要/链接/分组）；CI 校验生成物与源码一致、无死链；不先建 MCP/Agent Skills；先在本地验证 agent 检索有效 | M6

### v0.5 · M7 — 生态分发与发布收口

- [x] S6-T4 分发/生态能力评估与按需实现 | Acceptance: 基于真实跨仓定制/复制/agent 查询需求，逐项决策 eject/registry/MCP/skills；若实现最小 eject，产出组件+样式+依赖+许可证+版本说明且可独立构建/测试；若不需要，记录 defer 与触发阈值，不留下半套 CLI/服务 | M7
- [x] S7-T1 RN / AI 产物真实消费验收 | Acceptance: 若 RN 启动：真实/模拟应用消费组件并记录交互、性能、无障碍与未验证项；AI 产物：agent 用 llms/Markdown 完成一次真实查询/生成验收并有记录；若分支 defer，则验证 defer 记录与文档完整 | M7
- [x] S7-T2 v0.5 总门禁与版本文档 | Acceptance: `pnpm check`（含各端新增门禁）全绿；README 中英、CHANGELOG/迁移与回退说明、验证记录、未验证项完整；工作区干净；提交完成（push/发布需主人明确指令） | M7

---

## 6. 验收标准

1. **行为与交付**：v0.3 的 SC1–SC9、v0.4 的 SC10–SC16、v0.5 的 SC17–SC21 全部满足；根入口、既有组件 API、既有 26 文档路由/测试基线不回归；新增 RSC/消费夹具/体积门禁是可重复执行的 CI 命令，不是一次性手工检查。
2. **性能**：v0.3 预算内；单组件导入实际裁剪；无运行时 CSS-in-JS、无新增 JS 动画库；v0.4 新组件延续 CSS 动画/reduced-motion/预算；v0.5 RN 有真实性能与 bundle 记录，不以厂商 benchmark 代替实测。
3. **可访问性与视觉**：现有 axe 0 critical/serious 与视觉基线保持；新组件/页面覆盖键盘、焦点、错误关联、reduced-motion、Light/Dark、目标尺寸；对比度门禁 128 组全部通过；v0.4 补人工 a11y/跨浏览器记录；v0.5 RN 覆盖触控/读屏/减动效。
4. **文档与契约**：新增文档页、架构/CONTRIBUTING 说明、字段/表单示例、i18n 入口说明、Pattern 文档齐全；v0.5 AI/分发产物由单一源生成或有明确 defer；v0.4/v0.5 没有越过进入门的任务被执行。
5. **证据**：每次 Forge 完成后在 Blueprint 增加验证记录（环境、命令、真实计数、未验证项）；不得把未测的 Safari/Firefox、真实读屏、RN 真机、真实用户研究视为已完成；工作区不遗留临时产物。
6. **路线纪律**：v0.4/v0.5 开始前重新检查进入门与依赖版本；出现范围变化走 L3 变更（记录并请主人确认）；不因为竞品有某组件就自动扩 scope。

---

## 7. 风险与假设

| 风险 / 假设 | 触发信号 | 缓解 / 处理 |
|---|---|---|
| R1 多入口/保留模块构建导致重复 chunk、CSS 重复或 `"use client"` 丢失 | 单组件消费包含未用代码；Next 构建报错；CSS 重复进入多入口 | 先在 M1 做最小夹具与消费体积对比；必要时切换到 `preserveModules` 或 `tsc` 备选；不通过门禁不进入 M2 |
| R2 `@layer` 改变消费者覆盖与现有视觉 | 视觉基线变化、外部覆盖测试失败、选择器行为异常 | 保留消费者覆盖测试；无法兼容时退回变量契约并 §8 记录，不硬推 |
| R3 Base UI 与 React Aria 混合导致双行为层/体积增大 | 两套 API 同时泄漏；依赖体积、事件/状态冲突；测试难写 | 默认只用 Base UI；React Aria 仅在 v0.4 条件型控件内部适配，固定在一个适配层并隐藏细节；每次新增评估体积/行为 |
| R4 表单/数据组件范围膨胀（DataGrid/DatePicker/CommandPalette 等） | 任务出现大而全组件或新重型依赖；工期/体积超预算 | 由真实任务页与试点清单驱动；按条件型决策任务逐项做/延后；虚拟化/表格库先评估再引入；保持 `Table` 语义核心轻 |
| R5 高级控件行为/无障碍不足 | 键盘、读屏、错误关联、触控目标或 reduced-motion 失败 | 复用 Base UI/React Aria 原语；测试先行；无法通过验收就缩小范围/延后，不发布半成品 |
| R6 i18n Provider 过度设计 | 新增体积/复杂度超预算，出现完整 locale 框架需求 | 只覆盖现有默认文案与覆写优先级；不内置语言包/不引入 locale 库；按真实需求扩展 |
| R7 Next 消费夹具维护/网络成本 | CI 变慢、Next peer 版本冲突、依赖下载失败 | 固定 Next/React 版本于夹具 devDependencies；只做最小构建/渲染 smoke；不把夹具当产品 |
| R8 RN / universal runtime 复杂度失控 | 双端差异、性能/包体不达预期、编译/依赖问题 | v0.5 先做需求判定与 ADR；默认独立 adapter 共享 token/语义；universal 需真实 benchmark 与包体证据；无触发就 defer |
| R9 AI/分发工具链（MCP/Registry/eject）过早平台化 | 维护耗时大于收益、生成物漂移、CLI 半成品 | `llms.txt`/Markdown 从单一源生成并有 stale 检查；Eject/Registry/MCP 按真实频次另立 Shape；不做半套 |
| R10 测试环境局限 | 只在 Chrome 159/macOS 验证；真实读屏/Safari/Firefox/RN 真机未测 | 保持为已声明未验证项；v0.4 补人工清单与跨浏览器 smoke；v0.5 补 RN 真实/模拟环境记录；不冒充完成 |
| 假设 | Node ≥22、pnpm 11、React 19、Base UI 1.10、现有工具链/仓库结构不变 | M1 开始时核对版本；偏离时先记录并评估兼容；v0.4/v0.5 进入门前重新核对 |
| 假设 | 个人多仓需要共享版本化组件（而非完全复制源码） | 若未来多仓需求反转，按 v0.5 分发决策门与 ADR 重新评估 copy/eject/registry |

---

## 8. Change Log

- **v1.0** 2026-12-23 — 基于 `docs/internal/research/roadmap-2026-12/REPORT.md` 方向 A 首次 Shape：v0.3 范围确定为 RSC/构建导出、性能门禁、白盒契约、CSS 层/变量、Field/Fieldset、i18n、文档/消费验收；v0.4/v0.5 只设进入门。状态 draft，等待主人确认。
- **v1.1** 2026-12-23 — 按主人要求把 v0.4/v0.5 写全并避免“接手 LLM 只看到 v0.3”：补全 v0.4（Combobox/NumberField/Toast/Drawer/Sheet/DataTable/条件型控件/Pattern/人工验收）、v0.5（RN 判定与切片/Markdown+llms.txt/eject 或 registry/发布收口）的目标、成功标准、技术选择、里程碑、任务与验收；增加「给接手者的一页上下文」、竞品取舍、历史/现代依据、候选池与未验证项；文件由 `docs/internal/blueprint-v0.3.md` 更名为 `docs/roadmap.md`。
- **v1.2** 2026-12-23 — Forge v0.3 执行记录：`packages/react` 采用多入口 Vite 构建（根入口、`provider`、22 个组件入口，产物模块保留 `"use client"`）并开启 `minify: true` 以满足 JS 预算；导出 `/styles.css`、`/provider`、`/field` 与 21 个既有组件子路径；新增 `VisibleUIProvider` 轻量 messages（Alert/Dialog/Link 默认英文可覆写）与基于 Base UI 的 Field/Fieldset/FieldLabel/FieldControl/FieldDescription/FieldError；`visible-ui.css` 声明 `@layer vis-tokens, vis-base, vis-components, vis-utils` 并为每个组件族公开 `--vis-<component>-*` 变量；docs 基础 reset 移入 `@layer vis-base` 以避免未分层元素规则压过组件颜色；消费夹具分为完整 Field 表单页与 Button-only 裁剪证明；RSC 夹具含 Server Component Fieldset、Provider 文案与客户端错误态表单。预算数值未变；v0.4/v0.5 未启动；包版本仍为 0.1.0，未发布、未 push。
- **v1.3** 2026-12-23 — 进入门 G-v0.4 通过并执行 v0.4 Forge（记录见 `docs/internal/blueprint-v0.4.md`）：当前无外部应用依赖 `@visible-ui/react`，选定 docs `patterns/settings` 工作区设置任务页作为真实任务闭环验收对象；行为层确认继续 Base UI 1.10（Combobox/NumberField/Toast/Drawer/Field 原语齐全，不引入 React Aria 或 JS 动画库）；新增 Combobox、NumberField、Toast（Provider/useToast + 默认视口）、Drawer/Sheet（四向 placement）与 DataTable 组合层，全部保留 `"use client"` 与 subpath；新增 4 个 Pattern 页面（settings/form-errors/confirm-undo/table-toolbar）与 5 个组件文档页，docs 路由 28→37；Combobox 对 Base UI 标记为 aria-hidden 的外部区域补充 inert 以满足 axe aria-hidden-focus；`packages/react/test/forms.test.tsx` 接入 React Hook Form 与 TanStack Form 验证集成；体积预算按新增组件实测由 JS ≤45/8.5、CSS ≤48/6.5 调整为 **JS ≤80 kB min / 17 kB gzip、CSS ≤70 kB min / 9 kB gzip**（实测 67.22/14.68 与 58.60/7.29，check-size 门禁保留）；DatePicker/Calendar、OTP/Password、Command Palette 与虚拟滚动记录延后及触发条件，不产生半成品 API；包版本仍为 0.1.0，未发布、未 push。
- **v1.4** 2026-12-23 — 进入门 G-v0.5 判定并执行 v0.5 Forge（记录见 `docs/adr-v0.5-gate.md` 与 `docs/internal/blueprint-v0.5.md`）：移动端仅有一个真实 Expo/RN 应用（`Ametrine/apps/amy-mobile`）且未引用 VisibleUI，跨仓分发/eject 需求也未出现，因此 RN 组件切片（`@visible-ui/native` 仍只有主题）、universal runtime 与 eject/registry/MCP/Skills 全部按 ADR defer 并记录重评触发条件；AI 可读文档最小触发成立，实现静态 `llms.txt` + 37 页 `/llms/<slug>.md` 生成（`apps/docs/scripts/generate-llms.mjs`，docs 单一源提取），`pnpm docs:check` 做 stale/多余/缺失与站内链接校验（105 条站内链接有效）并接入 `pnpm check`；docs 版本标注 v0.5、Contracts 页补充 AI 文档说明、新增 `CHANGELOG.md` 与迁移/回退说明；不新增运行时依赖、不改组件 API/token/主题；README/CONTRIBUTING/architecture/blueprint 同步；包版本仍为 0.1.0，未发布、未 push（等主人指令）。


---

## 9. 验证记录（v0.3 Forge）

- **日期 / 环境**：2026-12-23，macOS（darwin），Node 24 / pnpm 11，Playwright Chrome 159（`channel: "chrome"`，1280×860 + 390×844 移动端）。
- **范围**：v0.3 的 M1–M3 共 12 条任务；v0.4 / v0.5 未启动（进入门未触发）。
- **命令与真实结果**：
  - `pnpm test`：tokens 6 + icons 5 + react 96（16 个文件）+ native 4 = **111 passed**。
  - `pnpm check:contrast`：**128 / 128** 组通过。
  - `pnpm build`：tokens → icons → react 多入口 → native → rsc-smoke（Next 16.5.3，静态预渲染）→ consumer-smoke（Vite 主页面 + Button-only 构建）→ docs 全部成功。
  - `pnpm check:size`：PASS — 22 个组件模块全部以 `"use client"` 开头；整包 JS **39.26 kB raw / 8.44 kB gzip**（≤ 45 / 8.5），CSS **37.18 kB raw / 5.17 kB gzip**（≤ 48 / 6.5）；consumer-smoke 主页面 JS 266.61 kB / CSS 37.41 kB（包含 Field 表单、错误态与 Provider 文案 `关闭`）；Button-only JS 237.65 kB / CSS 37.41 kB、未使用组件标记 0；rsc-smoke 预渲染 HTML 含 `vis-field__control`、Server Component Fieldset 与 `关闭` 文案。
  - `pnpm --filter @visible-ui/docs test:e2e`：**102 passed** — 28 个路由；20 条交互/键盘流程；62 次 axe（28 路由 × Light/Dark + 6 个浮层打开态）0 critical/serious；33 张视觉基线（含新增 `field-*`、`contracts-*` 与移动端；基线经人工抽查字段页/契约页/概览明暗模式）。
- **消费与导入证据**：`packages/react` 多入口输出 `dist/index.js`、`dist/provider.js`、`dist/components/*.js`（保留模块级 `"use client"`）；根入口保持兼容；样式仅需显式 `import "@visible-ui/react/styles.css"`，无需 Tailwind/PostCSS 配置；零运行时 CSS-in-JS；未新增第三方依赖（Field/Fieldset 使用既有 `@base-ui/react`）。`apps/consumer-smoke` 与 `apps/rsc-smoke` 均通过 workspace 包解析到 `dist` 打包产物，未使用源码路径或 tsconfig 别名。
- **未验证 / 限制**：Safari、Firefox 与真实读屏（VoiceOver/NVDA/JAWS/TalkBack）未测；RN 主题仅验证数据/类型/构建，未在真机或模拟器渲染；v0.4/v0.5 未进入；包版本仍为 0.1.0、未发布 npm、未 push（等待主人明确指令）。

---

## 附录 A — 调研上下文速览（供接手者/下一个 LLM）

### A.1 调研结论（为什么这样走）

- **方向 A（推荐）**：契约先行的白盒 Web 设计系统——保留单一主题/锐利编辑风/单一 DTCG token 源/Base UI + 自有 token CSS/零运行时/自建文档站与严格验收。
- **方向 B（copy-to-own 唯一分发）**：自定义与源码控制最强，但多仓漂移、升级/安全修复需逐仓同步（已有初研 A8 token 漂移证据）；只作为未来可选 eject/registry。
- **方向 C（universal runtime）**：一套代码跨 Web+Native，但绑定编译器/Tailwind/NativeWind 生态，性能与兼容性须实测（gluestack v5 Web benchmark 未就绪、NativeWind v5 仍 preview 生态、Tamagui benchmark 未测 SSR/hydration/INP/网络）；当前不采用。
- **方向 D（企业级大而全）**：Ant/Semi/Arco/TDesign 等强在 token 平台、组件广度、国际化、设计运营，但重、视觉强约束、维护成本高，不适合当前个人多仓的独有编辑风；只吸收 token 分层、多语言/表单数据模式。
- **零运行时 CSS 路线**：Mantine 7（2023）从 Emotion 迁到原生 CSS、Mantine 9（2026-03-31）继续；Chakra 3.38 仍运行时 Emotion 但公开要分阶段迁往零运行时；Ant 6 提供可选 `zeroRuntime`；HeroUI v3（2026-03）把全部动画迁到 CSS；MUI Pigment CSS 仍 alpha/on hold；说明 VisibleUI 既有选择正确，但需补公开 CSS 卡点与性能门禁。
- **复合组件/白盒**：HeroUI v3（compound + 独立 styles + headless 可移除样式）、shadcn/ui（Open Code/Composition/Distribution/AI-Ready）、gluestack v5（copy-to-own + 部分 RSC + universal）、Base UI（unstyled/composable/render 合并）已成主流语言；VisibleUI 应把 slots/状态/data/ref 合并规则固化成契约。
- **RSC/AI/无障碍/i18n**：React RSC 与 `"use client"` 是明确模块边界，第三方 hooks/context/forwardRef 组件需客户端边界；HeroUI/React Aria/Base UI 都按自有用例处理；React Aria 跨 VoiceOver/JAWS/NVDA/TalkBack 测试、支持 30+ 语言/RTL；Base UI 提供 Field/Form 原生验证与 RHF/TanStack 集成；HeroUI/Mantine/shadcn/Base UI/Ant/Chakra 均在补 llms.txt/MCP/skills/registry；VisibleUI 当前缺边界/i18n/字段层/性能证明与 AI 可读产物。
- **国内组件库经验**：Arco（60+、Design Lab/物料）、Semi（80+、3000+ tokens、DSM、D2C/C2D、数十语言、SSR）、TDesign（多框架一致 API）、NutUI/Vant（移动端 70–80+、700+ 变量、小体积、i18n、SSR/按需）；值得拿的是 token 规模治理、多语言/跨框架一致、体积与按需纪律；不整体照搬平台体量/视觉方言。
- **历史与传统原则**：Apple HIG 1986/87、IBM CUA 1987 把一致界面作为可预测性的契约；Swiss/Vignelli 网格；《营造法式》材分制（基准→等级→组合，注意它主要控制微观构件非现代整体模数）；Rams 少而精/诚实/细节；Alexander Pattern Language 与 Kholmatova（设计系统 ≠ 组件库）；GOV.UK/USWDS 用 components+patterns+研究证据+贡献标准+无障碍/性能指南。历史经验是方向，现代标准（WCAG 2.2、Core Web Vitals、DTCG、CSS layers、llms.txt 等）是可检查门槛。
- **现代标准门槛**：Core Web Vitals 75 分位 LCP ≤2.5s、INP ≤200ms、CLS ≤0.1；WCAG 2.2 AA 文本 ≥4.5:1、非文本/焦点 ≥3:1、目标 ≥24×24 CSS px（增强 44×44）；`:focus-visible`；Node `exports` 封装 subpath；webpack `sideEffects` 需保留 CSS；`content-visibility:auto` 保留无障碍树可用于长内容但需实测；`@layer` 可预测覆盖顺序；llms.txt v2.1 是社区提案非正式标准。

### A.2 组件库/平台取舍矩阵（调研浓缩）

| 来源 | 值得借鉴 | 不照搬 / 边界 |
|---|---|---|
| gluestack-ui v5 | 组件源码可控、部分组件 RSC 标注、universal 思路、CSS 变量主题 | Tailwind v4/NativeWind v5/UniWind 依赖；copy-in 作为唯一分发；Web benchmark 未就绪；Web/Next.js 支持仍在路线中 |
| shadcn/ui | Open Code、统一组合接口、Registry/CLI 分发、Beautiful Defaults、AI-Ready、RHF/TanStack 表单示例 | copy-paste 作为多仓主分发会漂移；70+ 含 AI/图表/DataTable 的广度非当前目标 |
| HeroUI v3 | compound、styles 独立包、可移除样式即 headless、React Aria 无障碍、原生 CSS 动画 + reduce-motion、per-component subpath、MCP/llms | Tailwind v4 + React Aria 绑定；75+ Web + 37 Native 的规模；付费 Pro/模板生态 |
| Base UI 1.10 | unstyled/composable、`render` 合并、data attrs/CSS vars、Field/Form/Fieldset 原生验证、RHF/TanStack 集成、tree-shakable | 不提供样式/主题；无内置完整日期/数据组件（需内部适配其他层） |
| React Aria | 跨读屏/浏览器测试、30+ 语言/RTL、日期/表格/拖拽/虚拟化等高级交互、style-free | API 学习与架构成本；与 Base UI 混用需隐藏适配；不要公开两套行为 API |
| Radix / Ark UI | 无障碍原语与组合模式；Ark/Zag 状态机可跨框架 | VisibleUI 不押多框架运行时；仅作参考/备选，不新增依赖无必要 |
| Mantine 7→9 | 原生 CSS/CSS Modules/CSS 变量、可 headless、LLM/MCP/skills 文档、Schedule/Charts 等扩展 | v9 较新（2026-03-31，React 19.2+）；扩展包多但无需全要；视觉体系不照搬 |
| Chakra UI 3.38 | semantic tokens/recipes/slots、生态与文档 | 当前仍运行时 Emotion，Next 流式 SSR 需 Registry；zero-runtime 只是长期路线 |
| Ant Design 6 | Seed→Map→Alias token、组件 token、动态/嵌套主题、`zeroRuntime` 可选、企业表单/数据模式 | 重体量、强企业视觉、CSS-in-JS 历史；zeroRuntime 需手动静态 CSS |
| Arco / Semi / TDesign / NutUI / Vant | token 平台/DSM、多框架一致 API、多语言、移动端按需小体积、SSR/主题变量经验 | 体系重或绑定特定框架/平台；视觉与平台定位不同；不能整包照搬 |
| Tamagui | style props/变体、优化编译器、Web+Native 统一 | 编译器/版本/依赖成本；benchmark 仅特定夹具且未测 SSR/hydration/INP/网络；Uniwind native 更快 |
| GOV.UK / USWDS | components vs patterns、用户研究/贡献标准、人工+自动 a11y、性能指南 | 政府视觉/治理语境，不照搬样式；借“模式与证据”方法论 |
| 历史（Apple HIG/CUA/Rams/Swiss/材分制/Pattern Language） | 一致性契约、克制诚实、网格/模数（基准→等级→组合）、模式语言、少而精 | 规范/经验非受控实证；材分制不等于现代整体模数；不浪漫化传统 |

### A.3 当前未验证 / 调研缺口（接手不要当成已完成）

- 尚未建立 Next App Router 夹具验证 RSC/`"use client"`；未实测单组件导入真实裁剪；未做真实用户/人工读屏测试；Safari/Firefox 未测；RN 仅 token；未实测 gluestack v5/HeroUI v3/Mantine 9/Ant 6 在当前项目的构建兼容；厂商 benchmark 不能外推；IBM CUA/早期 HIG 原始文档访问有限；llms.txt 非正式标准。
- 完整出处、日期、版本与限制见 [`research/roadmap-2026-12/EVIDENCE.md`](internal/research/roadmap-2026-12/EVIDENCE.md) 与 [`research/roadmap-2026-12/REPORT.md`](internal/research/roadmap-2026-12/REPORT.md)。

---

## 附录 B — 未排期候选池与明确延后项（防止遗漏）

| 类别 | 候选 | 当前处置 / 触发条件 |
|---|---|---|
| 基础控件 | RadioGroup、Slider、ToggleGroup、Progress/Spinner、Avatar | 未排期；真实任务出现后另开 Shape，优先复用 Base UI |
| 导航/布局 | Breadcrumb、Pagination、Sidebar/AppShell、Resizable、SplitPane | v0.4 任务页若需要 Breadcrumb/Pagination 可作为 Pattern/简单组件一并评估；其他未排期 |
| 浮层/反馈 | HoverCard、ContextMenu/Menubar、完整 Command Palette、Banner/Notification Center | 仅在真实任务需要时评估；Command Palette 先作 Pattern（若需底层用现有原语组合） |
| 日期/时间 | DatePicker/Calendar/RangeCalendar/TimeField | 仅在 v0.4 试点需要时触发；若做，内部用 React Aria 适配并保留 VisibleUI API；不预先铺 |
| 高级表单 | OTP/Password、FileUpload、TagInput、NumberField 扩展、FormArray | OTP/Password 等条件触发；FileUpload/RichText 未排期；表单只做语义层，不自建状态库 |
| 数据/可视化 | 虚拟滚动、DataGrid 高级（列设置/导出/分组）、Charts、Kanban、拖拽排序 | 虚拟滚动仅大数据实测触发；Charts/Kanban 未排期，不污染核心 Table |
| 跨端 | RN 组件全量、Expo UI 集成、universal runtime | 仅 v0.5 门通过后做最小 RN 切片；Expo UI/universal 需真实设备与 benchmark 证据另评 |
| 主题/国际化 | 多语言包、高对比主题、密度模式、RTL 全量验证 | 多语言只做轻量 messages 入口；多主题不设；高对比/密度需真实用户需求与另立 Shape；RTL 随高级控件逐步验证 |
| 分发/生态 | copy-to-own CLI、Registry、MCP Server、Agent Skills、Figma/DSM 同步、npm 自动发布 | v0.5 按真实需求决策；不先造平台；Figma 同步/自动发布未排期 |
| 文档/AI | Markdown 全站、llms.txt、API JSON schema、组件 playground | v0.5 从 docs 单一源生成 Markdown/llms.txt；MCP/Skills 仅有真实调用后再做 |

## v0.6 — 2026-12-24 · 多端扩展（Mobile · Charts · Desktop）

- **Blueprint**：[`docs/internal/blueprint-platforms.md`](internal/blueprint-platforms.md)（confirmed v1.0，任务 MP-T1–MP-T30，验收与验证记录见 §4）。
- **已进入 Forge**：`@visible-ui/charts`（`/core` `/web` `/native`，两档 API、Skia v3 可选 peer）；`@visible-ui/tokens` 图表语义令牌与 194 组对比度；`@visible-ui/native` `/theme` Provider/hook + 14 个组件子路径；docs 42 路由/84 页/84 llms 页、右侧 `Web / 移动端` 平台切换（16 个 slug）、`Chart` 与 `桌面端` 两个新侧栏条目、桌面支持矩阵；`apps/desktop-smoke`（macOS Electron 冒烟通过）与 `apps/native-smoke`（源码夹具，iOS 真机 iPhone 12 / iOS 27.2.1 Release 构建与触控验收通过，9 张设备截图 + 25.5s 录屏于 `apps/native-smoke/evidence/`）；图表基准报告 `docs/internal/research/charts-perf/REPORT.md`。
- **取代关系**：v0.5 记录中「RN 切片 defer、`@visible-ui/native` 仅主题」被本轮取代；`eject/registry/CLI`、MCP server、Agent Skills、universal runtime 仍按 ADR 延后。
- **未验证（详情见 Blueprint §9.3）**：`apps/native-smoke` 的 VoiceOver/TalkBack 实机读屏与操作、AppState 后台/离屏停画、减动效、Android 真机、原生逐帧 FPS/JS-UI 线程剖析（已采 App Launch 生命周期 145.37ms 与 1s 粒度 CPU/内存/线程，见 `docs/internal/research/charts-perf/device-ios.md`）；Web 低端设备图表帧耗时；Electron Windows/Linux；Tauri/WebKitGTK；真实读屏；Safari/Firefox 真实交互。Fixture 的 Jest-expo + RNTL + react-native-skia Jest 环境（CanvasKit）测试已通过（2 suites / 3 tests）。
- **v0.7 已确认并执行到 M7 收口（2026-12-27）**：九项入口问题按推荐裁决（1A–9A）；[`docs/internal/shape-v0.7.md`](internal/shape-v0.7.md) 与 [`docs/internal/blueprint-v0.7.md`](internal/blueprint-v0.7.md) 均为 confirmed v1.0，蓝图任务 V7-T01–V7-T35 执行结果与验证证据见 Blueprint §9（§9.11 为最终记录）。落地：MIT / `0.7.0-beta.1` / Changesets 与 tarball 打包、2 个外部消费者（Vite、Next RSC）；Theme Contract v1 与 388 组对比度；7 个 P0 组件（37 个 React 组件 + Chart = 38 组件路由）与 DataTable 边界/TanStack + 3 个 Recipes；38 页 Docs Specimen、7/8 叠层打开态、38 卡活体索引与 76 张样张基线；50 路由 / 100 页 / 100 llms 页 / 308 链接；全量 `pnpm check` 本地全绿（单测 244、E2E 321、跨引擎烟雾 33 项），提交 `6781328` 已 push 且 CI（Linux，run `52214468857`）success；M7 独立 review 后加固（单测 247、E2E 322，见 Blueprint §9.12）并再次全量验证（commit `00cfd19`，CI run `52221018773` success）；随后 docs UX 收口（组件索引入简介、设计约定并入统计带、平台切换入 header、移动端样张与章节间距，E2E 323 / 382 链接，见 Blueprint §9.13，commit `cbc2dfa`，CI run `52237718022` success）；Docs UX 第二轮移除独立组件索引页（`/start/components` 重定向简介）、简介索引改为直接可交互、平台偏好 localStorage 持久化并跨 Web-only 组件保留、移动端 plate 改为手持设备构图（49 路由 / 98 页 / 98 llms / 302 链接，E2E 320，见 Blueprint §9.14），并补修索引卡片预览自适应高度与 18px padding（commit `ed07144`）；随后新增 Cmd/Ctrl+K 全局命令搜索、加宽 header 搜索入口并精简侧栏（移除内联搜索与分组编号、首组无标题分割线，E2E 325 / 5.2m，见 Blueprint §9.15，commit `cef4e5f`，CI run `52264401528` success）。仍待：人工读屏/VoiceOver/NVDA、Android 真机/TalkBack、5 人盲看、Combobox 打开态样张（Base UI 约束）；npm 首发按主人 2026-12-27 裁决暂缓（凭据未登录，tarball 已验证）。调研见 [`docs/internal/research/docs-specimen/`](internal/research/docs-specimen/REPORT.md)。
