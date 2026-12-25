# Shape v0.7 — 从精品种子到可采纳的组件库（20/10 路线）

> 状态：**confirmed v1.0**（2026-12-25 主人对九项入口问题回复「全部按推荐」→ 1A–9A 全部确认）；已转 Blueprint 草案：[`docs/internal/blueprint-v0.7.md`](blueprint-v0.7.md)（V7-T01–V7-T35，待 `blueprint confirmed` 后进入 Forge）。
> 基线：v0.6（`docs/internal/blueprint-platforms.md`，28/30 完成 + MP-T16/T17 部分完成，余项经主人裁决推迟）；包版本 `0.1.0`，**尚未发布 npm**；30 个 React 组件 + 14 个 React Native 组件 + `@visible-ui/charts` 三端 + 双语文档（42 路由 × 2 = 84 静态页）。
> 2026-12-25 增补：Docs Specimen（文档里组件不够凸显）调研并入 §4.4、§6、§7；证据见 [`docs/internal/research/docs-specimen/`](research/docs-specimen/REPORT.md)。

## 1. 问题：为什么现在不是 20/10

v0.6 已经证明“能造出工艺过硬的组件系统”：单一 DTCG 令牌源、194 组对比度门禁、Base UI 行为层、子路径 + RSC 边界、双语/AI 可读文档、真机截图与录屏、可复跑基准。但以外部使用者视角，采用曲线被六件事卡住：

1. **进不了门**：`0.1.0` 未发 npm、LICENSE 占位、无 semver/升级策略；Quick start 是仓库贡献者的 `pnpm install && pnpm build`，不是消费者的 `pnpm add`。
2. **业务闭环不齐**：30 个组件含 Kbd/Link/Separator/Skeleton 等轻组件，却缺 **RadioGroup、Slider、Progress、DatePicker/Calendar、Upload、Pagination、Avatar、EmptyState、Breadcrumb**；最基础的“单选”都没有，接入方很快要自己造轮子。
3. **套不进别人的产品**：Visible 是强主张的单一品牌系统（0 圆角、无阴影、衬线/等宽、单一主题 Light/Dark），没有品牌换肤、密度、圆角/阴影覆盖的公共契约；原文“不设多主题预设”让企业/存量产品难以采用。DTCG 只在代码侧闭环，设计工具侧没有官方同步产物。
4. **跨端名不副实**：Web 30 组件 vs Native 14；Native 用 RN 内置 Animated/PanResponder 而非 Reanimated/Gesture Handler；Android 真机、VoiceOver/TalkBack、逐帧性能仍未验；Charts `/native` 与 `/web` 的能力/证据不对称。“跨端设计系统”目前是令牌 + 切片，不是同一套组件库。
5. **证明闭环在自家院子里**：251 条 E2E 跑的是自建文档站，Native 靠 mock + 单台真机烟雾，外部消费者为 0；README/CHANGELOG 混入 Forge/MP-T 等内部工程口吻。质量很硬，但证明的是“自持”，不是“可被任何团队安全引入”。
6. **文档里看不见组件**：组件文档信息齐全，但组件本身不是第一眼对象。1440×900 实测 31 个组件页首个预览顶部 y=342–572（中位 450）、高 84–398（中位 212）；12/31 页不足 150px、7 页仅 84px；Dialog/Drawer/Menu/Popover/Tooltip/Toast 等叠层页只能看到闭合触发器；`/start/components` 索引是 31 张纯文字卡片、0 个预览；llms 生成器跳过预览区。读者读完仍说不清组件长什么样（证据：[`docs/internal/research/docs-specimen/`](research/docs-specimen/REPORT.md)）。

## 2. 20/10 是什么

把 20/10 定义为两根 10 分轴的乘积，而不是再加 50 个组件：

- **Craft ×10**：设计语言、令牌、无障碍、契约、工程质量继续保持锋利与诚实，不被“通用化”磨成平庸。
- **Adoption ×10**：外部团队 5 分钟装上、业务闭环不缺关键件、可品牌化/可升级、有外部案例和生态入口。

| 维度 | 现状（锐评估计） | v0.7 目标 | 说明 |
| --- | --- | --- | --- |
| 设计语言 / 辨识度 | 9.0 | 9.5 | 保持 Visible 默认锋利，增加 opt-in 品牌/密度层 |
| 工程纪律 / 门禁 | 8.5 | 9.0 | 门禁不降低，减少自指仪式，向消费侧前移 |
| 文档 / AI 可读 | 8.5 | 9.5 | 用户文档与内部 Forge 记录分层；补升级/recipes/主题；样张图注进 llms |
| 文档里的组件可见性 | 5.0 | 9.5 | 38/38 组件页（31 既有 + 7 P0）首屏样张（顶部 ≤280px、stage ≥300px）+ 活体图册索引 + 叠层打开态 |
| 组件覆盖 / 业务闭环 | 5.5 | 8.0 | 补齐 P0 表单/导航缺口；DataTable 划清边界 |
| 发布 / 生态 / 可采纳 | 2.5 | 8.0 | 首个公开 npm 版本 + license + 外部消费者 + 升级路径 |
| 跨端兑现度 | 5.5 | 7.5 | Native/Charts 明确预览边界或补证；不再用“同一套”一笔带过 |

**20/10 不是再卷测试数量或组件数量，而是让 Adoption 曲线追上 Craft。**

## 3. Appetite（胃口）

**一个 6 周 Shape Up cycle**（2–3 人小团队；到点交付，砍范围不砍质量门禁）。按 3 个 2 周切片推进，每个切片结束都可独立验证：

1. **Slice 1（第 1–2 周）· 能装上、能读懂**（发布链路 + 文档分层 + 样张基元与 4 页 pilot）
2. **Slice 2（第 3–4 周）· 能套进产品、表单闭环**（主题契约 + P0 + 38 页样张与图册索引）
3. **Slice 3（第 5–6 周）· 能证明、能升级**（外部消费者 + 人工无障碍 + 样张指标门禁与审计）

若任一 Slice 超时：先砍 P1 功能与生态演示，保留发布、主题契约、P0 组件、样张模板/索引与外部消费者验证。

**Docs Specimen 的容量代价（必须计入）**：文档样张化是一条并行工作流（1 人贯穿 3 个切片，约 3–4 周：基元 + pilot 约 3–4 天，38 页样张编排约 7–14 天，图册索引 2–3 天，测试/基线/llms 2–3 天）。因此默认 **P1（DatePicker/Upload）与 Figma Variables 导出移到 v0.8**（除非有第 3 人余量）；不能把它当“顺手改 CSS”。若只剩 2 人执行，默认砍到「样张基元 + 重点 8 页 + 索引图册（轻量）」，全量 38 页顺延，而不砍发布/主题/外部消费者。

## 4. Solution sketch（粗颗粒）

### 4.1 Slice 1 — 发布链路与文档分层（必须有）

- **License 决策 + npm 首发**：选 MIT 或 Apache-2.0（§7 问题 7）；`@visible-ui/{tokens,icons,react,charts,native}` 首次公开发布（首发版本见 §7 问题 8，推荐 `0.7.0-beta.1`）；Changesets 真正产出 CHANGELOG/版本；npm provenance/README 完整。
- **消费者 Quick start**：新建 Vite SPA 与 Next App Router 两个干净仓库，只做 `pnpm add @visible-ui/react @visible-ui/tokens`（或等价）→ 引 CSS → 渲染 Button/Field/Toast，10 分钟内跑通；不再要求 clone VisibleUI 构建。
- **文档分层**：公开站/README/CHANGELOG 只保留安装、用法、组件矩阵、主题、升级、Recipes、支持矩阵；Blueprint/MP-T/验证日志移入 `docs/internal/`（或公开站 `贡献者/内部记录` 折叠区），历史可追溯但不挡新用户。
- **发布检查**：`npm pack` 内容检查、exports/types/CSS 完整、peer 声明审计；`pnpm check` 保持绿并去掉明显内部噪音。
- **Docs 样张基元 + pilot（§4.4 D1–D2）**：文档站内新增只属于 docs 的 `SpecimenPlate` 等呈现基元（不进组件库公共 API）；压缩页头/平台切换条；先做 Button、Badge、TextField、Dialog 四页 pilot（含叠层打开态与 `portalContainer` 契约落地），量顶部 ≤280px、stage ≥300px、axe/视觉基线；通过后再铺 38 页。

### 4.2 Slice 2 — 主题契约与业务闭环（必须有 + 限定 P1）

- **Theme Contract v1（不破坏 Visible 默认）**：
  - 保留 `Visible` 为唯一默认主题与默认 Light/Dark。
  - 公开可覆盖层：语义 CSS 变量（色/字体/间距/动效）+ **品牌覆盖**（accent 系列、focus、chart 系列）+ **密度**（`data-density="comfortable|compact"`，控件高度/内边距/行高派生）+ **形状**（radius 0 默认，允许 `sharp|soft` 或 token 覆盖；shadow 可选 token 覆盖）。
  - 用 2 个示例验收：Visible 默认 + 1 个非 Visible 品牌（如“数据密集型后台”）在不改组件 CSS、不产生硬编码色的前提下工作；对比度门禁覆盖品牌示例。**不引入多套 theme 预设或运行时 CSS-in-JS。**
- **设计工具闭环**：把 DTCG manifest 导出为 Figma Variables/设计变量可导入格式（脚本 + 文档，单向 tokens→工具即可）；若时间不足则明确列为 v0.8，不在 v0.7 假装闭环。
- **P0 缺口组件（每件都要契约 + 双语/Mobile 档 + axe + visual baseline + RNTL/交互测试 + 一张组件样张）**：
  - `RadioGroup`（含 `RadioCard` 可选）
  - `Slider`（单值/范围、键盘、读屏、禁用）
  - `Progress`（确定/不确定、tone）
  - `Avatar`（图/缩写/fallback）
  - `EmptyState`（空状态组合件）
  - `Breadcrumb` 与 `Pagination`（与 DataTable 解耦，DataTable 内部复用）
- **P1（默认延后到 v0.8；只有 3 人余量才做）**：`DatePicker + Calendar`（优先适配成熟日期库/React Aria 日期层，保持 VisibleUI API 与样式，不自研日期引擎）、`Upload`（拖拽/进度/错误）。
- **DataTable 边界 ADR**：保留“任务级轻量 DataTable”（搜索、筛选、排序、分页、选择、密度、空/载/错）并文档化；重型网格能力（虚拟化、固定列、列宽拖拽、树形、分组、导出、列设置）明确交给 TanStack Table 等引擎并提供 recipe。**不扩成 AG Grid。**
- **文档 Recipes**：至少补登录/设置表单、表格 CRUD、主题换肤 3 个任务级示例；公开“支持组件 vs 明确不做”清单。
- **38 页样张全量编排 + 组件图册索引（§4.4 D3–D5）**：31 页既有 + 7 个 P0 新组件页按 6 个组件族分批完成；`/start/components` 从 31 张文字卡片改成 38 张活体迷你样张卡片；Playground 的代码块默认折叠；重生成全部 llms（预期 100 篇 + 2 索引）。

### 4.3 Slice 3 — 外部证明与跨端诚实化（必须有）

- **2 个外部消费者（独立仓库/CI，不属于本 monorepo 的 smoke）**：一个 Vite SPA、一个 Next App Router；真实场景表单 + 表格 + Toast + Chart；使用 npm 发布包；收集接入耗时、bundle、问题清单并关闭阻断项。仓库内只保留链接/报告，不把外部项目伪装成 fixture。
- **可访问性人工验收**：核心 10 个组件在 macOS VoiceOver + Windows NVDA 各走一遍键盘/读屏 checklist；记录阻断/非阻断项并修复阻断项；Safari/Firefox 手工交互各一轮。把“真实读屏未验”从口号变成公开报告。
- **跨端诚实化（二选一，推荐 A）**：
  - **A. 明确 Preview 定位**：`@visible-ui/native` 与 `@visible-ui/charts/native` 标注 Preview：声明 14 组件 + charts native 范围，补 Android 真机烟雾（同一 `apps/native-smoke`）+ 真机截图/记录、VoiceOver/TalkBack 至少 1 轮 checklist；不再宣称与 Web 30 组件同套/同成熟度。
  - **B. 投资 parity**：若坚持“同一套跨端组件库”，则把 P0 组件（RadioGroup/Slider/Progress/Avatar/EmptyState）与 Android 真机、逐帧性能也纳入 v0.7（会挤掉 P1/品牌演示，6 周风险高）。
- **Charts 性能与边界**：Web 保持 `/core` `/web` 为主；补 1 个低端/移动真机或 CPU 4× throttle 的交互读数；Native 仍无逐帧证据就保持 Preview，不新增图种。

### 4.4 Docs Specimen — 先看见组件，再读 API（跨三个切片；调研见 [`research/docs-specimen/`](research/docs-specimen/REPORT.md)）

**诊断**：v0.6 把「Live demo」当普通章节。1440×900 实测 31 个组件页：首个预览顶部中位 **450px**、高度中位 **212px**；12/31 页 <150px、7 页只有 84px；8 个叠层/弹出页只显示闭合触发器或输入框；`/start/components` 是 31 张文字卡片、**0 预览**；llms 生成器跳过预览区。

**方向**：借 Reacticx「预览即产品 / 组件全程在场 / 索引即图册 / 源码按需」的机制，不借半屏视频分栏、手机壳、自动播放与深色霓虹。用 VisibleUI 自己的印刷校样语言做「**样张（Specimen / Plate）**」——实时 DOM 就是最强的「录制」。

- **页头压缩**：平台切换条并入紧凑页头/样张顶栏（当前把 16 个页面的标题从 y=92 推到 y=199）。
- **Specimen Plate**：页头后、任何章节前的全宽活体样张。左上版号（`PLATE 07`，按导航顺序派生，单一源）+ 类别；右上 `WEB · REACT 19`；`bg-surface` 卡纸 + 内嵌 `bg-canvas` 画心 + 1px 发丝边框与四角角线（0 圆角、无阴影、只用现有令牌）；舞台高 ≥300px；底部图注说明「展示了什么」（中英双语，后续进 llms）。
- **逐页编排**：一次看全变体 × 尺寸 × 状态（如 Button 的 4×3 矩阵；表单的真实字段片段；DataTable 的 3–5 行真实数据；Tabs 的真实标签；Toast/Alert 的完整表面）。拒绝「通用边框 + 原 demo 放大」；评审用「只看截图能否认出组件」。
- **叠层打开态**：Dialog、Drawer、Menu、Popover、Tooltip、Toast、Select、Combobox 在画心内展示真实打开态表面。当前这些组件的 Portal 直挂 `body`（EVIDENCE L6）：若主人批准（§7 问题 2），给叠层加可选的 `portalContainer`（默认仍挂 body）供样张挂载，同时成为嵌入/iframe/Shadow DOM/测试的公共能力；不批准则走「打开态缩略真实表面」降级方案，验收如实标部分完成。
- **Playground 退居其次**：原 `Live demo` 改为 `Playground / 实时示例`——保留行为演示与控件，代码块默认折叠（「查看代码」展开）；简单组件可直接让样张可交互，不重复放两张相同预览。
- **活体图册索引**：`/start/components` 改为按类别分组的 38 张（31 既有 + 7 P0）活体迷你样张卡片（编号 + 惰性预览 + 名称 + 一行摘要），整卡是一个链接；预览 `aria-hidden` + `inert`，不新增 tab 停靠；首屏见首行卡片。pilot 实测索引路由 JS/TBT，不达标则减少重组件活体数量（不引图片/视频）。

**合同**：只用 `--vis-*` 令牌与现有视觉语言；Light/Dark 随 `data-mode`；SSR 预渲染的真实 DOM；无视频/GIF/截图为源、无新运行时依赖、无自动循环动效（`prefers-reduced-motion` 全静态）；样张 `role="group"` + 可读图注，索引装饰实例 `aria-hidden` + `inert`，不抢焦点/不锁滚动，axe 0 critical/serious；llms 跳过装饰 DOM 但把图注摘要写进 Markdown，重生成 84 篇且 `docs:check` 绿。

**任务切片（确认后转 Blueprint）**

- **D1（Slice 1）· 样张基元 + pilot**：`SpecimenPlate` 等 docs-only 呈现基元；页头/平台条压缩；Button、Badge、TextField、Dialog 四页 pilot（含叠层打开态 spike）；输出 pilot 几何/axe/性能前后数据。
- **D2（Slice 1–2）· Playground 与新组件**：P0 新组件从第一天带样张；已有组件 Playground/折叠代码改造；若获批，叠层 `portalContainer` 契约（类型/单测/文档/体积检查）。
- **D3（Slice 2）· 38 页样张**：31 页既有 + 7 个 P0 新组件页，按 Actions → Forms → Data/Display → Feedback → Navigation → Overlays 六族分批编排 + 评审。
- **D4（Slice 2）· 图册索引**：`/start/components` 38 张活体样张卡片（含索引性能与 axe/键盘断言）。
- **D5（Slice 2–3）· 门禁与同步**：几何断言（§6 第 9 条）、Light/Dark 视觉基线（约 60 → 140+，实测 CI 时长）、llms 重生成（预期 100 篇 + 2 索引）、README/architecture/CHANGELOG。
- **D6（Slice 3）· 审计**：移动宽/键盘/减动效/打开态人工核对；内部 5 人盲看辨识小测；不达标页回炉。

**不做**：不迁 Storybook；不默认做 Reacticx 式半屏粘性预览（会压窄内容列；若真实反馈需要，只加轻量「回到样张」浮动锚点）；不把样张做成营销 hero、不加自动播放媒体。

## 5. Rabbit holes 与 No-gos（明确不做）

- ❌ 不自研完整 DataGrid/日期引擎/国际化框架/表单状态库/通用 universal runtime/Tailwind/NativeWind/Blur。
- ❌ 不追 30/30 Native parity（除非主人选 §4.3 B 并接受砍其他范围）；不把 Charts 扩成 BI 库。
- ❌ 不在 v0.7 做 MCP server、Registry、Agent Skills、CLI/Eject、marketplace——没有外部真实调用信号不做分发平台。
- ❌ 不在首发前承诺 1.0；不把默认 Visible 磨成“安全但平庸”的 shadcn 脸。
- ❌ 不为了分数堆更多自指测试、报告或内部仪式；验证预算转向外部消费者 + 真实读屏 + 跨浏览器/真机。
- ❌ 不在 themeable 的同时偷偷引入第二份颜色/令牌源；所有主题覆盖仍走 DTCG/语义变量与对比度门禁。
- ❌ 不把 Reacticx 式半屏视频分栏、设备壳、自动播放录屏/GIF、深色霓虹当组件文档主体（Web 用实时 DOM）；不迁 Storybook；不把样张做成营销 hero 或新增循环动效。

## 6. 成功标准（Fitness / 可验收）

1. **安装**：两个干净消费仓库（Vite + Next RSC）按公开 Quick start 用 npm 包 10 分钟内渲染首个组件；无需 clone 本仓库。
2. **发布**：License 落地；`@visible-ui/*` 首发版本在 npm 可安装；Changesets 发布/升级流程演练一次；`npm pack` 检查通过。
3. **主题**：Visible 默认 + 1 个 alt 品牌 + compact 密度示例通过视觉基线、对比度门禁与 axe。
4. **组件闭环**：P0 7 件（RadioGroup、Slider、Progress、Avatar、EmptyState、Breadcrumb、Pagination）全部上线（含双语/Mobile 档/测试/视觉基线/样张）；DataTable 边界 ADR 落地；P1 默认延后到 v0.8（视余量）。
5. **外部证明**：2 个外部消费者可运行；阻断问题清零；公开接入报告（含未解决项）。
6. **可访问性**：核心 10 组件人工 VoiceOver/NVDA 报告 + Safari/Firefox 手工 + iOS/Android 真机记录落盘；阻断问题关闭。
7. **文档分层**：公开 README/Quick start/CHANGELOG 无内部任务号正文；Forge/Blueprint 记录归入 internal 入口且仍可检索。
8. **分数复核**：§2 七项达到目标；`pnpm check` + CI（Linux）全绿，预览服务器 clean URL 与 llms 检查作为门禁保持通过。
9. **文档样张（组件可见性）**：1440×900 下 **38/38** 组件页（31 既有 + 7 P0）首个样张顶部 ≤280px、舞台高 ≥300px 且首屏完整可见；**8/8** 叠层/弹出页有打开态或完整表面样张；`/start/components` **38/38** 活体迷你样张（首屏见首行）；无视频/新运行时依赖；axe 0 critical/serious、无重复 tab 停靠、Light/Dark、移动宽与减动效通过；llms 全部重生成含样张图注（预期 100 篇 + 2 索引，`docs:check` 绿）；内部 5 人盲看辨识 ≥4/5（软指标）。

## 7. 需要主人裁决的入口问题（重新梳理：9 项）

> 排序：先定文档呈现（本轮新增）→ 产品与范围 → 发布 → 容量。每项都有推荐项；若全部同意推荐，直接回「全按推荐」或 `1A 2A 3A 4A 5A 6A 7A 8A 9A`，也可逐项改（如「1A 2A 9B」）。
>
> **裁决结果（2026-12-25）**：主人回答「**全部按推荐**」→ **1A 2A 3A 4A 5A 6A 7A 8A 9A 全部确认**；据此转为 [`docs/internal/blueprint-v0.7.md`](blueprint-v0.7.md)（V7-T01–V7-T35）。

**文档呈现**

1. **Docs 样张方向**：
   - **A（已确认 · 推荐）· 样张优先 + 活体图册索引**（§4.4）：每页首屏全宽实时样张 + 38 张活体迷你样张的组件索引；Playground 与代码退居其次。
   - B · Reacticx 式半屏粘性预览：追加 1–2 周并重开文档布局评估（会压窄内容列）。
   - C · 只加首屏样张、不改索引：超时降级，逛索引仍看不到组件外观。
   - D · 迁 Storybook：重做双语/预渲染/llms/版式，不推荐。
   - 另一项后果：样张化占 1 条 1 人并行工作流（约 3–4 周，见 §3）。
2. **叠层样张的容器契约**（对 Dialog、Drawer、Menu、Popover、Tooltip、Toast、Select、Combobox 共 8 个页面）：
   - **A（推荐）**：给叠层组件加可选 `portalContainer`（默认仍挂 body），让样张画心内展示真实打开态，并兼作嵌入/iframe/Shadow DOM/测试能力；需 ADR 级记录、类型、单测、文档。
   - B：不动库 API；叠层样张只能按需打开或走降级，验收如实标部分完成。

**产品与范围**

3. **产品立场**：
   - **A（推荐）**：Visible 默认 + 公共品牌覆盖层（accent/密度/圆角/阴影变量与 token 覆盖），保住锋利辨识度。
   - B：转中性多主题底座（多套主题预设），更容易套进存量产品，但容易变成「安全但平庸」且工作量更大。
4. **Native / Charts 跨端**：
   - **A（推荐）**：§4.3 A — 明确 Native（14 组件）与 Charts/native 为 Preview；补 Android 真机 + TalkBack 至少 1 轮；不追 parity。
   - B：投资 parity（P0 也上 RN、逐帧性能等），会挤掉样张与外部消费者，6 周内不可行（除非加人或延期）。
5. **DataTable 边界**：
   - **A（推荐）**：保留轻量任务级 DataTable（搜索/筛选/排序/分页/选择/密度/空载错），重型网格（虚拟化、固定列、列宽拖拽、树形、分组、导出、列设置）交给 TanStack Table 配方。
   - B：继续自研高级网格，长期维护黑洞，拖累核心成熟度。
6. **React 版本**：
   - **A（推荐）**：只支持 React ≥19（2026 主流；与 Base UI / RN 0.88 基线一致）。
   - B：回填 React 18 兼容（多一套 CI/兼容/测试面，收益递减）。

**发布**

7. **License**：
   - **A（推荐）**：MIT（组件库最常用、采用门槛最低、条款最简）。
   - B：Apache-2.0（显式专利授权与贡献条款，更正式但更重）。
8. **首发版本号**（npm 从未发布，无历史包袱）：
   - **A（推荐）**：`0.7.0-beta.1`（与路线/文档里的 v0.7 里程碑对齐）。
   - B：`0.2.0-beta.1`（从 0.1.0 递增更传统，但与 v0.7 叙事错位）。

**容量**

9. **6 周执行套餐**（含 P1 与 Figma Variables 导出的去向）：
   - **A（已确认 · 推荐）· 6 周 · 2–3 条并行工作流**（你 + agents 也算）：发布链路 + 主题契约 + P0 7 件 + 38 页样张与图册 + 2 个外部消费者；**P1（DatePicker/Upload）与 Figma Variables 导出默认推迟到 v0.8**。
   - B · 单人/单线：只做 Slice 1（发布 + 文档分层 + 样张基元与 4 页 pilot）+ P0 + 1 个外部消费者；全量 38 页样张/图册顺延，周期可拉到 2–3 个月。
   - C · 全都要（含 P1 + Figma）：需 3 条以上并行或延到 8–10 周，6 周 2–3 条并行的风险高。

## 8. 与现有记录的关系

- 本 Shape 不推翻 `docs/internal/blueprint-platforms.md` 的 v0.6 验收与 §9.3 未验证项；MP-T16/T17 仍按主人裁决推迟，§4.3 的跨端/可访问性验证属于 v0.7 新范围。
- `docs/roadmap.md` 附录 B 的候选池（RadioGroup/Slider/Progress/Avatar/Breadcrumb/Pagination、DatePicker、Figma 同步、原生/主题等）在 v0.7 被正式提升为可裁决提案；附录 B 其余延后项不变。
- §4.4 与 §6 第 9 条依据 [`docs/internal/research/docs-specimen/REPORT.md`](research/docs-specimen/REPORT.md) 与 [`EVIDENCE.md`](research/docs-specimen/EVIDENCE.md)（2026-12-25 文档样张调研）；其中的几何阈值与待办是提案，未实现、未验证。
- 本 Shape 的 9 项裁决已全部确认（1A–9A），已转为 Blueprint 草案 [`docs/internal/blueprint-v0.7.md`](blueprint-v0.7.md)（待 `blueprint confirmed` 后进入 Forge）。
- 入口问题已全部确认并转为 Blueprint 草案；待主人 `blueprint confirmed` 后进入 Forge。
