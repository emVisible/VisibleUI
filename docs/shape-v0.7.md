# Shape v0.7 — 从精品种子到可采纳的组件库（20/10 路线）

> 状态：**Shaping 草案**（2026-12-25），供主人裁决；不是已承诺任务清单。确认后按 Blueprint 流程转任务与验收。
> 基线：v0.6（`docs/blueprint-platforms.md`，28/30 完成 + MP-T16/T17 部分完成，余项经主人裁决推迟）；包版本 `0.1.0`，**尚未发布 npm**；30 个 React 组件 + 14 个 React Native 组件 + `@visible-ui/charts` 三端 + 双语文档。

## 1. 问题：为什么现在不是 20/10

v0.6 已经证明“能造出工艺过硬的组件系统”：单一 DTCG 令牌源、194 组对比度门禁、Base UI 行为层、子路径 + RSC 边界、双语/AI 可读文档、真机截图与录屏、可复跑基准。但以外部使用者视角，采用曲线被五件事卡住：

1. **进不了门**：`0.1.0` 未发 npm、LICENSE 占位、无 semver/升级策略；Quick start 是仓库贡献者的 `pnpm install && pnpm build`，不是消费者的 `pnpm add`。
2. **业务闭环不齐**：30 个组件含 Kbd/Link/Separator/Skeleton 等轻组件，却缺 **RadioGroup、Slider、Progress、DatePicker/Calendar、Upload、Pagination、Avatar、EmptyState、Breadcrumb**；最基础的“单选”都没有，接入方很快要自己造轮子。
3. **套不进别人的产品**：Visible 是强主张的单一品牌系统（0 圆角、无阴影、衬线/等宽、单一主题 Light/Dark），没有品牌换肤、密度、圆角/阴影覆盖的公共契约；原文“不设多主题预设”让企业/存量产品难以采用。DTCG 只在代码侧闭环，设计工具侧没有官方同步产物。
4. **跨端名不副实**：Web 30 组件 vs Native 14；Native 用 RN 内置 Animated/PanResponder 而非 Reanimated/Gesture Handler；Android 真机、VoiceOver/TalkBack、逐帧性能仍未验；Charts `/native` 与 `/web` 的能力/证据不对称。“跨端设计系统”目前是令牌 + 切片，不是同一套组件库。
5. **证明闭环在自家院子里**：251 条 E2E 跑的是自建文档站，Native 靠 mock + 单台真机烟雾，外部消费者为 0；README/CHANGELOG 混入 Forge/MP-T 等内部工程口吻。质量很硬，但证明的是“自持”，不是“可被任何团队安全引入”。

## 2. 20/10 是什么

把 20/10 定义为两根 10 分轴的乘积，而不是再加 50 个组件：

- **Craft ×10**：设计语言、令牌、无障碍、契约、工程质量继续保持锋利与诚实，不被“通用化”磨成平庸。
- **Adoption ×10**：外部团队 5 分钟装上、业务闭环不缺关键件、可品牌化/可升级、有外部案例和生态入口。

| 维度 | 现状（锐评估计） | v0.7 目标 | 说明 |
| --- | --- | --- | --- |
| 设计语言 / 辨识度 | 9.0 | 9.5 | 保持 Visible 默认锋利，增加 opt-in 品牌/密度层 |
| 工程纪律 / 门禁 | 8.5 | 9.0 | 门禁不降低，减少自指仪式，向消费侧前移 |
| 文档 / AI 可读 | 8.5 | 9.5 | 用户文档与内部 Forge 记录分层；补升级/recipes/主题 |
| 组件覆盖 / 业务闭环 | 5.5 | 8.0 | 补齐 P0 表单/导航缺口；DataTable 划清边界 |
| 发布 / 生态 / 可采纳 | 2.5 | 8.0 | 首个公开 npm 版本 + license + 外部消费者 + 升级路径 |
| 跨端兑现度 | 5.5 | 7.5 | Native/Charts 明确预览边界或补证；不再用“同一套”一笔带过 |

**20/10 不是再卷测试数量或组件数量，而是让 Adoption 曲线追上 Craft。**

## 3. Appetite（胃口）

**一个 6 周 Shape Up cycle**（2–3 人小团队；到点交付，砍范围不砍质量门禁）。按 3 个 2 周切片推进，每个切片结束都可独立验证：

1. **Slice 1（第 1–2 周）· 能装上、能读懂**
2. **Slice 2（第 3–4 周）· 能套进产品、表单闭环**
3. **Slice 3（第 5–6 周）· 能证明、能升级**

若任一 Slice 超时：先砍 P1 功能与生态演示，保留发布、主题契约、P0 组件与外部消费者验证。

## 4. Solution sketch（粗颗粒）

### 4.1 Slice 1 — 发布链路与文档分层（必须有）

- **License 决策 + npm 首发**：选 MIT 或 Apache-2.0；`@visible-ui/{tokens,icons,react,charts,native}` 首次公开发布（建议 `0.2.0-beta.1` 或直接 `0.7.0-beta.1`，见 §7 待裁决）；Changesets 真正产出 CHANGELOG/版本；npm provenance/README 完整。
- **消费者 Quick start**：新建 Vite SPA 与 Next App Router 两个干净仓库，只做 `pnpm add @visible-ui/react @visible-ui/tokens`（或等价）→ 引 CSS → 渲染 Button/Field/Toast，10 分钟内跑通；不再要求 clone VisibleUI 构建。
- **文档分层**：公开站/README/CHANGELOG 只保留安装、用法、组件矩阵、主题、升级、Recipes、支持矩阵；Blueprint/MP-T/验证日志移入 `docs/internal/`（或公开站 `贡献者/内部记录` 折叠区），历史可追溯但不挡新用户。
- **发布检查**：`npm pack` 内容检查、exports/types/CSS 完整、peer 声明审计；`pnpm check` 保持绿并去掉明显内部噪音。

### 4.2 Slice 2 — 主题契约与业务闭环（必须有 + 限定 P1）

- **Theme Contract v1（不破坏 Visible 默认）**：
  - 保留 `Visible` 为唯一默认主题与默认 Light/Dark。
  - 公开可覆盖层：语义 CSS 变量（色/字体/间距/动效）+ **品牌覆盖**（accent 系列、focus、chart 系列）+ **密度**（`data-density="comfortable|compact"`，控件高度/内边距/行高派生）+ **形状**（radius 0 默认，允许 `sharp|soft` 或 token 覆盖；shadow 可选 token 覆盖）。
  - 用 2 个示例验收：Visible 默认 + 1 个非 Visible 品牌（如“数据密集型后台”）在不改组件 CSS、不产生硬编码色的前提下工作；对比度门禁覆盖品牌示例。**不引入多套 theme 预设或运行时 CSS-in-JS。**
- **设计工具闭环**：把 DTCG manifest 导出为 Figma Variables/设计变量可导入格式（脚本 + 文档，单向 tokens→工具即可）；若时间不足则明确列为 v0.8，不在 v0.7 假装闭环。
- **P0 缺口组件（每件都要契约 + 双语/Mobile 档 + axe + visual baseline + RNTL/交互测试）**：
  - `RadioGroup`（含 `RadioCard` 可选）
  - `Slider`（单值/范围、键盘、读屏、禁用）
  - `Progress`（确定/不确定、tone）
  - `Avatar`（图/缩写/fallback）
  - `EmptyState`（空状态组合件）
  - `Breadcrumb` 与 `Pagination`（与 DataTable 解耦，DataTable 内部复用）
- **P1（可砍）**：`DatePicker + Calendar`（优先适配成熟日期库/React Aria 日期层，保持 VisibleUI API 与样式，不自研日期引擎）、`Upload`（拖拽/进度/错误）。
- **DataTable 边界 ADR**：保留“任务级轻量 DataTable”（搜索、筛选、排序、分页、选择、密度、空/载/错）并文档化；重型网格能力（虚拟化、固定列、列宽拖拽、树形、分组、导出、列设置）明确交给 TanStack Table 等引擎并提供 recipe。**不扩成 AG Grid。**
- **文档 Recipes**：至少补登录/设置表单、表格 CRUD、主题换肤 3 个任务级示例；公开“支持组件 vs 明确不做”清单。

### 4.3 Slice 3 — 外部证明与跨端诚实化（必须有）

- **2 个外部消费者（独立仓库/CI，不属于本 monorepo 的 smoke）**：一个 Vite SPA、一个 Next App Router；真实场景表单 + 表格 + Toast + Chart；使用 npm 发布包；收集接入耗时、bundle、问题清单并关闭阻断项。仓库内只保留链接/报告，不把外部项目伪装成 fixture。
- **可访问性人工验收**：核心 10 个组件在 macOS VoiceOver + Windows NVDA 各走一遍键盘/读屏 checklist；记录阻断/非阻断项并修复阻断项；Safari/Firefox 手工交互各一轮。把“真实读屏未验”从口号变成公开报告。
- **跨端诚实化（二选一，推荐 A）**：
  - **A. 明确 Preview 定位**：`@visible-ui/native` 与 `@visible-ui/charts/native` 标注 Preview：声明 14 组件 + charts native 范围，补 Android 真机烟雾（同一 `apps/native-smoke`）+ 真机截图/记录、VoiceOver/TalkBack 至少 1 轮 checklist；不再宣称与 Web 30 组件同套/同成熟度。
  - **B. 投资 parity**：若坚持“同一套跨端组件库”，则把 P0 组件（RadioGroup/Slider/Progress/Avatar/EmptyState）与 Android 真机、逐帧性能也纳入 v0.7（会挤掉 P1/品牌演示，6 周风险高）。
- **Charts 性能与边界**：Web 保持 `/core` `/web` 为主；补 1 个低端/移动真机或 CPU 4× throttle 的交互读数；Native 仍无逐帧证据就保持 Preview，不新增图种。

## 5. Rabbit holes 与 No-gos（明确不做）

- ❌ 不自研完整 DataGrid/日期引擎/国际化框架/表单状态库/通用 universal runtime/Tailwind/NativeWind/Blur。
- ❌ 不追 30/30 Native parity（除非主人选 §4.3 B 并接受砍其他范围）；不把 Charts 扩成 BI 库。
- ❌ 不在 v0.7 做 MCP server、Registry、Agent Skills、CLI/Eject、marketplace——没有外部真实调用信号不做分发平台。
- ❌ 不在首发前承诺 1.0；不把默认 Visible 磨成“安全但平庸”的 shadcn 脸。
- ❌ 不为了分数堆更多自指测试、报告或内部仪式；验证预算转向外部消费者 + 真实读屏 + 跨浏览器/真机。
- ❌ 不在 themeable 的同时偷偷引入第二份颜色/令牌源；所有主题覆盖仍走 DTCG/语义变量与对比度门禁。

## 6. 成功标准（Fitness / 可验收）

1. **安装**：两个干净消费仓库（Vite + Next RSC）按公开 Quick start 用 npm 包 10 分钟内渲染首个组件；无需 clone 本仓库。
2. **发布**：License 落地；`@visible-ui/*` 首发版本在 npm 可安装；Changesets 发布/升级流程演练一次；`npm pack` 检查通过。
3. **主题**：Visible 默认 + 1 个 alt 品牌 + compact 密度示例通过视觉基线、对比度门禁与 axe。
4. **组件闭环**：P0 7 件（RadioGroup、Slider、Progress、Avatar、EmptyState、Breadcrumb、Pagination）全部上线（含双语/Mobile 档/测试/视觉基线）；DataTable 边界 ADR 落地；P1 视剩余胃口。
5. **外部证明**：2 个外部消费者可运行；阻断问题清零；公开接入报告（含未解决项）。
6. **可访问性**：核心 10 组件人工 VoiceOver/NVDA 报告 + Safari/Firefox 手工 + iOS/Android 真机记录落盘；阻断问题关闭。
7. **文档分层**：公开 README/Quick start/CHANGELOG 无内部任务号正文；Forge/Blueprint 记录归入 internal 入口且仍可检索。
8. **分数复核**：§2 六项达到目标；`pnpm check` + CI（Linux）全绿，预览服务器 clean URL 与 llms 检查作为门禁保持通过。

## 7. 需要主人裁决的入口问题

1. **License**：MIT（最低门槛）还是 Apache-2.0（专利与贡献条款更正式）？
2. **首发版本号**：`0.2.0-beta.1`（相对 0.1.0 的清晰 semver）还是 `0.7.0-beta.1`（跟文档里的 v0.7 里程碑对齐）？建议后者用于对外叙事、包版本仍走 semver 也可，需定一个。
3. **产品立场**：**Visible 默认 + 可品牌覆盖**（推荐，保住锋利）还是转向中性多主题底座？（本 Shape 假设前者。）
4. **Native/Charts 跨端**：§4.3 A（Preview 定位 + Android 补证，推荐）还是 B（投资 parity，砍其他范围）？
5. **DataTable**：接受“轻量任务级 + 重型委托 TanStack Table 配方”（推荐）还是继续自研高级网格？
6. **React 版本**：继续只支持 React ≥19（推荐，等价于 2026 主流）还是为 React 18 做兼容回填？
7. **设计工具**：Figma Variables 导出脚本纳入 v0.7（Slice 2）还是推到 v0.8？
8. **6 周胃口是否成立**：需要 2–3 人并行（组件 + 文档/发布 + 外部验证）；单人执行建议砍到 3 个月并只保留 Slice 1 + P0 + 一个外部消费者。

## 8. 与现有记录的关系

- 本 Shape 不推翻 `docs/blueprint-platforms.md` 的 v0.6 验收与 §9.3 未验证项；MP-T16/T17 仍按主人裁决推迟，§4.3 的跨端/可访问性验证属于 v0.7 新范围。
- `docs/roadmap.md` 附录 B 的候选池（RadioGroup/Slider/Progress/Avatar/Breadcrumb/Pagination、DatePicker、Figma 同步、原生/主题等）在 v0.7 被正式提升为可裁决提案；附录 B 其余延后项不变。
- 确认入口问题后，下一步才是把通过的 Slice 写成 Blueprint（含任务验收、证据格式与停止条件），再进入 Forge。
