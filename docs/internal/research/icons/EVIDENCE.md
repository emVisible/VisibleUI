# Evidence ledger — Owned icon library research（2026-12-28）

> 对应报告：[`REPORT.md`](REPORT.md) · 设计提案：[`../../icons-design.md`](../../icons-design.md)
> 日期：2026-12-28（UTC）· 类型：一手文档/源码 + GitHub API 元数据 + 本仓库实测
> 规则：社区热度（stars）只作信号，不作质量依据；官方规范/源码/许可为事实主源。

## 1. 证据卡（外部）

| # | 主张 | 来源（URL / 仓库路径） | 日期 / 版本 | 类型 | 信心 | 备注 / 冲突 |
| --- | --- | --- | --- | --- | --- | --- |
| E1 | Lucide 图标必须画在 24×24 canvas；至少 1px 安全边距；2px 居中描边；圆角/圆端帽（round caps/joins）；直角一般做圆角（≥8px 用 2px 半径，小形状 1px）；不同元素间距 ≥2px；对齐像素网格、光学平衡与低密度 | https://lucide.dev/contribute/icons/design-principles · https://lucide.dev/contribute/icons/specification | 访问 2026-12-28 | 事实（官方规范） | 高 | 与我们现有 Lucide 导出实际渲染一致（见 L3） |
| E2 | Lucide 采用 ISC；其中一批（arrow/check/x/search 等）来自 Feather，附 MIT 许可与原始版权声明（Cole Bemis） | https://raw.githubusercontent.com/lucide-icons/lucide/main/LICENSE · https://licenses.npmjs.com/ISC | 访问 2026-12-28 | 事实（许可原文） | 高 | ISC + MIT 都要求保留版权与许可声明；仅 MIT 版 `packages/icons/LICENSE` 不足 |
| E3 | Lucide 命名规范：小写 kebab-case、美式英语、按“画了什么”而非“用来做什么”命名、同组 `<group>-<variant>`、不滥用数字后缀；metadata JSON 必填 `contributors/use-cases/tags/categories`，限制 aliases 仅用于改名 | https://lucide.dev/contribute/icons/naming-conventions · https://lucide.dev/contribute/icons/metadata-conventions | 访问 2026-12-28 | 事实（官方规范） | 高 | 可直接借鉴命名/元数据治理 |
| E4 | Tabler Icons：7,056 个 MIT SVG 图标（5,681 outline + 1,375 filled），24×24 网格、2px 描边；React 包可 tree-shake；提供 SVG/sprite/webfont/多框架包 | https://raw.githubusercontent.com/tabler/tabler-icons/main/README.md | 访问 2026-12-28 | 事实（官方 README） | 高 | 规模对照；不作为 VisibleUI 目标体量 |
| E5 | Phosphor：1,248 个图标（homepage README；网站“Download all”列 9,072 = 6 weights 资产）、6 个字重（Thin/Light/Regular/Bold/Fill/Duotone）、按 16×16 设计、保留 raw stroke 信息；MIT；核心包导出 `IconEntry` catalog（name/pascal_name/alias/codepoint/categories/tags/published_in/updated_in） | https://raw.githubusercontent.com/phosphor-icons/homepage/master/README.md · https://raw.githubusercontent.com/phosphor-icons/core/main/README.md · https://phosphoricons.com/ | 访问 2026-12-28 | 事实（官方 README/站点） | 高 | 多字重体系；metadata catalog 是良好治理样板；数量口径以官方站点/README 为准 |
| E6 | Heroicons：24 outline / 24 solid / 20 solid / 16 solid 四套导出；React 组件统一 `*Icon` 后缀；MIT；不接收新图标贡献（只修 bug） | https://raw.githubusercontent.com/tailwindlabs/heroicons/master/README.md | 访问 2026-12-28 | 事实（官方 README） | 高 | 小规模手工集的范式；按尺寸/填充分入口 |
| E7 | Radix Icons：15×15 网格的清晰图标集（WorkOS 团队设计）；MIT | https://raw.githubusercontent.com/radix-ui/icons/main/README.md | 访问 2026-12-28 | 事实（官方 README） | 高 | 小网格 1px 路线的对照 |
| E8 | Iconoir：1,383 个图标（含 solid 变体共 1,671 SVG），24×24 网格；MIT；提供 Figma/React/React Native/Vue/Flutter 等 | https://raw.githubusercontent.com/iconoir-icons/iconoir/main/README.md | 访问 2026-12-28 | 事实（官方 README） | 高 | 中等规模、多端分发对照 |
| E9 | GitHub Octicons：每个图标画 16px 与 24px 两版；两版都用 1.5px 描边；圆端帽/圆连接；1px 圆角（小填充元素 0.25px）；重叠对象间隙 1px、修饰元素间隙 1.5px；优先对齐外边缘到像素边界；箭头优先线形；MIT | https://primer.style/octicons/design-guidelines · https://raw.githubusercontent.com/primer/octicons/main/README.md | 访问 2026-12-28 | 事实（官方设计规范） | 高 | 多尺寸 master 的代表；“外边缘对像素”与我们 1.5px 描边设计相关 |
| E10 | Fluent UI System Icons：metadata 的 `directionType` 区分 `unique`（专门 LTR/RTL 版本）与 `mirror`（镜像）；MIT（Copyright 2020 Microsoft）；多平台（Android/iOS/Flutter/SVG） | https://raw.githubusercontent.com/microsoft/fluentui-system-icons/main/README.md · https://raw.githubusercontent.com/microsoft/fluentui-system-icons/main/LICENSE | 访问 2026-12-28 | 事实（官方 README/许可） | 高 | 方向性 metadata 设计可直接借鉴 |
| E11 | IBM Carbon：图标典型在 16px artboard，另有 20/24/32；16/20px 针对 14/16px IBM Plex 调优；可交互图标触摸目标 ≥44px；单色，对比度与正文同级 4.5:1；与文字并排时中心对齐 | https://carbondesignsystem.com/building-blocks/foundations/icons/usage/ | 页面更新 2026-08-12；访问 2026-12-28 | 事实（官方使用规范） | 高 | 许可：GitHub API 标注 Apache-2.0（E16） |
| E12 | Material Symbols：2,500+ 字形；4 个可变字体轴 `opsz` 20–48（默认 24）、`wght` 100–700（默认 400）、`GRAD` -50–200、`FILL` 0–100；只有 20px 与 24px 保证完美像素网格对齐；Apache 2.0；旧 Material Icons 自 2022 停止更新 | https://raw.githubusercontent.com/google/material-design-icons/master/README.md | 访问 2026-12-28 | 事实（官方 README） | 高 | 可变字体/多轴路线；对比我们静态 SVG 的取舍 |
| E13 | SF Symbols：每个符号 9 个字重、3 个 scale（相对 San Francisco cap height）、4 种渲染模式（monochrome/hierarchical/palette/multicolor），支持分层/动画/变量色；Apple HIG 明确提示需理解使用条款，禁止把符号或混淆相似图形用于 app icon、logo 或商标用途 | https://developer.apple.com/design/human-interface-guidelines/sf-symbols.md | HIG 2026 版权页；访问 2026-12-28 | 事实（官方 HIG） | 高 | 非开源许可，不适用于我们要“完全自有”的路线，但其分层/变体思想可参考 |
| E14 | WCAG 2.2 SC 1.4.11 Non-text Contrast (AA)：UI 组件与理解内容所必需的图形对象（含独立图标）与相邻颜色至少 3:1；特别提示细线/窄形状抗锯齿后实际对比可能低于名义值，鼓励避免过细线条或使用更高对比 | https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html | 页面更新 2026-11-16；访问 2026-12-28 | 事实（W3C 规范解释） | 高 | 影响 1.5px 描边 + 默认 `currentColor` 的对比策略：图标继承文本色（≥4.5:1 更稳） |
| E15 | W3C WAI：装饰性图像应提供空替代（`alt=""`）或对 SVG 隐藏于辅助技术（`aria-hidden`），否则读屏会读出噪音；是否装饰由作者判断 | https://www.w3.org/WAI/tutorials/images/decorative/ | 页面更新 2019-07-27；访问 2026-12-28 | 事实（W3C 教程） | 高 | 支持我们保留“默认装饰、带 label 才暴露”的策略 |
| E16 | 开源仓库社区信号（stars / license / pushed_at，2026-12-28 通过 `gh api repos/<owner>/<repo>`）：Lucide 26,812（NOASSERTION，实际 ISC+MIT）；Tabler 23,142（MIT）；Heroicons 23,981（MIT）；Phosphor core 439 / React 1,826（MIT）；Radix 2,722（MIT）；Octicons 8,809（MIT）；Fluent 11,090（MIT）；Material 54,605（Apache-2.0）；Carbon 9,723（Apache-2.0）；Iconoir 4,772（MIT）；RemixIcon 8,491（NOASSERTION） | GitHub API `repos/...` | 2026-12-28 | 数据（API 快照） | 高 | 仅作生态成熟度/活跃度信号；NOASSERTION 表示 GitHub 未能自动识别，需人工读 LICENSE |

## 2. 本仓库实测证据

| # | 发现 | 证据位置 / 命令（2026-12-28） | 类型 | 信心 | 备注 |
| --- | --- | --- | --- | --- | --- |
| L1 | `@visible-ui/icons` 当前导出 59 个 Lucide 再导出的图标 + 自有 `VisibleMark` = 60 个导出 | `packages/icons/src/index.tsx`（`grep -c "asIcon(Lucide"` = 59）；`packages/icons/test` 断言 | 事实（源码） | 高 | `VisibleMark` 是唯一自有图形（`VISIBLE_MARK_PATH`，48×24，四条 V 带） |
| L2 | 包配置：`0.7.0-beta.1`、MIT、`sideEffects:false`、`peerDependencies.react >=19`、`devDependencies.lucide-react ^1.95.0`、exports 仅根入口 `.` | `packages/icons/package.json` | 事实（配置） | 高 | 构建把 Lucide 打包进 `dist/index.js`；发布物无 lucide 运行时依赖 |
| L3 | 实际图标渲染属性：`stroke-width: 2`、`stroke-linecap: round`、`stroke-linejoin: round`（来自 Lucide 默认属性） | `packages/icons/dist/index.js:54-57` | 事实（构建产物） | 高 | 与 README “sharp 1px geometric line icons” 及 VisibleUI 0 圆角/发丝线语言不一致 |
| L4 | 构建体积：`dist/index.js` 43,564 B raw / 9,768 B gzip；`dist/index.d.ts` 3,395 B | `ls -l packages/icons/dist/index.js`; `gzip -c ... \| wc -c` | 数据（本地实测） | 高 | 作为新自有集体积预算基线 |
| L5 | 仓库实际使用 30 个不同导出（含 `VisibleMark`），其余 30 个导出未被本仓库引用 | 扫描 `packages/react/src` + `apps/docs/src` 的 `import {...} from "@visible-ui/icons"` | 数据（本地扫描） | 高 | 高频：Search 9、X 8、ArrowRight 6、Check 6、Plus 5、ChevronDown 4、CircleCheck 4、Copy 4、Pencil 4、Trash2 4；其余见报告表 |
| L6 | 许可缺口：`packages/icons/LICENSE` 仅为 VisibleUI MIT 全文，未列出 Lucide ISC 与 Feather-derived MIT 声明；README 也未提 Lucide | `packages/icons/LICENSE`; `grep -i lucide packages/icons/LICENSE packages/icons/README.md`（无匹配） | 事实（文件内容） | 高 | 对外发布前必须处理：换自有图形（消除依赖）或补齐第三方声明（当前路线推荐前者） |
| L7 | 文档口径：`docs/architecture.md:10` 明写 “Lucide 封装 + VisibleUI 标记”；`README.md:24` 写 “24px-grid line icons + VisibleMark”；`style-prompt` 要求图标取自 `@visible-ui/icons` | `docs/architecture.md`, `README.md`, `apps/docs/src/content/start/style-prompt.ts` | 事实（文本） | 高 | 设计切换后这些口径需同步 |
| L8 | 现有包只有单一入口，浏览器/非 React 消费者无法直接取单个 SVG；组件测试仅 5 条（导出存在、默认属性、size、aria-label、VisibleMark） | `packages/icons/package.json` exports；`packages/icons/test` | 事实（源码/测试） | 高 | 新设计应补 raw SVG/manifest/视觉/几何/打包门禁 |

## 3. 未决 / 证据缺口

- 各库官方未给出统一“已有多少”计数口径（Phosphor README 1,248 vs 站点 9,072 资产；Tabler 含 outline/filled 分计）——只作规模参考，不用于比较优劣。
- Material Design 经典 24dp grid / 20dp live area / 2dp padding 的 M2 官方页在本次抓取中返回空正文（SPA/网络），本报告只把该几何口径当行业惯例背景，不将其作为严格引用；核心规范引用改用 Lucide/Octicons/Carbon/Material Symbols README 等可抓取原文。
- 尚未做目标用户/设计团队访谈与内部图标需求投票；覆盖面建议基于本仓库使用统计 + 常见业务任务，后续需真实需求确认。
- 尚未绘制/视觉测试新图标锚点；描边粗细、大小写端帽的具体观感需 Phase 0 原型验证。
