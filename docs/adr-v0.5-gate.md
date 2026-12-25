# ADR v0.5 — 跨端与生态进入门判定（G-v0.5）

日期：2026-12-23  
状态：accepted（主人指令「继续 forge next」后执行；对应 roadmap 进入门 G-v0.5 / S6-T1）

## 背景与证据

roadmap 的 G-v0.5 要求满足以下任一触发条件，并先输出需求/替代方案 ADR：

1. 至少两个真实移动端应用/页面需要 VisibleUI 组件（不是只换 token）；
2. 出现多次跨仓深度定制/复制分发需求且版本化包无法满足；
3. AI agent 真实频繁消费 docs/组件 API 需要机器可读入口。

本轮核查：

- **移动端/RN**：`~/Self` 下仅发现一个真实移动端应用 `Ametrine/apps/amy-mobile`（Expo ~58.1.4、React Native 0.88.2、react-native-reanimated 4.7.1），其 `package.json` 与源码均未引用 `@visible-ui/react`、`@visible-ui/native` 或 `@visible-ui/tokens`；其他仓库（Axis、Stoa、Arborist、Thistelles、Ametrine frontend）也无 VisibleUI 消费。条件 1 **未满足**。
- **分发/跨仓定制**：`~/Self` 非 VisibleUI 仓库未发现 `@visible-ui/*` 导入；没有外部仓复制/深度定制/eject 请求。条件 2 **未满足**。
- **AI 可读入口**：v0.3、v0.4 Forge 期间 agent 反复直接阅读 docs TSX 与组件源码来核对 Props、messages 键、CSS 变量与示例；当前 docs 只有 TSX 页面与 `nav.ts` 元数据，没有机器可读的页面 Markdown 或 `llms.txt`。静态文档入口需求成立（仅本地 agent 消费，无外部流量数据）；条件 3 **满足最小触发**（静态 Markdown/llms.txt，不含 MCP/Skills）。

## 决策

### D1 · RN 组件切片（S6-T2）：本轮 defer，不做半成品

- **判定**：不触发；不新增 RN 组件，不改 `@visible-ui/native` 的“仅主题生成物”边界。
- **方案比较（若未来触发）**：
  - **独立 RN adapter（首选）**：共享 DTCG 生成 token、组件语义/命名/状态契约，平台交互与尺寸分别实现；可单独验证 iOS/Android/Expo 新架构，不让 Web 构建承担 RN 依赖。代价是两套实现与同步成本。
  - **universal runtime（当前不选）**：单代码跨端需 Tailwind/NativeWind 类生态、编译器/运行时与 RSC/SSR 兼容成本；目前无移动应用需求、无真实 benchmark/包体/维护数据，不能以厂商 benchmark 替代。
- **重评触发条件**：至少两个真实移动端应用/页面明确要接 VisibleUI 的 5+ 个组件（不是只换 token），或一个真实应用确认屏幕与组件清单；届时另立 Shape/ADR，按独立 adapter 与 universal runtime 做真实 bundle/渲染/交互/性能/无障碍对比后决定，优先验证 Expo/RN 新架构与 Reanimated 4 边界。

### D2 · 分发/生态能力（S6-T4）：本轮 defer，不建半套工具链

- **判定**：不触发；不实现 eject/registry/CLI/MCP/Agent Skills，不改变 workspace/npm 版本化包为主的分发方式。
- **保留**：`@visible-ui/react` 的 subpath、`styles.css`、架构契约与 `docs/architecture.md` 足够手工 eject/复制参考；但本轮不自动化。
- **重评触发条件**：≥2 个外部仓需要同一组件的深度定制/复制且版本化包无法满足，或出现 ≥3 次重复 eject/registry 需求，或有真实 agent 运行时工具调用（非静态文档检索）需求；届时另开 ADR，最小 eject 产出必须含组件/样式/依赖/许可证/版本说明并可独立构建测试。

### D3 · AI 可读文档（S6-T3）：实现静态 Markdown + llms.txt，暂不做 MCP/Skills

- **判定**：只实现 docs 单一源生成：
  - `llms.txt`（标题/摘要/站内链接/分组，来自 `apps/docs/src/nav.ts`）；
  - 每页 Markdown（`/llms/<slug>.md`，由 docs 实际渲染内容提取：标题、说明、代码示例、Props 表、无障碍/键盘、Do/Don't、Pattern 状态/边界）；
  - 生成脚本 `apps/docs/scripts/generate-llms.mjs`；`--check` 模式校验生成物与 docs 源码一致、无死链/缺页/多余文件，并接入 `pnpm check`；
  - 生成物写入 `apps/docs/public/llms.txt` 与 `apps/docs/public/llms/**/*.md`，随 docs 站点公开；生成物提交入库但禁手改。
- **不做**：不建 MCP server、不给 agent 做专用 Skills、不做网络服务/向量库；外部自动抓取与真实用户查询数据出现后再评估。
- **重评触发条件**：出现 ≥2 个真实 agent/工具调用方反复查询 docs/API 且静态 `llms.txt`/Markdown 不够（需要结构化工具调用/检索索引），或静态文档更新/检索出现可量化问题；届时再按 v0.5 决策门评估 MCP/skills。

## 影响

- v0.5 Forge 只新增静态 AI 文档产物与门禁；不新增运行时依赖、不改组件 API、不改 token/主题、不引入 RN/universal runtime/Tailwind。
- G-v0.5 的“未触发分支明确 defer 与重评条件”记录在本文与 `docs/internal/blueprint-v0.5.md`；S6-T1/S7-T1 的验收由本 ADR 与生成文档验证记录承担。
