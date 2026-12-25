# VisibleUI 后续路线深度调研报告

> 日期：2026-12-23
> 调研对象：VisibleUI v0.2 之后的架构、性能、组件族与生态路线
> 伴生文件：[`PLAN-TODO.md`](PLAN-TODO.md) · [`EVIDENCE.md`](EVIDENCE.md)
> 初研底稿：[`../REPORT.md`](../REPORT.md) · [`../EVIDENCE.md`](../EVIDENCE.md)

## 0. 结论摘要

**一句话：VisibleUI 下一步不该追逐「80+ 组件」，而应该先成为一套「契约清晰、性能默认、白盒可组合、每个模式都有真实验收」的编辑式 Web 设计系统。** 组件数量是结果，不是起点。

推荐主线（方向 A）：

1. **v0.3 只做基础契约与门禁，不铺组件数量**：RSC/SSR 边界与可保留模块的构建、公开导出与单组件导入验证、Compound/Slot 组件契约、CSS 级联层/组件变量、i18n 文案入口、Field/Fieldset 表单底座、体积与无障碍/性能门禁。
2. **v0.4 做一个完整的任务闭环**：表单字段族 + Combobox + Toast + Drawer/Sheet + Table 组合能力（排序/筛选/分页按真实需求）+ Pattern 文档；组件由真实任务驱动，不按竞品清单补齐。
3. **v0.5 再决定跨端与生态**：如果真实移动端需求明确，做与 Web 共享 token 与 API 心智的 RN 组件切片；`llms.txt`/结构化文档/MCP/registry 按使用频率加，不提前造平台。

**VisibleUI 应坚持的独有特点（路线主轴）：**

- 一个统一主题 `Visible`（Light / Dark），不设多主题预设；
- Axis × Stoa 的锐利编辑风：0 圆角、发丝边框、无阴影、暖纸/暖黑、灰紫强调、衬线展示 + 等宽数据；
- DTCG 单一 token 源 → CSS / TS / RN theme，配对比度门禁；
- Base UI 行为原语 + 自有 token-only CSS，零运行时样式注入；
- 自建陈列室文档站，固定「实时示例 / 状态 / Props / 无障碍与键盘 / Do-Don't」并接 axe 与严格视觉基线。

**三条反直觉发现：**

1. **当前最大风险不在视觉，也不在组件数量，而在「看不见的交付边界」**：没有 `"use client"` 边界、单入口打包成单个 JS（难以按组件保留边界）、没有单组件导入体积数据、没有 Next/RSC 夹具、没有全局文案入口、表单缺少 Field/Fieldset 语义层（EVIDENCE L3–L7）。
2. **行业不是都走向同一种「高级」**：gluestack v5 偏 copy-to-own + universal + Tailwind；shadcn/ui 偏源码分发 + registry + AI；HeroUI v3 偏复合组件 + React Aria + 独立 CSS 包；Mantine 偏原生 CSS + headless；Chakra 仍在从 Emotion 向零运行时过渡；Tamagui 偏编译器 + 通用运行时（I1–I17）。**可组合地取模式，不能整栈照搬。**
3. **「零运行时」与「复合组件」已被反复验证，但可访问性/性能/文档/AI 可读性正在成为新的高级库分水岭**：HeroUI/React Aria/Base UI 把可访问性、国际化、组合契约作为底座；Mantine/HeroUI/Ant 都在补 llms.txt/MCP/Agent Skills；GOV.UK/USWDS 把组件之外的 patterns、贡献标准和人工验收制度化（I5–I13、S13–S15）。

---

## 1. 决策问题与方法

**决策问题**：VisibleUI 在 21 个组件、单一 DTCG token 源、Base UI + 自有 CSS、自建文档站的基础上，下一阶段应优先建设哪些能力，才能既保持 VisibleUI 的独有气质，又达到「高级组件库」的工程水准，而不在后期返工？

**范围**：VisibleUI 本地源码与 v0.2 基线；国际组件库/行为层/跨端方案；国内企业级与移动端组件库；RSC、性能、导出、CSS、无障碍、i18n 标准；历史设计/平台指南与政府设计系统治理。

**证据方法**：官方文档、源仓库、标准与实现记录优先；本地构建/测试/代码为一手；厂商 benchmark 和自述只作信号。历史经验与现代实证分开标注：历史方法提供方向，现代标准与门禁提供可检查约束。

---

## 2. 历史与传统：设计系统首先是一份「契约」

### 2.1 从平台指南到组件库

- **1986/1987 Apple Human Interface Guidelines** 以「桌面界面的基本设计原则」和「来自现实世界的隐喻」组织平台一致性（H5）。
- **IBM SAA Common User Access（CUA，1987）** 试图给不同应用一套一致的界面与交互标准（H6）。
- 这些早期文档的核心不是「美化控件」，而是**降低学习成本、让跨应用行为可预测**。现代组件库的 token、API、ARIA、测试门禁是同一件事的工程化延续。
- **GOV.UK Design System / USWDS** 进一步证明：真正长期有效的不是组件数量，而是**Styles + Components + Patterns + 研究证据 + 贡献标准 + 无障碍/性能指南**（H7、S14–S15）。

**启示**：VisibleUI 的页面模板已经包含固定章节，这是很好的起点；下一步应把「Pattern（任务级解法）」和「贡献/变更标准」补进体系，而不是只扩组件列表。

### 2.2 传统方法提供的秩序原则

- **Swiss/国际主义网格与 Vignelli**：网格是内容组织的秩序，不是装饰（H2）。
- **《营造法式》材分制**：以「材」为祖、分级、以「分°」推导构件；但它主要控制构件微观尺度，**不等于现代整体模数制**（H3）。可迁移的是「基准 → 等级 → 组合」的 token 思路，不能浪漫化成「古代已有设计系统」。
- **Rams 十原则**：克制、诚实、细节、少而精；是规范性主张，不是受控实验结论（H1）。
- **Alexander《设计模式语言》与 Kholmatova**：设计系统 ≠ 组件库，Pattern 是共享语言与实践（H4）。

### 2.3 现代实证补上「为什么这样有效」

初研已整理了 Fitts、Hick-Hyman、Cowan 工作记忆、WCAG/APG、动效与阅读研究（初研 EVIDENCE B–D）。对本轮路线最重要的四条是：

- **目标尺寸**：WCAG 2.2 AA 要求至少 24×24 CSS px（有间距等例外），增强级 44×44（S9）；组件默认值应留足目标/间距，不把高密度做成唯一档。
- **焦点与键盘**：`focus-visible`、APG 键盘模型、焦点归还/可见性不是可选项（S9–S11）。
- **加载与交互**：Core Web Vitals 以 75 分位 LCP ≤ 2.5s、INP ≤ 200ms、CLS ≤ 0.1 为目标；lab 指标不能替代真实交互（S4）。
- **动效**：CSS 优先、尊重 reduced motion、高频交互几乎不动（初研 D8–D12；HeroUI v3 已把整套动画迁到原生 CSS，I10）。

**结论**：传统/经典给 VisibleUI 提供了审美与秩序方向；现代标准给出不能妥协的门槛。路线应把二者分层：**视觉语言保持独有，工程契约对齐标准与实证。**

---

## 3. 横向全景：各家在解决什么问题

### 3.1 国际/平台对象矩阵

| 路线/代表 | 组合与白盒 | 样式 / token | 性能 / RSC / 导出 | A11y / i18n | 数据 / 表单 / 跨端 | 对 VisibleUI 的启示 |
|---|---|---|---|---|---|---|
| **gluestack-ui v5** | copy-to-own 单文件组件；部分组件标 `rsc` | Tailwind v4 + CSS 变量；NativeWind v5 / UniWind | universal；per-component copy；Web benchmark 尚未公布（I1–I4） | 文档称按 APG/键盘/焦点/读屏设计（初研） | 30+ 组件；universal 覆盖 Web/RN | 拿白盒复制与工具链思路；不把 Tailwind/NativeWind 作为地基 |
| **shadcn/ui** | open code 源码分发；统一可组合接口；CLI/registry | 基础样式 + Tailwind；主题 token | 源码进项目；Registry Schema/CLI/MCP；AI-Ready | 文档示例含 `"use client"`；a11y 靠原语 + 约定 | 70+ 含 AI Elements/Charts/DataTable；表单接 RHF/TanStack | 拿「白盒 + 统一组合接口 + registry/AI 文档」；源码复制作为可选 eject，不作为唯一分发 |
| **HeroUI v3** | compound components；styles 独立包；移除样式即 headless | Tailwind v4 CSS 变量；全部动画为 CSS transitions/keyframes；支持 per-component CSS/JS subpath（I10） | per-component subpath；RSC 示例使用 `"use client"` | 底层 React Aria Components；reduce-motion；日期/颜色/数据组件内置（I10） | 75+ Web / 37 Native；虚拟化 Table、13 个表单组件、抽屉/Toast 等 | 最接近 VisibleUI 想走的方向：**复合组件 + 样式/行为分离 + 原生 CSS**；不照搬 Tailwind 与 75+ 规模 |
| **Base UI 1.10** | unstyled、composable、`render` prop 合并 props/ref/handlers | 不提供样式；data attributes + CSS variables + style/class hooks | tree-shakable；支持 React 17+ | 以无障碍为首要目标，支持 APG；无内置 i18n 文案 | Form/Field/Fieldset 原生校验；可集成 RHF/TanStack（I7–I8） | VisibleUI 现有行为层；直接作为 Field/Form 与白盒组合契约的基础 |
| **React Aria** | style-free 组件/hooks；render props/data attrs | 任意样式方案 | 独立按需；示例使用 `"use client"` | 跨设备/浏览器/读屏测试；30+ 语言、RTL、日历/数字格式（I9） | 日期/表格列宽/拖拽/虚拟化等高级交互 | a11y/i18n 最强基准；可按需内部使用，避免把两套行为 API 暴露给消费者 |
| **Mantine 7→9** | CSS Modules + 组件 CSS 变量；不 import CSS 即可 headless | **2023 起移除 Emotion，原生 CSS**；无运行时 CSS-in-JS（I11） | 9.0（2026-03-31）React 19.2+；原生 CSS 利于 SSR | 文档强调无障碍；有 RTL/DirectionProvider；MCP/llms/skills（I11） | 组件/日期/Charts/Schedule 等扩展包 | 验证「移除 CSS-in-JS → 原生 CSS + CSS 变量」长期可行；增加 hooks/扩展包的边界感 |
| **Chakra UI 3.38** | Ark UI + slots/recipes；主题 semantic tokens | **当前仍运行时 Emotion**；官方明说长期转 zero-runtime（受 Panda CSS 启发），分阶段（I12） | Next App 需 EmotionRegistry/流式 SSR 接线；需要 optimizePackageImports | 较成熟 a11y 语义；i18n 靠应用 | 中大型组件集 + 表单/布局 | 反例：运行时 CSS-in-JS 在 Next/RSC 中带来额外复杂性和迁移债 |
| **Ant Design 6** | 80+ 组件；三层 token（Seed → Map → Alias）；组件 token | 6.0 可显式 `zeroRuntime`，需自行引入静态样式；动态主题/嵌套主题（I13） | 仍以 CSS-in-JS 生成能力为历史基础；zeroRuntime 可选 | 面向企业级中后台；国际化/主题/组件规范齐全 | 数据表格、表单、日期、图表生态最广 | 拿 token 派生、组件 token、企业表单/数据模式；不学重体量与强企业视觉 |
| **Tamagui** | Style props/变体 + 可选 UI kit；优化编译器 | 编译期原子 CSS / RN style hoisting | Web+Native 统一；compiler/Rust；benchmark 范围有限（I15） | 无障碍能力取决于组件/实现，不是核心卖点 | universal 组件与主题 | 反面/备选：统一运行时能减少重复，但会引入编译器、版本与性能验证成本 |

### 3.2 国内组件库矩阵

| 对象 | 强项 | 代价/边界 | 可借鉴 |
|---|---|---|---|
| **Arco Design**（C1） | 60+ 组件、设计体系 + Design Lab + 物料市场 + 多端组件；MIT | 主题依赖 Less 预编译；整体平台较重 | 主题平台/物料生态；不照搬视觉与平台体量 |
| **Semi Design**（C2） | 80+ 组件、3000+ tokens、DSM、D2C/C2D、数十语言 i18n/RTL、SSR、完整 a11y 宣称 | Foundation/Adapter 架构与设计运营体系较重 | token 规模治理、多语言/SSR 清单、C2D 思路；VisibleUI 只取「单源生成」 |
| **TDesign**（C3） | 多框架（React/Vue/小程序）一致 API/UI、暗色/主题、tree-shaking | React README 仍标 React 16.x 桌面；跨框架一致依赖共同仓约束 | 多端一致性的「API 命名契约」；VisibleUI 可用文档/规范锁定 API 语义 |
| **NutUI**（C4） | Vue2/3 移动端 70+、H5+小程序、700+ 组件变量、按需、多主题 | i18n 语言少、SSR 测试阶段、偏移动端业务 | 组件级变量、移动端多端经验；不急着做 RN/小程序 |
| **Vant**（C5） | 80+ 移动端组件、平均 1KB min+gzip、零依赖、tree-shaking、30+ 语言、SSR、暗色 | a11y 自述 still improving；非通用桌面 | 体积纪律、i18n 规模、零依赖优先；VisibleUI 应设体积预算 |

**横向结论：** 国内库强在**平台化、token 规模、国际化与多框架交付**；国际新一代强在**白盒组合、样式与行为分离、零运行时、RSC/文档/AI 接入**。VisibleUI 的定位应取两者交集：**像国内大库一样重视 token 与交付一致性，像新一代国际库一样重视组合契约、默认性能与个人可维护性。**

---

## 4. 纵向拆解：四条路线，哪些可拿、哪些不拿

### 4.1 路线 A：白盒分发（gluestack v5 / shadcn / HeroUI v3）

**机制**：组件源码可见可改；统一组合接口（compound/slots）；CLI/registry 分发；文档/AI 工具直接读源码与 schema。

**可拿**
- Compound components 与稳定 slots；默认用法简单、复杂用法可拆开替换。
- 统一的可组合接口（同一个 `render`/`asChild` 语义、事件/ref/props 合并规则）。
- 样式与行为分层：样式可移除/可替换，headless 不是另一种产品。
- 组件级导出与最小示例；文档从同一份 demo/schema 生成（shadcn/Registry、HeroUI MCP/llms）。
- AI 可读文档：不先造庞大 MCP，先把文档生成为 `.md` / `llms.txt`（S13）。

**不拿**
- 不整体照搬 copy-to-own 作为**唯一**分发模式。VisibleUI 是多仓共享资产，复制进每个仓会重演初研 A8 的手工同步漂移（token/组件各自演化）。可提供「复制当前示例/导出单组件」作为进阶能力，不替代版本化包。
- 不追 75+ 组件库存。shadcn/gluestack/HeroUI 的广度服务于大量外部用户与付费生态，VisibleUI 应服务自己的真实跨仓需求与开源用户的最小完整闭环。

### 4.2 路线 B：Headless 行为原语（Base UI / React Aria / Radix / Ark）

**机制**：行为、ARIA、键盘、焦点由原语负责；样式完全外部化；通过状态 data attributes/render props 暴露给样式层。

- **Base UI** 已覆盖 VisibleUI 现有 21 个组件所需的行为，提供 `render` 合并、Field/Fieldset/Form 原生校验、CSS 变量钩子（I7–I8）。继续作为主行为层。
- **React Aria** 在复杂国际化/日期/数据表格/拖拽等场景明显更强（I9），但架构与 API 与 Base UI 不同。若未来做 DatePicker/高级 DataGrid，**优先在内部组件适配 React Aria，对消费者仍暴露 VisibleUI API**；避免公开两套行为体系导致混乱。
- **Radix/Ark**：Radix 的组合模式仍是行业语言；Ark 的状态机适合多框架共享，但 VisibleUI 暂不押多框架运行时。可作为未来 `visible-ui/headless` 或多框架扩展的参考。

**VisibleUI 的具体动作**：把「behavior API ≠ styling API」写进公共契约：组件暴露语义化的 `data-slot`/`data-state`/`aria-*`/`className`/`style`，不把 Base UI 的细节原样泄漏；同时保持 `render`/ref 的明确合并规则。

### 4.3 路线 C：样式与 token 引擎（Mantine / Chakra / Ant / HeroUI）

**演化脉络**：
- Mantine 2023 年从 Emotion 迁移到原生 CSS，2026 年 v9 继续；Chakra 当前仍 Emotion、公开承认要分阶段迁往零运行时；Ant 6 才提供 `zeroRuntime` 开关；HeroUI v3 把动画全部改为 CSS；MUI Pigment CSS 仍 alpha/on hold（I10–I16）。
- 这不是「零运行时一定赢」，而是：**运行时 CSS-in-JS 在 RSC/流式 SSR/性能上有结构性成本；编译期或原生 CSS 是成熟方向，但编译期方案自身也有工具链/维护风险**（Pigment on hold）。
- VisibleUI 已经是「原生 CSS + CSS 变量」路线，**方向正确，不要回头引入运行时 CSS-in-JS**；需要补的是公开的级联/变量契约与性能门禁。

**具体动作**：
- CSS 级联层：评估并引入 `@layer tokens, base, components, utilities`（S7）。当前 `.vis-*` 无层，消费者覆盖靠选择器权重；分层后可预测覆盖顺序。迁移需一篇迁移说明与测试，不破坏现有视觉。
- 组件级变量：沿用并系统化 `--vis-<component>-*` 变量（Button 已有局部变量），把可调项限定在尺寸/间距/语义色别名等，不回退成多主题。
- Token 分层：保留 DTCG primitive/semantic（现有 197 leaves），组件 token 只做「组件内部可覆写变量」而非另起主题体系；继续以对比度门禁兜底。
- 性能：单一 CSS 约 40 kB / 5.43 kB gzip（L2），体积很小，**不要为了拆 CSS 而制造 21 个构建入口**；先做单组件导入测量，再决定 CSS 是否拆。

### 4.4 路线 D：跨端 / Universal runtime（gluestack / HeroUI Native / Tamagui / Vant）

- gluestack v5 提供 universal + NativeWind/UniWind，但 Web 专用 benchmark 尚未就绪、NativeWind v5 仍是 preview 生态、Next.js 支持在 roadmap 中列为待完成（I2–I4）。
- HeroUI Native v1 已有 37 组件，和 Web 共享 token 与心理模型；Vant/NutUI 证明移动端组件库可以做到极小体积与多语言（I10、C4–C5）。
- Tamagui benchmark：Native 上 Uniwind 全部 15 格最快，Tamagui Tailwind 第二；Web 上 Tailwind 在 15 格中 10 格均值最低；且明确未测 SSR/hydration/交互延迟/网络（I15）。这说明 universal/compiler 的性能收益高度依赖场景与夹具，不能直接当结论。
- **判断**：VisibleUI 当前定位是 Web-first（初研推荐 + 已完成 Web 资产），RN 只交付了同源 theme。现在做 universal runtime 会引入 Tailwind/编译器/双端验证负担，损害「小而清」；但可以把 RN 作为**独立适配器**，共享 token + 组件 API 心智，等真实移动端需求成熟再启动。

### 4.5 路线 E：文档、AI 可读性与治理

- 2026 年，shadcn、Base UI、HeroUI、Mantine、Chakra、Ant 均提供 `llms.txt`/MCP/Agent Skills 或同等入口（I5、I7、I10–I13）。这些不是装饰：它们把「组件 props、示例、样式 API、主题变量」变成机器可读，降低 AI 生成错误。
- `llms.txt` 仍是社区提案，不是 W3C/IANA 标准（S13）；但成本低，可与 docs 单一源一起生成。
- 治理上，GOV.UK/USWDS 的**组件 vs patterns 区分、贡献标准、人工验收清单**（H7、S14–S15）比「再做 20 个组件」更能防止系统熵增。

**建议**：v0.3/v0.4 先把文档源结构化（导航/示例/Props 可导出 Markdown），v0.5 再加 `llms.txt`/轻量 MCP；不要一开始就自建 Registry 平台或 MCP 服务。

---

## 5. VisibleUI 现状审计：优势与真实缺口

**已有优势（L1–L8）**：21 个组件覆盖基础控件/浮层/表格；26 个文档路由；98 单测、128 对比度、96 E2E、28 视觉基线；单主题 DTCG 源；零运行时 CSS；Base UI 行为层；体积控制好。

**缺口按影响排序：**

| 优先级 | 缺口 | 现状证据 | 为什么重要 |
|---|---|---|---|
| P0 | RSC / 客户端边界缺失 | 源码无 `"use client"`；Vite 单入口输出一个 `dist/index.js`（L3–L4） | Next App Router 用户无法从 Server Component 直接使用；单文件打包阻断了按模块的边界 |
| P0 | 单组件导入与体积无实测/门禁 | `exports` 只有 `"."` 与 `"./styles.css"`；无 consumer fixture；整包 36.5kB JS / 40.5kB CSS（L2–L3） | 无法证明 tree-shaking 生效；未来组件增长可能悄悄膨胀；也没有 RSC 边界验证 |
| P0 | 组件白盒契约未成文 | 已有 compound（Card/Dialog/Menu/Popover/Tabs 等），但 slots/`data-slot`、ref/className 合并、状态属性约定未统一（L1、I7） | 新组件越多差异越大，消费者/AI 代理难以预测 |
| P0 | 表单只有控件，没有字段语义层 | 无 Field/Fieldset/FieldError；Base UI 已提供相应能力（L7、I8） | 表单是最常用复杂模式；缺字段层会导致错误信息/描述/必填/禁用语义各写一遍 |
| P1 | 无全局 i18n/messages | Alert/Dialog/Link 默认英文硬编码（L6） | 中文文档/中文用户与多语言应用会出现不一致文案；也是 RTL 前置契约 |
| P1 | CSS 无级联层/组件变量契约 | 单 CSS 文件 0 处 `@layer`；少量局部变量（L5、S7） | 后期消费者覆盖会依赖权重；组件级定制无统一入口 |
| P1 | 文档/AI 可读性未结构化 | 26 页文档是 TS/React 页面，无 llms.txt/可下载 Markdown/结构化 schema（L8、S13） | 对自有 agent 生态与外部用户使用效率低；后期改造要重写页面源 |
| P1 | 高级交互/数据模式空白 | 无 Toast/Drawer/Combobox/NumberField/DataTable/Calendar（L7） | 真实应用会自己造轮子；需要按真实任务切片补齐，不是一次全上 |
| P2 | 跨端仅 token | `@visible-ui/native` 只有 theme，无组件（L1–L2、初研） | 方向合理；待真实移动端页面需求验证后再做组件切片 |
| P2 | 性能指标只到静态体积 | 无 CWV/RSC/消费端实测；仅 Chrome 159、无 Safari/Firefox/真读屏（初研） | 「高级」需要真实用户路径证据，不能只看单测/截图 |

---

## 6. 推荐路线：方向 A「契约先行的白盒设计系统」

### 6.1 方向选项与取舍

| 方向 | 收益 | 代价/风险 | 适用条件 | 判断 |
|---|---|---|---|---|
| **A. 契约先行的白盒 Web 设计系统**（推荐） | 保留独有视觉/token/零运行时；可被多仓长期复用；支持复合组件与按需消费；可逐步开源 | 需先投入 RSC/导出/CSS 契约与测试，不会立刻多出很多组件 | 当前状态（个人多仓、Web 优先、已有 21 组件） | **主线** |
| B. Copy-to-own 分发（gluestack/shadcn 式） | 自定义/AI 修改极快；源码完全可控 | 多仓漂移、升级/修复需逐仓同步；已有 A8 token 漂移教训 | 组件使用方都是独立开源项目且愿自行维护 | 作为未来可选 eject/registry，不作唯一模式 |
| C. Universal runtime（Tamagui/HeroUI Native/gluestack 式） | 一套代码覆盖 Web+Native；跨端一致 | 编译器/运行时/Tailwind/NativeWind 依赖；Web/Native 性能需重测；复杂度高 | 移动端与 Web 组件需求同等强 | 暂缓；保留 token 同源与独立 adapter |
| D. 企业级大而全（Ant/Arco/Semi 式） | 组件/场景覆盖快；token/DSM/i18n 成熟 | 体量重、视觉与主题约束强、维护成本高；与 VisibleUI 独有锐利编辑风冲突 | 大型团队/多业务线统一中后台 | 不选；只借 token 分层/多语言/表单数据模式 |

### 6.2 v0.3：基础契约（建议 2–3 周，不追组件数量）

**目标**：把「以后改起来最贵」的边界一次定对；验收全部可自动检查。

1. **RSC / SSR 边界 + 构建保留模块**
   - 给交互组件源文件加 `"use client"`；识别 server-safe 纯展示组件（如 Button/Card/Badge/Separator/Skeleton/Table 纯标记部分）不强制 client。
   - 调整 `packages/react` 构建：多入口或 `preserveModules`，保留按组件的模块边界与 `"use client"` 指令，同时保留根导出兼容；确认 dist 指令不再被单文件合并吞掉。
   - 新增最小 Next.js App Router 夹具（`apps/next-smoke` 或 `tests/rsc`）：Server Component 导入 server-safe 组件；Client Component 导入交互组件；断言编译/运行通过且 props 可序列化。
2. **导出与性能门禁**
   - 先做最小消费测试：只 import `Button` 生产构建，实测 tree-shaking 后 JS/CSS 体积；若根导出未能有效裁剪，再为 21 个组件加 per-component subpath exports（保留 `"."` 与 `"./styles.css"`）。
   - CI 加预算：以当前为基线（整包 JS ≈6.85 kB gzip、CSS ≈5.43 kB gzip）设置回归阈值；增加 docs 构建/加载基础指标；以后每个新组件必须过预算。
   - CSS 暂不按组件拆分（当前总 CSS 仅 5.43 kB gzip），先在单 CSS 内建层与变量契约；若未来超过预算再按组件拆。
3. **公共组件契约**
   - 统一 slots/compound 约定：`Card.Header/Body/Footer`、`Dialog.*`、`Menu.*` 等延续；新增组件必须是 compound + `children` 自然组合，不提供封闭黑盒。
   - 统一状态属性与合并语义：`data-slot`、`data-state`/`data-tone`/`data-size`、`className`/`style`/`ref`/事件合并规则（可复用 Base UI `render` 语义，但对外只写 VisibleUI 契约）；在 CONTRIBUTING + 测试中锁定。
   - 核心组件页增加 Anatomy/Data attributes 小节（由文档模板半自动生成）。
4. **CSS 契约与 token**
   - 引入并文档化 `@layer vis-tokens, vis-base, vis-components, vis-utils`（或经实测等价顺序），确保消费者覆盖规则可预测；对比度门禁继续只收紧；组件内部变量集中命名 `--vis-<component>-*`。
   - 不新增主题预设；token 仍是 DTCG 单一源，RN 输出同步生成。
5. **表单语义底座**
   - 新增 `Field`/`Fieldset`/`FieldLabel`/`FieldDescription`/`FieldError`（薄封装 Base UI + VisibleUI 样式/数据属性），支持原生约束验证、服务端错误、RHF/TanStack Form 集成；不自建表单状态库。
   - 文档给一条完整可运行表单页（登录/设置），含错误、禁用、必填、描述、提交状态；为后续控件提供统一语义。
6. **i18n 入口**
   - 增加轻量 `VisibleProvider`（或 `messages` prop/全局默认 messages）：集中管理 `Close`、`Dismiss`、`externalHint` 等默认文案；保持单组件 props 可覆盖；文档写明 `lang`/`dir` 与 CSS 逻辑属性策略；不要求现在翻译全部语言。
7. **验收门禁**
   - 现有 98 单测 + 96 E2E + 128 对比度必须保持；新增 RSC 夹具、单组件消费体积、CI 体积预算、Next build 检查；人工清单补 NVDA/VoiceOver/键盘焦点循环；至少一次 Safari/Firefox 冒烟记录（或明确未验证）。

**v0.3 不做**：Toast/Drawer/DataGrid 等大组件；多主题；copy-to-own CLI；RN 组件；MCP 服务器。

### 6.3 v0.4：任务闭环与 Pattern

- **表单闭环**：基于 v0.3 Field/Form 增加 Combobox/Autocomplete（Base UI 或内部 React Aria，二选一并锁定行为层不泄漏）、NumberField、OTP/Password 视真实需求；文档覆盖 RHF/TanStack 集成。
- **反馈与浮层**：Toast（aria-live/排队/暂停）、Drawer/Sheet（移动端/窄屏）；保持 CSS 动画 + reduced-motion。
- **数据组合**：`Table` 保持纯语义；DataTable 以 pattern/composed 方式提供排序/筛选/分页，虚拟滚动仅在真实大列表出现后引入（优先复用已有虚拟化或 TanStack Virtual，不重造）。
- **Pattern 文档**：先于更多原子组件，新增「Settings 页」「数据表工具栏/筛选/空错态」「破坏性确认与撤销」「命令面板」「表单错误与提交」；每页必须有真实 demo、键盘/读屏说明、Do/Don't、性能注意。
- **文档结构化**：页面/示例/Props 从 demo registry 与 TS 类型单源生成，为 v0.5 的 llms.txt/Markdown 导出做准备。

### 6.4 v0.5：跨端与生态（按证据触发）

- **RN 组件切片**：仅当真实项目（如 Ametrine mobile/新移动应用）要接 5–10 个组件时启动；共享 token 与命名/角色/状态语义；使用 Expo/RN 新架构与 Reanimated 4；先 Button/Text/Field/Card/Badge/Tabs/Sheet/Toast，不承诺 universal 一套代码同构。
- **AI/分发增强**：从 docs 单源生成 `llms.txt` + `.md` 页面；若 agent 真实频繁查文档，再加 MCP/agent skill；可选生成「eject 单组件」能力（不是主分发）。
- **Pattern 资产与治理**：贡献门槛（Useful/Unique/Usable/Consistent/Verifiable）、发布说明、0.x → 1.0 条件（API/token/a11y 稳定）。

### 6.5 90 天验证计划（建议）

| 阶段 | 产出 | 验收判据 |
|---|---|---|
| 第 0–1 周 | 基线测量与边界决策 | 单组件导入体积报告；Next/RSC 现状复现；确定 multi-entry/preserveModules 方案与 CSS layer 迁移方案 |
| 第 2–4 周 | v0.3 架构切片 | `"use client"` 边界 + Next fixture 通过；单组件导入/整包体积门禁进 CI；现有 96 E2E + axe 0 严重违规 |
| 第 5–6 周 | v0.3 契约与底座 | Field/Fieldset + 完整表单 demo；messages 入口；CSS layer/变量契约；新增契约单测与文档页 |
| 第 7–9 周 | v0.4 首个任务闭环 | 一个真实任务页（设置/数据表）跑通：字段错误/提交反馈/空态/键盘/视觉基线 |
| 第 10–12 周 | 验证与发布 v0.3 | 接入一个真实消费仓（Ametrine/Stoa/Axis 任一）验证不回归；补人工 a11y/跨浏览器记录；`pnpm check` + 体积预算全绿 |

**判断是否成功的核心指标**：
- Server Component 可直接导入的组件集合明确且通过 Next 构建；
- 单组件导入的 JS/CSS gzip 不高于基线预算，整包不因新增组件盲目膨胀；
- 新组件的 API 100% 遵守 slots/data/ref/className 契约，无新增黑盒；
- 所有组件页有 demo/状态/键盘/Do-Don't；axe critical/serious 持续为 0；
- 一个真实业务/个人页面使用可见闭环组件（而非仅组件展示页）。

---

## 7. 风险、反面与未解问题

1. **RSC 边界不是加一行指令**：`"use client"` 会改变模块依赖树，Base UI/React Aria 内部也可能已带指令（I9 例子）；若构建保留模块/多入口处理不好，可能出现 React context 跨边界、CSS 副作用丢失或双份依赖。需先在 Next 夹具验证。
2. **混合 Base UI 与 React Aria 的长期成本**：两套行为原语能覆盖最广，但会引入两套内部状态/事件模型与依赖体积。默认坚持 Base UI，只有必须的高级组件（日期/复杂表格/国际化）才内部引入 React Aria，并隐藏在其后。
3. **`@layer` 是潜在破坏性变更**：现有未分层样式对消费者覆盖有隐含规则；引入层顺序需要迁移说明和视觉回归，不能只改 CSS 不测试。
4. **体积预算不能变为「拒绝功能」的仪式**：预算基于真实消费页与 gzip；组件增长时允许有依据地上调，但需在评审中写明收益与增量；不为了减少 1 kB 牺牲可用性/无障碍。
5. **AI/文档生态可能是过早平台化**：`llms.txt` 成本低，可先做；MCP/Registry/CLI 需要真实维护与调用频率，不能因为 shadcn/HeroUI 有就照搬。
6. **跨端路线可能被未来需求推翻**：若 3 个月内出现 2 个以上移动端应用同时需要组件，独立 RN adapter 的优先级应提高；若涉及大量共享交互逻辑，再重新评估 universal runtime（但需用真实 benchmark 与 bundle 数据，不引用厂商首页）。
7. **证据边界**：未做 VisibleUI 的真实用户研究/多读屏测试；外部库的最新版本与 benchmark 会变化（尤其 gluestack v5/HeroUI v3/Tamagui 仍快速演进）；结论以官方文档与可复查链接为限，厂商宣称不作既成事实。

**什么会改变结论**：
- 如果 VisibleUI 的主要消费者只在不使用 RSC 的 Vite SPA 中 → RSC 可从 P0 降为 P1，但仍应保留模块边界，避免未来重写。
- 如果主要使用方式是「每个项目深度改造组件」→ 需要把 copy-to-own/Registry 升为主线，并接受版本漂移治理成本。
- 如果移动端组件必须在 1–2 个月内覆盖 10+ 页面 → 独立 RN adapter 或 universal runtime 的评估会提前，但应先做 2–3 个组件的真实渲染基准。

---

## 8. 证据索引（摘要）

完整带日期/版本/链接的证据见 [`EVIDENCE.md`](EVIDENCE.md)：

- 本地现状：L1–L8（VisibleUI 源码、package.json、vite 配置、blueprint v0.2）。
- 国际参考：I1–I17（gluestack v5、shadcn/ui、Base UI、React Aria、HeroUI v3、Mantine、Chakra、Ant、Radix、Tamagui、Pigment、Ark）。
- 国内参考：C1–C6（Arco、Semi、TDesign、NutUI、Vant）。
- 标准与性能：S1–S15（React RSC/use client、Next、Core Web Vitals、Node exports、webpack tree shaking、CSS layer/content-visibility、WCAG/APG、focus-visible、clreq、llms.txt、USWDS/GOV.UK）。
- 历史与传统：H1–H8（Rams、Swiss/Vignelli、营造法式材分制、Pattern Language/Kholmatova、Apple HIG 1986/87、IBM CUA 1987、GOV.UK、初研实证）。
