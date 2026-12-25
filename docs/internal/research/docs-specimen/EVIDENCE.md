# 文档「样张」调研证据账本（EVIDENCE）

> 检索/实测日期：2026-12-25。类型：F=一手公开页面/DOM/截图，O=本仓库实测，L=本仓库本地一手文件，I=设计推断，U=未验证。
> 方法：公开站点用本机 Playwright（Chrome 159，1440×900，2026-12-25）读取 DOM 结构与几何位置并截图；本地文档站用 `vite preview`（提交 `79118b2` 构建）逐页实测。像素值均为单视口实测值，只代表该视口/主题，不外推到其它设备。

## 外部对象

| # | claim | 来源（URL/路径） | 日期/版本 | 类型 | 信心 | 备注 |
| --- | --- | --- | --- | --- | --- | --- |
| R1 | Reacticx 组件文档页为左右各 50% 两栏（1440×900 下各 720px）：左侧阅读文档，右侧 `data-docs-preview-shell` 预览区从视口顶部贯穿全高（720×900）且粘性定位；预览是一段设备录制的 `<video autoplay loop muted playsinline>`（实测 622×796，片源 1080×1080），提供 mp4(hvc1)/webm 两源 | https://www.reacticx.com/components/button | 2026-12-25 实测 | F | 高 | 组件页主视觉是视频，不是实时 DOM；首屏同时看到标题/安装与预览 |
| R2 | Reacticx 预览控制条含 `Preview controls`、`Replay preview`、`Expand preview`、`View on GitHub`、`View source` 等按钮 | https://www.reacticx.com/components/button（DOM aria-label） | 2026-12-25 | F | 高 | 「回放」只对录制循环有意义；「展开/源码」可迁移 |
| R3 | Reacticx 首页自述：「156 React Native components built on Reanimated, Skia and Gesture Handler, shaped by motion that runs on the UI thread」「Recorded on a device, not rebuilt for the web」 | https://www.reacticx.com/ | 2026-12-25 | F | 高 | 同时证明其预览为何用设备视频；与 VisibleUI 的 Web 实时 DOM 不同源 |
| R4 | Reacticx 组件索引页以「The components, in one place.」为主标题，132 个组件，带搜索与 Default/Newest 过滤；组件以三列预览卡片呈现（截图可见多张渐变/动效卡片；滚动后首个卡片媒体实测 345×286） | https://www.reacticx.com/components-preview | 2026-12-25 实测 + 截图 | F | 中高 | 首屏标题下约 400px 出现首行卡片；卡片为懒加载媒体，未逐个验证是否全部有视频 |
| R5 | shadcn/ui Button 文档在标题/一句说明后直接给出大预览卡（实测 638×288，顶部 y=267，1440×900 首屏）；组件居中展示，下方为虚化源码与 `View Code`；其后才是 Installation 等章节 | https://ui.shadcn.com/docs/components/button | 2026-12-25 实测 + 截图 | F | 高 | 标题 y=112；预览在首屏且约占内容列全部宽度 |
| R6 | Base UI Accordion 在标题/一句说明后直接给出 hero 演示（实测 `.demo` 768×336，顶部 y=214）；演示带 CSS Modules/StackBlitz 切换、源码预览与 `Show code`，随后才是 Anatomy / Examples / API reference | https://base-ui.com/react/components/accordion | 2026-12-25 实测 + 截图；页面显示 npm 1.10.0 | F | 高 | 首屏预览 + 交互即文档 |
| R7 | Radix Primitives Accordion 在标题/一句说明后给出大面积 hero 演示面板：上方为真实可交互 Accordion（渐变底），下方为 `index.jsx` / `styles.css` 标签源码条与 `Expand code`；折叠状态代码不喧宾夺主 | https://www.radix-ui.com/primitives/docs/components/accordion | 2026-12-25 实测 + 截图 | F | 高 | 实测代码标签块在 y=680、高 190；视觉演示区在截图 y≈265–680（约 415px 高） |
| R8 | Mantine Button 在页头标签（Documentation / Props / Styles API）后的 `Usage` 节首屏给出演示：左侧实时组件预览，右侧控件面板（Variant / Color / Size / Radius 等）；桌面上预览与控件并排 | https://mantine.dev/core/button/ | 2026-12-25 实测 + 截图；页面显示 v9.9.2 | F | 高 | 演示区在首屏且面积大；控件紧邻预览 |
| R9 | GOV.UK Design System Button 把首个可运行示例放在「When to use this component」之前：示例以可调整高度的 iframe 呈现（实测 809×130，顶部 y=588），带「Open this example in a new tab」与 HTML / Nunjucks 标签 | https://design-system.service.gov.uk/components/button/ | 2026-12-25 实测；页内最近变更 GOV.UK Frontend v6.4.0（2026-07） | F | 高 | 结构上示例先于 prose；示例可视面积本身不大，不是「大 stage」参照 |
| R10 | Storybook `Canvas` doc block 包装 `Story` 并自动带 `Source`；`sourceState` 支持 `hidden` / `shown` / `none`，默认取 `parameters.docs.canvas.sourceState` 或 `hidden`；`layout` 支持 centered / padded / fullscreen；工具栏可交互 | https://storybook.js.org/docs/api/doc-blocks/doc-block-canvas | 2026-12-25；文档显示 v11.1 | F | 高 | 证明「预览为默认、源码默认折叠/按需」是成熟 docs 工具默认值 |

## 本地基线（VisibleUI）

| # | claim | 来源（URL/路径） | 日期/版本 | 类型 | 信心 | 备注 |
| --- | --- | --- | --- | --- | --- | --- |
| L1 | 组件文档当前共 31 个路由（30 个 `@visible-ui/react` 组件 + 独立的 Chart）；每页是手写页面 + 双语内容模块，固定顺序大致为：PageHeader → Live demo（Demo：controls / preview / code）→ 状态与规格、Props、无障碍、Do/Don't | `apps/docs/src/routes.ts`；`apps/docs/src/pages/components/*.tsx`；`apps/docs/src/content/components/*.ts` | 本地 `79118b2` | L | 高 | 组件页不是 story 驱动，也没有预览 iframe |
| L2 | 组件索引页 `/start/components` 为分组后的两列文字卡片（`docs-link-card`，仅标题、`ArrowRight` 与一行摘要），没有任何组件预览图或活体示例 | `apps/docs/src/pages/start/ComponentsIndexPage.tsx`；截图 `/start/components`（1440×900，2026-12-25） | 本地 `79118b2` | L/O | 高 | 首屏没有任何组件外观信息 |
| L3 | 组件页模板把「Live demo」当普通章节：`Section` 标题 h2 + 描述在其上，Demo 外壳内先 controls 再 preview 再 code；`.docs-demo` 为 1px 边框盒，`.docs-demo__preview` 背景 `bg-canvas` 与页面画布相同，无独立 stage/画板/样张标识 | `apps/docs/src/components/PageBlocks.tsx` L45–72；`apps/docs/src/docs.css` L573–632 | 本地 `79118b2` | L | 高 | 组件在视觉层级上与正文/控件/代码并列，不是主角 |
| O1 | 1440×900、Light 下实测全部 31 个组件页的首个 `.docs-demo__preview`：顶部 y=342–572（中位 450，均值 458）；高度 84–398（中位 212，均值 211）；12/31 高度 <150px；7 个为 84px（Button、IconButton、Toast、Drawer、Menu、Popover、Tooltip） | 本地 `vite preview` + Playwright 脚本，2026-12-25（`http://localhost:4173/components/*`） | 本地 `79118b2` | O | 高 | 29/31 的预览底边在首屏 900px 内，但中位只占 1440×900 视口面积约 15.7%（958×212）；84px 页约 6.2%——「在首屏」不等于「成主角」 |
| O2 | Badge 页首个预览 958×144 位于 y=448，标题在 y=199；同为组件页的索引标题在 y=92。带平台切换的 16 个页面顶部多出 `docs-platform-bar` 行，标题整体下移约 107px | `apps/docs/src/platform.ts`（16 个 slug）；`App.tsx` L620–640；实测 Badge 与索引页 | 本地 `79118b2` | O | 高 | 标题前被平台切换 + 页头 + 章节标题/描述占去约 450px |
| O3 | 叠层/反馈类组件的首个「预览」默认只显示闭合触发器或按钮：Dialog 117px、Drawer 84px、Menu 84px、Popover 84px、Tooltip 84px、Toast 84px；Select 163px 只显示闭合选择框；Combobox 294px 为输入框示例 | 各页 `.docs-demo__preview` 首项实测（Playwright，1440×900） | 本地 `79118b2` | O | 高 | 读者在页面上看不到 Dialog/Drawer/Menu 等打开后长什么样 |
| O4 | 31 个组件页总高度 1859–5155px（中位 2449px）；内容主体是规格表、Props、无障碍与 Do/Don't，视觉示例只有「Live demo」一节 | 同上实测；`apps/docs/src/pages/components/*.tsx` | 本地 `79118b2` | O | 高 | 页面并不是没有质量，而是视觉证据集中在次级位置 |
| L4 | llms 生成器显式跳过 `.docs-demo__preview`；例如 `public/llms/components/badge.md` 只有代码、规格/Props/无障碍文本，没有「样张展示哪些形态」的摘要 | `apps/docs/scripts/generate-llms.mjs`（SKIP_SELECTOR）；`apps/docs/public/llms/components/badge.md` | 本地 `79118b2` | L | 高 | 机器可读页面同样缺「组件长什么样」的结构化描述 |
| L5 | 文档门禁现状：84 个静态页（42 路由 × 2 语言）、84 篇 llms Markdown + 2 索引、254 条站内链接、251 条 E2E、193 次 axe（0 critical/serious）、60 张视觉基线；`generate-llms.mjs` 构建时运行 | `CHANGELOG.md` 对应条目；`pnpm --filter @visible-ui/docs docs:check` | 本地 `79118b2` | L | 高 | 样张改造必须同步测试/基线/llms，不能只改 CSS |
| L6 | 叠层组件当前用 Base UI Portal 直接挂到 body（`SelectPrimitive.Portal` / `DialogPrimitive.Portal` 等），没有向使用方暴露 portal 容器参数；`DialogContent` 内部写死 `DialogPrimitive.Portal` | `packages/react/src/components/Select.tsx` L135；`Dialog.tsx` L119–158；`Popover.tsx` L127–147 | 本地 `79118b2` | L | 高 | 若要在样张画板内展示真实打开的叠层，需要在库层加一个可选 portal 容器契约（或找到不改库的可靠办法） |
| L7 | v0.7 shaping 草案（2026-12-25）当前只覆盖发布/消费者/主题契约/P0 组件/DataTable 边界/跨端诚实化，没有文档呈现或组件可见性条目 | `docs/internal/shape-v0.7.md` | 本地 `79118b2` | L | 高 | 本轮调研后并入 §4.4 与 §6/§7 |

## 设计推断与未验证

| # | claim | 依据 | 类型 | 信心 | 备注 |
| --- | --- | --- | --- | --- | --- |
| I1 | Reacticx 的「预览始终在场 + 图册索引」机制值得借，但半屏视频分栏与手机壳/录屏不应照搬 | R1–R4 对照 O1–O3、L6：Reacticx 是 RN 设备录制；VisibleUI Web 是实时 DOM，主题/状态/键盘都真实可交互；半屏粘性会压缩刚调宽的文档列 | I | 高 | 方案 A（样张优先）而非方案 B（粘性分栏） |
| I2 | 「样张优先」应使用 VisibleUI 自己的印刷/校样语言（版号、角线、发丝画框、等宽图注、衬线标题），不是另造深色霓虹或玻璃舞台 | VisibleUI 已有编辑式排版、0 圆角、发丝线、表面三层与等宽微标签；R5–R8 均把预览放在页首且面积≥内容列宽度的大半 | I | 高 | 设计评审项；见 REPORT §6 |
| I3 | 叠层组件必须有打开态样张，否则「看见组件」对 8 个组件不成立 | O3；R10 的 Canvas/preview 默认先行原则 | I | 高 | 实现路线见 REPORT §6.5；未实测 portal 容器方案 |
| I4 | 活体图册索引（31 个惰性迷你样张）可行，但需验证索引路由 hydration/TBT 与重复可访问性 | L2、L6、L5；当前文档 31 页本就各自挂载全量组件代码，索引新增 31 个惰性实例属于新增成本，未验证 | I | 中高 | 在 Slice 1 pilot 内实测后再铺满；不达标则退化为精简活体（仅静态/轻组件） |
| U1 | 未做真实用户测试：读者是否能在 1 秒内从样张辨认组件、是否觉得「更清楚」，未验证 | — | U | — | 建议内部 5 人盲看截图 + 外部消费者文档评审 |
| U2 | 未实现任何样张代码；所有阈值（top ≤ 280、stage ≥ 300、index 31 个迷你样张）是建议验收目标，非既成事实 | — | U | — | 待 Shape 确认后进 Blueprint/Forge |
| U3 | Reacticx 预览视频实际播放完整性、Mantine 示例对全部组件的代表性、GOV.UK iframe 的移动端表现均未逐项验证 | — | U | — | 只作为模式证据，不作质量背书 |
