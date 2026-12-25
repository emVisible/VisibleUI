# VisibleUI 调研 · Plan / Todo

> 状态：已完成（2026-12-22）  
> 需求修订（2026-12-22）：主人明确**不设三种主题预设，统一为一种主题风格**（Light / Dark 两模式）；REPORT §0/§4.2/§6.1–§6.8/§8 已按单一统一主题 Visible 修订。  
> 做法：`recon` full（横向全景 + 纵向拆解 + 方向判断），谋定后动。  
> 产出目录：`~/Self/VisibleUI/docs/internal/research/`

## 0. 决策问题卡

```text
问题：个人跨端 UI 组件库 VisibleUI 应该长成什么样子，才能在「个人长期复用 / 多端一致 /
      高审美与交互质量 / 可开源」四个要求下同时成立，而不是变成第三套散落的 CSS？
要做的决定：定位与边界、设计语言与主题体系、跨端架构与包边界、组件/资产目录、
      文档站（WebUI）形态、质量门禁与长期维护机制、v0.1 的切法。
范围：包含——Ametrine / Stoa / Axis 三个参考仓库的现有 UI 体系；现有主流设计系统与
      组件库（国际 + 国内）；无障碍与设计令牌标准；React / React Native / Astro 技术栈；
      排版、色彩、动效、交互与设计系统维护方法的历史脉络与现代证据。
      不查——具体业务页面改版方案；某个商业产品的付费条款；从现在开始写组件实现。
维度：定位与目标；视觉语言与令牌；字体与排版；色彩与主题；组件与状态；交互与动效；
      跨端架构与分发；文档站与验收；资产体系；维护与开源治理。
时间盒与来源预算：本轮深度调研；25–40 个一手/二手高质量来源 + 三个本地参考仓源码证据；
      关键事实至少 2 个独立来源或明确标注单一来源/局限。
证据门槛：官方文档、标准、原始论文/书、源码/配置为一手；社区讨论仅作信号。
产出：PLAN-TODO.md（本文件）、REPORT.md（决策报告）、EVIDENCE.md（证据账本）、
      README.md（项目入口）；按需补充 TOKENS-NOTES / 组件清单。
```

## 1. Plan（研究设计）

### 1.1 纵向：先看清自己的三个参考仓

- [x] Ametrine Web（React 19 + Vite + Tailwind v4 + CSS 变量语义令牌）的令牌、组件、
      排版、状态、可访问性写法与缺口
- [x] Ametrine Amy Mobile（Expo / React Native / Reanimated / react-native-svg）的
      主题同源与跨端复用现状
- [x] Stoa Web（React 19 + Vite + 单文件 CSS，暖黑 / 直角 / 高密度 / 等宽数字）
- [x] Axis Docs（Astro + LESS，tokens / themes / prose / motion 分层，编辑式衬线排版）
- [x] 三仓共性、冲突、已踩过的坑（对比度 / 焦点环 / reduced-motion / 死令牌 / 双 h1 / 断点）

### 1.2 横向：外部全景与历史纵深

- [x] **传统与经典**：Swiss/国际主义网格、Bringhurst/Tschichold 排版、Bauhaus、
      Dieter Rams、Vignelli、Isotype、Christopher Alexander 的模式语言；
      中国传统营造模数（《营造法式》材分制）与中文排版传统；能迁移/不能迁移各是什么
- [x] **现代标准与科学**：WCAG 2.2、WAI-ARIA APG、W3C Design Tokens（DTCG）、
      CSS 现代特性（OKLCH、color-scheme、容器查询、View Transitions）；
      认知与人因（Fitts、Hick-Hyman、Cowan 工作记忆、Gestalt、Norman、认知负荷）；
      动效与可访问性研究（reduced motion、动画频率与时长）
- [x] **国际主流设计系统**：Apple HIG、Material 3、Fluent 2、Carbon、Spectrum、
      Polaris、Primer、USWDS、GOV.UK Design System
- [x] **国内外组件库**：Radix / React Aria / Base UI / Ark UI / shadcn/ui / Mantine /
      Chakra；Ant Design / Arco / Semi / TDesign / NutUI / Vant / Ant Design Mobile
- [x] **跨端方案**：Tamagui、gluestack-ui、NativeWind、Expo UI、React Native 样式与
      主题方案、@shopify/restyle；tokens 的单一事实源（Style Dictionary / DTCG /
      Tailwind v4 theme / CSS vars / RN theme）
- [x] **文档与工程**：Storybook / Astro Starlight / Fumadocs / 自建 Vite 文档站；
      Playwright / axe-core / Chromatic / Vitest；Changesets / pnpm workspace / 包边界

### 1.3 专题收敛

- [x] 设计语言综合：Ametrine（冷中性 + 紫强调 + 圆角轻阴影）如何与 Stoa（暖黑直角
      无阴影高密度）和 Axis（暖纸编辑衬线）共存而不互相抹平
- [x] 令牌架构：三层（原始值 → 语义 → 组件）、Light/Dark 两模式（单一统一主题 Visible；按主人补充不设多套主题预设）、高对比（P1）、令牌层保留 ColorsPreset 能力、别名与弃用
- [x] 组件与资产目录：Core / Typography / ColorsPreset & Themes / 图标 / 插图 /
      品牌标记 / 模式与模板；状态（hover/focus/active/selected/disabled/loading/empty/error）
- [x] 动效系统：频率决策、时长/缓动/弹簧、进入/退出、降级与 `prefers-reduced-motion`
- [x] 交互与布局：间距刻度、圆角、层级、栅格、密度模式、响应式/安全区、键盘与 IME
- [x] 文档 WebUI：作为「可触摸的组件陈列室」的架构与功能清单
- [x] 质量门禁与维护：对比度门禁、视觉回归、a11y 自动检查、版本策略、贡献/发布流程

### 1.4 收束与出口

- [x] `EVIDENCE.md` 证据账本（claim | 来源 | 日期/版本 | 类型 | 信心 | 备注）
- [x] `REPORT.md` 决策报告（结论先行；纵向拆解；横向矩阵；2–4 个方向选项；推荐；
      v0.1 范围；风险与未解问题；下一步验证）
- [x] `README.md` 项目入口（给未来自己和贡献者）
- [x] 质量门自检：至少 2 个独立来源 / 有反面证据与局限 / 事实与推断分开 /
      国内与国外、历史与现代、传统经验与科学论证均有覆盖

## 2. Todo（执行顺序）

1. 读三个参考仓：样式入口、令牌、组件清单、移动端主题、已有设计文档与审计记录
2. 补齐外部来源：标准/官方文档 → 原始研究/经典 → 国内组件库 → 跨端与文档工具
3. 建 EVIDENCE.md；对冲突与未找到的部分如实标注
4. 写 REPORT.md / README.md；把「可迁移的模式」与「不能照搬的前提」分开
5. 自检完整性并收尾；不写实现代码（本轮是调研，不是 Forge）
