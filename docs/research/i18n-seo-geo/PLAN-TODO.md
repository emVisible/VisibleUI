# VisibleUI 中英文支持、语言套件与 SEO/GEO 调研 · Plan / Todo

> 日期：2026-12-23 · 状态：已完成（未改业务代码）
> 类型：recon `full`（横向组件库/文档框架 + 纵向 VisibleUI 现状 + 方向决策）
> 基线：VisibleUI `main` `7f4b546`（30 组件 / 39 文档页）
> 产出：[`REPORT.md`](REPORT.md) · [`EVIDENCE.md`](EVIDENCE.md)

## 0. 决策问题卡

```text
问题：VisibleUI 下一轮加中英文支持时，应该只翻译文档，还是把语言能力做成组件库的专用组件/套件，
并让双语架构同时为后续 SEO/GEO 打好地基？

要做的决定：
  - 是否做「语言功能组件或套件」，做到哪一层（LanguageSwitcher / Provider locale / 语言包 / 完整 i18n 框架）
  - 文档多语言的默认语言、URL 策略、内容组织方式
  - 中英文支持这轮是否同时做路径路由/静态预渲染，还是先 hash SPA 再迁移
  - SEO/GEO 后续的优先级、边界与可验证指标

范围：
  包含：VisibleUI 组件文案/方向/格式化现状；Ant Design、MUI、React Aria/HeroUI、Mantine、Base UI 的 i18n 机制；
  Next.js、Docusaurus、VitePress、Fumadocs 的多语言与路由；Google SEO/hreflang/JavaScript SEO/AI 搜索指南；
  llms.txt v2.1 提案；GEO 原始论文与 W3C/HTML lang 规范。
  不查：具体翻译文案本身；TMS/翻译供应商选型；付费 SEO 工具；没有证据的「GEO 排名秘籍」。

维度：组件 owning copy 的覆盖与覆盖链；locale/格式化上下文；RTL/方向；语言切换归属；
  URL/路由/默认语言；内容与交互演示拆分；可索引 HTML/元数据/hreflang/sitemap；llms/agents；评估指标。
时间盒与来源预算：一轮桌面调研；关键结论 ≥2 个独立来源（官方规范/源码 + 独立解释）；
  官方文档优先，论文只按原文结论引用，不把厂商营销当事实。
证据门槛：组件/文档现状以本地代码为准；外部结论给出 URL、检索日期/版本、信心与未验证项。
产出：REPORT.md（结论先行、横向矩阵、纵向拆解、方向取舍、分阶段计划）、EVIDENCE.md（证据账本）。
```

## 1. 研究问题（MECE）

1. **组件文案**：VisibleUI 内置英文文案分布在哪些层？Provider 覆盖是否完整？
2. **语言契约**：locale、direction、数字/日期格式化由谁提供？和 Base UI 的边界在哪里？
3. **套件与否**：语言切换、消息格式、语言包应该进组件库，还是留在应用/文档层？
4. **文档双语**：默认语言、URL/路由、内容与演示如何分离；怎样做双语一致性门禁？
5. **SEO 地基**：当前 hash SPA 的索引/抓取限制；真实路径、静态渲染、元数据、canonical、hreflang、sitemap 的优先级。
6. **GEO / agents**：llms.txt、Markdown 镜像、结构化数据对 Google Search 与 AI agents 分别有什么作用，哪些是误区？
7. **节奏**：这轮先做什么、哪些可以后置；如何验证不是「翻译了但不可维护」。

## 2. 执行计划与核销

- [x] 固定 VisibleUI 现状：`provider.tsx`、30 组件内默认文案/硬编码英文、CSS 方向属性、NumberField 的 `locale`/`format`。
- [x] 固定文档现状：43 个页面文件全部含中文、`<html lang="zh-CN">`、hash 路由、单语 llms、无 sitemap/robots/hreflang。
- [x] 横向比较 5+ 个组件库的 i18n 机制（Ant Design / MUI / React Aria + HeroUI / Mantine / Base UI）。
- [x] 横向比较文档框架多语言方案（Next.js / Docusaurus / VitePress / Fumadocs）。
- [x] 查 Google 官方：多语言站点、hreflang/x-default、JavaScript SEO 与片段路由、AI 搜索优化指南。
- [x] 查 llms.txt v2.1 提案与 GEO 原始论文，记录提案性质与适用边界（Google 明确不使用 llms.txt）。
- [x] 写出 3 个组件 i18n 方向选项与 3 个文档路由方案，给出推荐和不做清单。
- [x] 写出后续 SEO/GEO 分阶段建议、可验证项与待主人拍板的问题。
- [x] 质量门自检：事实/推断分开；关键外部结论有来源；反例与局限进报告；未验证项单列。
