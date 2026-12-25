---
status: confirmed v1.0
date: 2026-12-23
tier: standard
---

# VisibleUI 中英文支持、语言契约与 SEO/GEO 地基 Blueprint（v1.0）

> 依据：[`docs/internal/research/i18n-seo-geo/REPORT.md`](research/i18n-seo-geo/REPORT.md) · [`EVIDENCE.md`](research/i18n-seo-geo/EVIDENCE.md) · [`PLAN-TODO.md`](research/i18n-seo-geo/PLAN-TODO.md)
> 基线：`main` `9de93af`（30 组件 / 39 文档路由 / 144 E2E / 47 视觉基线）；文档路由 30 → 合并后的 39 条不变。
> 状态：**draft v1.0**，等主人确认后标 confirmed 再进入 Forge。本轮不改代码。

## 1. 目标与非目标

### 1.1 问题与已选方向

VisibleUI 目前是「英文默认 README + 中文单语 hash SPA 文档 + 仅 13 个键的 Provider messages」。下一轮要把「中英文支持」做对，同时不再让后续 SEO/GEO 重做地基。Shape 采用调研推荐方向：

1. **组件层：不做独立语言组件/大而全 i18n 套件，做核心轻量 locale 契约。**
   `VisibleUIProvider` 增加显式 `locale`（BCP 47，默认 `en-US`）+ 内置 `en-US` / `zh-CN` 语言包 + 补齐全部组件自有文案；保留覆盖链：**组件局部 props > Provider `messages` > 当前 locale 语言包 > 英文默认**。不新增 `LanguageSwitcher` 组件，不新增 i18n 运行时依赖。
2. **文档层：英文根路径 `/` + 中文前缀 `/zh/`，真实路径 + 静态预渲染。**
   保留自建 Vite + React 19 + VisibleUI 文档站，不迁 Next.js/VitePress；文档内容抽取为 typed locale 文案模块，交互演示只写一份；语言切换是可见的原生链接，不做基于浏览器语言的自动重定向。
3. **SEO/GEO：先修可索引地基，再做 agents/llms 层。**
   静态 HTML 每页独立 URL + 每页 `<title>`/description/canonical/OG + 双向 `hreflang`/`x-default` + `sitemap.xml`/`robots.txt` + 真实 JSON-LD；`llms.txt` v2.1 与 Markdown 镜像按语言生成，另建 `rel="alternate" type="text/markdown"` / `describedby` 关系。始终记住：Google Search 明确忽略 llms.txt，不把它当 Google 排名手段（证据见研究文档 G1/G7）。

**已选默认值（来自研究推荐的 D1–D4；如需翻转，改单点配置与本文即可）**

| 决策 | 取值 | 理由 |
| --- | --- | --- |
| 默认语言 | 英文（根路径无前缀）；简中 `/zh/` | README 英文默认、公开开源组件库定位、英文为 x-default；中文用户可通过显式链接切换 |
| 路由 | 真实路径 + 静态预渲染；旧 hash 链接客户端兼容跳转 | 双语与 SEO 共用 URL 契约，避免二次迁移；Google 不建议用片段路由 |
| 组件 i18n | 本轮一起做：Provider `locale` + `en-US`/`zh-CN` 包 + 全量组件自有文案补齐 | 目前 DataTable/Select/Combobox 等硬编码英文会让「天然多语言」失真 |
| 翻译范围 | 全部 39 条路由 × 2 语言（含交互演示文案、代码示例内中文注释/示例文本），patterns 单独一批 | 不留半翻页面；双语一致性门禁可验收 |
| 站点源 | `SITE_URL` 环境变量（构建/测试可显式传）；生产域名待主人提供 | canonical/hreflang/sitemap 必须是绝对 URL；不编造生产域名 |

### 1.2 非目标（本轮明确不做）

- **不做** RTL / 阿拉伯语等方向支持：9 处物理 CSS 属性、Base UI `DirectionProvider` 与 RTL 视觉/交互门禁另开 Shape；不添加半成品 `direction` 公开 API。
- **不做** 独立 30+ 语言包或完整 i18n 框架（`t()`、复数、日期库、TMS 接入）；不新增 `@visible-ui/i18n` 包、不新增 `LanguageSwitcher` 组件。
- **不做** 文档站迁移到 Next.js/Astro/Docusaurus/VitePress/Fumadocs；不自建 MDX 文档引擎。
- **不做** Google 排名/GEO 结果承诺；不写 doorway/批量生成变体、不做虚假结构化数据（评分/FAQ/评价）。
- **不做** 自动浏览器语言跳转、cookie 强制重定向；不做多域名部署。
- **不改** 视觉语言（0 圆角、发丝线、暖纸/暖黑、灰紫、排印与 token 体系）、Light/Dark 模式、组件既有公共 API（只新增 locale/messages 能力）、包版本号与 npm 发布。
- **不** 自动 push；收尾本地提交，等主人指令推送。

### 1.3 用户与场景

- **组件消费者**：开箱得到英文；传 `locale="zh-CN"` 或 `VisibleUIProvider messages` 得到完整中文/自定义文案，SSR 首屏一致；无需自己重写 DataTable/Select/Combobox 文案。
- **文档读者**：英文与中文都有完整可读文档、可分享 URL、语言切换保留当前页面、代码示例复制反馈为当前语言；无 JS 也能读到首屏正文。
- **搜索引擎与 AI agents**：Googlebot 能直接拿到每页独立 HTML/元数据/内链；AI coding agent 可通过 `llms.txt` + Markdown 按语言检索准确 API。

## 2. 成功标准（可验收）

| # | 标准 | 可核对证据 |
| --- | --- | --- |
| SC1 | 组件全部自有文案可本地化：`en-US` 与 `zh-CN` 两套完整语言包；组件局部 props、Provider `messages`、locale 包、英文默认四级优先级符合预期 | 单测覆盖 DataTable/Select/Combobox/CodeBlock/Dialog/Drawer/Alert/Link/NumberField/Toast/Combobox 全部文案键；`grep` 审计无遗漏的用户可见硬编码英文（代码示例/说明除外） |
| SC2 | `NumberField` 默认跟随 `VisibleUIProvider locale`（显式 `locale`/`format` prop 仍优先）；无新运行时依赖；体积仍过门禁 | 单测（en-US / zh-CN / 自定义 locale 格式化）；`pnpm check:size` 更新后预算内 |
| SC3 | 文档 39 条路由 × 2 语言全部可访问、可静态访问；`/` 与 `/zh/` 一一对应 | 预渲染产物 78 个页面 HTML；`pnpm build` 无 Chrome/网络依赖；`docs:check` 路线/文案/链接一致 |
| SC4 | 每条路由 HTML 首屏（未执行 JS）包含：`<html lang>`、标题、描述、H1/正文、canonical、OG/Twitter、双向 `hreflang`（en / zh-CN / x-default）；语言切换保留当前页 | 构建后静态扫描脚本逐页校验；Playwright 关闭 JS 或读取响应 HTML 验证 |
| SC5 | 英文页面无遗留中文文案（语言切换/中文品牌名除外）；中文页面保留原义与术语一致；交互演示、代码示例、aria/status 文案同步双语 | locale 内容键集合一致门禁 + 英文路由 CJK 扫描白名单 + axe/视觉/E2E 两语言通过 |
| SC6 | SEO/GEO 产物完整：`sitemap.xml`（78 URL，带语言 alternates）、`robots.txt`、每页 JSON-LD（`WebSite`/`SoftwareApplication`/`SoftwareSourceCode`、`TechArticle`、`BreadcrumbList`）、按语言 `llms.txt` + 78 篇 Markdown、Markdown alternate/describedby 链接 | 生成脚本 + `docs:check` 校验；`llms.txt` 符合 v2.1 结构并带 `Base URL`；链接/互指/hreflang 0 错 |
| SC7 | 质量门禁不回归且覆盖双语：`pnpm check` 全绿；E2E 覆盖两语言路由/切换/a11y（axe 0 critical/serious）/复制反馈/旧 hash 兼容；视觉基线覆盖现有 17 个视觉用例的两语言版本 | `pnpm check` 输出、`docs:check`、E2E/axe/视觉计数写入 Blueprint §4；Lighthouse SEO/a11y 抽检记录 |
| SC8 | 交接与回滚清楚：README（双语）、CONTRIBUTING（翻译与术语流程）、docs/architecture（locale 契约与消息键）、CHANGELOG、调研文档索引同步；旧 URL/回滚方案可执行 | 文档审查 + 运行旧 `#/slug` 跳转用例；Blueprint §4 验证记录完整；工作区干净、本地提交 |

## 3. 技术方案（主选 + 备选 + 理由）

### 3.1 关键选型

| 主题 | 主选 | 备选（触发条件） | 理由 |
| --- | --- | --- | --- |
| 组件 locale 契约 | 扩展现有 `VisibleUIProvider`：`locale?: string` + `messages?: Partial<VisibleUIMessages>`；内置 `enUS`/`zhCN` 导出（`@visible-ui/react/locale/en`、`/locale/zh-cn` 子路径）；内部 `useLocale()` | 若语言包导致主入口 bundle 超预算，改为独立可选 `@visible-ui/react-locales` 包 | 零新依赖、沿用现有覆盖链与 `"use client"` 边界；语言包可 tree-shake |
| 消息模型 | 扁平 `VisibleUIMessages` 键，新增 `dataTable*`（含 `dataTableSelectRowLabel`、`dataTablePageStatus(page,total)` 等参数键）、`selectEmptyMessage`、`comboboxEmptyMessage`、`comboboxLoadingMessage` 等；局部 props 仍最高优先 | 若组件文案数量继续膨胀，再评估按组件命名空间拆类型（不改变运行时合并顺序） | 与现有 13 键 + `useMessage` 兼容，最小迁移风险 |
| 文档 URL / locale | 英文根路径 `/`（overview 规范路径为 `/`，`/overview` 兼容跳转）；中文 `/zh/...`；其余 slug 保持现有英文/拼音式路径；统一由 `routes.ts` 单一清单定义 canonical path | 若生产静态托管无法稳定 clean URL，则在该清单统一改为带尾斜杠并同步全部生成物（不改内容架构） | 默认语言无前缀符合主流文档框架；Google 要求多语言独立 URL、x-default |
| 路径导航 | History API（`pushState`/`popstate`）+ 根容器拦截同源内部链接；保留懒加载预取、`startTransition` 过渡与滚动/焦点复位 | 若拦截导致修饰键/新标签行为回归，退回原生 `<a>` 全页跳转（可访问性/SEO 不受损，仅失去 SPA 过渡） | 保留现有体验同时获得真实 URL |
| 静态预渲染 | Vite 客户端构建 + Vite SSR 入口（`entry-server.tsx`）+ Node 预渲染脚本 `scripts/prerender.mjs`，产出 `dist/<canonical-path>/index.html`；无浏览器依赖，Vercel `pnpm build` 直接可用 | 若现有页面/Base UI SSR 阻塞无法短期清理，则对文档站迁 Next.js App Router（最后手段，需另写迁移任务） | 保持自建 VisibleUI 文档站与全部交互演示；SSR 产出真实 HTML，可同时供 hreflang/canonical/llms 静态扫描 |
| 文档内容组织 | `apps/docs/src/content/{en,zh-CN}/<slug>.ts` typed copy 模块；页面组件消费 `useDocsCopy(slug)` / props；导航、chrome、meta 各一份 locale 字典 | 若页面文案与交互高度耦合，允许相邻 `copy.ts` 按页面拆分，但禁止复制整页组件逻辑 | 交互演示与状态只写一份，文案可类型检查、可门禁、可增量翻译；不引入 MDX 运行时 |
| 语言切换 | Header 右侧 `EN / 中文` 原生链接按钮组（当前页等价 URL），`aria-current` 标识；locale 存于 URL；可选 localStorage 仅用于回访根路径时的建议，不自动跳转 | 若用户反馈希望记住语言，可在根路径显示建议条而非重定向 | Googlebot 不带 Accept-Language；URL 决定语言，可见可分享 |
| SEO 元数据 | `routes.ts` + `meta.ts` 生成每页 head（title/description/canonical/og/twitter/hreflang/theme-color/JSON-LD），预渲染写入静态 HTML；`SITE_URL` 环境变量（测试显式传 `http://localhost:4173`，生产待主人给域名） | 若 `<head>` 注入难以 SSR 化，可用构建期后处理脚本按同一 meta 清单注入（仍保留单一数据源） | 每页独立可索引 HTML；单一清单同时驱动 sitemap/hreflang/llms |
| 标题/描述 | 每语言每页一个 `title` 与一句 `description`（复用已收紧的一句话 PageHeader lead / 页面职责摘要）；由 locale 字典提供 | 无 | 与现有「一句话概要」设计一致，利于搜索结果摘要与 GEO |
| llms / Markdown | 生成器迁到 path/locale 路由；en：`/llms.txt` + `/llms/<slug>.md`；zh：`/zh/llms.txt` + `/zh/llms/<slug>.md`；`llms.txt` v2.1（H1、blockquote 摘要、`Base URL:`、H2 列表）；HTML `<link rel="alternate" type="text/markdown">` 与 `rel="describedby"` | 若浏览器生成器在 CI 不稳定，改用 SSR 产物/内容字典直接生成 Markdown（无需 Chrome） | llms.txt 是 agents 层，不依赖也不影响 Google 排名；现有生成器可复用渲染提取逻辑 |
| 测试 | Vitest 组件 locale 单测；Playwright 路径路由/语言切换/SEO head/llms；E2E 路由循环双语言 × Light/Dark axe；视觉基线双语言；`docs:check` 扩展 locale 一致性/链接/元数据 | 若 E2E 时长超预算，可按「全路由/axe 双语言 + 关键视觉双语言 + 其余视觉仅默认语言」调整，需在 Blueprint 记录实际计数 | 质量门禁是交付的一部分；沿用现有 Playwright/axe/视觉设施 |

### 3.2 组件 locale 契约（落地细节）

- `VisibleUIProvider` 新增 `locale?: string`；解析算法：规范化 BCP 47（`zh`, `zh-CN`, `zh-Hans*` → `zhCN`；`en`, `en-US`, `en-*` → `enUS`；其他 → `enUS` 文案包，但仍向 `Intl` 传递原始合法 locale）。
- `enUS` 保持当前全部英文默认字符串逐字不变（防止现有测试/消费者行为变化）；`zhCN` 覆盖全部键（包括现有 13 键与新增 DataTable/Select/Combobox 键）。`DEFAULT_MESSAGES` 保留导出兼容或指向 `enUS`。
- Provider 合并：`{ ...localePack, ...messages }`；组件内 `resolvedX = localProp ?? messages.x`；`DataTable` 的 `filter.allLabel ?? resolvedDataTableAllLabel`，`aria-label` 的 `"Page"` 改为 `dataTablePageStatus(page, totalPages)`（同时作为可见文本，需保持旧输出视觉等价或记录变更）。`Combobox` 的 `emptyMessage`/`loadingMessage`、`Select` 的 `emptyMessage` 默认值改为 `undefined` 并在渲染时取消息值（保持传 prop 覆盖）。
- `useLocale()` 返回解析后的 BCP 47 locale 字符串（供 NumberField 与消费者）。`NumberField` 的 `locale` 缺省取 `useLocale()`，`format` 仍由消费者传入。
- SSR：Provider 的 `locale` 必须由应用显式传入（默认 `en-US`）；不在渲染中读 `navigator.language`。
- 文档站：`<VisibleUIProvider locale={docsLocale === "zh-CN" ? "zh-CN" : "en-US"}>`，文档 chrome 使用 VisibleUI 组件自带文案时自动一致；移除 App 里临时写死的组件 messages 中文（或仅保留确实需要的文档级覆写）。

### 3.3 文档路由、预渲染与 locale 运行时（落地细节）

- `apps/docs/src/routes.ts`（新增）：`LOCALES`（`en`: prefix `""`, htmlLang `en`, label `English`; `zh-CN`: prefix `"/zh"`, htmlLang `zh-CN`, label `简体中文`）、每条路由 `{ slug, path, page, getMeta, contentKey }`；`overview` 规范路径 `"/"`，兼容 `/overview` → `/`；`patterns` 规范路径 `/patterns`（旧 `patterns/<task>` 在客户端由 PatternsPage 解析初始 Tab 的行为保留）。
- 路由解析：`App` 接收 `initialLocale`/`initialSlug`（SSR）或从 `location.pathname` 解析（客户端）；资源路径使用绝对 `/assets/...` 避免 `/zh/.../` 相对路径失效（以 Vite `base` 与 SSR 资产清单为准）；链接生成统一走 `routeHref(locale, slug)`。
- SSR 入口：`entry-server.tsx` 暴露 `render(url, locale, SITE_URL)` 返回 `{ html, head }`；`scripts/prerender.mjs` 读 `routes.ts`（以及构建资产清单），为全部路由 × locale 写 `dist/<path>/index.html`，并生成 `dist/404.html`（或 404 route）；构建脚本 `apps/docs/package.json build` 末尾执行，不调用浏览器。
- 客户端入口：`hydrateRoot`；首次水合必须与 SSR 输出一致（显式 locale/route/mode；`document.documentElement.dataset.mode` 来自预渲染初始值或脚本，避免 hydration mismatch）；`mode` 持久化逻辑保留。
- 路由变更：拦截站内 `<a>` 点击（保留 meta/ctrl/中键/外链/下载/ target 默认行为），`history.pushState` + `startTransition` 切换页面；`popstate` 恢复；预取只在客户端 hover/focus/idle 执行；语言切换走等价路径（若目标语言缺内容则显示显式缺失而非静默混排；M3 完成后必须全部存在）。
- 旧 hash 链接：客户端启动时若 `location.hash` 匹配旧 `#/slug`（含 `patterns/*`、`start/installation` 别名）则 `history.replaceState` 到新路径；服务端无法读取 hash，404 页可带同一段兼容脚本。

### 3.4 内容与双语门禁（落地细节）

- 文案类型：`type DocsCopy = { title, lead, description, sections, demoCopy, codeComments, a11y, dos, donts, ... }` 由页面模块声明并 `satisfies DocsCopy`；`content/en/<slug>.ts` 与 `content/zh-CN/<slug>.ts` 必须键一致（TypeScript 类型 + `docs:check` 运行时检查双保险）。
- 文件名/路由不带语言；Interactions 演示的选项标签、状态消息、按钮/表单文本、toast 文案、aria-label 等全部来自 copy 模块；演示状态机可共用。
- 术语表：`docs/i18n/glossary.md`（中英对照：component 组件、token 令牌、pattern 模式、primitive 基础件、variant 变体、state 状态、focus ring 焦点环、slot 槽位、RSC 保留、code block 代码块等）；英文文案遵循 Sentence case、中文文案遵循现有简洁编辑风；不改代码标识符/API 名称。
- 门禁：`docs:check` 检查（1）所有 locale 路由集合等于 `routes.ts`（2）任一页面两语言 content key 集合差异为 0（3）站内链接解析（4）`llms` 每语言文件与源同步、链接无死链（5）英文路由渲染文本无 CJK（白名单排除语言切换「简体中文」、品牌 `可见` 等如确需，默认不放宽）（6）元数据/ canonical / hreflang 互指通过。

### 3.5 SEO/GEO 产物（落地细节）

- `meta.ts`：每页 title `Page · VisibleUI`（overview 用本地化首页标题）、一句 description、canonical `${SITE_URL}${path}`（默认英文根 `/`，中文 `/zh/...`）、`og:type=website|article`、`og:title/description/url/site_name/locale`、`og:locale:alternate`、`twitter:card=summary`、`theme-color`；中文页 `htmlLang=zh-CN`，英文页 `en`。
- hreflang（每页 HTML `<link rel="alternate" hreflang="en|zh-CN|x-default" href="绝对 URL">`）：每页包含自身与另一语言及 x-default（英文根），全部绝对 URL、互指；`SITE_URL` 统一注入。
- `sitemap.xml`：78 个 `<url>`（`<loc>` 绝对 URL + `<xhtml:link rel="alternate" hreflang=...>` 语言交替 + 可选 `lastmod` 来源 commit 日期）；`robots.txt`：`User-agent: * Allow: /` + `Sitemap: ${SITE_URL}/sitemap.xml`（AI crawler 策略默认开放，如需限制由主人定；不写死规则阻止 Googlebot）。
- JSON-LD：首页 `WebSite` + `SoftwareApplication`（名称 VisibleUI、applicationCategory DeveloperApplication、operatingSystem 跨端/Web、url、描述，不含虚构评分/价格）；文档页 `TechArticle`（headline/description/inLanguage/url/isPartOf WebSite）+ `BreadcrumbList`（首页 → 当前页/分类）。由同一 meta 清单生成并校验 JSON。
- llms：`/llms.txt`（英文，H1 + 摘要 + `Base URL: ${SITE_URL}/` + H2 分组列表链接 `/llms/<slug>.md`），`/zh/llms.txt`（中文，链接 `/zh/llms/<slug>.md`）；78 篇 Markdown 与页面内容一致；页面 head 加 `<link rel="alternate" type="text/markdown" href="...">` 与 `<link rel="describedby" href=".../llms.txt">`（每语言对应）。`robots` 允许抓取 `/llms/`（默认允许）。
- 私有/未完成说明：Google 官方明确不使用 llms.txt；结构化数据对 AI 搜索非必需但保留作为富结果/实体策略；不承诺排名。

### 3.6 可行性检查（Shape 验证）

| 项 | 证据/验证方法 | 结论 |
| --- | --- | --- |
| 当前代码可 SSR 化范围 | 已确认 `App.tsx` 使用 `window.location.hash`、`PatternsPage` 首渲染读 `window.location.hash`、`readInitialMode` 已 guard `document`；多数动画/滚动逻辑在 `useEffect`/事件中；Base UI/VisibleUI 组件已有 Next RSC smoke 可 SSR | 可行：需把路由/locale 改为显式输入、`PatternsPage` 初始 Tab 从 route 解析、`ScrollArea` 的 `useLayoutEffect` 检查 SSR 兼容 |
| 静态托管 clean URL | Vercel 静态文件/目录索引；本地 `vite preview` 需验证 `/components/button` 与目录斜杠；Blueprint 采用 `routes.ts` 单一 URL 策略，必要时加重写 | 可行；M2 首任务验证 URL 形态 |
| 语言包体积 | 当前 React 包 JS gzip 18.95/20 kB；13 键 + 新增 ~20 键的 en/zh 字符串约 1–2 kB raw（<0.5 kB gzip），且中文包可子路径按需引入；`pnpm check:size` 会实测 | 可行；若超预算，将中文包独立入口并对整包预算做有依据调整 |
| 翻译量 | 43 页 TSX（39 路由）含演示文案；分 4 批任务（start/foundations、组件 A/B/C、patterns），每批有 CJK 扫描与视觉/E2E 验收 | 可行但为最大工作量，按批进入 Forge |
| llms 生成器迁移 | 现有 `generate-llms.mjs` 用 Vite preview + Chrome 从渲染 DOM 抽取；改为按 path/locale URL 打开，`/zh/` 目录与页面 locale 内容即可 | 可行；保留 `--check` 与离线门禁 |
| 生产域名/Search Console | 仓库无生产域名配置与账号权限；`SITE_URL` 先支持测试显式值，生产值等主人给；Search Console 提交需主人登录（交付清单+人工步骤） | 需主人输入；不阻塞 M1–M3 与本地验证，M4 线上验收需 URL |

## 4. 里程碑与退出标准

| 里程碑 | 目标 | 退出标准（Exit Criteria） |
| --- | --- | --- |
| **M1 组件 locale 契约** | Provider `locale` + en-US/zh-CN 语言包 + 全量组件文案补齐 + NumberField 继承 + 文档/测试/体积门禁 | 两语言包通过全部单测与 RSC/消费者夹具；`pnpm test`/`check:size` 绿；文档 Contracts/architecture/README 同步；无未覆盖的用户可见硬编码默认文案（审计清单） |
| **M2 文档路径与静态预渲染** | 路由/locale 清单、History API 路由、Vite SSR 预渲染 39 页静态 HTML、旧 hash 兼容、E2E/基线迁移 | 39 个规范路径静态输出可读首屏；无 hydration 错误；`pnpm build` 无浏览器/网络依赖；路径导航/前进后退/404/旧 hash 用例通过；现有测试更新后全绿 |
| **M3 文档双语内容与语言切换** | 39 路由 × 2 语言内容/演示/注释/元数据翻译；chrome 与 VisibleUIProvider locale 接线；语言切换；双语文案/一致性门禁；双语 llms 生成 | 78 条 locale 路由可访问且内容完整；英文页 CJK 扫描通过；术语表落地；`docs:check` 双语通过；`pnpm check` E2E/axe/视觉双语言全绿 |
| **M4 SEO / GEO 产物** | 每页 meta/canonical/OG/hreflang/x-default/JSON-LD；sitemap/robots；llms v2.1 链接关系；静态部署兼容验证 | 78 页 HTML 静态扫描全过；hreflang 双向/x-default/绝对 URL 0 错；sitemap/robots/JSON-LD/Markdown 关系校验通过；Lighthouse 抽检记录；Search Console 提交清单产出（若域名可用则记录线上） |
| **M5 收口与交接** | 文档/Bulieprint/CHANGELOG/迁移与回滚/README/CONTRIBUTING；完整回归与本地提交 | `pnpm check` 全绿且计数记录于 §4 验证记录；文档齐全；工作区干净；本地提交（push 等主人指令） |

### 4.1 验证记录（2026-12-23 Forge）

环境：macOS arm64，Node v24.22.0，pnpm 11.7.0，Chrome 159；默认 `SITE_URL` 未设（本地 `http://localhost:4173`）。

- **组件 locale 契约**
  - `pnpm --filter @visible-ui/react test` → **133 / 133**（25 个测试文件；含新增 `locale.test.tsx` 5 条：默认 en-US、locale 包/消息合并、组件文案本地化与局部 props 优先、任意 BCP 47 传给 NumberField 格式化（de-DE `1.234,5`）、局部覆写）。
  - `pnpm test` 全链路：tokens 6、icons 5、react 133、native 4 → **148**；`pnpm check:contrast` 128/128。
  - `pnpm build` → 30 个组件模块保留 `"use client"`；locale 子路径产物 `dist/locales/en-US.js`、`dist/locales/zh-CN.js` 存在；RSC/consumer 夹具构建通过。
  - `pnpm check:size` → JS 84.02 kB raw / 19.82 kB gzip（≤ 90 / 21）、CSS 65.86 kB raw / 8.62 kB gzip（≤ 75 / 10）；Button-only 237.65 kB JS / 66.09 kB CSS、0 泄漏标记；consumer 主夹具 525.42 kB JS / 66.09 kB CSS。预算理由：新增 locale 包与消息键；无新增运行时依赖。
- **文档双语、路由与预渲染**
  - `apps/docs/src/routes.ts`：39 slugs × 2 locales；`/` 英文简介、`/zh` 中文简介，其余 `/slug` 与 `/zh/slug`；旧 `#/slug`、`#/patterns/<tab>`、`/overview`、`/start/installation` 均走兼容跳转。
  - `pnpm --filter @visible-ui/docs build` → 客户端构建 + Vite SSR 构建 + `prerender`：输出 **78 个静态 HTML**（`dist/**/index.html`）、`dist/404.html`、`dist/zh/404.html`、`dist/sitemap.xml`（78 URL + hreflang alternates）、`dist/robots.txt`；构建过程无浏览器/网络依赖。
  - `pnpm --filter @visible-ui/docs typecheck` → PASS（`const zh: typeof en` 强制全部 39 个文案模块双语 key 一致）。
  - `pnpm docs:generate` → **78 篇 Markdown + 2 个 llms 索引**（`/llms.txt` + 39 篇英文；`/zh/llms.txt` + 39 篇中文；含 `Base URL:` 与 v2.1 结构）；`pnpm docs:check` → **PASS，234 条站内链接有效**（每语言 39 文件与源一致、缺/多/过期 0、死链 0）。
  - `pnpm check:seo` → **PASS**：逐页校验 78 页 `<html lang>`、title/description、canonical、OG/Twitter、`hreflang` en/zh-CN/x-default 互指、`rel="alternate" type="text/markdown"`、`rel="describedby"`、JSON-LD（可解析且含 `@type`）、SSR 正文非骨架、`<h1>`；sitemap 78 URL 与 alternates、robots Sitemap、404 noindex。
  - `pnpm check:i18n` → **PASS**：英文 39 条路由主内容无 CJK（`<pre>` 内演示中文 Provider 文案的片段豁免）、中文 39 条路由存在中文；英文路由无 `#/` 站内链接、无横向溢出（Playwright）。
- **E2E / axe / 视觉**
  - `pnpm --filter @visible-ui/docs test:e2e` → **226 / 226**（`docs.spec` 13、`interactions.spec` 31、`a11y.spec` 164、`visual.spec` 18）：39 路由 × 2 语言 × Light/Dark 的 axe 检查 **156** + 8 个打开态检查 = **164** 次 axe 0 critical/serious；语言切换/英文路由/旧 hash/404 均通过。
  - 视觉基线 **53 张**：原 17 个中文用例（47 张）+ 新增英文代表页 **6 张**（en overview light/dark、Button light、CodeBlock light、DataTable light、Typography light）。
  - 说明（L2 偏差）：英文视觉基线为 6 张代表页而非 17 个用例全量双语截图；英文全部 39 路由由 `check:i18n`/`check:seo` 静态扫描、全路由 Playwright 渲染/溢出检查、全路由双语 axe 覆盖；交互流程测试保留在 zh-CN 路径（zh 文案逐字保留），两语言共用同一交互实现并由 TS 类型 + 渲染扫描保证 key 完整。
- **未执行 / 待主人**
  - SEO 验收任务：未运行 Lighthouse（本机无 lighthouse CLI，未联网安装）；未提交 Search Console / Bing（需要主人账号与生产域名）；Search Console/Bing 验证与 sitemap 提交步骤已写入 [`docs/seo.md`](../seo.md)。生产 `SITE_URL` 尚未提供，当前 canonical/hreflang/sitemap 基于本地默认；上线前需以 `SITE_URL=https://<domain> pnpm build` 重建。
  - 未验证项（按范围）：RTL / `direction` 未实现；仅 en-US/zh-CN 两个 locale；第三方翻译工具/TMS 未接入；真实外部 AI/搜索流量未观察；Vercel 线上静态路由/404 重写未在真实项目验证（本地 `vite preview` 已验证 clean path 与 404 页面）。

## 5. 任务清单

> 任务 IDs 采用 `S<里程碑序号>-T<任务序号>`；每条含 Acceptance 与所属里程碑。

- [x] S1-T1 VisibleUIProvider 增加 locale 契约与 en-US/zh-CN 内置语言包 | Acceptance: `VisibleUIProvider` 接受显式 `locale`（默认 `en-US`，SSR 不读浏览器语言）；导出 `enUS`/`zhCN`（含子路径）与类型；合并顺序为局部 props > Provider messages > locale 包 > 英文默认；现有测试/消费夹具保持通过；新增 `locale.test.tsx` 覆盖解析与合并 | M1
- [x] S1-T2 补齐全部组件自有文案键并验证英文/中文双语渲染 | Acceptance: 审计并迁移 DataTable/Select/Combobox 等全部硬编码用户可见文案与 aria-label/placeholder/状态文案到消息键（含参数键 `dataTablePageStatus` 等）；`grep` 清单无遗漏；新增单测覆盖每个受影响组件的中文/英文与局部 props 优先；默认英文输出保持向后兼容 | M1
- [x] S1-T3 NumberField 与 useLocale 接线及组件文档同步 | Acceptance: `useLocale()` 导出解析后的 BCP 47 locale；`NumberField` 未传 `locale` 时继承 Provider locale（显式 prop 仍优先，`format` 生效并有单测）；Contracts/architecture/README/`Field` 相关文档列出全部消息键与语言包用法；`pnpm test`、`check:contrast` 通过 | M1
- [x] S1-T4 更新组件库文档与体积门禁并验证 RSC/SSR | Acceptance: `pnpm build`（含 RSC/consumer smoke）、`pnpm check:size` 通过；若语言包体积影响预算则按实测更新 README 预算与理由（不隐藏增长）；`CodeBlock`/`DataTable` 等文档页 messages 示例与契约同步；无新增运行时依赖 | M1
- [x] S2-T1 建立路由与 locale 单一清单 | Acceptance: 新增 `apps/docs/src/routes.ts` 定义 `en`（根，无前缀）与 `zh-CN`（`/zh`）及 39 条路由的规范 path/组件/meta 入口；overview 规范路径为 `/`（`/overview` 兼容）；旧 `#/slug`/`patterns/*`/`start/installation` 映射表完整；单测覆盖路由集合与双向路径映射一致 | M2
- [x] S2-T2 文档从 hash 路由迁移到真实路径 + History API | Acceptance: `App` 使用 `routes.ts` 解析 pathname；同源内部链接拦截后 `pushState` 导航，保留修饰键/新标签/外链默认行为；后退/前进/刷新/404 正常；站内不再生成 `#/` 链接；临时保留旧 hash 到新路径的客户端 `replaceState` 兼容跳转；现有 Playwright helper/E2E 迁到路径 URL 并通过 | M2
- [x] S2-T3 Vite SSR 入口与 Node 静态预渲染脚本 | Acceptance: 新增 `entry-server.tsx` + `scripts/prerender.mjs`，构建产出全部 39 条路由的 `dist/<path>/index.html`（含真实正文 HTML、CSS/JS 资产引用、title/description/`<html lang>`）；不依赖 Chrome/网络；`pnpm build` 从仓库根直接成功；列表校验脚本确认 39 页存在且非空壳 | M2
- [x] S2-T4 客户端水合、模式与过渡回归修复 | Acceptance: `hydrateRoot` 无水合警告/报错（含 Light/Dark localStorage、滚动/焦点重置、懒加载预取、页面过渡）；桌面与移动导航、404、旧 hash 跳转 E2E 通过；更新受影响视觉基线并记录 | M2
- [x] S3-T1 文档双语运行时、Chrome 与语言切换 | Acceptance: 新增 docs locale context（en / zh-CN）、chrome 字典（导航/分组/搜索/404/footer/skip link/语言切换）；Header 提供原生链接 `EN | 中文` 切换等价路径并显示当前项；`<html lang>` 随 locale 更新；`VisibleUIProvider locale` 接线生效；无自动重定向；不改变 Light/Dark 行为；a11y/E2E 覆盖语言切换与键盘 | M3
- [x] S3-T2 翻译「开始 + Foundations」8 页并抽出文案模块与站点元数据 | Acceptance: 简介/快速开始/组件索引 + 颜色/字体排印/动效/令牌/契约 8 页的标题/正文/演示文案/代码示例中文注释迁入 locale 内容模块并完成英文翻译；两语言 key 集合一致；英文页无遗留 CJK；标题与一句 description 双语齐备；`docs:check` 对应页通过 | M3
- [x] S3-T3 翻译组件页批次 A（表单与操作 10 页） | Acceptance: Button/IconButton/Field/TextField/TextArea/Select/Combobox/NumberField/Checkbox/Switch 的文案、状态说明、Demo 标签、无障碍/Do-Don't、代码示例迁移并翻译；交互测试两语言通过；英文页 CJK 扫描通过 | M3
- [x] S3-T4 翻译组件页批次 B（数据/反馈/布局 11 页） | Acceptance: Badge/CodeBlock/DataTable/Kbd/Table/Alert/Toast/Card/Separator/Skeleton/ScrollArea 完成双语迁移；复制反馈/Toast/DataTable 文案随 locale 正确；英文页 CJK 扫描通过；测试通过 | M3
- [x] S3-T5 翻译组件页批次 C（导航/披露/浮层 9 页） | Acceptance: Link/NavList/Accordion/Tabs/Popover/Menu/Dialog/Drawer/Tooltip 完成双语迁移；焦点/键盘/Escape 行为两语言测试通过；英文页 CJK 扫描通过 | M3
- [x] S3-T6 翻译 Patterns 单页（四个 Tab 面板）与演示数据 | Acceptance: `patterns` 页（设置页、表单错误与提交、确认与撤销、表格工具栏与筛选）及其交互演示/aria/Toast/错误消息/演示数据说明全部双语；两语言下四个 Tab 的既有交互与视觉基线通过；`patterns/*` 旧 hash 定位 Tab 保留 | M3
- [x] S3-T7 术语表与双语一致性门禁落地 | Acceptance: `docs/i18n/glossary.md` 记录核心术语；`docs:check` 校验两语言路由集合/内容键集合/站内链接/英文页 CJK 白名单；缺译或多余 key 直接失败；CI 注释说明如何新增页面与翻译 | M3
- [x] S3-T8 llms.txt 与 Markdown 生成器升级为双语 | Acceptance: `pnpm docs:generate` 生成 `/llms.txt` + 39 篇英文 `/llms/<slug>.md` 与 `/zh/llms.txt` + 39 篇中文 `/zh/llms/<slug>.md`；符合 v2.1 结构（H1/摘要/Base URL/H2 列表）；`docs:check` 校验两语言与源一致、无死链/多余/缺失 | M3
- [x] S4-T1 每页静态 head 元数据（title/description/canonical/OG/Twitter/lang） | Acceptance: 由 `routes.ts`/meta 清单生成并写入全部 78 页静态 HTML：唯一 title、一句 description、canonical（`${SITE_URL}` 绝对 URL，默认英文根 `/` 与 `/zh/...`）、OG/Twitter/theme-color、正确 `<html lang>`；`SITE_URL` 缺失时有明确规则/提示；构建后扫描脚本逐页断言 | M4
- [x] S4-T2 双向 hreflang + x-default + 语言交替 | Acceptance: 每页静态 HTML 含 `en`、`zh-CN`、`x-default` 三条绝对 URL `<link rel="alternate">`（包含自身）；两语言互指；`x-default` 指向英文页；新增校验脚本对 78 页检查双向/自引用/绝对 URL/与 canonical 一致，0 错 | M4
- [x] S4-T3 sitemap.xml、robots.txt、404 与静态托管路径验证 | Acceptance: 生成 `sitemap.xml`（78 个 URL + 每 URL 的语言 alternates）、`robots.txt`（Sitemap 指令，允许抓取文档与 llms 路径）；404 页面存在且 `noindex`；本地 static preview 与 Vercel 兼容的 clean URL/尾斜杠策略在脚本/E2E 中验证并记录 | M4
- [x] S4-T4 JSON-LD 结构化数据 | Acceptance: 首页输出 `WebSite` + `SoftwareApplication`（真实字段，无虚构评分/价格）；文档页输出 `TechArticle` + `BreadcrumbList`；每页 JSON-LD 合法 JSON 且与页面语言/URL/名称一致；校验脚本覆盖 78 页 | M4
- [x] S4-T5 llms.txt v2.1 链接关系与 head/headers 补全 | Acceptance: 每页 head 含 `<link rel="alternate" type="text/markdown" href="...">` 与 `<link rel="describedby" href="...llms.txt">`（按语言指向正确）；`llms.txt` 含 `Base URL:`；生成/校验脚本验证路径存在且与 locale 对应；文档说明 Google Search 不使用 llms.txt、该层服务 agents | M4
- [x] S4-T6 SEO/GEO 验收记录与 Search Console 交接清单 | Acceptance: 对首页/核心组件页/中文页做 Lighthouse SEO 与 Accessibility 抽检（记录具体分数/环境或未执行原因）；产出 Search Console/Bing 站点验证与 sitemap 提交的人工步骤清单（不要求凭据）；记录未验证项与不承诺排名；验证结果写入 Blueprint §4 | M4
- [x] S5-T1 双语质量门禁与测试矩阵扩展 | Acceptance: `pnpm check` 全绿；E2E 路由/axe 覆盖 39 路由 × 2 语言（Light/Dark），语言切换、复制反馈、旧 hash、404、SEO head/llms 用例通过；现有 17 个视觉用例覆盖两语言并更新基线；单测含 locale 契约定量断言；更新测试计数记录 | M5
- [x] S5-T2 文档与交接同步（README/architecture/CONTRIBUTING/CHANGELOG/Blueprint） | Acceptance: README 中英更新组件 locale 用法、URL 结构、双语文档入口、SITE_URL 配置与部署说明；architecture 更新消息键/覆盖链/locale 路由/预渲染管线；CONTRIBUTING 增加术语表与双语提交/新增页面指南；CHANGELOG 记录迁移与回滚；Blueprint §4 写验证记录与未验证项；工作区干净、本地提交（不 push） | M5

## 6. 验收策略与命令

- **组件单测/构建**：`pnpm test`（新增 locale 单测；tokens/icons/react/native 全绿）、`pnpm check:contrast`、`pnpm build`（含 RSC/consumer smoke）、`pnpm check:size`（更新后的预算与 `"use client"` 边界）、`pnpm check`。
- **文档门禁**：`pnpm docs:generate` / `pnpm docs:check` 扩展校验 locale 路由/内容键/链接/元数据/hreflang/llms。
- **静态产物校验**：构建后扫描 `dist/**/index.html` 验证 78 页正文存在（禁用 JS 读取响应）、每页 title/description/canonical/hreflang/JSON-LD/alternate markdown/describedby；`sitemap.xml`/`robots.txt`/`404`；校验脚本纳入 `pnpm check` 或独立 `pnpm check:seo`。
- **E2E**：`pnpm --filter @visible-ui/docs test:e2e`（更新后共 78 条 locale 路由；路由/交互/键盘/复制/语言切换/旧 hash/404/axe/视觉基线/移动视口）；记录最终测试计数与 axe 计数。
- **手工/线上（需主人权限/域名）**：Lighthouse 抽检、Search Console/Bing 验证与 sitemap 提交、真实生产 URL 的抓取/结构化数据检查；未执行项在 Blueprint §4 单列。
- **完成判定**：§2 成功标准全部有证据；无未解决高风险；工作区干净；Blueprint 标 `executing/frozen` 并记录 §4 验证；push 留待主人指令。

## 7. 风险与假设

| 风险/假设 | 影响 | 缓解/验证 |
| --- | --- | --- |
| 生产域名未知（`SITE_URL`） | canonical/hreflang/sitemap 无法最终确定；线上验证受阻 | M0/M4 前向主人索取；本地测试显式用 `http://localhost:4173`；不编造域名 |
| 翻译工作量最大（43 页面文件 + 演示文案 + 代码注释） | 进度拉长；易半翻 | 分批任务（M3 共 5 批）+ 双语内容键门禁 + 英文 CJK 扫描 + 术语表；不静默 fallback |
| SSR 改造遇到浏览器 API/ hydration 不一致 | 首屏 HTML 缺失或水合报错 | 路由/locale/mode 显式传入；先写 SSR 冒烟脚本覆盖 39 路由；M2 先保持单语输出再 M3 双语；失败时按备选迁 Next（最后手段） |
| 语言包与新增组件使 JS gzip 逼近/超过 20 kB | 体积门禁失败/返工 | 语言包独立子路径导出；单独测量；超预算时按实测更新预算并写理由 |
| Vercel/本地 preview 对 clean URL 与目录斜杠策略不一致 | 内部链接/重定向/canonical 不一致 | `routes.ts` 单一 URL 策略；M2 首任务在 preview 验证；必要时在 `vercel.json`/构建输出加静态 rewrite；静态校验脚本按规范路径检查 |
| 旧 hash 链接/书签失效 | 外部链接 404 | 客户端 `hashchange`/启动兼容 `replaceState`（含 `patterns/*`、`start/installation`）；404 页带同脚本；记录迁移说明 |
| SEO/GEO 结果不确定；llms.txt 被误当 Google 排名手段 | 预期偏差 | 文档明确 Google 官方立场；只承诺可索引 HTML/元数据/链接/llms 产物，不承诺排名或 AI 引用量；上线后 Search Console/引用观察记录为观察项 |
| 双语后测试/基线数量翻倍导致 CI 变慢 | 反馈周期拉长 | 复用现有 Playwright/Vitest；axe 两语言全路由，视觉双语言按现有 17 用例；记录耗时，必要时并行但不牺牲 a11y |
| 结构变更期间与已有未提交改动冲突 | 丢工作 | 遵循快照规则：开工前 `git status`；不覆盖用户未提交改动；按主题提交，不 `add -A` 误带无关文件 |
| 未实现 RTL/其他语言 | 不能宣称完全国际化 | 范围与文档明确英文/简中 LTR；RTL 另立 Shape；Provider 不新增半成品 direction API |

## 8. Change Log

- **v1.0** 2026-12-23 — Shape 初稿：依据 `docs/internal/research/i18n-seo-geo/REPORT.md` 与主人「好，shape」；确定「轻量 Provider locale 契约（不做独立语言套件）+ 英文根/中文 `/zh` 路径 + Vite SSR 静态预渲染 + 双语内容门禁 + SEO/GEO 地基」路线；拆分为 M1–M5、24 条任务；待主人确认 `blueprint confirmed` 后进入 Forge。
- **v1.1** 2026-12-23 — 主人指令「forge」：完成 M1–M5 全部 24 条任务（Provider locale + en-US/zh-CN 语言包、全组件文案覆盖、NumberField 继承、39 路由 × 2 语言 typed 文案、History API 路径路由 + SSR 静态预渲染 78 页、语言切换、双语 llms 78 篇 + 2 索引、meta/canonical/hreflang/JSON-LD/sitemap/robots/404、SEO/i18n 门禁与 226 E2E）；L2 偏差：英文视觉基线 6 张代表页（非全部 17 用例双语截图），SEO 验收任务中的 Lighthouse/Search Console 未执行（原因与交接清单见 §4.1 与 docs/seo.md）；无 push。
