# VisibleUI 文档「样张」调研报告：让组件成为第一眼看到的东西（REPORT）

> 日期：2026-12-25 · 类型：recon（vertical：Reacticx；horizontal：文档形态横向对照）· 决策产出
> 证据账本：[`EVIDENCE.md`](EVIDENCE.md) · 并入计划：[`docs/internal/shape-v0.7.md`](../../shape-v0.7.md) §4.4
> 基线：`main` `79118b2`（v0.6，31 个组件路由 = 30 个 `@visible-ui/react` 组件 + Chart；未发布 npm）；本轮只调研与改计划，**未改文档站源码**。

## 0. 决策问题卡

- **问题**：VisibleUI 文档的组件页信息齐全，但读者读下来仍「不知道组件长什么样」——组件在页面里不够凸显。如何在不改组件库视觉语言、不引入重工具链的前提下，让组件本身成为每个组件页与组件索引的第一眼对象？
- **要做的决定**：
  1. 借鉴 Reacticx 文档的什么机制（及不借什么）；
  2. VisibleUI 文档的具体形态：页面首屏、组件索引、叠层组件的展示方式；
  3. 这项工作怎样并入 v0.7 的 20/10 更新计划、用什么可检查的指标验收。
- **范围**：组件文档页与 `/start/components` 组件索引、llms 文本与视觉/无障碍门禁；**不含**改组件 API/视觉语言以外的产品页，不含迁 Storybook，不含做 Reacticx 式录屏视频。
- **维度**：首屏可见性与面积 / 索引可浏览性 / 真实模式（Live DOM vs 视频）/ 组件族覆盖（尤其叠层）/ 编辑与维护成本 / 无障碍·性能·llms / 品牌一致性。
- **时间盒与来源**：2026-12-25 一轮；Reacticx 文档实测（DOM + 截图）+ 6 个对照（shadcn/ui、Base UI、Radix Primitives、Mantine、GOV.UK Design System、Storybook Canvas 文档）+ 本仓库 31 页逐页实测。一手页面/本地实测优先，不用热度作依据。
- **什么会改变结论**：pilot 后读者仍不能在 1 秒内认出组件；索引活体预览让文档性能明显变差；主人不接受叠层样张所需的 portal 容器契约；31 页样张撰写成本超过一个并行工作流（此时先保模板 + 重点页，不全量铺）。

## 1. 结论先行

1. **诊断成立，而且有数字**：1440×900 下，31 个组件页首个预览顶部在 y=342–572（中位 450），高 84–398（中位 212）；**12/31 页首预览不足 150px，7 页只有 84px**（Button、IconButton、Toast、Drawer、Menu、Popover、Tooltip）；**6 个叠层/反馈页首屏只能看到闭合触发器**；组件索引是 **31 张纯文字卡片，0 个预览**。组件不是主角，标题、章节标题、描述、控件、代码和表格才是。
2. **外部共识很清楚**：成熟文档都把组件预览当作第一等级对象，且放在页首——shadcn/ui 预览卡 638×288 在 y=267；Base UI hero 768×336 在 y=214；Radix 在大面积 hero 里放实时示例 + 折叠源码；Mantine 在 Usage 直接给预览 + 控件；GOV.UK 示例先于 prose；Storybook `Canvas` 默认展示预览、源码可收起。**Reacticx 走到最远：半屏粘性设备预览贯穿阅读，索引页本身就是一个可搜索的视觉图册。**
3. **借机制、不借皮肤**：借「**预览即产品 / 组件始终在场 / 索引即图册 / 展开与源码按需**」；不照搬半屏视频分栏、手机壳、自动播放、深色霓虹与 132 个组件的体量。Reacticx 用设备录制是因为它做 RN；VisibleUI 做 Web，**实时 DOM 就是最强的「录制」**——还能切主题、聚焦、读屏、SSR。
4. **推荐方案：Docs Specimen「样张优先」**——用 VisibleUI 自己的编辑/印刷语言（版号、角线、发丝画框、等宽图注）做组件样张：
   - 每个组件页在紧凑页头后，先给一张**全宽活体样张**（版号 + 多形态/多状态一次看全 + 图注），再进入 Playground（交互控件）与 API/规格；
   - 组件索引改成**活体图册（contact sheet）**：31 个惰性迷你样张按类别排开，点卡片进页面；
   - 叠层类（Dialog/Drawer/Menu/Popover/Tooltip/Toast/Select/Combobox）给**打开态样张**，不再只给一个触发器；
   - 全部为实时 DOM、零视频、零新运行时依赖；样张文字摘要进入 llms。
5. **验收量化**：1440×900 下 31/31 页样张顶部 ≤ 280px、stage 高 ≥ 300px 且首屏完整可见；索引 31/31 活体迷你样张且首屏可见；8/8 叠层页有打开态/完整表面；axe 0 critical/serious、键盘无重复 tab 停靠、Light/Dark、减动效；无视频/无新依赖；`docs:check` 84 页与 llms 同步。
6. **并入 v0.7 的代价要说清**：样张化是一条**并行工作流**（1 人贯穿 6 周，约 3–4 周工作量），不是顺手项。计划里默认把 `P1`（DatePicker/Upload）与 Figma Variables 导出延后到 v0.8，保发布、主题契约、P0 组件、样张与外部消费者。

## 2. 外部拆解

### 2.1 横向矩阵（2026-12-25 实测/阅读）

| 对象 | 首屏/页首结构 | 预览角色与形态 | 源码/代码 | 索引形态 | 对 VisibleUI 的取舍 |
| --- | --- | --- | --- | --- | --- |
| **Reacticx**（`/components/button`、`/components-preview`） | 左右各 50%：左读文档，右 `data-docs-preview-shell` 粘性预览（720×900） | 设备录制 `<video autoplay loop muted playsinline>`（622×796，1080×1080，mp4+webm）；控制：重放/展开/源码/GitHub | 源码在预览控制与安装块里按需查看 | 「The components, in one place.」+ 搜索/过滤 + 三列**视觉预览卡片**（132 组件） | **借**：预览即产品、组件在阅读全程可见、索引即图册、展开/源码按需。**不借**：半屏视频分栏、设备壳、自动播放、深色霓虹、全量录制 |
| **shadcn/ui** Button | 标题 + 一句说明 → 大预览卡（638×288，y=267） | 实时 DOM，组件居中，卡片即舞台 | 预览下方虚化源码 + `View Code`，默认收起 | 文档侧栏目录 | 借：预览卡紧随标题、源码默认折叠 |
| **Base UI** Accordion | 标题 + 一句说明 → hero 演示（768×336，y=214） | 实时 DOM，带 CSS Modules/StackBlitz 切换 | `Show code` + 顶部 `View as Markdown`/`View source` | 文档侧栏 | 借：hero 演示的面积与优先顺序；Markdown 入口（我们已有 llms） |
| **Radix Primitives** Accordion | 标题 + 说明 → hero 大面板（实时示例 + 源码条） | 实时 DOM 在渐变舞台上；下方 `index.jsx`/`styles.css` 标签 | 源码条可见但默认只露几行 + `Expand code` | 文档侧栏 | 借：hero 舞台 + 折叠代码；不借渐变舞台（我们用发丝画框） |
| **Mantine** Button | 页头 → `Usage` 节直接给预览 + 右侧控件面板 | 实时 DOM + Variant/Color/Size/Radius 控件并排 | 文档/Props/Styles API 标签分开 | 文档侧栏 | 借：控件紧邻预览；我们放 Playground，避免 hero 被控件挤占 |
| **GOV.UK** Button | 标题 → 示例 iframe（809×130，y=588）→ 「When to use」 | 真实可运行示例，可新开页，HTML/Nunjucks 切换 | 示例后附代码 | 侧栏组 | 借：示例先于 prose；不借小尺寸示例框（面积不足） |
| **Storybook** Canvas | Canvas block 包装 Story，自动带 Source | 默认显示预览，工具栏可交互 | `sourceState` 默认 hidden；源码按需 | Storybook 自身 | 借：预览默认、源码默认收起的工具约定；不迁 Storybook |

### 2.2 Reacticx 拆透一点

- **组件页**：1440×900 下两栏各 720px；预览栏从视口顶端贯穿到 900px 高并随滚动保持（sticky），视频 `autoplay loop muted playsinline`；预览控制条有「Replay preview / Expand preview / View on GitHub / View source」。读者从进入页面到读完 API，组件一直在右侧。
- **索引页**：主标题「The components, in one place.」，132 个组件、搜索、Default/Newest 过滤；首行卡片在首屏内，卡片为视觉预览（截图可见）。官网自述「Recorded on a device, not rebuilt for the web」——视频是它做 RN 组件的必要条件。
- **可借的四条机制**：① 组件是第一眼对象；② 预览贯穿阅读（不是一闪而过的章节）；③ 索引先展示样子再讲用途；④ 预览自带轻控件（展开/看源码）。
- **不借的五件事**：半屏视频分栏（会压窄我们刚调宽的内容列，且 Web 实时 DOM 无需录制）；手机壳/深色/霓虹观感；自动播放循环（包体、电量、减动效、WCAG 2.2.2 成本）；「Replay preview」这类只对录制循环有意义的按钮；132 个组件与 copy-in 的体量叙事。

### 2.3 共识、分歧与空白

- **共识**：预览在标题/一句说明之后、任何长 prose 与 API 之前；源码默认折叠或按需；预览宽度接近内容列全宽；演示与文档同页。
- **分歧**：RN/移动优先的 Reacticx 用**设备录屏 + 粘性分栏**；Web 组件库（shadcn/Base/Radix/Mantine）用**实时 DOM + 页内大舞台**；GOV.UK 用可开的真实示例但尺寸克制。Radix/Mantine 更强调舞台，Base/Radix 的代码默认收起，shadcn 的卡片最克制。
- **空白**：没有人用「印刷校样/样张（specimen sheet）」的语言做组件文档。Reacticx 的预览是「屏幕里的视频」，VisibleUI 的样张可以是「**版号 + 角线 + 发丝画框 + 图注 + 实时 DOM**」——这既解决可见性，又长成 VisibleUI 自己的样子，而不是又一家深色组件站。

## 3. 本地基线：组件在 VisibleUI 文档里有多不显眼

当前页面模板：`PageHeader`（eyebrow / h1 / lead）→ `Section("Live demo")`（h2 + 描述）→ `Demo`（controls → preview → code）→ 状态/规格、Props、A11y、Do/Don't。31 个组件路由，全部手写页面 + 中英文内容模块。

**1440×900、Light、逐页实测（`main 79118b2`）**

| 指标 | 实测 | 说明 |
| --- | --- | --- |
| 首个预览顶部 y | 342–572（中位 **450**，均值 458） | 页头 + 平台切换条 + 章节标题/描述占了约 340–570px |
| 首个预览高度 | 84–398（中位 **212**，均值 211） | 预览底边 29/31 在首屏 900px 内，但中位只占视口面积约 15.7% |
| 高度 <150px 的页 | **12 / 31** | Button、IconButton、Badge、Separator、Toast、Link、Tabs、Dialog、Drawer、Menu、Popover、Tooltip |
| 高度 =84px 的页 | **7 / 31** | Button、IconButton、Toast、Drawer、Menu、Popover、Tooltip |
| 只能看闭合触发器的叠层/弹出页 | **8**（Dialog 117、Drawer/Menu/Popover/Tooltip/Toast 84、Select 163 闭合、Combobox 294 仅输入框） | 打开后的样子在首屏不可见 |
| 组件索引预览数 | **0**（31 张文字卡片，两列） | `/start/components` 首屏无任何组件外观 |
| 页面总高度 | 1859–5155px（中位 2449） | 视觉证据集中在唯一一节「Live demo」，其余是表格/文字 |
| 平台切换条额外下推 | 带切换的 16 页，标题从 y=92 约到 y=199（+107px） | Badge 实测；组件页的标题被推到更下面 |

**问题拆开看**：① 位置低——标题、平台条、章节标题、描述都在组件之前；② 面积小——预览由内容撑高，Button 只有 36px 高、预览区 84px；③ 舞台弱——`.docs-demo__preview` 背景就是页面画布 `bg-canvas`，套在含 controls 和 code 的边框盒里，没有独立的样张层级；④ 索引无图——31 张文字卡片；⑤ 机器可读也缺——llms 生成器跳过 `.docs-demo__preview`，`badge.md` 里没有「样张展示了哪些形态」的说明。

**已有资产不能丢**：所有示例都是真实组件、SSR 预渲染、有 axe/键盘/减动效约束、84 页 llms 与 251 条 E2E/60 张视觉基线。需要改的是「谁当主角、舞台多大、索引怎么陈列」，不是再换一套文档框架。

## 4. 方案分叉

| 方案 | 做法 | 收益 | 代价/风险 | 结论 |
| --- | --- | --- | --- | --- |
| **A. 样张优先 + 活体图册索引（推荐）** | 每页页头后全宽 Specimen Plate；Playground 退居其次、代码默认折叠；索引变 31 个活体迷你样张；叠层给打开态样张 | 直接解决「不知道长什么样」；保留实时 DOM/主题/SSR；长成 VisibleUI 自己的印刷校样语言；改动集中在 docs 呈现层 | 31 页样张撰写是主要工作量；叠层的打开态需要 portal 容器小契约；索引 31 个活体实例需测性能与 a11y | **主选** |
| B. Reacticx 式半屏粘性预览 | 宽屏下左侧文档、右侧粘性实时样张（或录屏） | 组件全程在场，最接近 Reacticx | 压窄刚调宽的内容列；组件页与指南页两套布局；粘性区里的交互/弹层/键盘焦点复杂；录屏则丢主题/状态/读屏/包体 | 不做默认；若后续真实读者仍反馈「读到 Props 就忘了样子」，只加轻量「回到样张」浮条 |
| C. 只加首屏样张，不改造索引 | 每页加 Specimen Plate，索引保持文字卡片 | 成本比 A 少约 1/3 | 读者逛索引仍看不到任何组件外观；「图册」这一半价值没有兑现 | 作为 A 的超时降级，不作为目标 |
| D. 迁 Storybook / 自动生成 Canvas | 用 stories 自动产出文档 | 工具成熟、源码默认折叠 | 与手写双语页、84 页预渲染/llms/SEO、VisibleUI 自有版式冲突；等于重做整个文档站 | 不做 |

## 5. 推荐方案：Docs Specimen（样张优先）

**一句话**：把每页的「Live demo」从章节里的一张卡片，升级为一张**有版号、有舞台、有图注的活体样张**；把组件索引从文字目录，升级为**活体图册**。先看见组件，再读 Props。

### 5.1 页面模板

```
Before（1440×900）：
PlatformSwitch 条 (107px) → PageHeader (eyebrow/serif h1/lead) → Section「Live demo」h2 + 描述
→ 控制条 → 预览 (中位 212px，最低 84px，画布同色) → 代码块 → 状态/规格/Props/A11y/Do-Don't

After：
[紧凑页头：eyebrow + 标题 + 一句 lead；平台切换收进右侧 meta 行/样张顶部]
┌─ 版号 · 类别 ───────────────────────────── WEB · REACT 19 ─┐  ← 等宽微标签，发丝线
│  ┌──────────────────────────────────────────────────────┐  │
│  │            样张舞台（实时 DOM，≥300px）                 │  │  ← canvas 画布 + surface 画框，角线/十字
│  │   一次看全：变体 × 尺寸 × 状态 / 一个真实表单片段         │  │
│  └──────────────────────────────────────────────────────┘  │
└─ 展示：6 种色调 · sm / md · 图标与方点 ───────────── #badge ┘  ← 图注（进 llms 与读屏描述）
「实时示例 / Playground」：交互控件 + 行为演示 + 默认折叠的「查看代码」
状态与规格 / Props / 无障碍与键盘 / Do-Don't（保留）
```

- **页头压缩**：平台切换条不再单独占一整行加 36px 顶距，改为紧凑的页头 meta（与 title 同一带或并入样张顶部），把带切换的页面标题从 y=199 拉回 y≈120；不带切换的页面保持 y≈92。
- **样张舞台（stage）**：`bg-surface` 做卡纸、内嵌 `bg-canvas` 的画心，1px 发丝边框 + 四角 8px 角线/十字；**0 圆角、无阴影、只用现有令牌**。不引入第二套配色，Light/Dark 自动随 `data-mode`。
- **版号与图注**：`PLATE 07`（按导航顺序派生，单一源，不手写编号）与类别在左上；`WEB · REACT 19` 在右上；底部图注用一句双语说清「展示了什么」（如「所展示：6 种色调 · sm / md · 图标与方点」）。图注是样张语义的一部分，之后喂给 llms。
- **样张不是新 demo**：样张承担「外观总览」，原 `Live demo` 变为 `Playground / 实时示例`（保留控件与行为演示，**代码块默认收起**，点「查看代码」展开，借 shadcn/Base/Radix/Storybook 的成熟约定）；简单组件可让样张本身可交互，不再重复放两个相同的预览。
- **默认目标值**（1440×900、Light/Dark 均验）：样张顶部 **≤ 280px**；stage **高 ≥ 300px**（高内容自然伸展，不硬裁）；首屏完整可见。

### 5.2 按组件族的样张构图（每页由人编排，不做万能模板）

| 组件族 | 样张里一次看全什么 | 避免 |
| --- | --- | --- |
| Actions：Button、IconButton | 4 个 variant × 3 个 size 的矩阵；loading、disabled、仅图标、danger 同时在场 | 只放一排默认按钮 |
| Forms：Field、TextField、TextArea、Checkbox、Switch、Select、Combobox、NumberField | 一段真实表单片段：label + 控件 + 提示/错误 + 禁用；Field 展示复合部位；Select/Combobox 给打开态（见 5.4） | 只给空输入框或闭合选择框 |
| Data/Display：Badge、Kbd、Separator、Skeleton、Table、DataTable、Chart、ScrollArea、CodeBlock | 真实数据样例：Badge 6 色调 + 图标/方点；DataTable 压缩的 3–5 行真实表格（含选中/空态之一）；Chart 实时 SVG；CodeBlock 带标题与复制 | 空壳、大片占位、真实数据不可读 |
| Feedback：Alert、Card、Toast | 完整实例（Alert 多 tone、Card 带标题/正文/页脚、Toast 打开态） | 关闭态触发器 |
| Navigation：Accordion、Link、NavList、Tabs | 真实导航文字与激活态；Accordion 一项展开；Tabs 真实标签 | 无文字占位符号 |
| Overlays/Popup：Dialog、Drawer、Menu、Popover、Tooltip、Select、Combobox | 画板内一个「屏幕画心」里展示真实**打开态**表面（见 5.4） | 只有「打开」按钮 |

### 5.3 组件索引 = 活体图册（contact sheet）

- `/start/components` 的 31 张文字卡片改成**按类别分组的活体样张卡片**：每张卡 = 编号 + 活体迷你样张 + 组件名 + 一行摘要，整卡是一个链接（可访问名称正常）；视觉实例 `aria-hidden="true"` + `inert`，不产生额外 tab 停靠或读屏噪音。
- 首屏应至少看到首行 3–4 个样张（目标：第一张卡片在 y ≤ 350px 前出现）；搜索仍在侧栏，不清空索引覆盖面的简洁性。
- 活体迷你样张优先用轻实例：Badge/Button/Alert/Switch/Checkbox 等直接放；DataTable/Chart/CodeBlock 给紧凑真实样例（如 Sparkline/3 行表），不挂重型全量实例；既有 `prefers-reduced-motion` 下 Skeleton 等保持静态。
- **性能底线**：索引路由新增 31 个活体实例的 hydration/TBT 必须实测并报告；超标则退回「重组件用少量活体 + 其余精简样张」，不引图片/视频。pilot 先量 4 个代表卡片再铺满。

### 5.4 叠层组件的打开态样张（需一个小契约）

- **问题**：Dialog/Drawer/Menu/Popover/Tooltip/Toast/Select/Combobox 的内容当前通过 Base UI `<Primitive.Portal>` 直接挂到 `document.body`（见 EVIDENCE L6），样张画板里截不到、也定位不进画心，所以页面只能显示触发器。
- **建议**：给这些叠层组件加一个可选的 **`portalContainer`（或等价 `container`/`portalProps.container`）** 入口，把 Portal 挂点暴露出来；样张把打开态挂到画板内的画心容器，并只在样张里做定位收敛。这同时是正当的公共能力（iframe、Shadow DOM、嵌入缩略视口、测试挂点）。
- **边界**：只加容器入口，不改默认行为（默认仍是 body）；补类型、单测、文档与体积检查；属于库 API 增量，需主人确认（shape §7 问题 2）。
- **降级路线**（不获批时）：叠层页的样张给「屏幕画心 + 打开态缩略视觉（用真实组件静态渲染的真实表面，仍不伪造 DOM）」或仅给标注清楚的触发器 + 打开说明；在验收里如实标为部分完成，不谎称打开态样张已实现。此路线需另做实现 spike，不在本轮承诺。

### 5.5 借 / 不借 Reacticx 对照

| Reacticx 元素 | 处理 | 在 VisibleUI 的落点 |
| --- | --- | --- |
| 预览是页面的中心对象 | **借** | Specimen Plate 在页头后、任何 prose 之前 |
| 半屏粘性预览贯穿阅读 | **不借形状，借原则** | 样张置顶 + 可选轻量「回到样张」锚点；不压窄文档列 |
| 索引即视觉图册 | **借** | `/start/components` 31 个活体迷你样张 |
| 预览控制：Expand / View source / Replay | **借 Expand 与源码收起**，不借 Replay（无录屏循环） | 样张可展开全屏？列为可选；Playground 的代码默认折叠；保留 GitHub 源链接 |
| 自动播放视频、手机壳、深色霓虹 | **不借** | 实时 DOM、VisibleUI 暖纸/暖黑与发丝画框；无视频文件与自动循环 |

### 5.6 合同（必须同时满足）

- **视觉**：只用现有 `--vis-*` 令牌与 0 圆角/发丝线/无阴影；Light/Dark 由 `data-mode` 切换；不新增第二套色板，不手写裸色值。
- **模式**：样张是真实、可 SSR 预渲染的组件 DOM；不截图、不视频、不 GIF；不新增运行时依赖。
- **动效**：样张默认无循环动画；只保留组件功能反馈；`prefers-reduced-motion` 下全部静态；无自动播放媒体。
- **无障碍**：样张是带名称的 `role="group"` 区域，图注可读；装饰性重复实例（索引缩略图）`aria-hidden` + `inert`；索引每卡一个 tab 停靠；叠层打开态样张不抢焦点、不锁滚动（用非模态展示或在画心内打开）；axe 0 critical/serious。
- **llms**：生成器更新——跳过样张的装饰性 DOM，但把内容源里的样张图注（「展示：…」）写进 Markdown 对应段落；重生成 84 篇并保持 `docs:check`（84 页 + 2 索引 + 254 链接）通过。
- **测试/基线**：为新样张补 31 页 × Light/Dark 的样张基线（+ 索引双语/双模式），保留原有全页/交互测试；预计视觉基线从 60 增到约 120+，需接受 CI 时长并实测；新增 e2e 断言：`top ≤ 280`、`stage ≥ 300`、叠层打开态存在、索引 31 卡、键盘 tab 数不重复。

## 6. 建议验收指标

| 指标（1440×900） | 现状 | 目标 | 检查方式 |
| --- | --- | --- | --- |
| 首个样张顶部 y | 342–572（中位 450） | **31/31 ≤ 280px** | Playwright 几何断言 |
| 样张舞台高度 | 84–398（中位 212；12 页 <150；7 页 84） | **31/31 ≥ 300px**（内容多可更高） | 同上 |
| 首屏完整可见 | 29/31 预览底边在 900px 内，但面积小 | **31/31 样张完整落在首屏** | 同上一并断言 |
| 叠层打开态/完整表面 | 8 页仅闭合触发器/输入框 | **8/8 页有打开态/完整表面样张** | DOM/截图断言 + 人工核对 |
| 组件索引预览 | 0 / 31 | **31 / 31 活体迷你样张**（首屏见首行） | DOM 计数 + 首屏截图 |
| 读者辨识度 | 未测 | 盲看样张截图 ≥4/5 说对组件；不阻塞合并的软指标 | 内部 5 人小测 |
| 无障碍/回归 | axe 193 次 0 critical/serious；E2E 251；视觉 60 | axe 仍 0 critical/serious；无重复 tab 停靠；基线新增后全绿；E2E 更新后全绿 | `pnpm check` / Playwright |
| 体积与性能 | 无 docs 索引活体预算 | 0 新运行时依赖、0 媒体文件；pilot 报告索引路由 JS/TBT 前后值 | 构建产物 + trace |
| llms | 84 篇，预览被跳过、无样张摘要 | 84 篇重生成，含样张图注，`docs:check` 绿 | `pnpm docs:check` |

## 7. 并入 v0.7 的方式（摘要）

详见 [`docs/internal/shape-v0.7.md`](../../shape-v0.7.md) §4.4、§6、§7。要点：

- **Slice 1（能装上、能读懂）**：D1 文档样张基元（`SpecimenPlate` + 紧凑页头/平台切换归并）与 4 页 pilot（Button、Badge、TextField、Dialog）；量 pilot 的 top/height 与 axe/视觉/索引性能。
- **Slice 2（能套进产品、表单闭环）**：D2 叠层 `portalContainer` 契约 spike（若要改库）→ D3 31 页样张按 6 族分批编排 → D4 活体图册索引 → D5 Playground/折叠代码、内容与 84 篇 llms 重生成。
- **Slice 3（能证明、能升级）**：D6 指标门禁（几何断言/axe/视觉基线/键盘/减动效/移动宽）与人工 5 人辨识小测；更新 README/architecture/CHANGELOG 与截图证据。
- **容量取舍**：样张化默认占一条 1 人并行工作流；6 周内 2–3 人并行时，把 P1 DatePicker/Upload 与 Figma Variables 导出默认延后到 v0.8；若主人选 B（粘性分栏）则追加 1–2 周并重开文档布局评估。

## 8. 风险、反面与未验证

1. **工作量**：31 页样张要人逐页编排（预计 1 人 3–4 周含测试与图册），不是 CSS 批改；但每页一旦成形就永久成为 docs 的主视觉与 llms 摘要，复利高。
2. **千篇一律**：若图省事用「一个通用边框 + 原 demo 放大」，样张会再次退化为章节卡片。评审标准：不看标题，仅看样张截图能否认出组件（族内也要有差异）。
3. **索引性能/无障碍**：31 个活体实例挂在同一页，hydration 与重复交互元素是真实风险；先 pilot，不达标就缩小活体范围。
4. **`portalContainer` 是库 API 增量**：需要单独拍板与 ADR 级记录；不获批就走降级路线，不偷偷用截屏。
5. **视觉基线翻倍**：基线由 60 → 约 120+，CI 时长增加；先测，不达标可只对样张区域截图而不是全页。
6. **辨识度未做真人测试**：所有阈值是提案，未实现、未验证。
7. **不采用粘性分栏的代价**：读到 Props 深处可能忘记样张——先以样张置顶 + 可选「回到样张」锚点观察；若真实反馈仍不足，再另立 Shape 评估，不在 v0.7 一次上两套布局。

## 9. 证据与参考

- 证据账本（含 URL、日期、本地行号与实测数）：[`EVIDENCE.md`](EVIDENCE.md)
- Reacticx：[组件页](https://www.reacticx.com/components/button) · [组件索引](https://www.reacticx.com/components-preview) · [首页](https://www.reacticx.com/)
- 对照：[shadcn/ui Button](https://ui.shadcn.com/docs/components/button) · [Base UI Accordion](https://base-ui.com/react/components/accordion) · [Radix Primitives Accordion](https://www.radix-ui.com/primitives/docs/components/accordion) · [Mantine Button](https://mantine.dev/core/button/) · [GOV.UK Button](https://design-system.service.gov.uk/components/button/) · [Storybook Canvas](https://storybook.js.org/docs/api/doc-blocks/doc-block-canvas)
- 本地依据：`apps/docs/src/pages/start/ComponentsIndexPage.tsx`、`apps/docs/src/components/PageBlocks.tsx`、`apps/docs/src/docs.css`、`apps/docs/scripts/generate-llms.mjs`、`apps/docs/src/platform.ts`
