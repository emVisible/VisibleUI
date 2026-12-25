# VisibleUI 文档站 SEO / GEO 运维说明

> 适用版本：双语文档 + 静态预渲染（`docs/internal/blueprint-i18n.md`）。
> 站点构建产物在 `apps/docs/dist/`；本地门禁见文末。

## 1. 构建与部署前置

- **生产域名**：设置环境变量 `SITE_URL`（例如 `https://docs.example.com`，不要带尾斜杠）。它用于生成每页 `canonical`、`hreflang`、`x-default`、`sitemap.xml` 与 `robots.txt` 的绝对 URL。未设置时本地默认 `http://localhost:4173`（**不要**把 localhost 构建直接用于生产收录）。
- **构建命令**：`pnpm build`（或 `pnpm --filter @visible-ui/docs build` 在包已构建后运行）。`apps/docs` 的构建会先 `vite build` 再 `vite build --ssr` + `node scripts/prerender.mjs`，不需要浏览器或外网；输出 `dist/` 下的静态 HTML。
- **输出目录**：`apps/docs/dist`（Vercel 项目若以 `apps/docs` 为 Root Directory，Output Directory 为 `dist`；若以仓库根为项目，请确保输出/重写指向 `apps/docs/dist`）。目录式路由 `/components/button`、`/zh/components/button` 由静态服务器直接返回 `index.html`；未知路径应返回 404（`404.html`，中文 404 在 `zh/404.html`，可在 Vercel routes 中按 `/zh/*` 映射到 404 状态）。
- **静态文件检查**：`dist/llms.txt`、`dist/zh/llms.txt`、`dist/llms/<slug>.md`、`dist/zh/llms/<slug>.md`、`dist/sitemap.xml`、`dist/robots.txt`、`dist/404.html`、`dist/zh/404.html` 应存在。
- **UTF-8 响应头**：直接打开 `/llms.txt`、`/zh/llms.txt` 与 `.md` 页面不能乱码。本地 dev/preview 由 `apps/docs/vite.config.ts` 返回 `text/plain; charset=utf-8` / `text/markdown; charset=utf-8`；`apps/docs/vercel.json` 在 Vercel 以 `apps/docs` 为项目根目录时设置同等响应头。若用其他静态托管或仓库根目录部署，请在托管侧为 `*.txt`（llms 索引）与 `/llms/**/*.md` 配置同样 charset。

## 2. 发布后验证清单（需主人账号权限）

1. **Search Console**：添加/验证站点域名（DNS 或 HTML 文件验证），设置默认 URL 前缀；提交 `sitemap.xml`；等待「网页」报告抓取 80 个 URL（40 × en / zh-CN）。
2. **Bing Webmaster Tools**：导入 Search Console 或添加站点，提交同一 sitemap。
3. **抽查索引**：用 URL Inspection 检查 `/`、`/zh`、`/components/button`、`/zh/components/button`；确认 HTML 正文、canonical、hreflang、snippet 与页面语言一致。
4. **AI 搜索/AI 摘要**：Search Console 的「Generative AI performance / Insights」报告（上线并产生曝光后）观察主题与引用页面；记录日期与结论，**不以排名或引用量做承诺**。
5. **robots/AI 抓取策略**：`robots.txt` 默认 `Allow: /` 并声明 sitemap；如需限制训练型抓取，由主人决定在 robots.txt 添加相应 token（如 `Google-Extended`、`GPTBot` 等），不要阻止 Googlebot 抓取文档。`llms.txt` 仅供 agents 使用，Google Search 官方明确忽略它，不会影响 Google 排名。
6. **外部链接/分享**：用社交分享调试器抽查首页与一个组件页的 OG 标题/描述/URL；确认 `SITE_URL` 非 localhost。
7. **性能基线**：对 `/`、`/zh`、`/components/data-table`、`/zh/components/data-table` 跑 Lighthouse（移动 + 桌面）记录 SEO / Accessibility / Best Practices / Performance 分数与日期；若暂无 Lighthouse CLI 可稍后用浏览器 DevTools 或 CI 补，记录未执行原因。
8. **日志观察**：在 Vercel/服务器日志中检查 `/llms.txt`、`/llms/*.md`、`/zh/llms/*` 的 200 响应与 agent 抓取来源（仅观察，不据此保证收录）。

## 3. 本地门禁（每次改动后）

```bash
SITE_URL=https://docs.example.com pnpm build
pnpm --filter @visible-ui/docs typecheck
pnpm check:size
pnpm docs:check
pnpm check:style-prompt
pnpm check:seo
pnpm check:i18n
pnpm --filter @visible-ui/docs test:e2e
# 或统一：pnpm check（使用默认 localhost 生成 head；生产构建请显式传 SITE_URL）
```

- `check:seo` 扫描 80 页静态 HTML：`<html lang>`、title/description、canonical、OG、`hreflang`（en / zh-CN / x-default 双向）、Markdown alternate/describedby、JSON-LD 可解析、SSR 正文、sitemap 80 URL 与 hreflang、robots、404 noindex。
- `check:i18n` 扫描双语言主内容：英文页无 CJK、中文页存在中文；`check:style-prompt` 校验风格提示词引用与英文提示词无 CJK（`check:i18n` 会跳过 `<pre>` 内容）；`docs:check` 验证 80 篇 Markdown + 2 个 `llms.txt` 与源同步、244 条站内链接有效。
- 修改路由/文案/元数据后不要手改 `apps/docs/public/llms*`；运行 `pnpm build && pnpm docs:generate` 再跑 `docs:check`。

## 4. 已知边界

- `SITE_URL` 未配置时生成的是 localhost canonical/URL；上线前必须配置生产域名。
- 单页静态托管对未知 `/zh/...` 路径的 404 页面选择依赖平台/重写；本地 `vite preview` 只返回根 `404.html`。
- `llms.txt` 是社区提案（v2.1），不是 W3C/搜索引擎标准；Google Search 明确不使用它。
- 未实现 RTL/其他语言；英文/中文为仅有的两个 locale。
- GEO/排名结果不可保证；本清单只保证可索引结构、元数据与测量入口。
