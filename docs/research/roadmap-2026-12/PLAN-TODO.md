# VisibleUI 后续路线调研 · Plan / Todo

> 日期：2026-12-23 · 状态：已完成
> 类型：recon `full`（横向全景 + 纵向拆解 + 方向决策）
> 前置：[`../PLAN-TODO.md`](../PLAN-TODO.md)、[`../REPORT.md`](../REPORT.md)、[`../../blueprint-v0.2.md`](../../blueprint-v0.2.md)

## 0. 决策问题卡

```text
问题：VisibleUI 在 v0.2（21 个组件、单一 DTCG 令牌源、Base UI + 自有 CSS、Web-first、自建陈列室）之后，下一阶段应优先建设哪些架构能力、组件族、质量门禁与生态接口，才能在保持独有气质的同时吸收高级组件库的成熟模式，而不在后期返工？
要做的决定：
  - 后续 1–3 个版本的主线优先级（架构补强 / 组件扩张 / 跨端 / 分发生态）
  - 哪些国际与国内组件库的机制值得借鉴、哪些明确不学
  - VisibleUI 应放大的独有特点与不可交换的边界
  - 性能、RSC、无障碍、i18n、白盒组合、文档与 AI 可读性的落地次序
范围：
  包含——VisibleUI 现状一手证据；国际与国内代表性组件库/设计系统（gluestack v5、shadcn/ui、
  Base UI、React Aria、Radix、HeroUI、Mantine、Chakra、Ant Design、Arco、Semi、TDesign、
  NutUI/Vant、Tamagui 等）；Web 性能与 RSC 标准；可访问性与 i18n 标准；历史设计方法
  （Rams、Swiss grid、Pattern Language、材分制、平台 HIG/CUA）与设计系统治理经验。
  不查——具体业务页面改版；商业定价与采购；未公开的内部实现；任何需要登录/付费墙的内容。
维度：定位与差异化；架构与白盒 API；样式/token/主题；性能与打包；RSC/SSR；无障碍与 i18n；
  表单与数据交互；组件目录与 pattern 文档；跨端；发布/分发/文档/AI 就绪；历史与科学依据。
时间盒与来源预算：一轮深度桌面调研；每类对象 3–6 个可复查来源；优先官方文档、源码、标准与原始论文，
  二手分析只作解释；国内外对象都覆盖，记录反例与未验证项。
证据门槛：关键结论至少 2 个独立来源（或明确说明为什么只有单一/厂商自述）；
  代码/构建事实以本地源码与实测为准；历史经验与现代实证分开标注。
产出：
  - PLAN-TODO.md（本文件：先计划、后核销）
  - EVIDENCE.md（证据账本）
  - REPORT.md（含横向矩阵、纵向拆解、方向选项、推荐路线、未解问题与下一步）
```

## 1. 研究问题（MECE）

1. **定位**：VisibleUI 与「通用企业级组件库」的差异是什么？哪些独有特点应成为路线主轴？
2. **白盒架构**：Compound/Slots、Headless、`asChild`/`render`、样式覆盖边界与源码可控性，哪些值得采用？
3. **性能与交付**：tree-shaking、subpath exports、CSS 体积/运行时、RSC 边界、SSR、字体与动画预算，先做哪些？
4. **Token 与主题**：单一 DTCG 源、组件级 token、CSS 变量、对比度门禁如何演进？
5. **包容性**：无障碍、i18n、字符串注入、RTL/中文排版、减少动效，哪些是组件 API 契约？
6. **表单与数据**：表单状态集成、字段级错误、DataGrid/虚拟滚动、日期/命令面板，做与不做的判据？
7. **跨端**：Web-first + RN token 同源 vs Universal runtime；什么条件下推进 RN 组件？
8. **生态与治理**：copy-to-own/CLI/registry、AI-ready、文档、版本策略、维护成本；哪些是虚荣，哪些是复利？
9. **历史与反例**：传统设计/工程方法提供什么启发？历史与现在的失败案例（性能、可访问性、维护）是什么？

## 2. Plan（执行步骤）

1. **固定本地事实**：记录 VisibleUI v0.2 的组件、包结构、导出、构建产物、测试与文档基线。
2. **横向扫描**：选取国际与国内代表性对象，逐一到官方/源码/标准取证，覆盖上述维度。
3. **纵向拆解**：深挖 4 类代表路线（白盒 copy-to-own、headless 原语、样式系统、universal/跨端），
   写清可迁移模式、前提与不可照搬处。
4. **现代标准与实证**：RSC/Next、Core Web Vitals、package exports、CSS layers/content-visibility、
   WCAG 2.2/APG、DTCG 2025.10、i18n 与表单工程。
5. **历史与传统**：From CUA/早期 HIG 到 Web 设计系统；Rams/Vignelli/Pattern Language/材分制；
   区分规范主张、传统经验与受控实证。
6. **写证据账本**：EVIDENCE.md 记录 claim、来源、日期、类型、信心、局限。
7. **对比与收敛**：实体 × 维度矩阵；共识/分歧/空白；2–4 个方向选项与推荐路线。
8. **产出报告**：REPORT.md 结论先行、路线分层、v0.3/v0.4/v0.5 建议、90 天验证项、未解问题。
9. **质量门自检**：关键结论 ≥2 来源、有反例与局限、历史与现代分开、推断标明、文档简约清晰。

## 3. Todo

- [x] T1 本地现状：VisibleUI 包、组件、导出、产物、测试与文档基线
- [x] T2 国际横向：gluestack v5、shadcn/ui、Base UI、React Aria、Radix、HeroUI、Mantine、Chakra、Ant Design
- [x] T3 国内横向：Arco Design、Semi Design、TDesign、NutUI、Vant
- [x] T4 跨端与样式替代：Tamagui、NativeWind/UniWind、MUI/Pigment CSS、Ark UI（StyleX/Vanilla Extract 未单独展开，作为后续实测备选）
- [x] T5 现代标准/实证：RSC、Core Web Vitals、exports/tree-shaking、CSS layer/content-visibility、WCAG/APG、i18n、表单
- [x] T6 历史/传统：CUA/HIG、Rams、Swiss grid、Pattern Language、材分制、GOV.UK/USWDS 等治理经验
- [x] T7 证据账本 EVIDENCE.md
- [x] T8 横向矩阵 + 纵向拆解 + 方向选项
- [x] T9 完成 REPORT.md 与 PLAN-TODO 核销
- [x] T10 自检与排版清理

## 4. 产出与核销说明

- 产出：[`REPORT.md`](REPORT.md)（结论、历史/现代依据、横向矩阵、纵向拆解、现状缺口、方向选项与 90 天验证计划）、[`EVIDENCE.md`](EVIDENCE.md)（L/I/C/S/H 五组证据、局限与未验证项）。
- 结论：推荐方向 A「契约先行的白盒 Web 设计系统」；v0.3 先补 RSC/导出/契约/CSS 层/表单/i18n 与门禁；不追组件数量，不整体照搬 Tailwind/NativeWind/universal/copy-to-own。
- 未完成/未验证：未改代码；未建 Next/RSC 夹具；未测单组件真实导入体积；未做真实读屏/跨浏览器测试；StyleX/Vanilla Extract 等编译期样式方案只作备选未逐一取证。以上列入 REPORT §7 与后续验证项。
