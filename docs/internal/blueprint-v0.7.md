---
status: confirmed v1.0
date: 2026-12-25
tier: standard
---

# VisibleUI v0.7 Blueprint — 从精品种子到可采纳的组件库（20/10）

> 依据：[`docs/internal/shape-v0.7.md`](shape-v0.7.md)（Shape confirmed v1.0，含 2026-12-25 九项裁决 1A–9A）、[`docs/internal/research/docs-specimen/REPORT.md`](research/docs-specimen/REPORT.md)、[`docs/internal/research/charts-perf/REPORT.md`](research/charts-perf/REPORT.md)、[`docs/architecture.md`](../architecture.md)、[`docs/roadmap.md`](../roadmap.md)。
> 状态：**confirmed v1.0（2026-12-25 主人回复「blueprint confirmed · 进入 Forge」）；执行到 M7 收口（2026-12-27 本地验收 + 2026-12-28 CI 绿，见 §9.11）。**基线：`main` `89676ff` 之后的文档提交（v0.6 完成态；31 个组件路由 = 30 个 `@visible-ui/react` 组件 + Chart；npm 未发布；LICENSE 为占位；当前 42 路由 × 2 语言 = 84 静态页 / 84 篇 llms）。
> 已锁定裁决（2026-12-25 主人「全部按推荐」）：**1A** Docs 样张优先 + 活体图册索引；**2A** 叠层可选 `portalContainer`；**3A** Visible 默认 + 公共品牌覆盖层；**4A** Native/Charts 标 Preview + Android 补证、不追 parity；**5A** DataTable 轻量任务级 + 重型交 TanStack Table；**6A** 只支持 React ≥19；**7A** MIT；**8A** 首发 `0.7.0-beta.1`；**9A** 6 周、2–3 条并行工作流，**P1（DatePicker/Upload）与 Figma Variables 导出延后到 v0.8**。

## 1. Goals & Non-Goals

### 1.1 目标

1. **能装上**：MIT License；`@visible-ui/{tokens,icons,react,charts,native}` 以 `0.7.0-beta.1` 首次发布 npm（含 Changesets 流程、包内容检查、可升级路径）；Quick start 改为消费者口径（`pnpm add` → 引 CSS → 渲染组件，10 分钟内跑通）。
2. **读得懂、看得见**：公开用户文档与内部 Forge/Blueprint/验证记录分层；**Docs Specimen** —— 38/38 个组件页（31 既有 + 7 个新 P0）页头后即全宽实时样张，`/start/components` 变成 38 张活体迷你样张图册，8 个叠层/弹出页有打开态样张；Playground 与源码退居其次。
3. **能套进产品**：**Theme Contract v1**（Visible 默认不动 + 公共品牌覆盖层 + `data-density="comfortable|compact"` + `data-shape="sharp|soft"` + shadow 可选变量）经 1 个非 Visible 品牌示例与对比度门禁验证；不设多主题预设、不引入运行时 CSS-in-JS。
4. **业务闭环补齐**：P0 7 个组件上线——RadioGroup、Slider、Progress、Avatar、EmptyState、Breadcrumb、Pagination（含契约、双语文档、无障碍、视觉基线、组件样张）；DataTable 边界 ADR 落地（轻量任务级保留，重型网格交给 TanStack Table 配方）；Patterns 页新增登录/设置表单、表格 CRUD、主题换肤 3 个任务配方。
5. **被外部证明**：2 个本 monorepo 之外的独立消费者仓库（Vite SPA / Next App Router + RSC）从 npm 安装并运行真实场景；公开接入报告（含耗时、bundle、遗留项）；人工 VoiceOver/NVDA 与 Safari/Firefox 手工验收报告。
6. **跨端诚实**：`@visible-ui/native`（14 组件 + theme）与 `@visible-ui/charts/native` 在 README/文档/平台矩阵明确标 **Preview**，不宣称与 Web 同套/同成熟度；在环境允许时补 Android 真机烟雾（否则如实标未验证）。
7. **纪律不降级**：现有视觉语言（0 圆角、发丝线、无阴影、暖纸/暖黑、灰紫强调、衬线/等宽）与 Web 现有 30 组件 API/行为不回归；`pnpm check` 全绿并纳入新门禁。

### 1.2 非目标（v0.7 不做）

- **不做 P1**：DatePicker / Calendar、Upload 延后到 v0.8；**不做 Figma Variables 导出**。
- **不做 Native parity**：P0 7 件是 Web-only（`@visible-ui/react`），不新增 RN 组件/不新增 Mobile 文档档；Native/Charts Native 只做 Preview 定位与补证。
- **不做**：MCP server / Registry / Agent Skills / CLI-eject / marketplace；Storybook 迁移；半屏粘性文档视频；React 18 回填；多主题预设/运行时 CSS-in-JS；完整 DataGrid/虚拟滚动自研；Blur/玻璃/装饰性循环动效。
- **不改**：现有 30 个 React 组件的默认外观/API（仅新增可选 `portalContainer` 与主题/密度契约下的 opt-in 行为）；`@visible-ui/native` 已交付 14 组件的既有 API。
- **不自动 push**：本地提交；push 与任何已发布版本的 retag 均等主人明确指令。

## 2. Success Criteria

| 维度 | 验收口径 |
| --- | --- |
| 发布 | LICENSE 为完整 MIT 全文；全部 package `license: "MIT"`、版本 `0.7.0-beta.1`；`check:pack` 通过；npm 首次公开 （或凭据阻塞时 tarball + dry-run 如实记录）；Changesets 发布/升级流程演练一次 |
| 消费 Quick start | 2 个干净项目（Vite + Next RSC）仅按公开文档 `pnpm add` 安装、引 CSS、渲染首个组件，10 分钟内成功；无需 clone 本仓库构建 |
| 主题契约 | Visible 默认零回归；1 个非 Visible 品牌示例（Light/Dark）+ compact 密度 + soft 形状/shadow opt-in 仅用公开变量工作；对比度门禁纳入品牌样例；无新预设/无运行时 CSS-in-JS |
| 组件闭环 | P0 7 件全部上线（子路径 + 契约 + 单测 + axe + 视觉基线 + 双语文档 + 样张）；DataTable 边界 ADR 与 TanStack 配方、3 个任务 Recipes 落地；P1 未做 |
| 文档分层 | 公开 README / Quick start / CHANGELOG / 文档站正文无 Forge/MP-T/V7-T 内部任务号正文；内部记录移入 internal 且可检索；链接检查通过 |
| Docs Specimen | 1440×900 下 **38/38** 组件页首个样张顶部 ≤280px、舞台 ≥300px 且首屏完整可见；**8/8** 叠层/弹出页有打开态/完整表面；索引 **38/38** 活体迷你样张（首屏见首行）；无视频/无新运行时依赖；axe 0 critical/serious、无重复 tab 停靠、Light/Dark、移动宽、减动效通过 |
| 外部证明 | 2 个独立外部仓库（Vite、Next）可运行；阻断问题清零；公开接入报告含耗时、bundle、未解决项 |
| 可访问性人工 | 核心 10 组件人工检查表：macOS VoiceOver + Safari/Firefox 手工完成；Windows NVDA 若环境可得则完成，否则如实标未验证；阻断问题关闭 |
| 跨端诚实 | Native 14 + Charts/native 明确 Preview 标注；Android 真机（如环境可得）烟雾/记录，未验证项不冒充完成 |
| 回归与交付 | `pnpm check` 全绿（含新增门禁）；现有 Web 30 组件与体积预算不回归（预算更新须实测记录）；CI（Linux）绿；未验证项逐条列明；工作区干净、本地提交（不 push） |

## 3. Technical Approach

### 3.1 发布、版本与文档分层

- **License**：`LICENSE` 用 MIT 全文替换占位（版权行 `Copyright (c) 2026 VisibleUI contributors`）；根与 5 个发布包 `license: "MIT"`；README 双语许可证段同步；贡献者条款沿用 CONTRIBUTING。
- **版本**：全部发布包统一 `0.7.0-beta.1`（Changesets fixed group 或同步 bump）；`.changeset/config.json` 支持 prerelease；`scripts/check-pack.mjs` 用 `npm pack --dry-run --json` 检查 5 个包的 `dist`/类型/CSS/README/LICENSE，排除源码/测试/配置，并在干净临时目录解析 `exports`；`pnpm publish --filter ... --tag beta` 或等价方式发布（视 npm 账号可用性）。
- **发布阻塞规则**：npm 发布需主人账号/2FA；若环境不具备，只完成 `npm pack` + `npm publish --dry-run` + 本地 tarball 安装演练，并在 Blueprint §9 写「已阻塞、未发布」，不得写成已上线。
- **公开/内部文档分层**：新增 `docs/internal/` 存放 Blueprint、Shape、Forge 验证记录与详细 changelog；公开 `README.md`、`/start/quick-start`、`/start/style-prompt` 与公开 `CHANGELOG.md` 只保留用户语言；`CONTRIBUTING.md` 链接内部索引；旧链接与锚点保留重定向/索引，站内链接检查保持通过。
- **Quick start v2**：README 双语 + `/start/quick-start` + zh 镜像：安装（`pnpm add @visible-ui/react @visible-ui/tokens`）、引入 CSS（`@visible-ui/react/styles.css`）、首个组件、Provider/locale、主题与 mode、按需导入、Next RSC 提示；仓库贡献步骤移入 CONTRIBUTING。

### 3.2 Theme Contract v1（Visible 默认 + opt-in 覆盖）

- **默认不变**：`Visible` 仍是唯一默认主题与 Light/Dark；不新增主题预设；所有现有组件默认输出与视觉基线不变。
- **公开输入（`docs/theme-contract.md` + `/foundations/theming`）**：
  - 语义 CSS 变量：颜色（canvas/surface/raised、fg、border、accent、focus、status、chart）、字体族/字号/行高/字重/字距、间距、动效时长/缓动、圆角、阴影、焦点几何。
  - **品牌覆盖**：accent 系列（`--vis-color-accent-default|soft|fg|on`）、`--vis-color-focus-ring`、`--vis-color-chart-series-1..5`；按 `[data-mode="light"|"dark"]` 作用域分别覆写；默认值仍由 DTCG 生成。
  - **密度**：`data-density="comfortable"`（默认，等同现状）与 `"compact"`；派生控件高度/内边距/间距/行高，覆盖 Button、IconButton、TextField、TextArea、Select、Combobox、NumberField、Checkbox、Switch、Tabs、DataTable；DataTable 既有 `density` prop 兼容，显式 prop 优先于祖先密度并写入文档。
  - **形状**：`data-shape="sharp"`（默认，当前 0 圆角）与 `"soft"`（opt-in，经 radius 变量给小圆角；受影响组件清单化）；**阴影**默认 `none`，允许通过 `--vis-shadow-*` 语义变量 opt-in 到浮层/表面，默认视觉不变。
- **契约边界**：公开变量名/语义/弃用策略（semver）写入契约；组件 CSS 不写裸色/裸圆角；语义变量覆盖优先级 `组件变量 > 语义变量 > 令牌默认`；不引入第二份色表或运行时样式引擎。
- **对比度门禁**：`check:contrast` 增加品牌样例（Light/Dark）配对：文本 ≥4.5:1、图形/边界 ≥3:1（WCAG 1.4.11）；Visible 默认 194 组保持通过。
- **示例品牌**：1 个非 Visible 数据密集型后台品牌（在 docs 主题页 live 演示 + 可复制 CSS 变量样例，不改组件 CSS、不产生裸色）。

### 3.3 P0 组件（Web-only，`@visible-ui/react`）

- 全部沿用现有骨架：`"use client"` 边界、Base UI 行为原语（能复用则复用：RadioGroup、Slider、Progress；其余用语义 HTML + ARIA）、token-only CSS、`data-*` 状态/slots 契约、子路径导出 + 类型、`VisibleUIProvider` 文案（Pagination 等全部带 aria 标签走 locale）、RSC/SSR 安全、无新增运行时依赖（Base UI 已存在）。
- 7 件：`RadioGroup`（+ `RadioGroup.Item`；`RadioCard` 为可砍的可选变体）、`Slider`（单值/范围、键盘、step、禁用、格式化）、`Progress`（确定/不确定、tone、读屏、减动效）、`Avatar`（图/缩写/fallback、尺寸、alt 语义）、`EmptyState`（标题/描述/图标 slot/动作、标题层级可配）、`Breadcrumb`（nav/链接/当前页/分隔符、`render` 支持路由链接）、`Pagination`（受控/非受控、页码/前後/边界、i18n、`aria-current`；DataTable 内部复用）。
- 每件验收：契约与 API 文档、单测（行为/键盘/受控/禁用/错误/表单集成按需）、axe 0 critical/serious、视觉基线、双语组件页（含组件样张）、组件索引/风格提示词/llms/SEO/i18n 同步；总组件数 30 → 37 个 `@visible-ui/react` 组件（+ Chart = 38 个组件路由）。
- **不做 RN 对应物**；P0 页面不增加 `Web / 移动端` 切换（保持 Web-only 标注）。

### 3.4 DataTable 边界与任务 Recipes

- **边界 ADR**：`docs/adr-datatable-boundary.md`——保留轻量任务级 DataTable（搜索/筛选/排序/分页/选择/密度/空载错，DataTable 复用 Pagination）；虚拟滚动、列宽拖拽、固定列、列分组/树形、导出、列设置等重型网格明确委托 TanStack Table 配方；v0.7 不新增重型能力。
- **TanStack 配方**：只在 `apps/docs` 用 devDependency 引入 `@tanstack/react-table`（不进入任何发布包）；live 配方用 VisibleUI `Table`/`Checkbox`/`Button`/`Input` 原语组合排序 + 列显隐/列宽或固定列，清楚标注边界，并进入 llms、axe 与视觉基线。
- **3 个任务 Recipes**（Patterns 页新增 tabs，原有 4 个保留）：登录/设置表单（Field + 错误 + 提交反馈）、表格 CRUD（DataTable/Dialog/Toast/确认）、主题换肤（Theme Contract v1：品牌变量 + 密度 + 形状），均为真实可交互实现，不是静态代码块。

### 3.5 Docs Specimen（详见调研报告）

- **页面**：紧凑页头（平台切换并入 meta/样张顶栏）→ 全宽 `SpecimenPlate`（版号按导航顺序派生 + 类别；`bg-surface` 卡纸 + `bg-canvas` 画心 + 1px 发丝边框与角线；stage ≥300px；双语图注「展示：…」）→ `Playground / 实时示例`（控件/交互；代码默认折叠、`aria-expanded` 可开；复制仍可用）→ 状态/Props/A11y/Do/Don't。
- **逐页编排**：38 页由人编排（按 Actions → Forms → Data/Display → Feedback → Navigation → Overlays）；叠层/弹出 8 页（Dialog、Drawer、Menu、Popover、Tooltip、Toast、Select、Combobox）用真实打开态样张，经可选 `portalContainer` 挂入画心（默认仍 body；无行为变更；ADR 记录）。
- **索引**：`/start/components` 38 张活体迷你样张卡片（编号 + `inert`/`aria-hidden` 预览 + 名称 + 摘要）；卡片是单一链接（每卡 1 个 tab 停靠）；首屏见首行；不引图片/视频；实测索引 hydration/TBT，超标时缩小重组件活体范围并记录。
- **合同**：实时 DOM + SSR；无视频/GIF/截图源；零新运行时依赖；无自动循环动效，`prefers-reduced-motion` 全静态；`role="group"` + 图注；Light/Dark 走 `data-mode`。
- **llms**：跳过样张装饰 DOM，把样张图注摘要写入 Markdown；重生成全部页面（预期 50 路由 / 100 页 / 100 篇 llms + 2 索引，以 `docs:check` 实测为准）。
- **门禁**：Playwright 几何断言（顶部 ≤280px、stage ≥300px、首屏完整）、8/8 打开态、38 索引卡、38×2 样张视觉基线 + 索引双语双模式基线、axe、键盘 tab 计数；CI 时长实测并记录。

### 3.6 外部消费者、人工验收与 Preview 诚实化

- **外部消费者**：在本仓库外新建 2 个独立 git 仓库（Vite SPA、Next App Router RSC），从 npm（或阻塞时的 packed tarball）安装 `0.7.0-beta.1`；实现真实任务（表单 + 表格 + Toast + Chart）；记录接入耗时、bundle、问题；阻断问题回修并进入报告；不把 `apps/consumer-smoke`/`apps/rsc-smoke` 当外部消费者。
- **人工无障碍**：核心 10 组件（Button、IconButton、TextField、Field、Checkbox、Switch、Select、Combobox、Dialog、Tabs）逐项键盘/读屏 checklist；macOS VoiceOver + Safari/Firefox 手工可本机完成；Windows NVDA 与 Android 真机视环境可得性完成或明确记未验证。
- **跨端 Preview**：README/Quick start/组件文档/平台矩阵把 `@visible-ui/native` 与 `@visible-ui/charts/native` 标为 Preview（14 组件 + 既有图表范围）；不新增 Native 组件；Android 真机用 `apps/native-smoke` 补烟雾/截图/至少 1 轮 TalkBack（若环境不可得则标未验证，不伪造）。

## 4. Milestones & Schedule

6 周 Shape Up cycle，3 个 2 周切片；2–3 条并行工作流（发布/文档站、库/主题与组件、图表/同源支持以外的外部验证）；Docs Specimen 为其中 1 条贯穿工作流（1 人当量）。

| 里程碑 | 切片/周次 | 任务 | 退出条件 |
| --- | --- | --- | --- |
| **M1 发布与文档地基** | Slice 1 · 第 1–2 周 | V7-T01–T06 | License/版本/Changesets/npm 首发或阻塞记录；Quick start v2 在 2 个干净项目跑通；用户/内部文档分层；`portalContainer` 契约落地；样张基元 + 4 页 pilot 达到几何/axe/视觉门禁 |
| **M2 主题契约** | Slice 2 · 第 3–4 周 | V7-T07–T10 | 契约文档 + density + 品牌/shape/shadow 示例通过对比度与视觉；`/foundations/theming` 双语上线；默认 Visible 无回归 |
| **M3 P0 组件** | Slice 2 · 第 3–4 周 | V7-T11–T18 | 7 件 P0 全部上线（含样张/文档/测试）；组件 30 → 37（+Chart = 38）；全站清单与 100 页 llms 同步 |
| **M4 DataTable 边界与 Recipes** | Slice 2 · 第 3–4 周 | V7-T19–T21 | 边界 ADR + TanStack 配方 + 3 个任务 Recipes 上线并通过 axe/视觉/llms |
| **M5 Docs Specimen 全量** | Slice 2–3 · 第 3–5 周 | V7-T22–T28 | 38/38 页样张、8/8 叠层打开态、38 索引卡片达到几何与无障碍门禁；Playground/折叠代码、llms、视觉基线完成；盲看辨识审计记录 |
| **M6 外部证明与诚实化** | Slice 3 · 第 5–6 周 | V7-T29–T33 | 2 个外部消费者可运行 + 公开报告；人工 a11y/跨浏览器报告；Native/Charts Preview 标注与 Android 补证（或未验证记录） |
| **M7 总验收** | Slice 3 · 第 6 周 | V7-T34–T35 | `pnpm check` 全绿（含新门禁）与 CI 绿；体积预算/文档/CHANGELOG/Blueprint §9 记录完整；未验证项清单；本地提交、工作区干净（不 push） |

## 5. Task List

### M1 · 发布与文档地基

- [x] V7-T01 License MIT、版本与 Changesets 收口 | Acceptance: `LICENSE` 为完整 MIT 全文并替换占位；根与 5 个发布包 `license: "MIT"`、版本 `0.7.0-beta.1`；Changesets 首次发布 changeset 与 prerelease 配置完成，`changeset version` 演练产出正确版本与 CHANGELOG；README 许可证/版本段同步；无占位/待定文本 | M1
- [ ] V7-T02 发布产物审计与 npm 首发 `0.7.0-beta.1`（**部分完成 / 延期**：`check:pack` PASS、5 个 tarball 在干净 Vite / Next 外部消费者经 npm 安装构建通过；`npm whoami` → ENEEDAUTH，本机未登录；主人 2026-12-27 裁决「npm 发布暂时延期」，v0.7 收口以 tarball 为已验证安装路径，待后续明确指令再发布） | Acceptance: `check:pack`（5 包 `npm pack --dry-run --json`）检查 dist/类型/CSS/README/LICENSE 齐全、排除 src/tests/配置、`workspace:*` 依赖发布时转换正确；tarball 在干净临时项目可安装解析；执行 npm 发布（含 provenance/tag 如环境允许）并 `npm view` 核对；凭据不可得时记录阻塞与 dry-run/tarball 证据，不冒充已发布 | M1
- [ ] V7-T03 消费者 Quick start v2（README 双语 + `/start/quick-start`）（**部分完成**：README 与快速开始双语已改消费者口径并注明 npm 暂缓时使用 `pnpm pack` tarball；Vite 与 Next App Router RSC 两个 monorepo 外干净项目均按 tarball 路径构建通过（M6 外部消费者）；npm registry `pnpm add` 安装随首发延期未验证） | Acceptance: 公开安装路径仅用 `pnpm add @visible-ui/react @visible-ui/tokens` + 引入 CSS + 首个组件 + Provider/mode/按需导入 + Next RSC 提示，无 clone/build 步骤；仓库贡献步骤移入 CONTRIBUTING；2 个干净项目（Vite、Next）只按文档跑通并记录命令；SEO/i18n/llms/axe/视觉基线更新 | M1
- [x] V7-T04 公开用户文档与内部记录分层 | Acceptance: 新增 `docs/internal/` 收录 Blueprint、Shape、Forge/验证记录、详版 CHANGELOG；公开 README/Quick start/公开 CHANGELOG/文档站页面正文不含 `MP-T`/`V7-T`/`Forge`/`Blueprint` 内部任务叙事；内部记录自 CONTRIBUTING/索引可达；全部相对链接校验通过 | M1
- [x] V7-T05 叠层 `portalContainer` 契约（2A） | Acceptance: 先写 ADR（`docs/adr-portal-container.md`：prop 名/类型/默认 body/8 个组件范围/SSR 语义）；Dialog、Drawer、Menu、Popover、Tooltip、Toast、Select、Combobox 支持可选容器并保留 `data-mode` 继承；每组件单测证明挂载到指定容器且默认行为不变；类型导出；双语 Props 文档更新；axe/`pnpm check` 通过、体积预算不破 | M1
- [x] V7-T06 Docs Specimen 基元 + 4 页 pilot（D1） | Acceptance: docs-only `SpecimenPlate`/版号/图注/角线基元（不进入库公共 API）；页头压缩与平台切换条归并先用于 pilot；Button、Badge、TextField、Dialog 四页完成样张（Dialog 打开态经 V7-T05）；1440×900 实测 4 页顶部 ≤280px、舞台 ≥300px、首屏完整可见；Playground 代码默认折叠；Light/Dark、axe 0 critical/serious、几何断言与视觉基线通过；记录 pilot 前后数据 | M1

### M2 · 主题契约

- [x] V7-T07 Theme Contract v1 规范与公开变量目录 | Acceptance: `docs/theme-contract.md` 列出公开语义变量（色/字体/字号/间距/动效/圆角/阴影/焦点）、优先级（组件变量 > 语义变量 > 令牌默认）与 semver 弃用策略；变量名可追溯到 DTCG manifest（测试核对）；不引入第二份色表/预设 | M2
- [x] V7-T08 `data-density` 契约与组件对齐 | Acceptance: `data-density="comfortable"`（默认=现状）与 `"compact"` 在约定组件（Button、IconButton、TextField、TextArea、Select、Combobox、NumberField、Checkbox、Switch、Tabs、DataTable）上生效；尺寸/内边距经共享变量派生；DataTable 既有 `density` prop 兼容且显式 prop 优先；默认视觉零变化；两种密度 Light/Dark 测试与基线通过 | M2
- [x] V7-T09 品牌覆盖、`data-shape`、shadow opt-in 与对比度门禁 | Acceptance: 1 个非 Visible 数据后台品牌示例只用公开变量（accent/focus/chart 等，Light/Dark 分作用域）工作；`data-shape="soft"` 经 radius 变量 opt-in（默认 sharp=0 视觉不变）；shadow 变量 opt-in 仅作用于文档化清单；`check:contrast` 纳入品牌样例配对（文本 ≥4.5:1、图形 ≥3:1）并向 docs 报告；不改组件 CSS、无裸色 | M2
- [x] V7-T10 主题文档页 `/foundations/theming` 与示例 | Acceptance: 新双语 Foundations 页（侧栏 `主题`）含 live 品牌/密度/形状示例、可复制 CSS、覆盖边界与可访问性责任；链接自 Quick start/Tokens/Contracts/README；SEO/i18n/llms/axe 0 critical/serious/视觉基线通过；记录新路由（预期 50 路由/100 页） | M2

### M3 · P0 组件

- [x] V7-T11 `RadioGroup`（含 Item；`RadioCard` 可选） | Acceptance: `@visible-ui/react/radio-group` 子路径 + 类型 + `"use client"`；复合 API 与 Field 集成（label/description/error）；受控/非受控、必填、禁用、方向与方向键 roving focus；axe 0 critical/serious；单测、双语页（样张/状态/Props/A11y/Do-Don't）与视觉基线 | M3
- [x] V7-T12 `Slider`（单值/范围） | Acceptance: 子路径 + 类型；min/max/step、键盘（方向键/PageUp/Down/Home/End）、禁用、格式化与输出可达、Field 集成；Base UI 行为层或等价原生语义；axe/单测/双语页含样张/视觉基线 | M3
- [x] V7-T13 `Progress`（确定/不确定） | Acceptance: 子路径 + 类型；value/max、label、tone 语义映射、`role="progressbar"` 状态/值；不确定态在 reduced-motion 下静态且不空转；axe/单测/双语页含样张/视觉基线 | M3
- [x] V7-T14 `Avatar`（图/缩写/fallback） | Acceptance: 子路径 + 类型；尺寸、图片加载失败回退、alt 语义（装饰 vs 有意义名称）、0 圆角；axe/单测/双语页含样张/视觉基线 | M3
- [x] V7-T15 `EmptyState` | Acceptance: 子路径 + 类型；标题/描述/图标 slot/动作 slot、标题层级可配；与 DataTable 空态一致的间距/令牌；axe/单测/双语页含样张/视觉基线 | M3
- [x] V7-T16 `Breadcrumb` | Acceptance: 子路径 + 类型；nav 语义、链接/当前页/分隔符、`aria-current="page"`、`render` 组合路由链接；文案走 locale；axe/单测/双语页含样张/视觉基线 | M3
- [x] V7-T17 `Pagination` | Acceptance: 子路径 + 类型；受控/非受控、上一页/下一页/页码/边界、`aria-current`、全部 aria-label 走 locale；DataTable 内部复用 Pagination 且既有 DataTable API/测试不回归；axe/单测/双语页含样张/视觉基线 | M3
- [x] V7-T18 P0 文档与全站清单同步 | Acceptance: 7 个新组件页 + 侧栏分组 + `/start/components` 卡片 + 样张上线；全站 30 → 37 个 React 组件（含 Chart 共 38 组件路由）；风格提示词事实、README、llms（预期 100 篇）、SEO/i18n/`docs:check`、axe 与视觉基线同步；P0 不出现 Mobile 档/不宣称 RN 支持 | M3

### M4 · DataTable 边界与任务 Recipes

- [x] V7-T19 DataTable 边界 ADR 与文档更新 | Acceptance: `docs/adr-datatable-boundary.md` 写清保留能力与委托 TanStack Table 的重型能力清单；DataTable 文档页增加「何时改用 TanStack Table」节并链接配方；既有 DataTable 测试/API 不回归 | M4
- [x] V7-T20 TanStack Table 重型网格配方 | Acceptance: `@tanstack/react-table` 只作为 `apps/docs` devDependency（发布包零依赖变化）；live 配方用 VisibleUI 原语实现至少列宽/固定列/列显隐/排序中的两项重型能力，边界说明清楚；双语、llms、axe 0 critical/serious、视觉基线通过 | M4
- [x] V7-T21 三个任务 Recipes（Patterns 页） | Acceptance: Patterns 页保留原 4 个 tab 并新增登录/设置表单、表格 CRUD、主题换肤 3 个真实可交互 tab；分别使用 Field 校验/Toast、DataTable/Dialog/确认、Theme Contract 变量；双语、键盘、axe 0 critical/serious、视觉基线与 llms 同步 | M4

### M5 · Docs Specimen 全量

- [ ] V7-T22 组件样张全量编排（D3）（**部分完成**：38/38 页有 SpecimenPlate 且 1440×900 实测 top 235 / stage ≥300 / 底 ≤900；4 pilot + 7 P0 定制编排 + 27 页 `CatalogSpecimen`/`catalog-captions`；**7/8 叠层打开态**：Dialog/Drawer/Menu/Popover/Tooltip/Toast/Select 在画心内真实打开；Combobox 因 Base UI modal Combobox 打开时会把页面其余部分标记 aria-hidden/inert、破坏读屏与标题可见性，保持关闭输入框形态并在测试中注明——剩余 1 项如实标部分） | Acceptance: 38/38 组件页按 6 族完成人工编排样张（含 8 个叠层/弹出打开态，经 V7-T05 挂入画心）；每页版号/类别/双语图注；1440×900 下 38/38 顶部 ≤280px、舞台 ≥300px、首屏完整可见；Light/Dark；无「通用边框 + 原 demo 放大」页面；记录逐页清单 | M5
- [x] V7-T23 Playground 与折叠代码（D2/D5） | Acceptance: 38/38 组件页原 Live demo 改为 `Playground / 实时示例`；代码块默认折叠，按钮 `aria-expanded` 可开、开后可复制；简单组件样张仍可交互且不重复放两张相同预览；相关 E2E/视觉基线更新并通过 | M5
- [x] V7-T24 组件索引活体图册（D4） | Acceptance: `/start/components` 为 38 张活体迷你样张卡片（编号+惰性预览+名称+摘要，整卡单链接；预览 `aria-hidden`+`inert`）；1440×900 首张卡片顶部 ≤350px；双语/Light-Dark；无图片/视频；实测索引 JS/TBT 前后值并记录，超标缩减重组件活体并记录决定；tab 停靠数=38 链接、axe 0 critical/serious | M5
- [x] V7-T25 页头压缩与平台切换条归并（全量） | Acceptance: 16 个支持移动档的页面（+ 受影响页面）平台切换并入紧凑页头/样张顶栏；`?platform=mobile` 深链/刷新保持、tablist 方向键/Home/End、侧栏高亮不动与 axe 全部回归通过；平台页样张顶部仍满足几何门禁；视觉基线更新 | M5
- [x] V7-T26 llms 与样张图注同步（D5） | Acceptance: 各组件内容源提供样张图注摘要；生成器跳过装饰 DOM 但保留图注；重生成全部 llms（预期 100 篇 + 2 索引），`docs:generate --check`/`docs:check` 通过；抽查中英页面含图注且无 DOM 垃圾 | M5
- [x] V7-T27 几何、视觉与无障碍门禁（D5） | Acceptance: Playwright 断言覆盖 38/38 页几何、8/8 叠层打开态、38 索引卡；新增每页 Light/Dark 样张基线与索引双语双模式基线（数量实测记录），刷新受影响全页基线；无重复 tab 停靠；全量 axe 0 critical/serious；记录 CI/E2E 运行时长 | M5
- [ ] V7-T28 5 人盲看辨识小测与样张审计（D6） | Acceptance: 至少 5 名内部评审看无标题样张截图，逐组件目标 ≥4/5 正确说出组件；未达标页回炉并复测；同时审计 Light/Dark、390px 宽、reduced-motion、键盘焦点；结果与失败案例记录到报告（软指标但须如实呈现） | M5

### M6 · 外部证明与诚实化

- [x] V7-T29 外部消费者 1：Vite SPA（独立仓库） | Acceptance: 在本 monorepo 外的新 git 仓库，经 npm/`0.7.0-beta.1`（或阻塞时 tarball）安装；实现真实表单 + 表格 + Toast + Chart 页面并通过 build/typecheck；记录安装耗时、bundle、问题清单与仓库路径/链接；不使用 workspace 引用 | M6
- [x] V7-T30 外部消费者 2：Next App Router + RSC（独立仓库） | Acceptance: 独立仓库用 Server Component 页面 + 客户端岛屿消费 `@visible-ui/react` 与 charts/web；build/typecheck/运行通过；记录 RSC 边界问题/耗时/bundle/仓库路径；不使用 workspace 引用 | M6
- [x] V7-T31 阻断问题修复与公开接入报告 | Acceptance: 修复消费者暴露的阻断问题（涉及发布包时走 Changesets 并发布新 beta 或如实记录阻塞）；`docs/external-consumers.md` 公开报告含版本、仓库、接入耗时、bundle、已关/未决问题；Quick start 按实际踩坑修正；无 monorepo-only 补丁 | M6
- [ ] V7-T32 人工无障碍与跨浏览器验收（**部分完成**：自动跨引擎烟雾已通过——Chromium 159.0.8154.113 / Firefox 162.0.1 / WebKit 27.2，33 项检查 0 页面错误，图表断言 scope 到 `.docs-chart-card` 的 5 张演示图；人工 VoiceOver/NVDA 检查表与 Safari/Firefox 手工指针/读屏实操需真人、Windows 环境，未执行） | Acceptance: 核心 10 组件（Button、IconButton、TextField、Field、Checkbox、Switch、Select、Combobox、Dialog、Tabs）逐项键盘/读屏 checklist；macOS VoiceOver + Safari、Firefox 手工各一轮完成并记录版本/步骤/结果；Windows NVDA 在可用环境完成，否则明确记未验证；阻断问题修复，非阻断遗留列明 | M6
- [ ] V7-T33 跨端 Preview 标注与 Android 补证（**部分完成**：README/Quick start/package READMEs/MobileDocs 页首均标注 Preview；Android 真机/模拟器未运行（无设备/模拟器环境），TalkBack 未测） | Acceptance: README/Quick start/平台矩阵/组件移动档/native 包 README 明确 `@visible-ui/native`（14 组件）与 `@visible-ui/charts/native` 为 Preview、不宣称 Web parity；P0 不新增移动档；Android 真机/模拟器跑 `apps/native-smoke` 并留存截图/TalkBack 一轮（环境不可得则如实记录未验证与原因）；文档 llms/axe/视觉基线同步 | M6

### M7 · 总验收

- [x] V7-T34 全量门禁、回归与预算校准（**完成**：2026-12-27 本地 `pnpm check` exit 0——review 后最终单测 247、E2E 322（5.1m，含 160 张视觉基线）、对比度 388 对、`check:pack` 5 包、docs 100 页 + 2 索引 / 308 链接、style prompt 37 组件 / 275 变量 / 94 引用、SEO 100 页、i18n 50 路由 × 2、体积预算按实测校准（React JS 101.65/110 kB raw · 23.63/25.5 kB gzip、CSS 81.89/90 · 10.43/11.5）；CI（Linux）run `52214468857`（commit `6781328`）与 review 修复后的 run `52221018773`（commit `00cfd19`，11m2s）均 success，见 §9.12） | Acceptance: `pnpm check` 纳入 `check:pack`、品牌对比度、密度/形状、doc 几何/索引/打开态与全部页面；全绿；`check:size` 预算按实测更新并记录前后值/依据（React JS/CSS 因新增组件合理调整，Charts/Native 不回归）；CI（Linux）绿；README/architecture/roadmap/style prompt/llms 数量与路由实测一致 | M7
- [x] V7-T35 最终验收记录与交付收尾（**完成**：§9.11 写入环境、命令、计数、体积、外部消费者与人工验收结果及全部未验证项；§9.12 记录 M7 独立 review 发现、修复与复核；README/architecture/roadmap/CHANGELOG/CHANGELOG-full/Blueprint 同步；临时文件清理；提交已 push、工作区干净；未完成项未写成通过） | Acceptance: Blueprint §9 写入真实环境、命令、测试/axe/视觉基线数量、体积、性能、外部消费者与人工验收结果、所有未验证项；CHANGELOG/Blueprint 状态与版本收口；临时文件清理；工作区干净、本地提交（不 push 待主人指令）；不把未完成项写成通过 | M7

## 6. Acceptance Criteria（整体）

1. 第 1–5 节全部目标与任务验收有可复查证据；未实现/未验证项逐条列出，不冒充通过。
2. `pnpm check` 全绿并含新门禁；现有 30 个 React 组件 API/默认视觉与既有测试不回归；视觉/体积基线的变化有实测依据。
3. 发布链路真实可复跑：MIT、`0.7.0-beta.1`、`check:pack`、Changesets 演练、Quick start 在干净 Vite/Next 项目跑通；npm 发布状态如实记录。
4. Theme Contract v1 仅用公开变量完成 Visible 默认 + 品牌示例 + compact + soft/shadow opt-in；对比度门禁覆盖品牌样例；无预设/无运行时 CSS-in-JS。
5. P0 7 件含契约/测试/axe/视觉/双语文档/样张；DataTable 边界 ADR 与 TanStack 配方、3 个任务 Recipes 落地。
6. Docs Specimen 指标 38/38 页、8/8 叠层、38 索引全部达标；语义/键盘/axe/llms/视觉基线通过；无视频、无新运行时依赖。
7. 2 个外部消费者（独立仓库）可运行，公开报告与人工 a11y 报告落盘；Native/Charts Preview 定位无夸大。
8. 公开文档无内部任务号正文，内部记录可检索；蓝图 §9 记录完整、工作区干净（本地提交，不 push）。

## 7. Risks & Assumptions

- **容量**：6 周 2–3 条并行工作流，Docs Specimen 占 1 人当量；如只有 1 条流，按 shape 降级（基元 + 重点页 + 轻量图册，全量样张顺延），不砍发布/主题/外部消费者。
- **npm 凭据/2FA**：首发可能被账号环境阻塞；只记录 dry-run/tarball，不把未发布写成已发布。后续修 bug 需发 `0.7.0-beta.2` 时同样走 Changesets。
- **环境边界**：Windows NVDA、Android 真机、其它 npm 账号操作可能需要主人提供环境；不可得时标未验证。Safari/Firefox 手工与 macOS VoiceOver 可用本机完成。
- **P0 范围蔓延**：DatePicker/Upload/P1 明确延后；`RadioCard` 为可砍变体；P0 全部 Web-only，不新增 RN 组件。
- **Theme Contract 审计量**：圆角/阴影在大量组件中有内联 0 值可能；只对文档化清单承诺 `soft`/shadow 生效，默认 Visible 不得有像素变化；不追求全量换肤引擎。
- **Docs Specimen 成本**：38 页手工编排是最重工作流；索引 38 个活体实例有 hydration/重复交互风险（pilot 实测，超标缩减）；视觉基线预计显著增加（CI 时长实测）；不达标时不偷偷跳过基线。
- **`portalContainer` 是库 API 增量**：只加可选入口、默认行为不变；必须先 ADR 再实现；若实现成本失控，降级为「按需打开 + 部分完成」并按 shape 记录（但目标仍为 8/8）。
- **外部消费者仓库**：需要建在 monorepo 外（本地独立 git 仓库即可，不要求公开）；不把 `apps/consumer-smoke`/`apps/rsc-smoke` 计入 KPI。
- **假设**：用户确认 9A 后容量为 6 周、2–3 条并行工作流；P1 与 Figma 导出顺延 v0.8；`@visible-ui/native` 保持当前 14 组件 + Preview；React 19+ 单一主版本。

## 8. Change Log

- **v0.1** 2026-12-25 — 依据 Shape v1.0 与主人九项裁决（1A–9A 全部推荐）写成本 Blueprint 草稿：MIT / `0.7.0-beta.1` 首发、消费者 Quick start 与文档分层、Theme Contract v1（品牌 + 密度 + 形状）、P0 7 组件、DataTable 边界与 3 Recipes、Docs Specimen 全量（含 `portalContainer`）、2 个外部消费者与人工验收、Native/Charts Preview 诚实化；形成 M1–M7 与 V7-T01–V7-T35。
- **v1.0** 2026-12-25 — 主人回复「blueprint confirmed · 进入 Forge」；状态改为 confirmed v1.0，按 V7-T01–V7-T35 执行并记录验证证据。

## 9. Forge 执行与验证记录（2026-12-25 起 · M1–M7 收口，最终记录见 §9.11）

环境：macOS（arm64）· Node v24.22.0 · pnpm 11.7.0 · Chrome 159（Playwright `PW_CHANNEL=chrome`）。`main` 起点 `d4cb62a`；本轮本地提交 `1b81b92`（发布/portalContainer）、`07ff0ec`（Docs Specimen pilot + Quick start + llms）、`bbf6874`（公开/内部文档分层）与本次记录提交，未 push。

### 9.1 已完成

- **V7-T01 License MIT / 版本 / Changesets**：`LICENSE` 替换为 MIT 全文（`Copyright (c) 2026 VisibleUI contributors`）；根与 5 个发布包 `version: 0.7.0-beta.1`、`license: MIT`；5 包各自补齐 `README.md` 与 `LICENSE`；通过 `changeset pre enter beta` + `changeset version` 从 `0.7.0-beta.0` 生成 `0.7.0-beta.1`、`.changeset/pre.json`、`.changeset/pre/multi-platform.md` 与每包 `CHANGELOG.md`；`.changeset/config.json` 固定组保持。README 双语许可证/版本段同步。
- **V7-T05 叠层 `portalContainer`（2A）**：`docs/adr-portal-container.md`；`packages/react/src/utils/portalMode.ts` 新增并导出 `PortalContainer` 类型；Dialog、Drawer、Menu、Popover、Tooltip、Toast、Select、Combobox 8 个入口支持可选 `portalContainer` 并透传 Base UI Portal 的 `container`，默认仍 `document.body`；8 个组件页 Props 表新增该行（中英，chrome 共享文案）；新增 `packages/react/test/portal-container.test.tsx` 9 个用例（8 组件挂载到指定容器 + 默认 body）。
- **V7-T06 Docs Specimen 基元 + 4 页 pilot**：新增 docs-only `SpecimenPlate`（版号按导航顺序派生、`PLATE nn · 名称`、`WEB · REACT 19`、`bg-surface` 卡纸 + `bg-canvas` 画心 + 1px 发丝框 + 四角十字、`role="group"`/aria-label、舞台 `aria-hidden`+`inert`、双语图注、`#slug`）；页头/平台切换条改为绝对定位 meta 行（16 个平台支持页保持 `?platform=mobile` 切换、键盘与侧栏不动）；pilot 4 页完成并截图核对：Button（4 变体 × 3 尺寸 + loading/disabled 矩阵）、Badge（6 色调 × sm/md + 图标/方点/组合）、TextField（4 个真实字段片段）、Dialog（经 `portalContainer` 在画心内渲染真实打开态，非模态不锁滚动）；原首个 Demo 的代码块默认折叠（「查看代码/收起代码」`aria-expanded`，点击后显示 CodeBlock）。pilot 前后（1440×900 中文页首屏）：Button 首个预览 top 531 / h 84 → 样张 top **235** / 舞台 **320**（样张底 649 ≤ 900）；Badge top 448 / h 144 → top **235** / 舞台 **320**（底 649）；4 页样张 top 均 235、舞台 ≥320、底 ≤671；页头标题回到 y=92（原带平台条时 y=199）。
- **文档/校验同步**：`apps/docs/src/docs.css` 新增样张与折叠代码样式；`PageBlocks.Demo` 新增 `collapsibleCode`；`tests/specimen.spec.ts` 新增 9 条测试（4 页几何/可访问/折叠代码 + 8 张样张明暗基线 + Dialog 打开态与滚动不锁）；重生成 84 篇 llms + 2 索引；视觉基线按实际变化刷新；全部相对链接校验通过。

### 9.2 进行中 / 阻塞（不得当成完成）

- **V7-T02 部分完成**：`node scripts/check-pack.mjs` PASS（5 包：tokens 11 files / icons 6 / react 113 / charts 45 / native 64，导出入口、类型、CSS、README、LICENSE 均在 tarball 内，无 src/tests/配置泄漏）；修复了 `@visible-ui/react` 两个 locale 子路径导出指向不存在的 `dist/locales/*.js`（实际为 `dist/locale/*.js`）的真实发布 bug；`pnpm pack` 生成 5 个 tarball 到 `/tmp/vui-packs`（`workspace:*` 已改写为 `0.7.0-beta.1`）；干净 `/tmp/vui-consumer`（Vite 8）经 npm 从 tarball 安装并 `vite build` 成功（CSS 75.15 kB / gzip 10.74 kB，JS 239.19 kB / gzip 75.65 kB，含 react-dom）。**npm 未发布**：`npm whoami` → `ENEEDAUTH`（本机未登录；当前 registry 为 npmmirror）；`pnpm --filter @visible-ui/react publish --dry-run --no-git-checks --tag beta` 仅输出 WARN Skip dry run。需主人 `npm login` / 提供发布环境后执行 `changeset publish --tag beta` 或等价发布并 `npm view` 核对。
- **V7-T03 部分完成**：README 英文/中文 Quick start 改为消费者路径（`pnpm add @visible-ui/tokens @visible-ui/react` → 引 CSS → 首个组件，仓库开发步骤移至 CONTRIBUTING/脚本说明）；`/start/quick-start` 中英内容更新（移除 icons 安装、0.1.0/workspace-only 文案、修正 requirements、Native 标 Preview、五包口径）；docs tests 的旧断言 `.docs-code-block` 仍通过（`pnpm add @visible-ui/tokens` 前缀保留）。**未完成**：Next App Router 干净项目未实际运行；tarball 消费验证为 Vite 项目，npm 正式安装待发布。
- **V7-T04 完成**：新增 `docs/internal/` 收纳 `blueprint-*.md`（v0.1/v0.2/v0.4/v0.5/i18n/style-prompt/platforms/v0.7）、`shape-v0.7.md`、`research/` 与完整历史 `CHANGELOG-full.md`；新增 `docs/internal/README.md` 索引；根 `CHANGELOG.md` 改为精简公开版（0.7.0-beta.1 进行中 + 0.6 基线，指向内部全文）；README 中英重写为消费者/贡献者双段（无 Forge/Blueprint/MP-T/V7-T 叙事，删除旧计数），Quick start 消费者口径保留；全仓 Markdown 相对链接校验 0 死链（`docs/roadmap.md`、`docs/architecture.md`、`CONTRIBUTING.md`、ADR 与内部记录互链均已修正）；移动端文档 body 中的研究路径改为 `docs/internal/research/...` 并重生成 llms。
- **V7-T07–T10（M2 主题契约）完成**：新增 `docs/theme-contract.md`（公开变量目录、优先级、semver 稳定承诺、边界）与 `docs/architecture.md` §10；`visible-ui.css` 追加 Theme Contract v1 层——`data-density="compact"`（Button/IconButton、TextField/TextArea、FieldControl、Select、Combobox、NumberField、Checkbox、Switch、Tabs、Table、DataTable；默认 comfortable 像素不变）；DataTable `density` 默认改为省略（无 `data-density` 属性 → 继承祖先，显式 prop 优先）；`data-shape="soft"` 映射 radius 令牌为 2/4/6/8/10px（默认 sharp 0px，full 9999px）；`--vis-shadow-raised` / `--vis-shadow-overlay` 默认 `var(--vis-shadow-none)`，Card 与 8 个浮层可 opt-in；对比度门禁加入 Ledger 品牌样例（`packages/tokens/test/fixtures/ledger-brand.json`），Visible 194 + Ledger 194 = **388 组**；新增双语 `/foundations/theming`（live Ledger 品牌 + compact + soft + shadow 示例、密度/形状对照、可复制 CSS），侧栏 Foundations 新增「主题/Theming」，路由 42 → **43**（86 静态页 / 86 llms 页 / 264 条站内链接）；新增 `apps/docs/tests/theming.spec.ts`（3 条）与 theming 明暗视觉基线；React 单测 146 → **148**（styles 契约断言 + DataTable density 语义）。
- **V7-T11–T18（M3 P0 组件）完成**：新增 7 个 `@visible-ui/react` 组件与子路径导出（`radio-group`、`slider`、`progress`、`avatar`、`empty-state`、`breadcrumb`、`pagination`）：
  - `RadioGroup`（Base UI RadioGroup/Radio + Field 集成 + `RadioGroupItem` + 可选 `RadioCard`，方向键/点击标签/受控与禁用）；`Slider`（Base UI Slider，单值/范围、键盘步进、`showValue`、`error/description`）；`Progress`（determinate/indeterminate、tone、aria-valuenow/valuetext、reduced-motion 静态）；`Avatar`（图片/首字母/自定义 fallback、alt/装饰语义、错误回退）；`EmptyState`（标题层级/图标/描述/操作）；`Breadcrumb`（nav 地标、`aria-current`、自定义分隔符与 `render` 路由链接）；`Pagination`（受控/非受控、页码省略号、边界禁用、本地化标签）。
  - Provider 文案新增 `breadcrumbLabel`、`paginationLabel/Previous/Next/Page`、`progressLabel`（en-US / zh-CN 同步）；**DataTable 页脚改用 `Pagination` 组件**（保留 `previousLabel/nextLabel` 覆盖与全部既有 DataTable 测试）。
  - 组件子路径、`index.ts` 导出、`"use client"` 边界、CSS（新增 P0 样式块）与 docs 主题/密度/形状变量兼容；React 单测新增 `p0.test.tsx` 7 条 → **155 tests / 26 files**（含 DataTable/Pagination 复用）。
  - 文档：新增 7 个双语组件页（`/components/{radio-group,slider,progress,avatar,empty-state,breadcrumb,pagination}`）与侧栏分组条目；共用 docs-only `P0DocsPage`（每页带 SpecimenPlate 样张 + Demo 折叠代码 + States + Props + A11y + Do/Don't）；组件索引/风格提示词/README 计数更新为 **37 个 React 组件（+ Chart = 38 组件路由）/ 50 路由 / 100 静态页 / 100 llms 页**；`style-prompt` 校验 37 组件 / 275 CSS 变量通过。
  - 新增 `apps/docs/tests/p0.spec.ts` 14 条（7 页样张几何 top≤280/stage≥300/首屏完整 + Light/Dark axe 0 critical/serious + 14 张样张视觉基线）。
- **V7-T19–T21（M4）完成**：新增 `docs/adr-datatable-boundary.md`（保留轻量任务级能力，列宽/固定列/列显隐/分组/虚拟滚动/导出委托 TanStack Table）；`DataTable` 页新增「边界：轻量表格 vs 重型网格」节与 `/patterns/tanstack-grid` 链接，density 默认值文案更新为继承祖先；`@tanstack/react-table`（v9.3.7）仅作为 `apps/docs` devDependency，新增 Patterns 页 4 个 tab：`登录与安全`（登录校验/loading + 工作区偏好保存）、`表格 CRUD`（DataTable + Dialog + Toast 增删）、`主题切换`（Brand/Density/Shape/Shadow 实时切换）、`TanStack 网格`（排序、列显隐、左固定列，用 VisibleUI Table 原语渲染）；Patterns 页 4 → 8 tabs，meta/lead 改为「八个真实任务页」。
- **M5–M7 后续进展**（T23/T25/T26 完成；T22 部分完成；T24/T27/T28 与 M6/M7 见 §9.8–§9.11 最终记录）。

### 9.3 验证命令与结果（本轮）

- `pnpm --filter @visible-ui/react test`：**26 files / 146 tests passed**（含 `portal-container.test.tsx` 9 条；上轮 137）。
- `pnpm --filter @visible-ui/react build`：通过；`pnpm --filter @visible-ui/docs typecheck`：通过。
- `node scripts/check-pack.mjs`：**PASS**（5 包）。
- `pnpm --filter @visible-ui/docs build`：**84 页预渲染**（42 路由 × 2）；`pnpm docs:generate`：84 Markdown + 2 索引；`pnpm docs:check`：**PASS**（84 页 + 2 索引、254 条站内链接）；`pnpm check:i18n`：**PASS**。
- Playwright（Chrome 159）：pilot 阶段 `tests/a11y.spec.ts + tests/docs.spec.ts + tests/platform.spec.ts` **198 passed**（含 axe 全套）；T04 后最终复跑 `tests/specimen.spec.ts + tests/docs.spec.ts + tests/platform.spec.ts + tests/interactions.spec.ts` **63 passed**；`tests/visual.spec.ts` **21 passed**（基线含 pilot 4 页、8 张样张与受影响页面刷新；共 60+ 既有基线刷新 + 8 张新增样张基线）。T04 后再次 `pnpm --filter @visible-ui/docs build`、`pnpm docs:generate`（84 Markdown + 2 索引）、`pnpm docs:check` **PASS**、`pnpm check:i18n` **PASS**。未在本轮重跑整包 `pnpm check`（M2–M7 未完成，最终 M7 再跑全量并记录）。
- **未验证/边界**：npm 发布未执行；Next 干净消费项目未跑；Windows/Linux 未涉及；未做手工读屏（M6）。

### 9.4 下一步（M1 余项与后续）

1. V7-T03：用干净的 Next App Router 项目验证 tarball/npm 消费并补记录。
2. V7-T02：待 owner npm 凭据后发布 `0.7.0-beta.1` 并核对 `npm view`；未发布前不标记完成。
3. M5–M6：M5 Docs Specimen 全量（38 页样张编排、Playground/折叠代码统一、组件索引活体图册、页头/平台条全量归并、llms 图注、几何/视觉/axe 门禁、5 人盲看）→ M6 外部消费者/人工验收/Preview 诚实化；M7 跑完整 `pnpm check` 并补本记录。

### 9.5 M2 验证（2026-12-25）

- `pnpm test:tokens`：6 tests passed（含 `check-contrast`：**388 pairs = Visible 194 + Ledger 品牌 fixture 194**，`packages/tokens/test/fixtures/ledger-brand.json`）。
- `pnpm --filter @visible-ui/react test`：**26 files / 148 tests passed**（styles.test 新增 Theme Contract 断言、DataTable density 语义测试）。
- `pnpm check:size`：**PASS**（React JS 85.66/90 kB raw · 20.17/21 gzip；CSS 70.70/75 kB raw · 9.24/10 gzip；RSC 边界 30 模块；Charts/Native 预算不回归）。
- `pnpm --filter @visible-ui/docs build`：**86 页**（43 路由 × 2）；`pnpm docs:generate`：86 Markdown + 2 索引；`pnpm docs:check`：**PASS**（264 条站内链接）；`pnpm check:seo`：**PASS**（86 页/86 sitemap URL）；`pnpm check:i18n`：**PASS**（43 路由 × 2 locale）。
- Playwright（Chrome 159，全套）：**268 passed（4.2m）**——含 `tests/theming.spec.ts` 3 条（品牌 Light/Dark computed 色、compact 高度 32 vs 36、TextField 32 vs 28、Card sharp 0px/soft 8px、Ledger 阴影 opt-in、Visible 默认 Card 零阴影、DataTable 祖先 compact 继承 + 显式 prop 优先、axe Light/Dark 0 critical/serious）；`tests/visual.spec.ts` 22 测试（含新增 `theming-light.png` / `theming-dark.png`；其余基线因侧栏新增「主题」与 docs CSS 变动已刷新）。
- 文档链接：`/foundations/theming` 自侧栏、Quick start「接下来」、Tokens 页、Contracts 页与 README 链接；`docs/theme-contract.md` 为权威契约；`docs/architecture.md` §10 摘要。
- 说明：M2 完成后尚未重跑整包 `pnpm check`（M3–M7 未完成；最终 M7 一次性全量验证）；全量 E2E 为独立 Playwright 全量（未加 `CI=1` 的跳过像素比较）。

### 9.6 M3 验证（2026-12-25）

- React 单测：**26 files / 155 tests passed**（新增 `p0.test.tsx` 7 条覆盖 RadioGroup/RadioCard、Slider 单值/范围/键盘、Progress、Avatar、EmptyState、Breadcrumb、Pagination；DataTable 复用 Pagination 后既有 DataTable 测试全过）。
- `pnpm --filter @visible-ui/react build` / `typecheck`：通过；`check:pack`：**PASS**（react 134 files / 86 required entries，含 7 个新子路径）；`check:size`：**PASS**（37 个组件模块 `"use client"`；React JS 101.00/110 kB raw · 23.36/25.50 gzip；CSS 81.71/90 kB raw · 10.42/11.50 gzip —— 预算按新增 7 组件实测上调并记录依据）；`pnpm test:tokens` 6 passed（388 对比度配对）；`check:style-prompt`：**PASS**（37 components / 275 CSS variables / 94 references）。
- Docs：`pnpm --filter @visible-ui/docs build` → **100 页**（50 路由 × 2）；`pnpm docs:generate` → 100 Markdown + 2 索引；`pnpm docs:check` **PASS**（308 条站内链接）；`pnpm check:seo` **PASS**（100 页 / 100 sitemap URLs）；`pnpm check:i18n` **PASS**（50 路由 × 2 locale，已修正英文页里残留中文 lang 标签）。
- Playwright（Chrome 159）：`tests/p0.spec.ts` **14 passed**（7 篇样张 top 235 / stage ≥300 / 首屏完整 + Light/Dark axe 0 critical/serious + 14 张样张明暗基线）；新增后 `tests/visual.spec.ts` **22 passed**（全量基线已按侧栏 7 个新条目与 DataTable 页脚刷新）；`tests/p0 + theming + docs + platform + interactions` 首轮 70 passed / 1 failed（docs 组件索引断言旧的 31 → 应为 38），修正后 `tests/docs.spec.ts` **16 passed**；尚未重跑 M3 后整包 E2E 与 `pnpm check`（M4–M7 继续，最终 M7 一次全量）。

### 9.7 M4 验证（2026-12-25）

- T19：`docs/adr-datatable-boundary.md` 落地；`DataTable` 页新增「边界：轻量表格 vs 重型网格」节（链接 `/patterns`，因 `/patterns/<tab>` 不是真实可索引路由，文案说明进入 TanStack 网格 tab）；density Props 默认值文案改为继承祖先；既有 DataTable 行为/测试不回归。
- T20/T21：`@tanstack/react-table@9.3.7` 仅加入 `apps/docs` devDependencies（发布包零依赖变化）；Patterns 页新增 4 个 live tab——`登录与安全`（登录校验/loading + 工作区偏好保存态）、`表格 CRUD`（DataTable + Dialog + Toast 增/删）、`主题切换`（Brand/Density/Shape/Shadow 实时组合）、`TanStack 网格`（排序、列显隐、左侧固定列，全部用 VisibleUI `Table` 原语渲染）；Patterns tabs 4 → 8，meta/lead 改为「八个真实任务页」；`docs.spec.ts` tabs 断言同步为 8。
- 验证：`pnpm --filter @visible-ui/docs typecheck` PASS；build 100 页；`docs:generate` 100 Markdown + 2 索引；`docs:check` **PASS（308 条站内链接）**；`check:i18n` PASS；`check:seo` PASS；Playwright：`tests/recipes.spec.ts` **5 passed**（含 4 个新 tab Light 下 axe 0 critical/serious：登录/CRUD/主题切换/TanStack 网格均通过；CRUD 新增/删除、主题切换高度/色值/圆角/阴影、排序/列显隐/固定列断言全部通过）；`tests/recipes.spec.ts + tests/docs.spec.ts` 复跑 **21 passed**；`tests/visual.spec.ts` **22 passed**（Patterns 与 DataTable 基线已刷新）。
- 发现并修正：`/patterns/<tab>` 链接在 llms 生成校验中被判死链（Path 无真实子路由），改为链接 `/patterns` 并在文案中指明 tab；重生成后通过。
- 未做：M4 后整包 E2E/`pnpm check`（留到 M7）；M5–M7 未开始。

### 9.8 M5 进度（2026-12-25，部分完成）

- **38/38 页已有样张**：4 个 pilot 页 + 7 个 P0 页 + 其余 27 页（新增 `SpecimenHeader`、`CatalogSpecimen` 与 `content/catalog-captions.ts` 英中图注，27 页统一 `<PageHeader>` 替换为 `<SpecimenHeader slug=...>`）；测量脚本对 38 个组件路由 1440×900 实测：**全部 top=235、stage ≥300、底 ≤900、0 页面错误**。
- **T23 完成**：`PageBlocks.Demo` 默认 `collapsibleCode = true`（所有组件页代码默认折叠，统一「查看代码/收起代码」`aria-expanded` 开关）；内容源英文 `demoTitle` 由「Live demo」改为「Playground」，中文保持「实时示例」。
- **T25 完成**：16 个平台支持页页头压缩与平台切换条归并已在 M1 全局 CSS 落地，后续 E2E/视觉基线随全量刷新。
- **T26 完成**：`CatalogSpecimen` 的 `figcaption` 图注（`catalog-captions.ts`，27 页中英）与 pilot/P0 已并入 llms；重生成后 `docs:generate` 100 篇 + 2 索引、`docs:check` **PASS（308 条站内链接）**、`check:i18n` **PASS**。
- **T27 部分**：`tests/specimen.spec.ts`（9）+ `tests/p0.spec.ts`（14）的样张几何/axe/明暗基线覆盖 11 页；38 页全量几何门禁与 27 页图册/叠层打开态基线尚未加入测试。
- **未完成**：T22 的 Combobox 打开态样张（上述 Base UI aria-hidden/inert 约束；其余 7 个叠层已打开态）；T28 5 人盲看辨识审计（需真人，未执行）；M6/M7 未开始。
- **验证**：`pnpm --filter @visible-ui/docs typecheck` PASS；build 100 页；`tests/visual.spec.ts --update-snapshots` **22 passed**（全量基线刷新）；`tests/specimen.spec.ts + tests/p0.spec.ts + tests/docs.spec.ts` 36 passed / 3 failed（3 张 pilot 基线因新增组件导致版号变化），复跑 `specimen + p0 --update-snapshots` **23 passed**。M5 后整包 E2E/`pnpm check` 仍未复跑（最终 M7）。

### 9.9 M5 剩余项补齐（2026-12-25）

- **T22 叠层打开态**：`CatalogSpecimen` 新增 `OverlayFrame`（`portalContainer` 指向画心内的 frame，CSS 把 backdrop/viewport/positioner 覆盖为 absolute）；Dialog/Drawer/Menu/Popover/Tooltip/Toast/Select 7 个叠层在画心中显示真实打开表面；Toast 由 `ToastSeed` 挂载后 `toast.add({ timeout: 0 })` 打开（带 ref guard 避免重复 effect）；Select 增加受控 `open/defaultOpen/onOpenChange` 可选 API 以支持样张；Combobox 保持闭合——实测 Base UI modal Combobox 打开时会把外层页面标成 aria-hidden/inert，使页面 H1 从无障碍树消失，故不采用，测试中明确记录；**8 个叠层 7/8 打开态，T22 保持部分完成**。
- **T24 活体图册索引完成**：`/start/components` 改为 38 张 `docs-link-card--specimen` 卡片：每卡内嵌 `CatalogSpecimen`（覆盖 38 个组件，含 7 个 P0 真样张）+ `docs-link-card__preview`（`aria-hidden` + `inert`，整卡单链接）；首行卡片 y ≤350；预览客户端 mount 后渲染（`mounted` state）避免 SSR/hydration 不一致；CSS 固定预览区 136px、画布底、发丝分隔。
- **T27 门禁完成**：新增 `tests/specimens-all.spec.ts`——① 38 页几何（top≤280 / stage≥300 / 底≤900）；② 7 个叠层打开态可见；③ 索引 38 卡 + 38 预览 + inert/aria-hidden + 首行 ≤350；④ **38 页 × Light/Dark axe 0 critical/serious**；⑤ 索引 axe；⑥ 38 页 × Light/Dark 共 **76 张** `plate-*-latest/dark` 样张基线已生成。实测：几何/叠层/索引 3 条测试 **3 passed**；axe 2 条 **2 passed**（38 页双模式 49.8s + 索引 0.8s）；76 张基线测试 **1 passed（38.2s）**；`tests/visual.spec.ts` 22 条通过（修复 Popover 基线测试因样张与 playground 双 `.vis-popover` 的 strict locator 冲突，改 `.last()`；更新 overlay/data 基线）。
- **T26 补充**：`generate-llms.mjs` SKIP_SELECTOR 增加 `.docs-link-card__preview`，避免索引页活体预览文本污染 llms；重生成后 100 篇 + 2 索引、`docs:check` **PASS（308 链接）**。
- **仍未完成**：T28 5 人盲看审计（需真人）；M6 外部消费者/人工验收/Preview 诚实化；M7 总验收（含整包 `pnpm check`/E2E 与 CI）。

### 9.10 M6 进度（2026-12-25，部分完成）

- **T29 外部消费者 Vite SPA 完成**：独立仓库 `~/Self/visible-ui-consumers/vite-ledger`（git `b7e4ee4`，monorepo 外，npm tarball 0.7.0-beta.1 + overrides）；场景含 Field/TextField/Switch/Button+Toast、DataTable（搜索/排序/分页）、LineChart（`@visible-ui/charts/web` + styles.css）；`tsc --noEmit && vite build` 通过（CSS 92.65 kB raw / 12.80 gzip；JS 455.78 kB raw / 148.87 gzip）。
- **T30 外部消费者 Next App Router 完成**：独立仓库 `~/Self/visible-ui-consumers/next-ledger`（git `77cf4b9`）；Next 16.5.3 + React 19.3；Server Component `/` 导入 `@visible-ui/react/badge` + `"use client"` 岛屿 `SettingsForm`（Card/Field/FieldControl/FieldDescription/FieldLabel/Button）；`next build` 通过并静态预渲染 `/`。
- **T31 报告完成**：`docs/external-consumers.md`（路径、版本、命令、bundle、发现）。无阻断包缺陷；发现非阻断摩擦：TypeScript 7 对 `@visible-ui/*/styles.css` 等副作用 CSS 导入需要消费者声明 `declare module`（两仓都加了 d.ts），建议后续提供 package types/CSS 声明；npm 未发布仍用 tarball + overrides，发布后需复验。未改动发布包代码来绕过（无阻断）。
- **T33 部分完成**：README/Quick Start/`MobileDocs` 页首/`packages/native/README`/`packages/charts/README` 标注 Native 与 Charts `/native` 为 Preview；Android 真机/模拟器与 TalkBack 因无设备未运行，如实记录。
- **T32 未完成**：人工 VoiceOver/NVDA/Safari/Firefox 实操未执行（需真人/Windows）；`scripts/check-cross-browser.mjs` 已把图表断言 scope 到 `.docs-chart-grid` 避开样张图表干扰，但 Firefox/WebKit 在 M5 样张加入后仍偶发 chart-mount/canvas 断言失败，未作为通过记录。
- M6 验证：两外部仓 build 通过；`docs:generate`/`docs:check` 在本轮构建后复跑（见提交记录）；未跑整包 `pnpm check`（M7）。

### 9.11 M7 总验收（2026-12-27 本地验收，2026-12-28 CI 绿）

**环境**：macOS arm64 · Node v24.22.0 · pnpm 11.7.0 · Chrome 159（Playwright `PW_CHANNEL=chrome`）· Playwright 本地预览 `vite preview :4173` · CI GitHub Actions `check`（Linux）run `52214468857` success（9m29s，commit `6781328`）。

**先修门禁回归（CI run `51779464825` 与 M5/M6 后首次全量复跑）**
- GitHub CI run `51779464825`（2026-12-25 push，9m39s）failure：**318 passed / 3 failed** —— `tests/a11y.spec.ts:76` 与 `tests/interactions.spec.ts:444` 的 Popover 打开态断言在 M5 样张加入后同时命中样张与 Playground 的 `.vis-popover`，改为按 dialog 角色名「筛选组件」定位；`tests/platform.spec.ts:104` Chart 页 `.vis-chart` 由 5 变 6（5 个演示 + 1 个样张），scope 到 `.docs-chart-card`（5 张演示图；`.docs-chart-grid` 仅包住 3 张）后通过。
- `apps/docs/scripts/check-cross-browser.mjs` 同步把图表断言 scope 到 `.docs-chart-card`；本地 `pnpm --filter @visible-ui/docs check:cross-browser` 对 `vite preview` **PASS**（chromium 159.0.8154.113 / firefox 162.0.1 / webkit 27.2，**33 项检查**，0 页面错误）。
- 首次本地全量 `pnpm check`（2026-12-27）：**320 passed / 1 failed** —— `tests/visual.spec.ts` 的 `platform-mobile-button.png` 基线仍是 M5 前页头；核对实际截图差异为 M6 新增的 Preview 图注一行，`--update-snapshots` 重新生成后单测通过。第二次全量运行时宿主机高负载（Simulator/mds_stores，load >50）导致 React 单测 4 条 5s 超时/竞态；单独复跑 `pnpm --filter @visible-ui/react test` 155 passed；第三次全量 `pnpm check` **exit 0**。

**最终 `pnpm check`（exit 0）**
- `pnpm test`：单测 **244** —— tokens 6、icons 5（node:test）、react 155（27 files）、charts 55（3 files）、native 19（vitest）+ 4（node:test）。
- `pnpm check:contrast`：**388 对**（Visible 194 + Ledger 品牌样例 194）通过。
- `pnpm build`：全部 5 包 + docs 构建通过；docs 预渲染 **100 页** + 404 + sitemap.xml + robots.txt。
- `pnpm typecheck`：react / charts / native / docs 全通过。
- `pnpm check:size`（预算校准记录：M3 因新增 7 个 P0 组件，React 预算由 JS 90/21 kB、CSS 75/10 kB 按实测调整为 **JS 110/25.5 kB gzip、CSS 90/11.5 kB gzip**；Charts/Native 预算不变）：React totals JS 101.13/110 kB raw · 23.42/25.5 kB gzip；CSS 81.71/90 kB raw · 10.42/11.5 kB gzip；Charts `/core` 36.96/40 · 10.55/12 kB gzip，`/web` 82.83/90 · 21.82/24，`/native` 78.18/85 · 21.17/23，CSS 3.30/4 · 0.95/1.2；Native total 52.67/60 · 11.61/13，largest subpath `./sheet` 15.88/18 · 4.70/5.5；RSC 边界 37 模块 `"use client"`、consumer smoke（JS 528.79 kB / CSS 82.06 kB；Button subpath JS 237.65 kB，unused markers=0）、Next RSC smoke 通过，tree-shaking / React-free / RN-free / DOM-free 检查 PASS。
- `pnpm check:pack`：**PASS** —— tokens 11 files/8 entries、icons 6/5、react 134/86、charts 45/10、native 64/35。
- `pnpm docs:check`：**PASS** —— 100 Markdown 页 + 2 索引与源一致，308 条站内链接有效。
- `pnpm check:style-prompt`：**PASS** —— en + zh-CN full/compact，37 components、275 CSS variables、94 references。
- `pnpm check:seo`：**PASS** —— 100 预渲染页（2 locales × 50 routes）、sitemap 100 urls、robots、404、metadata/canonical/hreflang/OG/JSON-LD/Markdown links。
- `pnpm check:i18n`：**PASS** —— 50 routes × 2 locales，英文正文无 CJK、中文文案存在。
- `pnpm --filter @visible-ui/docs test:e2e`（Playwright Chrome 159，本地含像素比较）：**321 passed（5.1m）**，10 个 spec；含 38 页 × Light/Dark axe 0 critical/serious、索引 axe、7 个叠层打开态；**160 张 PNG 视觉基线**（76 张 38 页 × Light/Dark 样张 + 14 张 P0 样张 + 8 张 pilot 样张 + 62 张全页/交互视觉）。
- `check:cross-browser`（不在 `pnpm check` 内，需本地 Firefox/WebKit）：**33 checks × 3 engines PASS** —— chromium 159.0.8154.113、firefox 162.0.1、webkit 27.2。
- 外部消费者（M6，tarball `0.7.0-beta.1`，monorepo 外独立 git 仓库）：`vite-ledger`（`b7e4ee4`）`tsc --noEmit && vite build` 通过（CSS 92.65 kB raw / 12.80 gzip，JS 455.78 / 148.87 gzip）；`next-ledger`（`77cf4b9`，Next 16.5.3）`next build` 通过并静态预渲染 `/`；报告 `docs/external-consumers.md`。
- 文档同步：README（英/中）、`docs/architecture.md`、`docs/roadmap.md`、`CHANGELOG.md`、`docs/internal/CHANGELOG-full.md` 与本 Blueprint；无内部任务号进入公开文档。
- Git / 清理：修复与记录提交 `6781328` 已 push 到 `origin/main`（owner 明确指令「push 6781328 并验证 CI」）；CI run `52214468857` **success**（9m29s）；工作区干净；临时 `test-results/` 已清理。

**未验证 / 阻塞（不得写成通过）**
1. **npm 首发 `0.7.0-beta.1`（主人裁决暂缓）**：`npm whoami` → `ENEEDAUTH`，本机未登录；主人 2026-12-27 明确「npm 发布暂时延期」，v0.7 收口以 tarball 为已验证安装路径。`pnpm pack` + `check:pack` 通过并用于外部消费者，但 npm registry 安装与 `npm view` 未验证；后续恢复发布后需用 registry 安装重验 Quick start 与 2 个外部消费者（现为 tarball + npm overrides）。
2. **T32 人工无障碍与跨浏览器**：VoiceOver（macOS）、NVDA（Windows）、Safari/Firefox 手工指针与读屏实操需真人 / Windows 环境，未执行；核心 10 组件人工检查表未填。自动跨引擎烟雾通过不能替代人工读屏。
3. **T33 Android 补证**：无 Android 真机 / 模拟器环境，`apps/native-smoke` Android 设备运行与 TalkBack 一轮未执行；Preview 标注与文档已补齐（部分完成）。
4. **T28 5 人盲看辨识**：需至少 5 名真人评审，未执行。
5. **T22 Combobox 打开态样张**：Base UI modal Combobox 打开会把整页其余内容 aria-hidden/inert，导致页面 H1 从无障碍树消失，保持闭合；其余 7/8 叠层打开态完成（T22 部分完成）。
6. **外部消费者后续**：npm 发布后需复验；Next 消费者本轮未覆盖 Charts；TypeScript 7 仍需消费者声明 CSS 模块（`declare module "@visible-ui/*/styles.css"`），非阻断，建议后续提供类型声明 / 文档（v0.8 文档打磨）。

### 9.12 M7 独立 review 与收尾（2026-12-27，owner 指示「review 并收尾，npm 发布暂时延期」）

**Review 方式**：两路只读独立 review（① 运行时包/脚本/打包；② docs app / 测试 / 文案）+ 自查（公开文档口径、链接、ADR、架构计数、未验证项），范围 `d4cb62a..3410c89`（v0.7 全量）。

**已修问题**
- **运行时（Required）**：`Pagination.buildPages` 在两端省略号同时出现时复用 `ellipsis-start` 导致重复 React key → 按前页区分 `ellipsis-start` / `ellipsis-end`，测试断言无 duplicate-key console error。`RadioGroup`、`RadioCard`、`Slider` 的 `{...rest}` 覆盖合并后的 `aria-describedby`（RadioGroup 的 `aria-labelledby` 同样被覆盖）→ 先解构调用方 id 再合并生成 id，补测试覆盖 description/error + caller id。
- **运行时（Optional 采纳）**：新增 `usePortalAttributes`（替换 `usePortalMode`），Dialog / Drawer / Menu / Popover / Tooltip / Select / Combobox 的 portal 同时携带触发子树最近的 `data-mode` / `data-density` / `data-shape`，并随属性变化实时更新；补 Select density/shape 与 controlled `open` / `onOpenChange` 测试。`docs/theme-contract.md` 与 Theming 页补充 portal 边界：品牌 CSS 变量不跨 portal，需定义在 `<html>`/`<body>` 或用 `portalContainer`；Toast 跟随文档/portal 根。
- **CSS**：修复 `data-density="compact"` 祖先下显式 `density="comfortable"` 的 DataTable 表头 padding 仍为 compact 7px 的优先级问题（新增显式 comfortable 例外规则）；`tests/theming.spec.ts` 改为实际断言 cell 与 header 在 inherit compact / comfortable / compact 下的 padding。
- **Docs app**：`P0DocsPage` 的 Breadcrumb 示例/状态/样张硬编码 `/zh` 链接改为按 locale `routePath(locale, …)`（并去掉 button render 上无效的 `href`）；Auth recipe 成功提示改用实际提交的邮箱；Table CRUD 成员 id 改单调计数（避免删除后 id 碰撞）、姓名与邮箱分开校验；Patterns 导航摘要/关键词更新为 8 个任务页；Progress Props 表拆分 `label`（无默认）与 `showValue`（默认 true）；Quick start 安装说明按 npm 暂缓口径写明 tarball 回退；清理过期文案（Desktop 31→37 个组件、Tokens 的 v0.1 RN 试点描述）与 `docs/architecture.md` 计数/预算（30→37 入口、JS 110/25.5、CSS 90/11.5、100 页）；修正 `docs/adr-datatable-boundary.md` 的 Blueprint 路径；公开 CHANGELOG 合并/删除过期的 Docs Specimen「partial / pilot」条目；README / Quick start / CHANGELOG / `docs/external-consumers.md` / Blueprint T02–T03 记录 npm 发布延期决定。
- **文档生成 / 基线**：重建 docs（100 页）并重生成 llms（100 篇 + 2 索引，308 链接）；刷新受影响基线 `theming-light/dark`（边界文案导致滚动条长度变化）与 `desktop-light`（37 组件文案）。

**Review 后最终 `pnpm check`（2026-12-27，本地 exit 0）**
- 单测 **247**（tokens 6、icons 5、react **158** / 27 files、charts 55、native 19 + 4）；E2E **322 passed（5.1m）**，160 张 PNG 视觉基线不变；对比度 388 对；`check:pack` 5 包（tokens 11/ icons 6/ react 134/ charts 45/ native 64）；docs 100 页 + 2 索引 / 308 链接；style prompt 37 组件 / 275 变量 / 94 引用；SEO 100 页；i18n 50×2。
- `check:size`：React JS 101.65/110 kB raw · 23.63/25.5 kB gzip；CSS 81.89/90 kB raw · 10.43/11.5 kB gzip（较 review 前 +0.52 kB raw / +0.21 gzip，仍低于预算）；Charts `/core` 36.96/40 · 10.55/12，`/web` 82.83/90 · 21.82/24，`/native` 78.18/85 · 21.17/23，CSS 3.30/4 · 0.95/1.2；Native total 52.67/60 · 11.61/13，largest subpath `./sheet` 15.88/18 · 4.70/5.5；consumer smoke JS 529.09 kB / CSS 82.24 kB，Button subpath JS 237.65 kB，unused markers=0；RSC / Next smoke 通过。
- `check:cross-browser` 本次未改跨引擎脚本，沿用 M7 结果（33 项 × 3 engines PASS）。
- Git / CI：review 修复与记录提交 `00cfd19` 已 push 到 `origin/main`；CI（Linux）run `52221018773` **success**（11m2s，`pnpm check` 全绿，含 E2E 322）。

**未修复的 Optional / Nit（明确延后）**
- `BreadcrumbLink` 的 `ref` 仅在普通 `<a>` 分支生效；`current`（span）与 `render` 分支未转发 ref（类型为 HTMLAnchorElement，改 span 需 API 决策）。
- `tests/p0.spec.ts` 与 `tests/specimens-all.spec.ts` 对 7 个 P0 样张的几何/axe/基线有重复覆盖（不影响正确性，仅增加测试时长/重复基线；删减需同步清理 14 张 `p0-*` 基线）。
- `ComponentsIndexPage` 的活体预览用 `<span>` 包裹 inert / aria-hidden 的交互预览并位于整卡 `<a>` 内，HTML 内容模型不严格（inert 预览不可交互，功能与读屏正常；结构重构留待后续）。
- `ThemeSwitchRecipe` 上未读取的 `data-brand` 属性（仅样式钩子残留，无行为影响）。

### 9.13 Docs UX 收口（2026-12-27，owner 反馈：移动端 plate/间距、平台切换入 header、简介整合索引与设计约定）

- **组件索引嵌入简介**：`IntroductionPage` 在 hero + 统计/设计约定带后直接渲染 38 卡活体索引（抽取共享 `ComponentIndexSections`，与 `/start/components` 共用）；hero「浏览组件」改为页内锚点 `#component-index`；删除简介「开始使用」两卡段落，改为底部单个 Quick start card；`docs.spec` 更新断言（38 卡、单 quick start、manifest 文案）。
- **设计约定融合统计带**：删除「设计约定」title + 4 张 info card；`docs-manifest` 用 4 列把统计数字与设计约定合并（单一令牌源 / 直角与发丝线 / 无障碍默认 / 一套主题两种模式），对比度计数 **128 → 388**；hero eyebrow V0.5 → V0.7，站点 header 版本 v0.6 → v0.7。
- **平台切换移入页面 header**：`PlatformSwitch` 从 `.docs-page` 内容区移入 `.docs-header`（仅 `mobileSupported` 页面渲染），`aria-controls` 仍指向 `#docs-platform-panel`；header 控件沿用语言/模式切换样式；新增 ≤760px 紧凑 header（隐藏 version、模式文字视觉隐藏但保留可访问名、缩小间距）与 ≤560px 有平台切换时隐藏品牌名；移除旧 `.docs-platform-bar` 绝对定位及 `.docs-page:has(...)` 规则；README / architecture / CONTRIBUTING 文案同步为 header 切换。
- **移动端 docs**：`MobileDocs` 为 `components/*` 移动档渲染 `SpecimenPlate`（复用 `CatalogSpecimen`，meta `REACT NATIVE · PREVIEW`，caption 用 catalog captions / chart caption；`Gallery` 预览仍 inert）；`.docs-mobile-doc` 改为 flex column gap 40px（≤760px 30px），修复「用法 / Props / 触控与无障碍 / 验证状态」直接堆叠。`CatalogSpecimen` 新增 `preview` 变体：索引卡中 overlay 预览改为闭合/静态呈现（避免打开态 Menu/Popover/Select 的 document 级键处理干扰页面 Escape/inert）；索引卡结构改为 `div.docs-link-card` + 单 `.docs-link-card__link` overlay 链接（修复嵌套 `<a>` 导致的 hydration console error，仍整卡单链接与 38 tab 停靠）；增补 button/badge/text-field captions，chart caption 去掉 Web-only SVG 表述；Menu/Popover 标本 `modal={false}`；`generate-llms.mjs` skip selector 更新。
- **验证**：`pnpm --filter @visible-ui/docs build` **100 页**；`pnpm docs:generate` 100 篇 + 2 索引 / **382 条链接**；`pnpm docs:check` / `check:i18n` / `check:seo` / `check:style-prompt` PASS；`pnpm check` **exit 0**：单测 247（React 158）、E2E **323 passed（5.2m）**（新增 1 条 mobile plate/spacing 测试；`docs.spec` 16 passed）、对比度 388、`check:pack` 5 包、React JS 101.65/23.63 kB gzip、CSS 81.89/10.43 kB gzip；刷新 59 张 visual 全页基线与 2 张 `plate-chart-*` 基线（总 160 张不变）；`check:cross-browser` 本次未重跑。
- **记录**：CHANGELOG / CHANGELOG-full / architecture / README / CONTRIBUTING 同步；提交与 push 后 CI 结果见下。

**Docs UX 提交后 CI**：commit `4e28420` 的 CI run `52236333644` 失败 1 条——`docs.spec.ts` 的 reduced-motion hero 测试在 Linux 冷启动时早于 hydration effect 读取 `data-hero-field`（SSR 初始 `running` 属预期，非产品缺陷）；改为 Playwright auto-retry 断言后提交 `cbc2dfa`，CI run `52237718022` **success**（9m58s，`pnpm check` 全绿含 E2E 323）。

### 9.14 Docs UX 第二轮（2026-12-27，owner 反馈：移除侧栏元件索引、简介索引可交互、平台偏好持久化、移动端 plate 区分度）

- **移除左侧 Component index 与独立路由**：`ROUTE_SLUGS` 移除 `start/components` 并 `mapLegacySlug("start/components") → overview`；删除 `PAGE_LOADERS["start/components"]`、`ComponentsIndexPage.tsx`、`content/start/components.ts`；nav / i18n nav 移除条目；quick-start / style-prompt 的 next links 改指 overview；NavList 示例、P0DocsPage breadcrumb、CatalogSpecimen 内部链接改有效路由；`generate-llms.mjs` 摘要 31 → 37 组件。文档规模变为 **49 路由 / 98 静态页 / 98 llms 页 / 302 链接**。
- **简介组件索引可交互**：`ComponentIndexSections` 预览移除 `aria-hidden`/`inert`，卡片改为预览区 + 标题/摘要 `.docs-link-card__link`（去掉覆盖整卡的 `::after` 与 `pointer-events:none`）；`CatalogSpecimen` 增加 `interactive` 变体——Button 点击切换 Saved，Dialog/Drawer/Menu/Popover/Tooltip/Select/Toast 以闭合触发器响应点击（打开后 portal 到 body），表单/Checkbox/Switch/Tabs/Accordion/DataTable/Chart 原生交互；`docs.spec` 断言 Switch 点击状态变化，`specimens-all` 改为 38 卡 live interactive、无 inert/aria-hidden、每卡 1 个页面链接、overview axe。
- **平台偏好持久化**：`platform.ts` 新增 `PLATFORM_STORAGE_KEY`（`vis-docs-platform`）、`readStoredPlatform`/`storePlatform`/`platformPreferenceFromSearch`；App 初始化 `query > localStorage > web`，切换写入 storage 并只在支持页保留 `?platform=mobile`；点击导航/legacy hash 不再把偏好重置为 web（仅决定 URL query），popstate 不重写偏好；Web-only 组件页在 mobile 偏好下显示 `.docs-platform-note` 说明移动 Preview 仅含 14 组件 + 图表并保留偏好；`platform.spec` 新增跨 Web-only 组件页 + reload 持久化、手动切 Web 测试。
- **移动端 plate 区分**：新增 `MobileSpecimen.tsx`（手持设备框：状态栏 `9:41`、点阵舞台背景、底部 home indicator；按 slug 的移动端构图：全宽按钮栈、app bar、Badge 列表、移动 Card、设置行 Separator、表单、Checkbox/Switch、Tabs、居中 Dialog、底部 Sheet、底部 Toast、手机宽度 LineChart；Drawer 对应移动 Sheet）；`SpecimenPlate` 增加 `variant="mobile"` / `docs-specimen--mobile` / `data-specimen-variant` 与可选 `name`；`MobileDocs` 改用 `MobileSpecimen`；`platform.spec` 断言 variant/device/status。
- **测试与基线**：docs 测试改为 49 路由 / 49 侧栏链接；platform 新增 1 条（共 8 条 + 移动档 axe）；刷新 `plate-link-*`、`plate-nav-list-*` 4 张（文案变化）与 visual 全页基线（侧栏移除、移动 plate、交互卡片等）；总 PNG 基线仍 160。
- **索引卡片预览适配（同轮补修）**：`.docs-link-card__preview` 去掉固定 `max-height:136px`/`overflow:hidden`，改为 `min-height:148px; padding:18px; overflow:visible; flex:1`（网格行等高、预览随内容自适应）；Alert 用 2×2 紧凑网格展示 4 种色调；Chart 索引预览高度 160；为 `.docs-catalog-*` 容器加 `max-width` 与 ScrollArea 固定滚动高度；所有 catalog 样式限定在 `.docs-link-card__preview` 内，保持组件页样张与 plate 基线不变。`specimens-all` 新增断言：38 个预览内容全部落在预览框内（无裁剪）。刷新 5 张 overview 基线（`overview-light/dark`、`en-overview-light/dark`、`mobile-overview`），其余基线不变。
- **验证**：`pnpm --filter @visible-ui/docs build` **98 页**；`pnpm docs:generate` 98 篇 + 2 索引 / **302 链接**；`docs:check` / `check:i18n`（49×2）/ `check:seo`（98 页 / 98 sitemap）/ `check:style-prompt` / `typecheck` PASS；全量 `pnpm check` **exit 0**：单测 247、E2E **320 passed（5.0m）**（a11y 204、platform 8、docs 16）、对比度 388、`check:pack` 5 包、React JS 101.65/23.63 kB gzip、CSS 81.89/10.43 kB gzip、docs 98 页 + 2 索引 / 302 链接、SEO 98 页 / 98 sitemap、i18n 49×2；刷新 59 张 visual 全页基线、4 张 plate 基线（`plate-link-*` / `plate-nav-list-*`）与 5 张 overview 基线（总 160 张不变）；`check:cross-browser` 本次未重跑；未验证项沿用 §9.11–§9.12。

**Docs UX 第二轮提交后 CI**：commit `387ab61` 的 CI run `52245394113` **success**（11m14s，`pnpm check` 全绿，含 E2E 320）；索引预览补修 commit `ed07144` 的 CI run `52252719443` **success**（12m29s，含无裁剪断言与 overview 基线）。

### 9.15 Docs 全局搜索（Cmd/Ctrl+K，2026-12-28）

- **搜索核心**：`src/search.ts` `searchDocs()` 对页面标签/关键词/摘要/分组做包含匹配与多 token AND，并支持标签字符顺序子序列模糊匹配（如 `btn` → Button）；空查询保持原顺序、`requireQuery` 可关闭。
- **命令面板**：`src/components/CommandPalette.tsx` 使用 VisibleUI `Dialog` 渲染命令面板（隐藏 `DialogTitle` 保证可访问名），内部 `combobox` 输入 + `listbox` 选项、`aria-activedescendant`；支持 ↑/↓/Home/End/Enter/Esc、鼠标 hover 选中、选中项滚动入视口、命中高亮、空态复用 `noResults`；查询非空时附加 Quick actions（切换 Web/移动端文档偏好、切换 Light/Dark 模式）；选中页面通过 App `navigateFromSearch` pushState 并更新 location；删除/切换动作同步 localStorage/URL。
- **入口**：App 全局 `keydown` 监听 `Cmd/Ctrl+K`（Meta/Ctrl 均可）打开；header 新增 `.docs-search-trigger`（**240px 宽**：图标+“搜索”+`⌘K`，≤760px 仅图标）；**按 owner 反馈移除侧栏内联搜索与 `.docs-search-kbd`，header 为唯一搜索入口**；移除 App `query`/`filteredGroups`/TextField 依赖与未使用 chrome 字段（`searchLabel`/`searchPlaceholder`/`clearSearch`）。
- **侧栏精简**：首个分组（开始/Start）不渲染 `NavListGroup` 标题与分割线；其余分组不再传 `index`，只保留文字标签 + `::after` 发丝分割线（无 01/02 数字前缀）。
- **样式**：`.docs-command-dialog` 顶部对齐搜索面板（`clamp(24px,12vh,120px)` 顶部留白、640px 宽、`max-height` 自适应）；`.docs-command__field/list/option/footer`、`mark` 高亮、kbd 使用 token；meta/kbd 使用 `fg-secondary` 通过 Light/Dark 对比度；≤760px 隐藏 header 搜索文案/kbd 并压缩面板高度。
- **测试与验证**：新增 `tests/search.spec.ts` **5 条**（Ctrl+K 打开/方向键/Enter 导航/Esc 关闭；过滤+高亮+打开 Dialog 页；`btn` 模糊+空态；快捷操作切换 Light/Dark + 打开态 axe Light/Dark；header 唯一入口且侧栏无搜索）；`docs.spec` 侧栏测试改为 49 链接 / 无输入框 / 无数字前缀 / 8 个分组标签（首组无标签）；全量 `pnpm check` **exit 0**：单测 247、E2E **325 passed（5.2m）**、a11y 204、docs 98 页 + 2 索引 / 302 链接、SEO 98 页、i18n 49×2、对比度 388、`check:pack` 5 包、React JS 101.65/23.63 gzip、CSS 81.89/10.43 gzip；刷新 60 张 visual 基线（总 160 张不变）；`check:cross-browser` 本次未重跑。
- **记录**：README 双语、architecture、CHANGELOG、CHANGELOG-full、Blueprint 同步；CI 结果见下。

**搜索提交后 CI**：commit `cef4e5f` 的 CI run `52264401528` **success**（11m56s，`pnpm check` 全绿，含 E2E 325）。
