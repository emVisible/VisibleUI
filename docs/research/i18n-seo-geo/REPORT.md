# VisibleUI 中英文支持、语言套件与 SEO/GEO 调研报告

> 日期：2026-12-23 · 基线：VisibleUI `7f4b546`（30 组件 / 39 文档页）
> 伴生文件：[`PLAN-TODO.md`](PLAN-TODO.md) · [`EVIDENCE.md`](EVIDENCE.md)

## 0. 结论摘要

**一句话：不要做独立的「语言组件/大而全 i18n 框架」；把 `VisibleUIProvider` 收成一个轻量的 locale 契约（locale + 内置 en / zh-CN 文案包 + 完整覆盖组件自有文案），把语言切换留给应用/文档层；文档双语与后续 SEO/GEO 共用同一套「真实路径 + 静态预渲染」地基，一次性做对。**

1. **组件库层结论：要有语言能力，但不要独立套件。**
   - `VisibleUIProvider` 已有 `messages` + 局部 props > Provider > 默认英文的覆盖链，基础是对的；但只覆盖 13 个键，`DataTable` 15+ 个默认英文（还硬编码了 `aria-label="Page"`）、`Select` / `Combobox` 的空态/加载文案仍不在 Provider 内，`NumberField` 的 locale 只支持单实例 prop，CSS 还用物理方向属性、没有 RTL 契约（EVIDENCE L1–L8）。
   - 推荐：`VisibleUIProvider` 增加显式 `locale`（BCP 47，默认 `en-US`，SSR 必须显式传入）+ 内置 `en` / `zh-CN` 语言包 + 参数化消息 + `NumberField` 默认读取 Provider locale；保留所有现有 props 优先级，向后兼容。
   - **不做** `LanguageSwitcher` 组件、**不做** `t()`/复数/日期框架、**不做**独立的 `@visible-ui/i18n` 套件；RTL 是独立的「方向支持」工程（Base UI `DirectionProvider` + CSS 逻辑属性 + 截图门禁），没做完前不要宣称全 RTL。
2. **文档层结论：双语文档是内容与路由问题，不是组件问题。**
   - 当前 43 个页面文件 100% 中文内联、`<html lang="zh-CN">`、hash 路由、单语 llms、无 sitemap/robots/canonical（EVIDENCE L9–L13）。
   - 推荐：**英文为默认语言（根路径无前缀）**，中文走 `/zh/...` 前缀；每一页都有可独立抓取的真实路径；页面外壳/导航/元数据/搜索/llms 全部按 locale 生成；用「locale 路由/文案一致性门禁」防止只翻一半。
3. **SEO/GEO 结论：先把「能被索引」做好，再谈 AI 可见性。**
   - Google 官方明确：AI Overviews / AI Mode 仍然依赖核心 Search 索引，页面必须可被抓取、索引并有 snippet；**llms.txt 被 Google Search 忽略**，结构化数据不是 AI 搜索的必需项，不能靠「GEO 特殊文件」替代基础 SEO（EVIDENCE G1–G3）。
   - 当前最大的 SEO 障碍不是内容，而是路由壳层：hash 片段不会形成可独立索引的 URL；Google 明确建议用 History API 而不是 fragment 切换内容（EVIDENCE G4–G6）。
   - 推荐把 **路径路由 + 静态 HTML 预渲染 + 每页 title/description/canonical/hreflang + sitemap/robots** 作为双语这轮的地基（或紧接着的最小阶段），这样后续 SEO/GEO 不需要二次迁移。llms.txt v2.1 + 每语言 Markdown 镜像保留给 AI agents，但单独计数，不把它当 Google 排名手段（EVIDENCE G7–G10）。

### 需要你拍板的 4 件事

| # | 决策 | 推荐 | 备选 |
| --- | --- | --- | --- |
| D1 | 默认语言与 URL | **English 根路径 + `/zh/` 前缀**（与 README 英文默认一致，利于开源/SEO/GEO；`x-default` 指向英文根） | 中文根 + `/en/`（照顾当前中文用户；SEO 不变，但默认权重在中文） |
| D2 | 这轮是否迁移到真实路径 | **是：真实路径 + 静态预渲染**（双语与 SEO 地基共用，避免二次迁移） | 先 hash SPA 双语，SEO 阶段再迁移（快，但要重做链接/元数据/快照） |
| D3 | 组件 i18n 做多少 | **核心轻量契约**：Provider `locale` + en / zh-CN 内置包 + 全量文案补齐 + NumberField 继承 locale | 只翻文档，组件 i18n 另起一轮 |
| D4 | 翻译范围与质量 | 39 页全量（含组件页、模式页、代码注释；可先英翻中/中翻英后人工校对），新增术语表 | 先翻首页/开始/核心组件，其余英文 fallback |

---

## 1. 问题与方法

**决策问题**：VisibleUI 下一轮的中英文支持，应该做成「组件库自带的语言套件」，还是「Provider 级轻量 i18n 契约 + 文档层双语」？同时如何让这轮决策不被后续 SEO/GEO 返工？

**证据方法**：本地源码与基线文档为一手证据；组件库 i18n 模式来自 Ant Design、MUI、React Aria/HeroUI、Mantine、Base UI 官方文档/源码；文档多语言来自 Next.js、Docusaurus、VitePress、Fumadocs；SEO/GEO 来自 Google Search Central 官方文档、llms.txt v2.1 提案、GEO 论文（KDD 2024）与 W3C/MDN 语言规范。详细 URL、日期、信心见 [`EVIDENCE.md`](EVIDENCE.md)。

---

## 2. 横向：成熟组件库怎么处理 i18n

| 实体 | 机制 | 文案覆盖 | locale / 格式化 | 方向 / RTL | 对 VisibleUI 的启示 |
| --- | --- | --- | --- | --- | --- |
| Ant Design | `ConfigProvider locale={zhCN}` + 官方 locale 包（约 70+ 语言）；`direction` ltr/rtl；date 库 locale 需另配 dayjs | 全组件内置文案 + aria/日期文案 | 通过 locale 包 + dayjs；不规范全局 Intl | `direction` + RTL 样式 | locale 包（按 BCP 47 命名）+ Provider 合并模式值得学 |
| MUI / MUI X | `createTheme({}, zhCN)` 的 locale 包 + `localeText` 每组件覆盖；DataGrid/DatePicker 有独立 localeText | 核心 + MUI X 各自 locale | 部分由组件自身；日期库依赖 | 需 `<html dir>` + theme `direction: 'rtl'` + stylis RTL 插件；Portal 需单独 `dir` | 组件级 localeText 作为最后覆盖层；RTL 是系统级工作 |
| React Aria / HeroUI v3 | `I18nProvider locale` + `useLocale()`；HeroUI 直接复用 React Aria；SSR 必须显式 locale | 30+ 语言内置文案/日期/数字/日历 | 深度集成 `Intl` + `@internationalized/date` | 内置 RTL、方向感知交互 | provider 同时给 locale 与 direction；SSR 不要用浏览器语言猜测 |
| Mantine | `DatesProvider settings={{ locale }}` + dayjs locale 模块；文本标签多数由应用传入 | 日期组件为主 | dayjs / Intl 格式化 | 无统一文本方向包 | 日期/格式库是单独一层；不要求所有组件库都自带完整 i18n 框架 |
| Base UI（VisibleUI 行为层） | 提供 `DirectionProvider`（RTL/LTR）与方向上下文，但没有文案目录 | 无翻译文案 | 部分工具带 locale | 已原生支持方向上下文 | VisibleUI 可复用 `DirectionProvider`；文案目录必须自己维护 |
| **VisibleUI 现状** | `VisibleUIProvider messages`（13 键）+ 局部 props；默认英文 | 覆盖 Alert/Dialog/Link/NumberField/Combobox/Toast/CodeBlock；DataTable/Select/Combobox 仍有英文默认不在 Provider | 仅 NumberField 单实例 `locale`/`format` | 无 `locale`/`dir` 上下文；CSS 有 9 处物理方向属性 | 基础覆盖链正确，但覆盖不全、无 locale 上下文；需要升级为核心契约而不是另起套件 |

**共识与分歧**

- 共识：**Provider + locale 包 + 局部 props 覆盖**是主流；**SSR 必须显式 locale**；语言包按 BCP 47 命名；日期/数字走 `Intl` 或标准格式库；RTL 需要独立的方向上下文与样式体系。
- 分歧：是否像 React Aria 一样自带 30+ 语言和完整日期系统；是否内置 `LanguageSwitcher`。多数组件库（Ant/MUI/React Aria）提供 provider/hook，而语言选择器通常是文档站或应用自己的 UI，不是组件库原语。
- 空白/注意：Base UI 只提供方向与少量 locale 工具，文案目录是 VisibleUI 自己的责任；当前可见的硬编码英文（尤其 DataTable）会让「天然多语言」变成假命题。

**组件层选项**

| 选项 | 做法 | 收益 | 代价/风险 | 结论 |
| --- | --- | --- | --- | --- |
| A. 不做 | 保持现状，文档自己翻 | 零改动 | 组件内置英文 Suisse 缺口长期存在；用户每接入一种语言都要自己接封 | 否决 |
| B. 核心轻量契约（推荐） | `locale` + 内置 `en`/`zh-CN` 包 + 完整消息键 + `NumberField` 继承 locale；不新增框架 | 体量小、零新依赖、可直接复用现有 `messages` 优先级；文档与应用都受益 | 需要一次全量文案盘点；RTL 仍未覆盖 | **采用** |
| C. 独立语言套件/完整 i18n 框架 | 另出包提供 `t()`、复数、日期、切换器、RTL 套件 | 名义上「全能」 | 与 next-intl/i18next/FormatJS 竞争；bundle 与维护翻倍；超出库的边界 | 否决（后续真有 DatePicker/多语言消费者再按需加） |

**对 VisibleUI 的具体建议（选项 B）**

- `VisibleUIProvider` 新增 `locale?: string`（BCP 47，默认 `en-US`；SSR 必须由应用显式传入）与可选 `direction?: "ltr" | "rtl"`；内部可包 Base UI `DirectionProvider`（方向样式后续补）。
- 导出 `zhCN`（或子路径 `@visible-ui/react/locale/zh-cn`）与 `enUS` 完整语言包；`messages` 仍是局部覆写，合并顺序：**组件局部 props > Provider `messages` > 当前 locale 语言包 > 英文默认**。
- 补齐组件自有文案：`DataTable`（`label`、`searchPlaceholder`、`searchLabel`、`clearSearchLabel`、`loadingLabel`、`retryLabel`、`emptyMessage`、`clearFiltersLabel`、`selectAllLabel`、`selectRowLabel(row)`、`previousPageLabel`、`nextPageLabel`、`pageSizeLabel`、`filter.allLabel`、硬编码 `aria-label="Page"` 等）、`Select.emptyMessage`、`Combobox.emptyMessage`/`loadingMessage`；参数化消息继续支持函数形态（参考现有 `selectRowLabel(row)`）。
- `NumberField` 的 `locale`/`format` 在未显式传时读取 Provider locale；不引入 polyfill，不复制 Intl。
- **方向支持另列**：先把 9 处物理方向 CSS 属性改为逻辑属性（`padding-inline-*` / `margin-inline-*`），接入 Base UI `DirectionProvider` 与 RTL 视觉/交互门禁，再对外声明 RTL；英文/中文都为 LTR，可在这个双语轮次之后做。
- 体量控制：语言包按子路径导出、`sideEffects` 保持 CSS-only；更新体积门禁（当前 JS gzip 18.95/20 kB 已经很接近上限，新增语言包需专门预算）。

---

## 3. 纵向：VisibleUI 文档与代码现状

| 维度 | 现状（证据） | 影响 |
| --- | --- | --- |
| 页面语言 | `apps/docs/src/pages` 43 个 `.tsx` 文件全部含中文；`index.html` 只有 `lang="zh-CN"` 与中文 meta（L9–L10） | 没有内容 locale 维度；英文用户无法阅读 docs |
| 站点 chrome | `App.tsx`/`PageBlocks`/`nav.ts` 的中文标签与文案直接写在组件里（L9） | 导航、搜索、404、Skip link、状态提示都需双语 |
| 路由 | `window.location.hash` + `hashchange`；Vite SPA；没有 per-route HTML/静态输出（L11） | hash URL 不适合多语言 SEO/GEO；每个页面只有同一份 HTML 壳 |
| 元数据 | 只有 `index.html` 一份 description/og；页面标题由 `document.title` 客户端更新（L10–L11） | Google 可渲染 JS，但静态 HTML/社交卡片/多语言 hreflang 都会缺失或错位 |
| llms | 单份中文 `llms.txt` + 39 个中文 Markdown（L13）；生成器基于浏览器渲染 + nav.ts | agents 只能拿到中文；无 per-locale llms；无 markdown alternate link relation |
| 组件文案 | Provider 13 键；DataTable/Select/Combobox 大量英文默认在组件内，DataTable 还硬编码 `aria-label="Page"`（L1–L6） | 「内建多语言」目前不成立；英文/中文应用都需要逐项手动传 props |
| locale/格式化 | 仅 `NumberField` 有 `locale`/`format`（L7） | 其他组件将来有日期/数字/相对时间时没有统一来源 |
| 方向/RTL | CSS 有 9 处物理方向属性（`padding-left/right`、`margin-left/right`）（L8）；未接 `DirectionProvider` | 英文/中文没问题，阿拉伯语等 RTL 会错位；需单独立项 |
| 字体 | serif/sans CJK 回退已包含 `Songti SC` / `PingFang SC` 等 | 中英文排印基础已经不错；英文/中文共用字体栈可继续验证行高差异 |
| README | 英文默认 + 中文镜像（手工维护） | 说明英文优先的公开定位已有先例；文档应与之一致 |

**结论**：文档双语要做的不是「加一个翻译表」，而是把**内容、chrome、元数据、llms、路由**都变成 locale-aware；组件 i18n 则是另一层的小修，不要把两件事混成一个「语言套件」。

---

## 4. 文档双语方案

### 4.1 路由与默认语言

成熟文档框架（Next.js、Docusaurus、VitePress、Fumadocs）高度趋同（EVIDENCE D1–D4）：

- **每语言独立 URL 路径**；默认语言通常**不带前缀**放在根路径，其它语言带前缀（如 `/zh/`）；`defaultLocale` 同时用于 `x-default`。
- **语言切换是可见的链接**，并且在每个页面有等价版本；不要让 Googlebot 依赖 cookie/`Accept-Language` 动态跳转（Google 多在美区抓取且常常不带 `Accept-Language`，动态语言自适应可能让某些变体无法被抓取）。
- 当前 VisibleUI 的 hash SPA 无法稳定产生可索引的多语言 URL；把双语建在 hash 上后面几乎一定要重做链接、canonical、hreflang 与静态 HTML。

**推荐**：`/`（英文默认）与 `/zh/`（简中）真实路径；x-default 指向英文；语言切换保留当前页面路径（`/components/button` ↔ `/zh/components/button`）；旧 `#/slug` 链接在客户端做一次兼容跳转（hash 不会到达服务端，只能前端重定向）。若你更希望中文为根默认，可整体翻转配置，但不要混用「中文根 + 英文有前缀 + x-default 指中文」之外的第三种形态。

### 4.2 内容与交互演示拆分

当前页面是「React 组件 + 中文文案 + 交互状态」混写。直接复制整套页面做双语会产生双份状态逻辑与双份 bug，不可取。

推荐目录/契约（示意）：

```text
apps/docs/src/
  content/            # 每页的本地化文案与元数据（typed dict；en / zh-CN）
    start/quick-start.ts
    components/button.ts
    ...
  pages/              # 单份页面结构与交互组件，从 content 读取文案
  chrome/             # 导航/搜索/404/页脚/语言切换字典
  i18n/               # locale 定义、路由映射、useDocsLocale
```

- 代码示例、Demo 状态与交互逻辑只写一份；页面文案、标题、摘要、Do/Don't、A11y 说明、章节描述进 locale 内容文件。
- 导航 `nav.ts` 的 `label/summary/keywords` 双语；搜索按当前 locale 检索或跨语言标注（先按 locale）。
- 术语表统一（例如 `token`、`pattern`、`component`、`transform` 等）；翻译原则与中文排版规范进 CONTRIBUTING。
- **一致性门禁**：所有 locale 的 slug 集合相同；每页必须有 title/description/正文；站内链接逐个解析；`llms` 每页两语言同步；缺翻译直接失败（或用显式 `pending` 标记，不允许静默 fallback 混排）。现有 `docs:check` 可扩展，不需要新增框架。

### 4.3 静态预渲染 / 文档栈选择

| 方案 | 做法 | 优点 | 代价 | 结论 |
| --- | --- | --- | --- | --- |
| **A. 保留自建 Vite + 静态预渲染（推荐）** | 路径路由；构建时对 2 × 39 个路由用 React SSR/静态预渲染生成 HTML（标题、meta、正文、hreflang、canonical 已在首屏 HTML）；Vercel 输出静态目录/重写 | 保留「用 VisibleUI 自己搭文档」的独特性、现有全部演示与视觉基线；无需迁移 UI | 需要把 `window.location`/localStorage/懒加载改为可预渲染的入口；需要构建脚本与路由清单 | **采用** |
| B. 迁 Next.js App Router | 用 `[lang]` segment + `generateMetadata` + 静态生成；现有 React 组件可直接用 | SEO/RSC 生态成熟；i18n 路由官方支持 | 迁移 43 个页面、Playwright、Vite 构建、自定义 shell；维护两套构建心智 | 备选（若后续文档规模/动态需求变大） |
| C. 迁 Astro Starlight / Fumadocs / VitePress | 静态优先、内置 i18n | 开箱即用的 docs SEO/i18n | 放弃自建 React 文档壳与交互示范体验，等于重写文档站；与 VisibleUI 自身组件叙事冲突 | 不推荐 |

> 关键取舍：A 的工作量与「双语内容抽取」重叠，可以一次完成「内容 locale 化 + 路径/静态输出」；若选 B/C，会把当前一轮变成文档站迁移项目，成本最高。

### 4.4 llms / Markdown

- 每语言一份 `llms.txt`（如 `/llms.txt`、`/zh/llms.txt`）与对应 Markdown 页面；当前 `/llms/<slug>.md` 结构可以保留并加 locale 前缀。
- llms.txt 提案 v2.1（非标准组织标准）建议页面用 `<link rel="alternate" type="text/markdown">` 指向 Markdown 版本，`rel="describedby"` 指向覆盖它的 `llms.txt`，可在 HTML `<head>` 或 HTTP `Link:` header 提供；把 `Base URL` 写入 `llms.txt` 更利于解析（EVIDENCE G7–G8）。
- 注意：**Google Search 明确不使用 llms.txt**；它服务于 coding agents 和其他 AI 客户端，是 GEO/agent 体验层，不要把它当 Google 排名或 AI Overviews 的开关（EVIDENCE G1）。

---

## 5. SEO / GEO 后续建议（与你说的「最后可能需要」对齐）

### 5.1 现状瓶颈（先修地基）

| 瓶颈 | 为什么重要 | 最小修复 |
| --- | --- | --- |
| hash 路由（`#/slug`） | Google 不把 fragment 当独立页面；SPA 链接发现/渲染成本高；无法为每页提供稳定的 canonical/hreflang | History API/真实路径 + 静态 HTML（见 4.3） |
| 单一 `index.html` 元数据 | 每页 title/description 不静态存在，社交分享卡片退化；多语言无法标注 | 每路由/每 locale 输出 `<title>`、description、canonical、og/twitter、`<html lang>` |
| 无 hreflang / x-default | 多语言版本可能被当成重复或错误语言展示；Google 要求双向、绝对 URL、自引用 | 每页成对输出 `link rel="alternate" hreflang="en|zh-CN|x-default"`；构建时校验互指 |
| 无 sitemap/robots | 发现效率与多语言版本清单元数据 | `sitemap.xml`（含 `xhtml:link` 语言变体）、`robots.txt`（指向 sitemap） |
| 动态语言重定向 | Googlebot 通常从美区抓取且不带 `Accept-Language`；按浏览器语言自动跳转可能漏抓 | URL 决定语言；默认根为英文；语言切换是可见链接；可在客户端提供建议但不强制跳转 |

### 5.2 路线（P0 → P2）

- **P0 可索引地基（建议并入双语轮次）**
  - 真实路径 + 静态预渲染（英文默认 `/`、中文 `/zh/`）；错误页返回正确状态/`noindex`；可抓取的内部 `<a href>`。
  - 每页 title/description/OG/Twitter/canonical/`html lang`；hreflang + x-default 双向校验；sitemap.xml + robots.txt。
  - 结构化数据（可选但建议）：`WebSite` + `SoftwareApplication`/`SoftwareSourceCode` + 页面级 `TechArticle`/`BreadcrumbList`，只写真实信息（Google 说 AI 搜索不需要特殊 schema，但有助于富结果与实体理解，EVIDENCE G1）。
- **P1 agents/GEO 层**
  - per-locale `llms.txt` + 每页 Markdown 镜像；按 v2.1 在 HTML/headers 添加 `rel="alternate" type="text/markdown"` 与 `rel="describedby"`；给 `llms.txt` 写 `Base URL` 与简明摘要。
  - 明确 robots 策略（Googlebot、必应、以及 GPTBot/ClaudeBot/PerplexityBot 等 AI 抓取者；Google-Extended 是训练/ grounding 控制而非排名信号，按你的开放意愿配置）；不要为了 GEO 伪造内容或生成大量变体（Google 官方明确反对 scaled content abuse）。
- **P2 内容与衡量**
  - GEO 论文（KDD 2024）在受控 benchmark 中发现加入引用、引文、统计等优化能提升生成引擎可见性（最高约 40%，仅指其实验设置）；**不要照搬成「写数据就涨」**。对 VisibleUI 更成立的是：每页开头一句话答案、真实 API/代码示例、可核验版本与边界、术语一致、来源可引用、及时更新（EVIDENCE G2–G3）。
  - 衡量：Search Console 索引/查询/覆盖与「Generative AI performance」报告（官方支持）、Bing Webmaster、Vercel/服务器日志看 llms/Markdown 拉取与引用；用真实查询测试 ChatGPT/Claude/Perplexity 等是否引用正确页面（记录为定性实验，不当 KPI 承诺）。
  - 性能：静态 HTML + 现有小体积代码；继续跑 a11y/视觉/体积门禁；Core Web Vitals 在真实域名上测量。

---

## 6. 推荐路线（如果确认，可据此写 Blueprint）

**范围建议：把「文档双语 + 路径/静态预渲染」作为一条主线；组件 i18n 作为同一轮的小里程碑；SEO/GEO 的增强项在轮次后半段或下一轮，但 URL/预渲染地基不后移。**

| 里程碑 | 内容 | 验收（可检查） |
| --- | --- | --- |
| M0 决策冻结 | 确认 D1–D4；确定生产域名（canonical/hreflang 需要）；术语表与默认语言 | 决策记录进 ADR/Blueprint |
| M1 组件 locale 契约 | `VisibleUIProvider locale` + `en` / `zh-CN` 语言包 + 补齐 DataTable/Select/Combobox 等全部组件自有文案；`NumberField` 继承 locale；保留覆盖链与 SSR 显式 locale | 单测：两语言切换、局部 props 优先、SSR 输出稳定；体积门禁更新；文档 Contracts/可访问性页更新 |
| M2 文档内容双语化 | 43 页文案抽取到 locale 字典 / 或按页面同构翻译；导航、搜索、404、skip link、代码注释、代码块 Label；术语表；页面头描述保持一句话 | locale slug 集合一致、无缺页；双语 `docs:check`；M1 之外不混入组件逻辑 |
| M3 路径 + 静态预渲染 | 从 hash 路由迁到 `/` 与 `/zh/...` 路径；构建时预渲染每页 HTML；旧 hash 链接客户端重定向；404 页面 | 关闭 JS 后仍能读到首屏内容与链接；每页 `<html lang>`/title/description/canonical/OG 静态存在；hreflang 双向检查通过；E2E/视觉两语言全绿 |
| M4 SEO/GEO 收尾 | sitemap.xml + robots.txt + JSON-LD；per-locale `llms.txt` + Markdown 链接关系；Search Console/Bing 提交清单（需要你的账号权限时列清步骤） | hreflang 自检脚本 0 错；llms 两语言同步；Lighthouse SEO/可访问性基线；线上提交与收录观察记录 |
| 后续单列 | RTL/方向支持（逻辑属性 + `DirectionProvider` + RTL 门禁）；日期组件与 Intl 梳理；组件库 30+ 语言扩展（按真实需求） | 独立 Blueprint，不阻塞 en/zh |

**为什么不等 SEO 阶段再做路径/预渲染？** 双语文档要求每种语言都有独立 URL 和元数据；hreflang/canonical/llms 映射都依赖稳定路径。先做 hash 双语等于把翻译资产挂在错误的 URL 契约上，后续要重做链接、截图、E2E 与跳转。把 URL 契约一次定对，是这次调研最重要的架构结论。

---

## 7. 风险、反例与未解问题

- **翻译维护成本翻倍**：43 页双语后，每次 API/文案修改都要同步两套；必须用一致性门禁 + 术语表 + 明确「源语言优先」流程；机器翻译直出会损害可信度（Google 也反对为 SEO 生成低价值变体）。
- **默认语言选择是产品判断，不是纯技术问题**：仓库与 README 当前英文默认，但现有文档用户与维护者是中文；需要你确认 D1。无论选哪种，配置要单点化，未来可翻转。
- **静态预渲染改造可能碰到 window/hydration 问题**：现有 `App.tsx` 使用 `window.location.hash`、`localStorage`、`matchMedia`、懒加载；M3 需要把首屏渲染与客户端水合拆开（locale 与路由都显式传入，SSR 不猜浏览器语言）。
- **llms.txt 不是 Google 排名因素**：Google 官方明确忽略它；它仍对 agents/非 Google AI 有价值，但效果取决于真实 agent 使用与内容质量，无法用 Google 排名验证。
- **GEO 证据边界**：KDD 论文的 40% 提升是受控 benchmark 结果，不等于在所有生成引擎、所有领域可复现；不承诺排名/引用量。
- **RTL 未验证**：当前只有 LTR 双语需求；若未来加阿语/希伯来语，需要 CSS 逻辑属性与方向组件专项。
- **CI/线上部署未验证的部分**：研究阶段未修改代码；真实域名、Search Console 权限、Vercel 部署与抓取效果需在 M3/M4 实际验证。
- **未覆盖的样本**：未逐一实测 Arco/Semi/TDesign 等国内库的 locale 实现；Ant Design 作为代表已覆盖；如后续要补全横向样本可在 Shape 前追加。

---

## 8. 建议你现在确认

1. **D1 默认语言**：English root + `/zh/`（推荐）还是中文 root + `/en/`？
2. **D2 路由**：这轮是否一起做真实路径 + 静态预渲染（推荐）？
3. **D3 组件 i18n**：这轮一起做核心 locale 契约 + en/zh-CN 语言包（推荐），还是先只做 docs 双语？
4. **D4 翻译范围**：39 页全量一起做，还是先做「开始 + Foundations + 核心 10 组件」再滚动补齐？
5. 生产域名（canonical/hreflang 用）与是否同意后续做 sitemap/robots/结构化数据/llms 双语。

确认后我会按 M0 → M1/M2/M3/M4 写蓝本并进入 Forge；本轮未改业务代码。
