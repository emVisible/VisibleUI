# VisibleUI 证据账本（EVIDENCE）

检索日期：2026-12-22  
规则：`事实/数据` 必须有来源；`推断` 在报告中明说；社区/厂商自述只作信号；本地源码均为一手证据。

参考仓快照：
- Ametrine `06abd8d`（2026-12-22）
- Stoa `01f4146`（2026-12-21）
- Axis `b5f2f13`（2026-12-16）

> 需求修订（2026-12-22）：主人明确**不要三种主题预设，统一成一种主题风格**（Ametrine/Axis/Stoa 均有 Light & Dark 模式）。
> 本账本中的主题/token 证据仍作素材；REPORT 已收敛为单一统一主题 `Visible`（Light / Dark），
> 不再把三仓视觉差异保留为三套主题预设。

---

## A. 本地三个参考仓（一手源码/文档）

| # | 主张 | 来源 | 版本/日期 | 类型 | 信心 | 备注 |
|---|---|---|---|---|---|---|
| A1 | Ametrine Web 使用 React 19.2.6、Vite 8.0.12、Tailwind CSS 4.3、TypeScript 6.0；状态/查询用 Zustand、TanStack Query、React Router 7 | `~/Self/Ametrine/apps/frontend/package.json`；`README.md` | 06abd8d | 事实 | 高 | — |
| A2 | Ametrine 用语义令牌 + `.dark` 整体切换，组件层不散落 dark 变体；浅/深两套约 40 个颜色/阴影 token | `~/Self/Ametrine/apps/frontend/src/index.css:5-90` | 06abd8d | 事实 | 高 | 令牌命名 `--c-canvas/surface/border/ink/accent/success/warning/danger/focus` |
| A3 | Ametrine 颜色：浅色 accent `#5a4bd4`、canvas `#f6f7f9`、ink `#16181d`；深色 accent `#9c8ff5`、canvas `#0c0e12`、ink `#e8eaef` | `~/Self/Ametrine/apps/frontend/src/index.css:9-90` | 06abd8d | 事实 | 高 | 冷中性 + 紫强调 |
| A4 | Ametrine 圆角刻度 4/6/8/10/14px，字体优先 LXGW WenKai + PingFang/Noto 回退，等宽 JetBrains/SF Mono；有 `prefers-reduced-motion` 全局规则（且处理 infinite 动画） | `~/Self/Ametrine/apps/frontend/src/index.css:135-157,234-246` | 06abd8d | 事实 | 高 | 无自托管 .ttf |
| A5 | Ametrine 共享 UI 组件集中在 `ui.tsx`（1225 行，20 个导出组件：PageHeader/Breadcrumbs/Panel/Disclosure/Loading/EmptyState/ErrorState/StatusBadge/DataTable/TextInput/TextArea/Select/Picker/Tabs/InfoRow/SearchInput/Toggle/Modal/ConfirmProvider/Pagination） | `~/Self/Ametrine/apps/frontend/src/components/ui.tsx` | 06abd8d | 事实 | 高 | 组件带 role/aria、useDialogFocus/useRovingTabs 等钩子 |
| A6 | Ametrine 图标语言：24 网格、1.5 描边、currentColor、`aria-hidden`；Web 与移动端各自实现同源 SVG | `~/Self/Ametrine/apps/frontend/src/components/icons.tsx:1-15`；`apps/amy-mobile/src/components/icons.tsx:1-26` | 06abd8d | 事实 | 高 | 移动端使用 react-native-svg |
| A7 | Ametrine Amy Mobile 使用 Expo 58.1、React Native 0.88.2、Reanimated 4.7.1、react-native-svg、expo-symbols | `~/Self/Ametrine/apps/amy-mobile/package.json` | 06abd8d | 事实 | 高 | 已在新架构栈上 |
| A8 | Ametrine 移动端 `theme.ts` 手工复制 Web 调色板，已出现值漂移：深色 danger `#f97066` vs Web `#f5817a`；深色 success `#5cd68d` vs `#5fd398`；浅色 success `#157f3c` vs `#15803d`；line `#e2e5ec` vs `#e4e7ec` | `apps/amy-mobile/src/theme.ts:29-60` vs `apps/frontend/src/index.css:16-84` | 06abd8d | 事实 | 高 | **双源手工同步必然漂移的现成证据** |
| A9 | Stoa 前端使用 React 19.3.1、Vite 8.4、TypeScript 7.0；样式是单文件 `index.css`（5834 行），未用 Tailwind/CSS Modules | `~/Self/Stoa/frontend/package.json`；`frontend/src/index.css` | 01f4146 | 事实 | 高 | 17 个 tsx 组件 |
| A10 | Stoa 视觉决定（作者注释）：直角、无阴影、无圆角动画；暖黑 `#0e0e0d`/`#ebe8e2`；tier 用透明度不用颜色；`--row: 32px` 是按「49 行一屏半」量出来的；动效 `0.14s cubic-bezier(0.2,0.7,0.2,1)` | `~/Self/Stoa/frontend/src/index.css:1-48`；`docs/ui-design.md:1-140` | 01f4146 | 事实/观点 | 高 | 高密度本地工具的设计论证样本 |
| A11 | Stoa 有 `prefers-reduced-motion` 规则（5639 行起）；部分按钮有 `aria-label`（如 Orchestrations.tsx:779,819） | `frontend/src/index.css:5639`；`frontend/src/components/Orchestrations.tsx` | 01f4146 | 事实 | 高 | 无统一 headless 行为层，交互逻辑与样式/组件耦合 |
| A12 | Axis 使用 Astro 5.18 + LESS 4.6 + TypeScript；样式按 `tokens.less / themes/{light,dark}.less / base / prose / motion / docs-shell / pagefind / scroll*` 分层，共 12 文件 963 行 | `~/Self/Axis/apps/web/package.json`；`apps/web/src/styles/` | b5f2f13 | 事实 | 高 | 比 Stoa 单文件更清晰的 token 分层 |
| A13 | Axis 令牌：`--radius: 0`；三套字体 `Noto Serif SC` / `Source Sans 3` / `JetBrains Mono`；间距 0.25–6rem；header 3.5rem；`content-max: 42rem`、`page-max: 72rem`；动效 `cubic-bezier(0.16,1,0.3,1)` 0.2/0.4s | `apps/web/src/styles/tokens.less:1-27` | b5f2f13 | 事实 | 高 | 编辑式/文档阅读倾向 |
| A14 | Axis 浅色：bg `#f7f6f4`、surface `#efeeeb`、text `#1a1917`、accent `#696179`、focus `#6e6680`（注释实测 5.02:1）；深色：bg `#0f0f0f`、surface `#1a1a1a`、text `#f5f3ef`、accent `#9b93b0`、focus `#8b86a8`（实测 5.54:1） | `apps/web/src/styles/themes/light.less`、`dark.less` | b5f2f13 | 事实/数据 | 高 | 焦点环按 WCAG 1.4.11 ≥3:1 记了实测值 |
| A15 | Axis 重构审计记录的现有问题：7 个断点、79 个 `!important`、0 个 `:focus-visible`；`--color-text-faint` 双主题 3.41/3.40:1 低于 AA；`muted`/`faint` 肉眼几乎无差别（rgb 差 0,1,3）；死 token/未加载字体名/双 h1/无 skip-link | `~/Self/Axis/docs/refactor-blueprint-2026-10.md:36,237,247,255,384` | b5f2f13 | 事实/审计 | 高 | 说明「手写 CSS 无门禁」的代价 |
| A16 | Axis 同一审计的修复实测：faint 提到 5.97（暗）/4.97（亮），新增 `--color-focus`，全站 `:focus-visible` 2px；后续对比度门禁查出「accent-muted 合成底上 faint 4.27:1」并修正为 5.32/5.62；CosmosBackground 在 reduced-motion 下只渲染一帧，`visibilitychange` 暂停 | `~/Self/Axis/docs/refactor-blueprint-2026-10.md:527,798-799,1045-1054,1309,1347-1365` | b5f2f13 | 事实/实测 | 高 | 对比度门禁必须做**背景 alpha 合成后**再测；动效要用真实 dt（120Hz 屏） |
| A17 | Axis 审计称「需要守住的三点」：零强制 frontmatter + H1 即标题；同目录 TS 配置；LESS 的 `tokens/ + themes/` 分层（Fumadocs/Starlight 是 Tailwind/CVA 体系，没有等价物） | `docs/refactor-blueprint-2026-10.md:306` | b5f2f13 | 观点/分析 | 中 | 说明保留各仓视觉身份有价值，不宜强行统一成一种「味道」 |
| A18 | 三个参考仓的许可证状态：Ametrine 根有 Apache License 2.0；Stoa、Axis 根目录未见 LICENSE 文件（`ls LICENSE*` 无结果） | 本地 `ls ~/Self/{Ametrine,Stoa,Axis}/LICENSE*` | 2026-12-22 | 事实 | 高 | 开源 VisibleUI 前需本人决定许可，不能未经授权复制 Stoa/Axis 资产/代码到公开包 |

---

## B. 标准、可访问性与色彩

| # | 主张 | 来源 | 日期/版本 | 类型 | 信心 | 备注 |
|---|---|---|---|---|---|---|
| B1 | WCAG 2.2 是当前 W3C Recommendation（检索页显示 2024-12-12 版）；SC 1.4.3 正文 ≥4.5:1、大字 ≥3:1；1.4.11 非文本对比 ≥3:1 | https://www.w3.org/TR/WCAG22/ ；https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum ；https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast | WCAG 2.2 | 标准 | 高 | 合规/法务按 WCAG 2 比例 |
| B2 | WCAG 2.2 新增 2.5.8 Target Size (Minimum) AA：指针目标至少 24×24 CSS px（有间距/等效/行内等例外）；2.4.11 Focus Not Obscured (Minimum) AA；2.4.13 Focus Appearance AAA：焦点区域至少 2px 周长、状态变化对比 ≥3:1 | https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/ ；https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html ；https://www.w3.org/WAI/WCAG22/Understanding/focus-appearance.html | WCAG 2.2 | 标准 | 高 | 组件库默认应把 24px 当「地板」、焦点环当 token |
| B3 | WAI-ARIA Authoring Practices Guide 提供每个 widget 的 role/state/property 与键盘交互模式，是自造交互组件的对照清单 | https://www.w3.org/WAI/ARIA/apg/ | 持续更新 | 标准/指南 | 高 | 用 Base UI/React Aria 也不免除产品侧命名/标签/测试责任 |
| B4 | `prefers-reduced-motion` 检测系统减弱动态偏好；MDN 明确「不是全部删掉动画」——交互触发/传达信息的动画应被替换或关闭，且不要用 `* { animation: none }` 一刀切 | https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion | MDN | 标准解释 | 高 | WCAG 2.2.2 (A) 与 2.3.3 (AAA) 分别约束自动运动与交互运动 |
| B5 | Apple Reduced Motion 评估：移除装饰性运动；保留语义的过渡改为 dissolve/highlight/color shift；不要让人等动画结束才能操作；对缩放/旋转/视差等敏感触发要禁用或替代 | https://developer.apple.com/help/app-store-connect/manage-app-accessibility/reduced-motion-evaluation-criteria/ ；https://developer.apple.com/design/human-interface-guidelines/motion | 2026 检索 | 平台指南 | 高 | Apple 与 WCAG 方向一致 |
| B6 | OKLCH/Oklab 由 Björn Ottosson 2020-12-23 提出，目标是感知均匀的 L/C/H、D65、易计算；对 CIELAB/HSV 的 hue/lightness 缺陷做了改进 | https://bottosson.github.io/posts/oklab/ | 2020-12-23 | 原始方法 | 高 | CSS Color 4 已支持 oklch；适合生成 12 步色阶，但最终仍需对比度门禁 |
| B7 | APCA 是 Andrew Somers 的公共 beta 方法，不是 WCAG 2/2.2 规范；WCAG 3 当前草案未采用确定的对比算法，APCA 仅可作第二意见（可按 size/weight 调 Lc） | https://git.apcacontrast.com/documentation/minimum_compliance.html ；https://adrianroselli.com/2026/04/wcag3-contrast-as-of-april-2026.html ；https://colourwise.app/accessibility/apca-and-wcag-3-draft | 2026 检索 | 标准状态/评论 | 高 | 不要写「APCA 合规」；用 WCAG 2.2 做门禁 + APCA/Lc 辅助检查深色 |
| B8 | Radix Colors 每色 12 步，每步对应明确 UI 用例：1-2 app/弱背景、3-5 组件默认/hover/selected 背景、6-8 边框与焦点环、9-10 实色背景、11-12 低/高对比文本；同时提供浅/深/alpha 变体 | https://www.radix-ui.com/colors/docs/palette-composition/understanding-the-scale ；https://www.radix-ui.com/colors | 2026 检索 | 行业方案 | 高 | 可直接作为「语义色阶」设计参照（不是照抄色值） |
| B9 | Material 3 用 5 个 key color 各自派生 13 个 tone 的 tonal palette，再映射 primary/secondary/tertiary/on-*/surface container 等角色；强调用「角色」而不是直接用色阶 | https://developer.android.com/develop/ui/compose/designsystems/material3 ；https://m3.material.io/blog/building-with-m3-expressive | 2025-05-13 起 | 行业方案 | 高 | 语义角色的成熟范式 |
| B10 | Material 3 Expressive（2025-05-13）加入弹簧物理动效系统（spatial/effects 两类 spring token、expressive/standard 两套 motion scheme）、强调字体样式与 35 个形状；说明动效已从「缓动+时长」转向可中断的弹簧参数 | https://m3.material.io/blog/building-with-m3-expressive ；https://m3.material.io/styles/motion/overview/how-it-works | 2025-05-13/20 | 行业方案 | 高 | 厂商自述；作为方向信号，不要求 VisibleUI 立刻复刻 Expressive 的张扬 |
| B11 | DTCG Design Tokens Format Module 2025.10 为 Final Community Group Report（2025-10-28，非 W3C Recommendation），支持主题/多品牌 Resolver、Display P3/Oklch/CSS Color 4、别名/组合引用、跨平台导出 | https://designtokens.org/TR/2025.10/format ；https://www.w3.org/community/design-tokens/2025/10/28/design-tokens-specification-reaches-first-stable-version | 2025-10-28 | 标准（CG Report） | 高 | 适合当交换/源格式；注意 Resolver 工具支持度需实测 |
| B12 | Style Dictionary 是 Amazon 维护的 token 构建系统：一套 JSON token 解析别名后输出 CSS/iOS/Android/JS/HTML/sketch 等；支持 DTCG 格式（v4） | https://styledictionary.com/getting-started/installation ；https://github.com/amzn/style-dictionary | 2026 检索 | 工具 | 高 | 推荐管线：DTCG → CSS vars + TS + RN theme |

---

## C. 排版与阅读

| # | 主张 | 来源 | 日期/版本 | 类型 | 信心 | 备注 |
|---|---|---|---|---|---|---|
| C1 | Bringhurst：单栏 45–75 字符较舒适，66 字符（含空格）被普遍认为理想；多栏 40–50 | Robert Bringhurst, *The Elements of Typographic Style*（1992）；https://webtypography.net/2.1.2 | 1992/3rd ed | 经典专著 | 高 | 文档正文/契约栏宽的直接依据 |
| C2 | Butterick：平均行宽 45–90 字符（含空格）；正文/说明用 2–3 个小写字母表宽度衡量；响应式下仍保持此区间 | https://practicaltypography.com/line-length.html ；https://practicaltypography.com/summary-of-key-rules.html | 检索 2026 | 经典实务 | 高 | 与 C1 一致：中文正文可按约 30–45 汉字/行折算并实测 |
| C3 | Dyson & Haselgrove (2001) 屏幕阅读实验：55 字符/行在理解测验上显著优于 100 字符/行；25 字符更慢 | https://www.sciencedirect.com/science/article/pii/S1071581901904586 | 2001 | 实证研究 | 高 | 样本/任务为英文屏幕阅读；用于支持「中等行宽」而非精确像素 |
| C4 | W3C clreq：中文排版汉字与标点原则为 1:1 方形；地区差异（大陆/台港标点位置不同）大于繁简差异；行首行尾禁则（点号/闭引号不出现在行首，开引号/开括号不出现行尾）；标点处理先挤进后推出；省略号/破折号不可拆行；横排西文单词不可断行 | https://www.w3.org/TR/clreq/ | 2026-11-04 草案 | 标准/需求文档 | 高 | 中文排版不能套英文 word-break 默认；CSS `line-break: strict`/`text-spacing` 支持度需实测 |
| C5 | Apple HIG 字体：平台默认/最小字号（iOS 17/11pt、macOS 13/10pt、tvOS 29/23pt、visionOS 17/12pt、watchOS 16/12pt）；避免 Light/Thin；用文本样式支持 Dynamic Type，建议支持 ≥200% 放大；少用字体族 | https://developer.apple.com/design/human-interface-guidelines/typography | 2026 检索 | 平台指南 | 高 | 跨端字号不得小于平台底线；大字下布局需重排 |
| C6 | Material 3 字体角色：Display/Headline/Title/Body/Label 各 Large/Medium/Small；5 类角色覆盖展示到标签 | https://developer.android.com/develop/ui/compose/designsystems/material3 | 2025/2026 | 行业方案 | 高 | 与「语义字阶」而不是「h1-h6 标签」一致 |
| C7 | 等宽数字用 `font-variant-numeric: tabular-nums`（OpenType tnum），可避免计数/计时跳动；`text-wrap: balance` 适合标题/短块（Chromium ≤6 行、Firefox ≤10 行），`pretty` 适合正文防孤行 | https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-variant-numeric ；https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-wrap | 2026 检索 | 平台特性 | 高 | 现三仓都有 tabular-nums 做法，应升为 token/class |
| C8 | Web 字体加载：`font-display: swap` 短 block + 无限 swap；`optional` 无 swap；中文字体文件大（Noto Sans SC 变量字体 TTF 约 17.3MB），不能默认全量首屏加载 | https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/@font-face/font-display ；https://fontsource.org/fonts/noto-sans-sc/about | 2026 检索 | 事实/工具数据 | 高 | CJK 必须系统字体优先/子集化/按需加载 |
| C9 | 字体许可：Noto 全系 OFL；LXGW WenKai OFL 1.1（有保留名/不得单独售卖字体文件等条件）；JetBrains Mono OFL 1.1；三者可商用嵌入 | https://fonts.google.com/noto/use ；https://github.com/lxgw/LxgwWenKai ；https://www.jetbrains.com/lp/mono | 2026 检索 | 许可事实 | 高 | 再分发附 OFL.txt；注意 LXGW 保留名称 |
| C10 | 图标许可：Lucide 主许可 ISC（源自 Feather 的部分为 MIT），可商用需保留版权/许可声明；SF Symbols 为 Apple 专有条款，禁止用于图标/logo 或商标、不得改 Apple 产品符号；跨平台开源库不宜把 SF Symbols 当基础集 | https://lucide.dev/license ；https://developer.apple.com/design/human-interface-guidelines/sf-symbols | 2026 检索 | 许可事实 | 高 | 基础图标建议 Lucide；Apple 端可经 `expo-symbols` 做可选原生增强 |

---

## D. 交互、认知与动效

| # | 主张 | 来源 | 日期/版本 | 类型 | 信心 | 备注 |
|---|---|---|---|---|---|---|
| D1 | Fitts (1954)：指向目标的时间由距离与目标宽度决定（ID = log2(2A/W)）；MacKenzie 将其系统化为 HCI 设计/评估工具 | https://www.yorku.ca/mack/HCI.html （Fitts' Law as a Research and Design Tool in HCI, 1992） | 1954 / 1992 | 实证/综述 | 高 | 决定最小点击区、按钮间距、移动端安全区 |
| D2 | Hick-Hyman 定律：选择反应时随选项数增加而增加（约 log2(N+1)）；Proctor & Schneider 2018 综述 | https://web.ics.purdue.edu/~dws/pubs/ProctorSchneider_2018_QJEP.pdf | 1952/1953；综述 2018 | 实证/综述 | 高 | 支持渐进披露、搜索优先、限制首屏选择 |
| D3 | Cowan (2001)：短时记忆/注意焦点容量约 4 chunks（不是 7±2）；Miller 1956 的 7 是粗略估计 | https://www.cambridge.org/core/journals/behavioral-and-brain-sciences/article/magical-number-4-in-shortterm-memory-a-reconsideration-of-mental-storage-capacity/44023F1147D4A1D44BDC0AD226838496 ；https://www.nngroup.com/articles/working-memory-external-memory | 2001 / 2018 | 综述/实证 | 高 | 表单分组、状态可见、历史/草稿外部记忆、少靠记忆 |
| D4 | Nielsen 10 条可用性启发式（1994，2024 审阅）：系统状态可见、匹配真实世界、用户控制与自由、一致性与标准、防错、识别优于回忆、灵活高效、美学与极简、帮助识别诊断恢复错误、帮助文档 | https://www.nngroup.com/articles/ten-usability-heuristics/ | 1994 / 2024-01-30 | 经典启发式 | 高 | 不是定律而是经验法则；可作组件状态清单 |
| D5 | Norman：发现性来自 affordances、signifiers、constraints、mappings、feedback 与概念模型；反馈要即时且信息充分，过多反馈同样有害 | https://jnd.org/books/the-design-of-everyday-things-revised-and-expanded-edition/ ；Norman 2013 书内 pp.10-25 | 2013 | 经典理论/专著 | 高 | 组件 API 命名、状态文案、反馈层级 |
| D6 | Gestalt：接近性（距离近被归组）与相似性（颜色/形状相似被归组）在视觉感知中稳定成立；Wertheimer 1923 原始论文；NN/g 将其直接映射到界面间距/颜色分组 | https://g-e-s-t-a-l-t.org/media/pdf/Laws-of-Organization-in-Perceptual-Forms.pdf ；https://www.nngroup.com/articles/gestalt-proximity/ ；https://www.nngroup.com/articles/gestalt-similarity/ | 1923 / 2020 | 经典实验/应用 | 高 | 支持用 4/8px 间距刻度与语义状态色，避免「同色不同义」 |
| D7 | 审美-可用性效应：Kurosu & Kashimura 1995 发现 ATM 版式美感与感知可用性相关 r≈0.59；Tractinsky 1997 起多次复现；但后续研究显示美感可能掩盖真实问题、对绩效影响可为负，且「可用→美」也可能反向 | https://dl.acm.org/doi/10.1145/223355.223680 ；https://www.nngroup.com/articles/aesthetic-usability-effect/ ；https://www.sciencedirect.com/science/article/pii/S0747563212000908 | 1995/2012/2024 | 实证/综述 | 中-高 | **漂亮不能替代真实验证**；美学是可用性的组成部分，但也会造成误判 |
| D8 | NN/g：多数 UX 动画时长 100–500ms；简单反馈（checkbox/toggle）约 100ms；越常遇到的动画应越短越弱；动画过多会变成阻碍 | https://www.nngroup.com/articles/animation-duration ；https://www.nngroup.com/articles/animation-usability | 2020 / 2014 | 行业研究/指南 | 高 | 频率决定动不动、多长 |
| D9 | Emil Kowalski（Linear 设计工程师）：进/出场用 ease-out，屏幕内移动/形变用 ease-in-out，hover 用 ease，持续运动用 linear；默认 ease-out；按钮反馈 100–160ms、tooltip/small popover 125–200ms、dropdown/select 150–250ms、modal 200–300ms、drawer/sheet 250–500ms；自定义曲线常比 CSS 内置曲线更好；不要用 ease-in | https://emilkowal.ski/ui/7-practical-animation-tips ；https://emilkowal.ski/ui/good-vs-great-animations | 2025–2026 | 实务经验 | 中-高 | 一手实践者经验，不是受控实验；与 NN/g/Material 互相印证 |
| D10 | Apple HIG Motion：应用内通常避免为高频交互加动效；让用户可取消运动；不要让人等动画结束才能操作。WWDC18《Designing Fluid Interfaces》：响应输入、可中断/重定向、空间一致、软边界；弹簧用 damping + response 描述；WWDC23：spring 保持初速度连续 | https://developer.apple.com/design/human-interface-guidelines/motion ；https://developer.apple.com/videos/play/wwdc2018/803 ；https://developer.apple.com/videos/play/wwdc2023/10158 | 2018/2023/2026 | 平台指南/演讲 | 高 | 手势/抽屉/拖拽等连续交互优先弹簧，状态切换可用短缓动 |
| D11 | Material 3 弹簧系统：spatial spring 用于位置/旋转/尺寸/形状（可有轻微 overshoot），effects spring 用于颜色/透明度（无 overshoot），各分 fast/default/slow；大多数动效用 default，小元素 fast、大表面 slow | https://m3.material.io/styles/motion/overview/how-it-works | 2025-05 | 行业方案 | 高 | 抽象成 VisibleUI 的 motion token 两类 |
| D12 | WCAG 2.3.3（交互触发非必要运动）AAA：除非必要，交互触发的运动应为可禁用；2.2.2（A）要求自动移动/闪烁/滚动 >5s 时提供暂停/停止/隐藏 | https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html ；https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html | WCAG 2.2 | 标准 | 高 | 组件库默认通过 `prefers-reduced-motion` 满足；无限跑马灯/自动轮播需控制 |
| D13 | Material 3 Expressive 的视觉策略：用排版强调、容器/分组、对比和色彩层级引导注意，并提醒「没有对比元素会糊在一起」 | https://m3.material.io/blog/building-with-m3-expressive | 2025-05-13 | 行业方案 | 高 | 对「美观但信息层级乱」的反面约束 |
| D14 | React Native Reanimated 4 仅支持新架构（Fabric）；worklets 在 UI 线程跑；4.0 提供 CSS transitions/animations API；复杂手势/滚动仍推荐 shared value/worklet | https://docs.swmansion.com/react-native-reanimated/docs/fundamentals/getting-started ；https://docs.swmansion.com/react-native-reanimated/docs/guides/worklets | v4.x | 官方文档 | 高 | VisibleUI Native 需锁定 RN 新架构与 Reanimated 4 |

---

## E. 历史与经典

| # | 主张 | 来源 | 日期/版本 | 类型 | 信心 | 备注 |
|---|---|---|---|---|---|---|
| E1 | Dieter Rams 的十原则（博朗/维索）：好设计是创新的、有用的、美的、可理解的、克制的、诚实的、耐久的、细致到最后一处、环保的、尽可能少的（Less, but better）；Rams 自称这些不是不可争议的教条 | https://www.vitsoe.com/about/good-design ；https://rams-foundation.org/foundation/design-comprehension/theses | 1970s/2002 | 经典设计原则 | 高 | 价值对齐：克制、诚实、细节；但属规范主张而非实证结论 |
| E2 | Swiss/International Typographic Style 以数学网格、非对称平衡、无衬线、客观清晰为特征；Müller-Brockmann《Grid Systems in Graphic Design》系统化模块网格 | https://www.interaction-design.org/literature/article/how-to-use-grid-systems ；Müller-Brockmann, *Grid Systems in Graphic Design* (1981) | 1950s–1981 | 设计史/经典 | 高 | 网格/模数作为秩序来源；网格不是装饰 |
| E3 | Massimo Vignelli《The Vignelli Canon》（2010）：网格是组织内容、提供一致性的基本结构；「设计不是装饰，是信息的组织」 | https://www.rit.edu/vignellicenter/ ；RIT Vignelli Canon PDF（rit.edu 托管） | 2010 | 经典实务 | 高 | 对文档站与组件页栅格的直接参考 |
| E4 | 北宋《营造法式》（1103 刊行）以「材」为祖，材有八等；材高 15 份、宽 10 份，「分°」为最小模数，大木作构件尺寸皆以材分表达；《营造法式》的材分主要控制构件截面等微观尺度，并不等于控制建筑整体比例的现代模数制；清《工程做法则例》改用斗口模数 | 故宫博物院 https://www.dpm.org.cn/ancient/mingqing/149329.html ；《故宫博物院院刊》/建筑史学刊 PDF（2018/2025） | 1103/2018/2025 | 史料/研究 | 高 | 可迁移的隐喻：**基准单位 + 等级 + 组合规则**；不可浪漫化说「中国古代已有现代设计系统」 |
| E5 | Christopher Alexander 等《A Pattern Language》（1977）包含 253 个模式，每个模式是「问题-语境-核心解法」，可反复使用而不需每次从零发明；软件界 1980 起借用，1994 GoF 普及 | https://global.oup.com/academic/product/a-pattern-language-9780195019193 ；https://dl.acm.org/doi/fullHtml/10.1145/3698322.3698326 | 1977 / 2024 综述 | 经典理论 | 高 | VisibleUI 的组件文档应写成 pattern（何时用/不用），不止 API 表 |
| E6 | Brad Frost Atomic Design：把界面拆成 atoms → molecules → organisms → templates → pages；设计系统 = tokens + icons + UI components + reference website，tokens 单独一层便于主题/多品牌/独立版本化 | https://atomicdesign.bradfrost.com/ ；https://bradfrost.com/blog/post/the-design-system-ecosystem | 2013/2023 | 方法/行业实践 | 高 | 分层参考；注意原子分层是思维模型，不是强制的包结构 |
| E7 | Alla Kholmatova《Design Systems》：设计系统 ≠ 组件库；包含 functional patterns（组件）与 perceptual patterns（色彩/字体/动效/质感）以及共享实践；原则应 actionable 且可检验；命名塑造思维 | https://www.smashingmagazine.com/design-systems-book ；https://andrewclark.co.uk/product-book-summaries/design-systems | 2017 | 专著 | 高 | 支持「设计语言/原则文档」先于组件实现 |
| E8 | Nathan Curtis & Brad Frost：团队模型/设计系统是多子系统（组件、tokens、排版、色彩、布局、图标）；「systems of systems」；后续观点：过度聚焦 tokens 不够，决策需可生成、翻译为多端结构化数据 | https://bradfrost.com/blog/post/design-systems-are-for-user-interfaces ；https://medium.com/eightshapes-llc/team-models-for-scaling-a-design-system-2cf9d03be6a0 | 2017/2021 | 行业观点 | 中-高 | 引用二手转述；核心观点与三仓现状一致 |

---

## F. 横向组件库与跨端生态

| # | 主张 | 来源 | 日期/版本 | 类型 | 信心 | 备注 |
|---|---|---|---|---|---|---|
| F1 | Apple HIG 覆盖跨平台（iOS/iPadOS/macOS/tvOS/visionOS/watchOS）的 accessibility/typography/motion/color 等指南，强调平台差异与系统字体/Dynamic Type/Reduce Motion | https://developer.apple.com/design/human-interface-guidelines/ | 2026 检索 | 官方指南 | 高 | 跨端不是同一套像素；需遵守各端最小字号/触控/系统设置 |
| F2 | Material Design 3（含 2025 Expressive）以 color roles、type scale、motion springs、shape library 组成完整系统；Android Compose 可主题化 | https://m3.material.io/ ；https://developer.android.com/develop/ui/compose/designsystems/material3 | 2024-2026 | 官方系统 | 高 | 系统化表达力的前沿，但更偏 Android 生态 |
| F3 | Fluent 2 design tokens：global → alias → semantic 层级；支持 light/dark/high-contrast/brand themes；跨 web/Windows/iOS/Android/macOS | https://fluent2.microsoft.design/design-tokens ；https://learn.microsoft.com/en-us/fluent-ui/web-components/design-system/design-tokens | 2026 检索 | 官方系统 | 高 | 平台级跨端 token 参考 |
| F4 | Carbon：token 以「role + value」管理，支持 white/gray/10/90/100 等主题与 inline theming；2x grid、color、motion、typography、icons 为 foundations | https://www.carbondesignsystem.com/getting-started/developing/overview ；https://carbondesignsystem.com/guidelines/themes | 2026 检索 | 官方系统 | 高 | 企业级主题化的成熟范式 |
| F5 | Adobe Spectrum：token 分 color/typography/layout/spacing 等，提供 Spectrum Design Data（tokens/component schemas/guidelines）给工具与 AI 消费；文档明确 token 规范序列化 | https://spectrum.adobe.com/page/design-tokens ；https://opensource.adobe.com/spectrum-design-data/spec/token-format | 2026 检索 | 官方系统 | 高 | 设计数据（structured data）是长期维护的方向 |
| F6 | Shopify Polaris 以 React 组件提供可访问标记，强调跨应用复用修复无障碍问题，同时提醒集成后仍需测真实用户流程 | https://polaris.shopify.com/getting-started ；https://polaris.shopify.com/foundations/accessibility | 2026 检索 | 官方系统 | 高 | 「组件可达 ≠ 产品可达」 |
| F7 | GitHub Primer 以 Product UI/Brand UI/Octicons 分层，并为每个组件单独维护 accessibility 页面 | https://primer.style/ ；https://primer.style/accessibility/patterns/primer-components | 2026 检索 | 官方系统 | 高 | 分层 + 每组件无障碍页范例 |
| F8 | GOV.UK Design System / USWDS 强调 components + patterns + styles，pattern 是「用户任务级」解法；GOV.UK 贡献标准含 Useful/Unique/Usable/Consistent/Versatile，并要求用户研究含残障用户 | https://design-system.service.gov.uk/components ；https://design-system.service.gov.uk/patterns ；https://design-system.service.gov.uk/community/contribution-criteria | 2026 检索 | 官方系统 | 高 | 组件库文档应分 components vs patterns |
| F9 | Radix Primitives：unstyled、accessible 的 React 原语，处理 role/state/focus/keyboard，样式完全交给使用方；覆盖 Accordion/Dialog/Select/… | https://www.radix-ui.com/primitives/docs/components ；https://www.radix-ui.com/primitives/docs/overview/accessibility | 2026 检索 | 官方文档 | 高 | 适合 VisibleUI 自有皮肤；需评估长期演进 |
| F10 | Base UI：unstyled accessible React 组件库，强调 accessibility 优先；2026-07 起成为 shadcn/ui 新项目默认 primitive（Radix 仍支持） | https://base-ui.com/react/overview/about ；https://ui.shadcn.com/docs/changelog/2026-07-base-ui-default | 2026-07 | 官方文档/变更日志 | 高 | 新项目推荐选型；需锁版本并做行为回归 |
| F11 | React Aria：Adobe 的 hooks/components 实现 ARIA/WAI-ARIA 行为、焦点管理、跨设备/浏览器/屏幕阅读器测试；可完全自定义样式 | https://react-aria.adobe.com/hooks ；https://react-aria.adobe.com/quality | 2026 检索 | 官方文档 | 高 | 无障碍要求最高的备选/基准；API 学习曲率更高 |
| F12 | Ark UI：基于 Zag.js 有限状态机的 headless 组件，45+ 组件，React/Solid/Vue/Svelte 共用行为；Zag.js 提供可预测的状态转换 | https://ark-ui.com/docs/overview/about ；https://zagjs.com/overview/introduction | 2026 检索 | 官方文档 | 高 | 若 VisibleUI 要做多 Web 框架，状态机是更稳的复用层 |
| F13 | shadcn/ui：「open code / copy-paste」把组件源码复制进项目，基于 Tailwind + primitives；优势是可控，代价是每个使用仓各自演化、升级与一致性需自行处理 | https://ui.shadcn.com/docs/components-json ；https://github.com/shadcn-ui/ui | 2026 检索 | 官方文档/仓库 | 高 | 对个人多仓：**不建议**复制式分发作为唯一模式（会重演 Ametrine 移动端漂移） |
| F14 | Tamagui：React Native + Web 统一 UI 框架，带编译器/主题；官方宣称编译器可加速 web 1-3x、native ~0.25x（厂商 benchmark） | https://tamagui.dev/docs/intro/introduction ；https://tamagui.dev/docs/intro/compiler ；https://tamagui.dev/docs/intro/benchmarks | 2026 检索 | 官方文档/厂商数据 | 中 | 统一运行时爽但被生态/编译器绑定；benchmark 需自行复测 |
| F15 | gluestack-ui：universal（web + RN）copy-paste 组件，30+ 组件，Tailwind/NativeWind 风格；v2/RNW 新实验线存在 | https://gluestack.io/ui/docs/home/overview/introduction ；https://gluestack.io/ui/docs/core-concepts/universal | 2026 检索 | 官方文档 | 中 | 生态活跃度/长期维护需实测；copy-paste 同样有漂移风险 |
| F16 | NativeWind v5 基于 Tailwind CSS v4 + react-native-css，官方文档仍标为 release candidate（v4 稳定版基于 Tailwind 3） | https://nativewind.dev/v5 ；https://nativewind.dev/v5/core-concepts/tailwindcss | 2026 检索 | 官方文档 | 高 | 现在把 VisibleUI 主架构押在 v5 上有版本风险 |
| F17 | Expo UI 让 RN 直接使用 SwiftUI / Jetpack Compose 原生原语：SDK 54 SwiftUI 先行，SDK 55 Compose beta，SDK 56（2026-05-26）stable；通用/Web 层仍在演进 | https://docs.expo.dev/versions/latest/sdk/ui ；https://expo.dev/blog/expo-ui-stable-sdk-56 | 2025-2026 | 官方文档/博客 | 高 | 追求原生手感时的备选；与自绘统一视觉有张力 |
| F18 | React Native 主题方案 @shopify/restyle 提供 type-enforced 的 theme + `createBox/createText/createRestyleComponent` + variants；适合「React Native 上自建 theme 的轻量基建」 | https://shopify.github.io/restyle | 2026 检索 | 官方文档 | 高 | 与「token-first + 独立 RN adapter」路线兼容，可评估是否采用 |
| F19 | 国内组件库谱系：Ant Design 5 采用 Seed Token → Map Token → Alias Token 三层派生并支持 CSS 变量；ArcoDesign 是字节设计系统（设计规范 + React/Vue 组件 + 站点/物料/主题平台）；Semi Design 强调 3000+ Design Token 与 DSM 双向同步；TDesign 以多技术栈共享 UI 开发内容/common 仓保持 React/Vue/小程序一致；NutUI 为京东移动端 Vue/Taro 组件库 | Ant: https://ant.design/docs/react/customize-theme/ ；Arco: https://arco.design/docs/spec/introduce ；Semi: https://semi.design/zh-CN ，https://semi.design/en-US/basic/tokens ；TDesign: https://tdesign.tencent.com/about/tech ；NutUI: https://github.com/jd-opensource/nutui | 2026 检索 | 官方文档/仓库 | 高 | 国内强项：token 平台化、企业组件广度、多框架一致性；弱项：对个人跨端/轻量与自定义视觉的适配成本高 |

---

## G. 工具链、文档、测试与治理

| # | 主张 | 来源 | 日期/版本 | 类型 | 信心 | 备注 |
|---|---|---|---|---|---|---|
| G1 | Storybook 提供组件隔离开发/文档；a11y addon 基于 axe-core 测试 WCAG 违规；官方提供视觉测试与 Chromatic 集成 | https://storybook.js.org/docs/writing-tests/accessibility-testing ；https://storybook.js.org/docs/writing-tests/visual-testing ；https://storybook.js.org/blog/how-to-document-your-design-system-best-practices-tools | 2026 检索 | 工具文档 | 高 | 内部工坊/测试可选；默认 UI 不一定要作为对外文档门面 |
| G2 | 设计系统文档页最佳实践（NN/g、Storybook、zeroheight 等）：一页含用途/何时用与不用/实时可交互示例/变体与所有状态/解剖/props（最好从类型生成）/无障碍与键盘/文案/Do & Don't/状态与 changelog；props 表手写容易过期 | https://www.nngroup.com/articles/design-systems-101 ；https://storybook.js.org/blog/how-to-document-your-design-system-best-practices-tools ；https://zeroheight.com/learn/how-to-document-a-design-system-component ；https://www.figma.com/blog/design-systems-103-documentation-that-drives-adoption | 2024-2026 | 指南/行业文章 | 高 | Storybook 博客/zeroheight 为行业二手，多源一致 |
| G3 | Playwright 支持无障碍扫描（@axe-core/playwright）与截图对比（`toHaveScreenshot`）；axe-core 是开源可自动化 a11y 引擎；Chromatic 可与 Storybook/Playwright 做云端视觉+a11y 回归 | https://playwright.dev/docs/accessibility-testing ；https://playwright.dev/docs/test-snapshots ；https://github.com/dequelabs/axe-core ；https://www.chromatic.com/docs/playwright ；https://www.chromatic.com/docs/accessibility | 2026 检索 | 工具文档 | 高 | 个人项目可用本地 Playwright 基线；Chromatic 可选云服务 |
| G4 | 自动化 a11y 只能覆盖一部分问题：设计系统团队需组合 code review、自动工具与人工 AT 测试（VA.gov 设计系统实践）；GOV.UK 也强调用了组件仍需为用户流程做研究/设计/开发/测试 | https://dev-design.va.gov/5703/accessibility/accessibility-testing-for-design-system-components ；https://design-system.service.gov.uk/accessibility | 2026 检索 | 官方实践 | 高 | 门禁要写「人工键盘/读屏验收清单」 |
| G5 | Astro Starlight 提供文档站导航/搜索（Pagefind）/i18n/SEO/暗色模式/MDX，框架无关可嵌 React/Vue 组件；Fumadocs 提供 Core + UI + MDX + 搜索 + 类型表/实时预览，支持 Next.js/React Router/Astro 等 | https://starlight.astro.build/ ；https://starlight.astro.build/guides/site-search ；https://www.fumadocs.dev/ ；https://www.fumadocs.dev/docs | 2026 检索 | 工具文档 | 高 | 若优先内容/搜索/SEO，Starlight/Fumadocs 更省；若要完全定制陈列室 UI，自建 Vite+React |
| G6 | Tailwind CSS v4 用 CSS-first `@theme` 定义设计令牌并把所有 theme 值暴露为原生 CSS 变量；shadcn/ui v4 已适配 Tailwind v4 | https://tailwindcss.com/docs/theme ；https://tailwindcss.com/blog/tailwindcss-v4 ；https://ui.shadcn.com/docs/components/tailwind-v4 | 2026 检索 | 官方文档 | 高 | Tailwind 可消费 VisibleUI token；但库本身可不强制消费者用 Tailwind |
| G7 | Changesets 用于 monorepo 变更声明、聚合版本与 changelog；Semver 2.0.0：0.y.z 为初始开发，1.0.0 定义公共 API；不兼容改 major，向后兼容新功能 minor，修复 patch | https://changesets.dev/guide/versioning-and-publishing ；https://changesets.dev/guide/why ；https://github.com/semver/semver/blob/master/semver.md | Semver 2.0.0 | 标准/工具 | 高 | VisibleUI 应按包固定同版本发布，0.x 先快速迭代 |
| G8 | 开源设计系统治理：Figma 总结 centralized / federated / hybrid 三种模型，基础令牌/共享组件由 core 审批，产品团队在护栏内贡献；GitLab Pajamas 分 Core/Extended 两层；GOV.UK 贡献标准 Useful/Unique/Usable/Consistent/Versatile；CMS/USWDS 要求不重复已有组件、解决广泛需求、符合无障碍与视觉规范 | https://www.figma.com/resource-library/design-system-governance/ ；https://design.gitlab.com/get-started/contributing ；https://design-system.service.gov.uk/community/contribution-criteria ；https://design.cms.gov/getting-started/contribution-guidance | 2026 检索 | 行业指南 | 高 | 个人维护也应有 core vs experimental 边界，避免每个仓自造组件 |
| G9 | Axis 的对比度门禁经验：解析两套主题 token、按 alpha 合成到所有实色背景后再要求 AA 4.5:1、accent 对实色背景同阈值，并限制门禁只收紧不放宽；该门禁确实抓出手写矩阵漏掉的 7 处与一个假三档灰问题 | `~/Self/Axis/docs/refactor-blueprint-2026-10.md:1309,1347-1365` | b5f2f13 | 本地实践 | 高 | 可直接借鉴为 VisibleUI `tokens/check-contrast` |
| G10 | Axis 的动效修复经验：CosmosBackground 用真实 `performance.now()` dt 并封顶 50ms（硬编码 0.016 会在 120Hz 屏双倍速）；`visibilitychange` 暂停；reduced-motion 只渲染一帧并随主题 MutationObserver 更新 | `~/Self/Axis/docs/refactor-blueprint-2026-10.md:798-799,1054` | b5f2f13 | 本地实测 | 高 | VisibleUI 动效文档/测试应要求真实 dt 与降级测试 |
| G11 | 原研/行业共同指向：高度定制的设计系统仍会持续演进；要把决策结构化（component schemas/tokens/guidelines）以便生成、翻译到多工具；过度追求图/代码双源同步而缺少治理会漂移 | https://opensource.adobe.com/spectrum-design-data/spec/component-format ；https://www.designsystemscollective.com/were-focused-too-much-on-design-tokens-nathan-curtis-on-design-systems-today-a329fdd79d4c ；EVIDENCE A8/A15 | 2026 | 观点/事实 | 中-高 | 对 VisibleUI：**单一源 + 生成**；不要手维护 Web/RN 两份色表 |

---

## H. 检索缺口与未证实项

- 未做用户测试：没有真实用户样本，不能对「VisibleUI 的表单/按钮是否更快更准」下实证结论；这是下一步验证计划要补的。
- 未做 Figma/设计工具双源验证：本文只讨论代码与文档；是否引入 Figma token 同步由主人决定。
- 未实际安装/评测 Tamagui、gluestack-ui、NativeWind v5、Expo UI 于本机项目；性能/兼容性为文档与二手信息，需原型验证。
- Stoa、Axis 根目录未找到 LICENSE 文件；Ametrine 为 Apache-2.0。开源相关法律结论需主人/律师确认。
- APCA/WCAG 3 状态具时效性（2026 检索）；WCAG 2.2 仍是现行 Recommendation，后续需复查。
- 部分搜索结果日期为 2026 年聚合/二手文章（如 `design system documentation best practices` 博客），只作为多源相互印证的行业实践，不作硬事实。
- 国内组件库仅抽样 Ant/Arco/Semi/TDesign/NutUI，不代表全部中国生态；Vant 等未列一手详情。
