# VisibleUI 中英文支持、语言套件与 SEO/GEO 调研 · 证据账本

> 日期：2026-12-23 · 基线：`main` `7f4b546`
> 检索渠道：本地源码/配置（一手）；web 检索 + 官方文档抓取（发布日期/访问日期见下）。
> 标注：事实 = 来源直接陈述；数据 = 有具体数字/版本；推断 = 本报告判断；信心：高/中/低。

## 1. 本地一手证据（VisibleUI 代码与文档现状）

| ID | claim（事实） | 来源 | 日期/版本 | 类型 | 信心 | 备注 |
| --- | --- | --- | --- | --- | --- | --- |
| L1 | `VisibleUIProvider` 的 `VisibleUIMessages` 当前共 13 个键：alertDismiss、codeCopy、codeCopied、codeCopyFailed、dialogClose、linkExternalHint、numberFieldDecrement、numberFieldIncrement、comboboxClear、comboboxToggle、comboboxRemove、toastDismiss、toastRegion | `packages/react/src/provider.tsx:7-21` | 2026-12-23 / `7f4b546` | 事实 | 高 | 覆盖链：局部 props > Provider messages > 默认英文（`docs/architecture.md:127`） |
| L2 | `DataTable` 有 15+ 个组件内置英文默认值（label = "Data table"、searchPlaceholder = "Search…"、searchLabel、clearSearchLabel、loadingLabel、retryLabel、emptyMessage、clearFiltersLabel、selectAllLabel、selectRowLabel、previousPageLabel、nextPageLabel、pageSizeLabel 等），且筛选「All」与分页 aria-label="Page" 仍为组件内英文常量 | `packages/react/src/components/DataTable.tsx:107-133, 291, 433` | 同上 | 事实 | 高 | Provider 不能覆盖这些默认值；中文用户必须逐项传 props |
| L3 | `Select` 的 `emptyMessage` 默认 `"No options"`；`Combobox` 的 `emptyMessage` / `loadingMessage` 默认 `"No results"` / `"Searching…"`，均在组件 props 默认值，不走 Provider | `packages/react/src/components/Select.tsx:67`；`Combobox.tsx:91-92` | 同上 | 事实 | 高 | 「天然支持多语言」不成立的主要证据之一 |
| L4 | `NumberField` 支持 `locale?: Intl.LocalesArgument` 与 `format?: Intl.NumberFormatOptions`，但只作为单实例 props；全库没有统一 locale context | `packages/react/src/components/NumberField.tsx:28-29` | 同上 | 事实 | 高 | `grep Intl.` 在 packages/react/src 仅命中 NumberField |
| L5 | `CodeBlock` 的复制/已复制/失败文案走 Provider messages（codeCopy / codeCopied / codeCopyFailed），可作为新组件接入 i18n 的正面样本；文档 App 通过 Provider 传入中文文案 | `packages/react/src/provider.tsx:25-37`；`apps/docs/src/App.tsx:289-300` | 同上 | 事实 | 高 | 覆盖链工作正常，缺的是完整覆盖与 locale 包 |
| L6 | 文档页 43 个 `.tsx` 文件全部含中文，且 43 个页面中没有按 locale 拆分的文案字典；导航/搜索/404/chrome 文本直接写在 React 组件里 | `find apps/docs/src/pages -name '*.tsx' \| wc -l` = 43；`grep -rl '[一-龥]' … \| wc -l` = 43；`apps/docs/src/nav.ts`、`App.tsx` | 同上 | 事实 | 高 | README 是双语手工维护（英文默认 + 中文镜像），文档站不是 |
| L7 | `apps/docs/index.html` 是单语壳：`<html lang="zh-CN">`，只有一份中文 description / og:title / og:description；无 sitemap、robots、hreflang、canonical 文件 | `apps/docs/index.html:2-17`；`ls apps/docs/public` 仅 `favicon.svg`、`llms`、`llms.txt` | 同上 | 事实 | 高 | 静态部署（Vercel）下只有单一 HTML 入口 |
| L8 | 文档是 hash 路由 SPA：`window.location.hash` 解析 + `hashchange` 监听；页面标题由 `document.title` 在客户端 effect 更新；无 per-route 静态 HTML | `apps/docs/src/App.tsx:129, 213-214, 260-280`（大致范围）；`apps/docs/vite.config.ts` | 同上 | 事实 | 高 | Google 关于 fragment 与 JS SEO 的原文见 G4–G6 |
| L9 | 样式源码含 9 处物理方向属性：`padding-right`（5 处）、`margin-left`（4 处），没有 `padding-inline-*` / `margin-inline-*`；组件没有 `direction`/`dir` 处理 | `grep -n 'padding-left\|padding-right\|margin-left\|margin-right' packages/react/src/styles/visible-ui.css`（1138,1607,1907,1949,1960,2108,2794,2904,2942） | 同上 | 事实 | 高 | 英文/中文均 LTR 不受影响；RTL 需要专项 |
| L10 | 令牌字体栈已包含中文回退：sans `"Source Sans 3", "PingFang SC", ui-sans-serif, system-ui, sans-serif`；serif `"Noto Serif SC", "Songti SC", "STSong", serif` | `packages/tokens/generated/tokens.css:59-60` | 同上 | 事实 | 高 | 中英文排印有基础；仍需双语排版/行高验证 |
| L11 | 文档生成 `llms.txt` + 39 页 Markdown 是单语（中文）产物，生成器从渲染页面 + `nav.ts` 抽取 | `apps/docs/public/llms.txt`；`apps/docs/scripts/generate-llms.mjs`；`docs:check` 输出 39 页 / 116 链接 | 同上 | 事实 | 高 | 无 per-locale llms；无 Markdown alternate link relation |
| L12 | 文档站构建为 Vite + React 19 客户端 SPA，路由懒加载 + 预取 + `startTransition`；Playwright 39 路由 / E2E 144 测试 / 视觉基线 47 | `apps/docs/src/App.tsx`；`pnpm check` 记录于 CHANGELOG/README | 同上 | 事实 | 高 | 预渲染需要处理 window/lots/hydration；M3 的改造依据 |
| L13 | 组件库当前 30 个组件、30 个独立 subpath 入口 + 根入口，Base UI 行为层；体积门禁 JS ≤ 88 kB / 20 kB gzip（实测 81.81/18.95），CSS ≤ 75 kB / 10 kB gzip（实测 65.86/8.62） | `packages/react/package.json`；`scripts/check-size.mjs`；`pnpm check:size` | 同上 | 事实 | 高 | 新增语言包必须计入体积预算；JS gzip 只余约 1.05 kB |

### 本地证据的局限

- 未逐个文件统计所有硬编码英文（例如还需完整审计 `aria-label`、`placeholder`、`title`、状态文案）；L2–L3 是已确认的明显缺口，M1 需要全量扫描。
- 未在真实 RTL 下跑过可访问性/截图测试；L9 只证明存在物理属性，不证明所有 RTL 问题都来自这 9 处。
- 文档页数量 43 个 `.tsx` 文件对应 39 条可访问路由（含导航/模式复用等）；应以 `nav.ts` / `ROUTES` 实际路由集合为准。

---

## 2. 外部证据：组件库与文档框架 i18n

| ID | claim | 来源 | 日期/版本 | 类型 | 信心 | 冲突/限制 |
| --- | --- | --- | --- | --- | --- | --- |
| C1 | Ant Design 用 `ConfigProvider locale={zhCN}` 全局配置组件文案；`direction` 支持 `ltr`/`rtl`；locale 包按语言文件列出（约 70+，含 zh_CN/zh_TW/en_US 等）；日期库 locale 需另行设置（如 dayjs） | https://ant.design/components/config-provider ；https://ant.design/docs/react/i18n （检索 2026-12-23） | 当前文档（Ant Design 5.x 文档；页面未固定版本） | 事实 | 高 | 厂商官方文档；不包含包体/性能实测 |
| C2 | MUI 默认英文，通过 theme locale 包（如 `zhCN`）全局本地化；DataGrid/Charts/DatePickers 有各自的 `localeText` 局部覆盖；RTL 需 `<html dir="rtl">` + theme direction + 样式 RTL 插件；Portal 弹层需单独传 `dir` | https://mui.com/material-ui/guides/localization/ ；https://mui.com/material-ui/customization/right-to-left/ ；https://mui.com/x/react-data-grid/localization （检索 2026-12-23） | 文档提示 MUI/MUI X v9 已发布（页面文字） | 事实 | 高 | 官方文档；未实际运行 demo |
| C3 | React Aria 通过 `I18nProvider locale` 与 `useLocale()` 提供 locale 与方向；默认包含 30+ 语言的内置本地化字符串、日期/数字格式、日历系统与 RTL 交互；SSR 应显式指定 locale 而不是依赖浏览器默认，以免服务端/客户端不一致 | https://react-aria.adobe.com/I18nProvider ；https://react-aria.adobe.com/useLocale ；https://react-aria.adobe.com/quality ；https://react-aria.adobe.com/frameworks （检索 2026-12-23） | 当前文档（2026） | 事实 | 高 | 官方文档；其内置 30+ 语言是 React Aria 的长期投入，不是普通组件库默认必备 |
| C4 | HeroUI v3 在 Next.js 中复用 React Aria `I18nProvider locale={lang}`，并在 `<html>` 设置 `lang` 与 `dir`；Provider 无强制文案供应商，组件默认 locale en-US | https://heroui.com/docs/react/getting-started/frameworks ；https://www.heroui.com/docs/api-references/heroui-provider （检索 2026-12-23） | v3 文档（2026） | 事实 | 高 | 官方文档 |
| C5 | Mantine 的日期组件通过 `DatesProvider settings={{ locale }}` + dayjs locale 模块本地化；Next.js App Router 下需在 client 文件引入 dayjs locale；没有全组件文案 locale 框架 | https://mantine.dev/dates/getting-started/ ；https://v7.mantine.dev/dates/dates-provider （检索 2026-12-23） | 当前 / v7 文档 | 事实 | 高 | 仅日期子系统；不将其当作完整 i18n 对比 |
| C6 | Base UI 提供 `DirectionProvider` 声明 RTL/LTR，让组件行为跟随方向；`useFormatLocale` 提供首屏固定 en-US、hydrate 后使用运行时的 locale 工具；Base UI 本身不提供组件内置翻译文案目录 | `packages/react/src/provider.tsx` 的依赖 `@base-ui/react`；https://base-ui.com/react/utils/direction-provider ；https://github.com/mui/base-ui/blob/master/packages/react/src/direction-provider/DirectionProvider.tsx （检索 2026-12-23） | `@base-ui/react` ^1.10.0 / 源码 master（2026） | 事实 | 高 | 上游未提供完整文案目录是 VisibleUI 需要自己补的边界 |
| D1 | Next.js 文档建议 i18n 路由按 locale 子路径或域名组织，并把 `[lang]` 参数传给布局/页面；最新 App Router 指南使用 `proxy` 做 locale 检测与重定向 | https://nextjs.org/docs/app/guides/internationalization （检索 2026-12-23） | 未标注发布日期的当前文档 | 事实 | 高 | 官方文档 |
| D2 | Docusaurus i18n 基于文件系统：`i18n.defaultLocale` 决定默认语言，默认语言不带 URL 前缀并用于 `hreflang="x-default"`；其它 locale 以 `/fr/` 等路径提供；`localeConfigs` 配置 `htmlLang`、`direction`、`calendar`、`url`、`baseUrl` | https://docusaurus.io/docs/i18n/tutorial ；https://docusaurus.io/docs/api/docusaurus-config （检索 2026-12-23） | Docusaurus 3.x 文档（当前） | 事实 | 高 | 官方文档 |
| D3 | VitePress 通过 `locales` 配置声明各语言目录、`label`、`lang`、`dir`、`title`、`description`、`head`；root locale 在根路径，其它 locale 在 `/fr/` 等目录；还支持每语言覆盖 markdown 内置文案（含代码复制按钮 tooltip/copiedText） | https://vitepress.dev/guide/i18n （检索 2026-12-23） | 当前文档 | 事实 | 高 | 官方文档 |
| D4 | Fumadocs 用 `defineI18n({ defaultLanguage, languages })`，可在 `:lang?` 路由段中提供语言（`hideLocale: 'default-locale'` 时默认语言不带前缀）；官方明确说它不是完整 i18n 库，不负责应用其余国际化 | https://www.fumadocs.dev/docs/next/internationalization ；https://www.fumadocs.dev/docs/react-router/internationalization （检索 2026-12-23） | 当前文档（2026） | 事实 | 高 | 官方文档；路由段可参考但不强制迁移 |

**横向结论（事实汇总 + 推断）**

- 事实：主流组件库都采用 Provider/Theme locale + 内置语言包/局部覆盖；Base UI/React Aria 提供方向上下文；官方文档框架都收敛到「每语言 URL 路径 + 默认语言通常无前缀 + per-locale htmlLang/head」。
- 推断（高信心）：VisibleUI 应扩展现有 Provider 为 locale 契约，不应另造独立 i18n 框架；文档路由应采用路径前缀方案，而不是 hash。

---

## 3. 外部证据：SEO、llms.txt、GEO

| ID | claim | 来源 | 日期/版本 | 类型 | 信心 | 冲突/限制 |
| --- | --- | --- | --- | --- | --- | --- |
| G1 | Google Search 官方 AI 优化指南：SEO 最佳实践仍然适用于 AI Overviews/AI Mode（它们依赖核心 Search 索引/RAG/query fan-out 与 snippet）；**Google Search 不使用 LLMS.txt 文件**（对 Google 排名/可见性既无帮助也无害）；AI 搜索**不需要特殊结构化数据**、不需要为 AI 重写/分块内容、不应生成大量操纵性变体（scaled content abuse）；页面必须被索引且满足 Search 技术条件才有资格作为支持链接出现 | https://developers.google.com/search/docs/fundamentals/ai-optimization-guide （webfetch 2026-12-23；搜索结果显示页面更新 2026-12-02） | 2026-12-02 更新 | 事实（官方指南） | 高 | 官方说法；Google 排名/显示不是保证 |
| G2 | GEO 论文（Aggarwal, Murahari, Rajpurohit, Kalyan, Narasimhan, Deshpande；KDD 2024，arXiv:2311.09735）提出 Generative Engine Optimization 黑盒框架与 GEO-bench，报告某些内容优化策略可提升生成引擎响应中的可见性，摘要声称最高约 40% | https://arxiv.org/abs/2311.09735 ；https://generative-engines.com/GEO （检索 2026-12-23） | v1 2023-11-16；v3 2024-06-28；KDD 2024 | 数据/观点（论文摘要） | 高（对论文主张）/ 中（外推到实际站点） | 受控 benchmark 结果，不等于所有生成引擎/领域可复现；不可当作排名承诺 |
| G3 | Google 官方对 AEO/GEO 的说法：没有特殊「GEO 秘诀」；内容需对用户独特、有价值、准确且及时；面向 AI 的操纵性批量内容违反 spam 政策 | 同 G1（官方指南 Mythbusting 部分） | 2026-12-02 | 事实（官方观点） | 高 | 与 GEO 论文的主张不矛盾：论文测试的是一般写作优化（引用/统计等），不是 hack |
| G4 | Google JavaScript SEO 基础：Googlebot 爬取/渲染/索引；建议服务端或预渲染，因为不是所有 bot 都能执行 JS；客户端路由应使用 History API，**不要用 fragments 加载不同内容**（`#/...` 无法被可靠解析） | https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics ；https://developers.google.com/search/docs/crawling-indexing/url-structure （检索 2026-12-23） | 当前文档（2025-2026 更新） | 事实（官方指南） | 高 | Google 能执行 JS，但静态 HTML 仍更快且覆盖更多 bot |
| G5 | Google 多语言站点指南：不同语言版本应使用不同 URL；按 cookie/浏览器设置动态改写语言可能让 Googlebot 无法抓取所有变体（Googlebot 常从美国发起且不带 `Accept-Language`）；用 `hreflang` 标注各语言版本 | https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites ；https://developers.google.com/search/docs/specialty/international/locale-adaptive-pages （检索 2026-12-23） | 2026-12 更新 | 事实（官方指南） | 高 | 官方文档 |
| G6 | Google `hreflang` 规则：每页列出自身及所有其他语言版本；`hreflang` URL 必须完整限定（含 https）；双向互指否则忽略；`x-default` 用于未匹配语言/地区；Google 用算法判断页面语言而不是仅靠 `hreflang`/`lang`；可用 HTML link、HTTP `Link` header 或 sitemap `xhtml:link` | https://developers.google.com/search/docs/specialty/international/localized-versions （webfetch 2026-12-23） | 当前文档 | 事实（官方规则） | 高 | 同上 |
| G7 | `llms.txt` 是 Jeremy Howard/Answer.AI 于 2024-09-03 提出的**社区提案**，不是标准组织标准；当前文档为 v2.1（页面标注 v2.1；v2.0 于 2026-08 修订，2026-11 有 v2.1 变更）。它建议在 `/llms.txt` 或子路径放置带明确结构的 Markdown（H1 标题、摘要、可选 Base URL、H2 文件列表 + 链接），并建议页面用 `rel="alternate" type="text/markdown"` 指向 Markdown 版本、`rel="describedby"` 指向覆盖它的 `llms.txt`（HTML `<link>` 或 `Link:` header） | https://llmstxt.org/ （webfetch 2026-12-23）；https://llmstxt.org/changes.html | 提案 v2.1；发布 2024-09-03（持续更新） | 事实（提案内容） | 高（提案文本）/ 中（被工具/模型采用程度） | 提案自述被 AI labs 与文档平台采用、Chrome Lighthouse 审计；非官方标准；Google Search 明确忽略它（G1） |
| G8 | llms.txt 提案指出其与 sitemap 目的不同：sitemap 列出所有可供搜索索引的页面，llms.txt 是给 LLM 的精选上下文入口；它也补充允许相对链接与 Base URL（v2.1）、H3 子标题 | https://llmstxt.org/ （Above, "Existing standards" & format 部分） | v2.1 | 事实（提案观点） | 高 | 提案作者的定位，不是搜索引擎标准 |
| G9 | 语言标注规范：应为 `<html>` 提供有效 BCP 47 `lang`（如 en / zh-CN）；内容中语言变化时在子树设置 `lang`；WCAG 2.2 H57 将 html lang 列为「页面语言」充分技术 | https://www.w3.org/International/questions/qa-html-language-declarations ；https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/lang ；https://www.w3.org/WAI/WCAG22/Techniques/html/H57 （检索 2026-12-23） | W3C/MDN 当前文档；WCAG 2.2 | 事实（规范/指南） | 高 | 必要但不充分，不直接决定 Google 索引语言（见 G6） |
| G10 | 重复 URL 与 canonical：Google 建议跨语言版本用 `hreflang` + canonical 同语言版本；动态多语言页面要确保每个语言有独立 URL；canonical 不应指向另一语言版本 | https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls ；G5/G6 | 当前文档 | 事实（官方指南） | 高 | 与 G6 一致 |

---

## 4. 未验证 / 缺口清单

1. **没有实际运行 Ant Design / MUI / React Aria 的国际化实现**；只读了官方文档与源码片段，未做包体/性能/SSR 行为实测。
2. **未逐一覆盖所有国内组件库**（Arco、Semi、TDesign 等只知普遍有 locale 配置，未取证）；Ant Design 作为代表。
3. **GEO 论文的 40% 不可当作通用保证**；未做 VisibleUI 自己的 AI 引用实测（需要上线后的搜索/引文观察）。
4. **Google AI 指南为 2026-12 当前快照**；搜索产品会变化，后续 SEO/GEO 阶段需复查官方页面。
5. **未验证任何具体生产域名与部署配置**：仓库没有 `vercel.json`/`robots.txt`/`sitemap`，canonical/hreflang 需要最终域名，等主人提供。
6. **未评估静态预渲染在 VisibleUI docs 的具体改造量**（43 页面 + 视觉/E2E 基线）：本报告只给出架构取舍与验收方向，实施细节留给 Shape/Forge。
7. **翻译本身未开始**：本报告不包含术语表定稿、英文文案样张与翻译工具链；M2 需单独立项。
8. **RTL 未验证**：仅确认 9 处物理 CSS 属性与 Base UI DirectionProvider 可用；实际布局/焦点/截图需专项。
9. **没有真实 agent 流量/llms.txt 读取日志**：当前 llms.txt 仅本地生成并通过内部测试，未从公网统计到 AI 客户端访问。
