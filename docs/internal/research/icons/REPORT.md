# Visible Icons 调研报告：从 Lucide 封装到完全自有的图标库（REPORT）

> 日期：2026-12-28 · 类型：recon（full：横向 + 纵向 + 许可/技术/治理）· 决策产出
> 证据账本：[`EVIDENCE.md`](EVIDENCE.md) · 设计提案：[`../../icons-design.md`](../../icons-design.md)
> 基线：`main` `8964cc5`（`@visible-ui/icons@0.7.0-beta.1`，59 个 Lucide 再导出 + `VisibleMark`；npm 首发暂缓）

## 0. 决策问题卡

- **问题**：VisibleUI 的 `@visible-ui/icons` 目前是「Lucide 图标再导出 + 自有 `VisibleMark`」，视觉（2px 圆端帽/圆角）与 VisibleUI 的 0 圆角、发丝线、编辑风语言不一致，且许可/来源并非完全自有。要不要、以及怎样做一套完全自有的图标库？
- **要做的决定**：
  1. 自有图标库的视觉方向（网格、描边、端帽/连接、圆角、变体数量）；
  2. 首批覆盖范围、命名/元数据/兼容策略；
  3. 源文件与构建架构（SVG → React/原始 SVG/manifest）、许可与原创性治理；
  4. 在 v0.7 beta 首发前的落地时机与分阶段成本；
  5. 需要主人拍板的少量方向问题（见 §8 与设计提案 §10）。
- **范围**：包含 Web 用 `@visible-ui/icons` 自有图形与工程/文档体系；不含重画 `VisibleMark`（保留现有自有品牌图形）；不含第三方品牌 logo（禁用/不收录）；不含动效图标（SF 式动画）与可变字体图标；Native 渲染器作为后续可选项，不在首批承诺。
- **维度**：视觉语言与辨识度 / 网格与光学规范 / 风格变体与体量 / 许可与来源风险 / 分发与工程集成 / 元数据与搜索 / 无障碍与对比度 / 贡献与治理 / 本仓库现状与用量。
- **时间盒与来源预算**：2026-12-28 一轮公开调研：11 个图标库官方规范/README/许可 + GitHub API 元数据 + W3C/Apple HIG + 本仓库源码/构建产物实测；不依赖营销稿与二手榜单作事实。
- **证据门槛**：规范/许可条目要求官方原文（已抓取原文，见 `EVIDENCE.md`）；未保留的页面只作背景不强引。
- **什么会改变结论**：如果 VisibleUI 想在近期把 icon 数量做到 500+ 并覆盖大量品牌/媒体图标，单靠手绘投入过大，需要重新讨论体量目标或引入外部设计合作；如果团队更看重与现有 Lucide 生态的无缝替换、不介意许可声明与视觉差异，也可走「补齐声明 + 过渡」路线，但这不满足“完全自有”的目标。

## 1. 结论先行

1. **当前不是自有图标库**：`packages/icons` 的 59 个图标全部是 `lucide-react@1.95.0` 的再导出，只有 `VisibleMark`（四条 V 带路径）是自有图形（[E1/L1/L2/L3]）。实际渲染是 Lucide 默认的 `stroke-width:2 + round caps/joins`，与 README 宣称的 “sharp 1px geometric line icons” 不一致，也与 VisibleUI 自身的 0 圆角/发丝线体系不一致。
2. **许可上有真实缺口**：Lucide 为 ISC，其中约 100 个图标源自 Feather（MIT），两种许可都要求随分发保留版权与许可声明；当前 `packages/icons/LICENSE` 只有 VisibleUI MIT，未附 Lucide/Feather 声明（[E2/L6]）。完全自有的自有图形可以从源头消除这个问题；若保留 Lucide 路线则必须补齐声明。
3. **行业共识很清楚**：
   - 主流线性图标库几乎都以 **24×24** 为基准画布（Lucide、Tabler、Phosphor 设计基准 16 但输出 24、Octicons、Iconoir、Material Symbols），配 **1.5–2px 居中描边**；Octicons 在 16 与 24 上均用 1.5px，Lucide/Tabler 用 2px；
   - **2px 级留白/间隙**、**外轮廓与像素网格对齐**、**圆/方/矩形关键线做视觉体积补偿**、**低细节密度**、**命名小写 kebab-case + 分组前缀**、**metadata tags/categories/aliases/direction** 是成熟库的通用做法（[E1/E3/E9/E10]）；
   - 大库走“多字重/多尺寸/变量字体/多框架”路线（Phosphor 6 weights、SF Symbols 9 weights × 3 scales、Material Symbols 4 axes、Tabler 7,056 图标、Iconoir 1,383），小库走“少而精、手工一套”的路线（Radix 15×15、Heroicons 四套静态集合）（[E4–E13]）。
4. **差异化空白**：几乎所有主流开源线性集都是「圆端帽/圆角」的柔和几何（Lucide、Tabler、Heroicons、Phosphor、Octicons 均为 round 或 1px+ 圆角）[E1/E6/E9]；**没有一家把自己的几何定义为 0 圆角、方端帽、发丝线、编辑风**。这正好是 VisibleUI 的既有视觉语言（0 圆角、1px 发丝线、无阴影、衬线/等宽、VisibleMark 的锐利分层 V）。
5. **推荐方向：Visible Icons —— 完全自有的「编辑式发丝线」图标集**：
   - 单一 **24×24** master，**1.5px** 居中描边（24px 显示；16px 显示≈1px），**butt/square 端帽 + miter 连接**、**0 圆角**、20×20 live area（2px 安全区）、2px 最小间隙/负形、45° 斜线优先、圆/对角做 0.25–0.5px 光学补偿；**只做 Line 一种风格**（Solid 变体等有真实需求再加）；
   - 首批 **72 个核心图标**：**重画现有 59 个导出名**（保持包导出兼容，全部为原创路径，移除 `lucide-react` 依赖）+ **13 个常见业务缺口**（Calendar、Clock、Bell、Mail、User、Users、Folder、File、Download、Upload、Lock、Star、Filter 等），全部为自有文件；
   - 源文件为仓库内 `icons/<name>.svg` + `<name>.json` 元数据（不是 Figma 私有稿），构建脚本校验几何/命名/元数据后生成 React 组件、原始 SVG 与 manifest；原始 SVG 直接随包分发，React 保留 `size`/`currentColor`/默认装饰与 `aria-label` 语义（并修正 `role="img"` 等细节）；
   - 在 **0.7.0-beta.1 尚未发布 npm 的窗口**完成替换（若先发布则需按次版本/主版本与视觉回归处理）；删除 `lucide-react` devDependency、`lucide` keyword、补齐原创性声明；`VisibleMark` 保留为唯一非网格品牌图形；
   - 新增 `/foundations/icons` 文档浏览器（搜索、分类、Light/Dark、16/20/24/32 预览、复制 React/SVG）并把图标检索接进现有 `⌘K` 命令面板。
6. **成本与节奏**：72 个图标设计约 **3–4 周**（约 1–2 小时/个含评审）+ 工程管线/测试/文档约 **3–5 天** + 收尾 1–2 天（设计为主路径，工程可并行）；先做 8 个锚点图标（Search、X、Check、ArrowRight、Plus、ChevronDown、CircleCheck、Trash）在 16/20/24/32 与 Light/Dark 下验收，确认 1.5px/方端帽不会在 16px 下过细，再铺全量。**不进 P1/Figma 导出等无边界 scope。**

## 2. 外部横向对照

| 图标库 | 网格 / 尺寸 | 描边 / 几何 | 风格变体与体量 | 许可 | 对本项目的取舍 |
| --- | --- | --- | --- | --- | --- |
| **Lucide** | 24×24；1px 安全边 | 2px、圆端帽/圆连接、圆角 1–2px、≥2px 间距；像素对齐 | 单风格；2,000+ SVG；React 可调 `strokeWidth` | ISC + Feather 派生 MIT 清单（须保留声明） | **不照搬**：视觉与许可都不满足自有目标；**借鉴**：极简规范、命名/metadata 治理、单风格清晰度 |
| **Tabler Icons** | 24×24 | 2px、圆端帽/连接（可 CSS 调描边） | Outline 5,681 + Filled 1,375（7,056）；React/Native/字体/sprite | MIT | 规模与多格式分发参考；**不追体量** |
| **Phosphor** | 设计基准 16px；256 网格数据；输出 24 | 多字重保留 raw stroke | 6 weights（Thin/Light/Regular/Bold/Fill/Duotone）；catalog metadata | MIT | 多字重成本高；**借鉴** catalog（tags/categories/aliases/version） |
| **Heroicons** | 24 outline/solid、20 solid、16 solid | 24 outline 2px 圆几何（SVG 示例）；实心变体 | 4 套静态导出；规模较小；Tailwind 团队维护 | MIT | 少而精、按尺寸/填充分入口；**不借**多套导出复杂度 |
| **Radix Icons** | 15×15 | 1px 级 crisp 线框 | 小集合 | MIT | 小网格在 16px 的精密度参考；不适合我们的 24 默认 |
| **Iconoir** | 24×24 | 线框；部分 solid 变体 | 1,383 图标（1,671 SVG）；多框架 | MIT | 中等体量、多端分发对照 |
| **GitHub Octicons** | **16 + 24 双 master** | 两尺寸均 **1.5px**；圆端帽/连接；1px 圆角；1–1.5px 间隙；外边缘像素对齐；线形箭头优先 | 双尺寸手工绘制；多语言库 | MIT（GitHub 商标除外） | **借鉴** 1.5px、间隙、外边缘对齐、线形箭头；不采用双 master（成本翻倍） |
| **IBM Carbon** | 16（典型）+20/24/32 | 企业级系统图标；单色 | 大而全；React 包；动效 | Apache-2.0 | **借鉴** 触摸目标 ≥44px、单色/4.5:1、与文字中心对齐、尺寸阶梯 |
| **Material Symbols** | 24 基准；opsz 20–48；仅 20/24 完美像素对齐 | 可变字体 4 轴（wght 100–700、GRAD -50–200、FILL 0–100） | 2,500+ 字形；Outlined/Rounded/Sharp 三套可变字体 | Apache-2.0 | 可变字体工程复杂、圆角不符；**借鉴** 光学尺寸概念与系统化思维，不照搬 |
| **SF Symbols** | 跟随 San Francisco 字重/scale | 9 weights × 3 scales；分层/4 种渲染模式/动画 | 数千符号；Apple 生态 | 专有许可（禁止 app icon/logo/商标性使用） | 不可用于自有开源库；**借鉴** 层/光学 scale 思想、自定义符号规范 |
| **Fluent UI System Icons** | 多尺寸（12–48 等） | 圆润/现代；regular/filled 等 | 大量图标；多平台；metadata `directionType: unique/mirror` | MIT | **借鉴** RTL 方向 metadata 与多平台构建管线 |
| **Iconoir / RemixIcon** | Iconoir 24×24；Remix 24×24 | 中性线框/填充 | 千级规模 | Iconoir MIT；Remix 需人工确认（GitHub 未自动识别） | 只作体量/风格对照 |

**共性总结**：24 网格 + 1.5–2px 描边 + 关键线/像素对齐 + 2px 级留白 + 简单命名 + 元数据目录 + 多格式输出 + 明确许可；**分歧**：圆 vs 方、单风格 vs 多字重/多填充、单 master vs 多尺寸 master、静态 SVG/组件 vs 变量字体/分层符号、精小集 vs 数千级大库。
**空白**：面向编辑/印刷气质的 **0 圆角 + 方端帽 + 1.5px 发丝线 + 完全自有** 图标体系，以及强调「原创性可审计 + 中文友好搜索」的文档与治理。

## 3. 纵向要点：值得直接吸收的机制

1. **规范必须可机器校验**：Lucide 把每条设计原则写成可审的 specification + metadata schema（命名、tags、categories、contributors）[E1/E3]。→ 我们应把 24 canvas、1.5px、方端帽、0 圆角、2px 间隙、坐标范围、无 fill/滤镜写成 `lint:icons` 门禁，而不是只靠口头约定。
2. **单一源 → 多目标产物**：Phosphor/Tabler/Iconoir 等都以一个 SVG 源目录生成各框架包、原始 SVG、索引/manifest [E4/E5/E8]。→ 仓库 `icons/<name>.svg + <name>.json` 为唯一源，构建生成 React 组件 + 原始 `svg/` 目录 + `manifest.json`；不再手写 `index.tsx`。
3. **元数据驱动可发现性**：Lucide 要求 `tags/categories/use-cases/aliases`；Phosphor catalog 带版本与别名；Fluent 带 `directionType` [E3/E5/E10]。→ 每个图标带双语关键词、分类、别名、引入版本、方向性（mirror/none）与“原创声明”，直接喂给 docs 图标页与 `⌘K` 搜索。
4. **无障碍默认值**：W3C 装饰性图形应转义/隐藏；W3C WCAG 1.4.11 要求有意义的图形与 UI 组件达 3:1，且细线抗锯齿会降低表观对比 [E14/E15]。→ 保留 `currentColor` 与默认 `aria-hidden`，带 `aria-label`/`aria-labelledby` 时自动 `role="img"` 并移除 `aria-hidden`；图标颜色必须随文本色（通常 ≥4.5:1），不在文档里用低对比待用色做示例。
5. **方向性与快捷键**：Fluent 用 metadata 区分 `mirror` 与 `unique`；我们的图标页/组件未来可据此在 RTL 下镜像。当前 docs 仅 LTR，不急着运行时镜像，但 metadata 从第一天就带上。
6. **测试是设计的一部分**：需要 16/20/24/32 × Light/Dark 接点图（contact sheet）视觉基线、单图标渲染/属性单测、几何 lint、axe（若有 icon 演示页）、tree-shake 体积门禁与 `check:pack`（[E1/E4/E9] 的实践）。
7. **不追求大而全**：Heroicons/Radix 证明小而手工的集合可以成为系统默认；Phosphor 六字重/2,500+ Material/SF 的复杂度与维护成本不适合当前阶段。VisibleUI 的 20/10 哲学是“精品种子”，应做 **~72–120 个有用的自有图标**，而不是 5,000 个。

## 4. 本仓库现状审计

- **包**：`@visible-ui/icons@0.7.0-beta.1`，MIT，`sideEffects:false`，`peerDependencies.react>=19`；`exports` 仅 `.`；`lucide-react@^1.95.0` 在 devDependencies（构建时被打进 dist，消费者不需安装 Lucide）（[L2/L3]）。
- **内容**：59 个 `asIcon(Lucide…)` 再导出 + 自有 `VisibleMark`（48×24，四条带状 V；已有测试校验 4 个子路径与 a11y 默认）。实际默认渲染 `stroke-width:2`、`stroke-linecap/linejoin: round`（来自 Lucide），但 `packages/icons/README.md` 宣称 “sharp 1px geometric line icons”，`docs/architecture.md:10` 则诚实写着 “Lucide 封装 + VisibleUI 标记”（[L1/L3/L7]）。
- **体积**：整包 `dist/index.js` 43,564 B raw / 9,768 B gzip（59 个图标全量，[L4]）。
- **仓库用量**：扫描 `packages/react/src` + `apps/docs/src`，实际引用 **30 个** 导出（含 `VisibleMark`），其余 **30 个** 导出本仓库未引用。高频前 20：Search 9、X 8、ArrowRight 6、Check 6、Plus 5、ChevronDown 4、CircleCheck 4、Copy 4、Pencil 4、Trash2 4、Info 3、LoaderCircle 3、CircleAlert 2、ExternalLink 2、Minus 2、Moon 2、Sparkles 2、Sun 2、TriangleAlert 2、VisibleMark 2；其余各 1（ChevronLeft/Right/Up、CircleDot、CircleX、Ellipsis、Menu、RotateCcw、Settings、SlidersHorizontal）（[L5]）。
- **缺口**：许可声明缺失（见 §5）；没有 raw SVG/manifest 输出；没有图标文档浏览器；只有 5 条单测；没有几何/视觉/体积门禁；当前名称里有 `Trash2` 这类数字后缀（新 canonical 命名应避免，可保留为兼容 alias）；`docs/components/nav-list`、`icon-button` 等页面需要同步 API/示例。

## 5. 许可与原创性

- **现状风险**：Lucide ISC + 部分 Feather 派生 MIT 均要求保留版权与许可声明 [E2]。当前 `packages/icons/LICENSE` 仅 MIT VisibleUI，没有 Lucide/Feather 声明（`EVIDENCE` L6）。如果继续分发现有 Lucide 图形，**必须**补 `THIRD_PARTY_NOTICES`（Lucide ISC 全文 + Feather MIT 清单），并保留 Lucide 的版权行；否则是合规缺口。
- **完全自有**：所有 59+ 图形改为原创新绘（不描摹、不自动 trace 第三方路径），`lucide-react` 从 devDependencies 与 `keywords` 移除；`@visible-ui/icons` 的代码与图形均 MIT © VisibleUI contributors；`VisibleMark` 继续自有。工具链（Vite/React 等）仍遵循各自许可（现有仓库已处理）。
- **原创性可审计**：每个元数据文件记录 `origin: "original"`、`author`、`created`/`updated`、版本；CI 维护 `manifest.json` 哈希（几何去重、变更审查）；PR 模板要求声明参考来源（只允许参考概念，不复制路径）；第三方 logo 明确不收录（与 Google/Material 的第三方 logo 政策一致，避免商标风险）。
- **原创声明边界**：数据结构/规范/元数据格式可参考公开文档（事实与标准不受版权保护），但不复制其 SVG 路径/代码；设计评审记录保留在 `docs/internal/research/icons/`。

## 6. 方案分叉与推荐

| 方案 | 描述 | 收益 | 代价 / 风险 | 结论 |
| --- | --- | --- | --- | --- |
| **A. 保留 Lucide + 补声明** | 不换图形，仅补 `THIRD_PARTY_NOTICES` 与 README 说明 | 0 设计成本，生态最熟 | 不是完全自有；2px 圆角与 VisibleUI 语言不一致；依赖第三方设计演进 | **不满足主人目标**，仅作应急 |
| **B. Visible Icons — 自有编辑式发丝线（推荐）** | 24×24、1.5px、方端帽/miter、0 圆角、20 live area、2px 间隙；单风格；72 个首批自有图标；单一源 SVG+metadata → React/SVG/manifest | 真正自有、许可干净、与 0 圆角/发丝线/编辑风强绑定、可辨识；维护面更小 | 需原创绘制与视觉评审；1.5px/方端帽在 16px 下需锚点验证；替换后现有视觉基线需刷新 | **推荐** |
| **C. 多字重/多尺寸系统（Phosphor/SF 式）** | 同时做 2–6 字重、16/24 双 master、填充/duotone | 表达力最强、覆盖多场景 | 绘制与维护成本 ×4–12；与当前团队规模/20/10 路线不匹配 | 暂不采用；保留为 v1.x 可选 |
| **D. 引入变量字体/图标字体** | Material Symbols 式可变轴 | 运行时字重/填充/光学尺寸 | 字体渲染差异、SSR/子集化、a11y 文本、圆角不符；复杂 | 不做 |

**推荐 B**：具体规范、命名、metadata、架构、门禁和分期见 [`../../icons-design.md`](../../icons-design.md)。

## 7. 落地建议（摘要）

1. **冻结规范 + 锚点验证（Phase 0）**：画出 8 个高频锚点（Search、X、Check、ArrowRight、Plus、ChevronDown、CircleCheck、Trash）在 16/20/24/32、Light/Dark、1x/2x 下与现有 Lucide 版本并排评审；验证 1.5px 方端帽的观感/对比度；必要时微调为 1.5px 或 1.75px（列出备选，不开始铺量）。
2. **首批 72 个（Phase 1）**：59 个现有导出名全部重画（兼容导入名，移除 lucide） + 13 个常见业务缺口；源文件 `icons/<name>.svg` + `<name>.json`；构建产出 React 组件 + `svg/` 原始文件 + `manifest.json`；新增 `lint:icons`、`test:icons`、`check:icon-size`。
3. **文档与发现**：新增 `/foundations/icons`（搜索、分类、16/20/24/32、Light/Dark、复制 React/SVG、a11y 提示）；把图标纳入 `⌘K` 面板的搜索分组；更新 llms/SEO/i18n/视觉基线；style prompt 增加“只用 `@visible-ui/icons`，不混用其他图标集；装饰 vs 语义用法”。
4. **发布时机**：当前 npm 首发暂缓，**在首次发布前替换**可避免额外大版本；若已发布则按 semver 处理并在 CHANGELOG 说明图形替换（视为视觉破坏）。同步删除 `lucide-react`、`lucide` keyword；`check:pack` 检查新增 `svg/` 与 manifest、无第三方路径/许可残留。
5. **后续**：按真实需求扩到 120–160 个；RTL 方向 metadata 与运行时镜像按需；Native 渲染器（`react-native-svg`）与 Solid 变体等只在有需求时评估。

**成本估算（Phase 1）**：设计 72 图标 3–4 周（约 1.5 小时/个含评审；若只做 59 个约 2.5–3 周）；工程管线+测试+文档页 3–5 天；视觉基线与发布收尾 1–2 天。可与当前 v0.7 收尾并行规划，但不挤进已冻结的 M7 记录；作为独立 v0.8 线条或首个 beta 发布前的替换窗口。

## 8. 需要主人确认的方向问题（详见设计提案 §10）

1. **视觉方向**：推荐 B（1.5px、方端帽/方连接、0 圆角、24px、编辑式发丝线）是否确认？是否接受比现有 2px 圆角图标更轻、更锐利？
2. **风格数量**：首批只做 Line（推荐）还是同时做 Solid/Filled？
3. **覆盖范围**：首批 72 个（59 重画 + 13 常用缺口，推荐）还是先只重画 59 个？
4. **尺寸策略**：单一 24 master（推荐）还是 16+24 双 master（成本翻倍）？
5. **发布窗口**：抓住 npm 首发暂缓窗口直接替换现有 `@visible-ui/icons`（推荐，删除 Lucide），还是先保留旧包另起 `@visible-ui/icons-next` 过渡？

## 9. 未解问题与验证计划

- 1.5px 方端帽在 16px/1x 屏幕的清晰度与视觉重量需要锚点实拍验证（Phase 0 的通过判据：16/24 均可辨、与正文并排不显轻、≥3:1 对比）。
- 13 个新增图标的名单需按真实产品需求确认（当前基于通用后台/编辑任务推断）。
- Figma 源文件与仓库 SVG 的同步方式：建议仓库 SVG 为唯一源，Figma 作为评审/导出镜像；具体插件/脚本待定。
- Native 是否需要图标包：等 `@visible-ui/native` 有真实图标需求后再评估 `react-native-svg` peer。
