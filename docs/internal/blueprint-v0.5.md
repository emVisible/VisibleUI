---
status: confirmed v1.0
date: 2026-12-23
tier: standard
---

# VisibleUI v0.5 Blueprint（Forge：跨端判定与 AI 可读文档）

依据：[`docs/roadmap.md`](../roadmap.md) v0.5 目标 G13–G17、成功标准 SC17–SC21、进入门 G-v0.5，以及 [`docs/adr-v0.5-gate.md`](../adr-v0.5-gate.md)；主人指令「继续 forge next」。方向不变：Visible 单一主题（Light / Dark）、Axis × Stoa 锐利平面系统、DTCG 单一令牌源、Base UI 行为层、零运行时 CSS-in-JS。

## 1. 进入门 G-v0.5 判定

| 触发条件 | 证据 | 结论 |
|---|---|---|
| 至少两个真实移动端应用/页面需要 VisibleUI 组件 | 仅 `Ametrine/apps/amy-mobile` 一个真实 Expo/RN 移动应用（Expo ~58.1.4、RN 0.88.2、Reanimated 4.7.1），其 package.json 与源码未引用 `@visible-ui/*`；无其他移动端应用 | 未满足 → RN 切片 defer |
| 多次跨仓深度定制/复制分发需求且版本化包无法满足 | `~/Self` 非 VisibleUI 仓库未发现 `@visible-ui/*` 导入；无外部复制/eject 请求 | 未满足 → eject/registry 等 defer |
| AI agent 真实频繁消费 docs/组件 API 需要机器可读入口 | v0.3/v0.4 Forge 期间 agent 多轮直接翻 docs TSX 与组件源码核对 Props/messages/变量；当前仅有 TSX 文档页，无机器可读页面与索引 | 最小触发 → 仅实现静态 Markdown + `llms.txt`；MCP/Skills 延后 |

完整决策、替代方案比较与重评触发条件见 [`docs/adr-v0.5-gate.md`](../adr-v0.5-gate.md)（D1 RN adapter vs universal runtime；D2 分发；D3 AI 文档）。

## 2. 范围

- **做**：从 docs 单一源生成 `llms.txt` + 37 页 `/llms/<slug>.md`；生成物写入 `apps/docs/public/llms.txt` 与 `apps/docs/public/llms/**/*.md`；生成脚本支持写入与 `--check`（stale/extra/missing + 站内链接校验）；接入根 `pnpm check`；docs 版本标注 v0.5；Contracts 页增加 AI 可读文档说明；README/CONTRIBUTING/architecture/CHANGELOG/roadmap 同步。
- **不做（未触发，按 ADR defer）**：RN 组件切片（`@visible-ui/native` 仍只有主题数据）、universal runtime、Tailwind/NativeWind、eject/registry/CLI、MCP server、Agent Skills、新的运行时依赖或组件 API 变更。
- **验证**：`pnpm check` 全绿（含新增 `pnpm docs:check`）；生成物与 docs 源一致；站内链接无死链；用生成文档完成一次本地 agent 检索验收并记录；全量测试与视觉基线不回归。

## 3. 任务与验收

- [x] V5-T1 进入门触发判定与替代方案 ADR | Acceptance: 记录三类触发条件证据、选定方案与延后项重评条件，输出 `docs/adr-v0.5-gate.md` | M6
- [x] V5-T2 docs 单一源与静态 Markdown/llms.txt 生成脚本 | Acceptance: 从 `nav.ts` 分组/标题/摘要与 docs 渲染内容生成 37 页 Markdown 与 llms.txt；含标题/摘要/链接/分组、代码示例、Props、无障碍/键盘与 Pattern 边界；`pnpm docs:generate` 可复跑 | M6
- [x] V5-T3 stale 与站内链接校验门禁 | Acceptance: `pnpm docs:check` 检测缺页/多余/过期与站内 `#/slug`、`/llms/...` 链接；接入根 `pnpm check`；不先建 MCP/Agent Skills | M6
- [x] V5-T4 AI 产物本地检索验收 | Acceptance: 仅用 `llms.txt` 与 `/llms/**/*.md` 完成 3 个真实 API 问题检索并核对答案与实际 API 一致，记录路径与答案 | M7
- [x] V5-T5 版本、变更、迁移与回退说明 | Acceptance: docs 界面标注 v0.5；新增 `CHANGELOG.md` 含 v0.1–v0.5、迁移/回退；README 中英、CONTRIBUTING、architecture、Contracts 页与验证记录同步 | M7
- [x] V5-T6 未触发分支 defer 记录与总门禁 | Acceptance: RN/分发/MCP/Skills defer 及重评条件在 ADR/blueprint/roadmap 可查，无半成品；`pnpm check` 全绿；工作区干净；本地提交（push 等主人指令） | M7

未触发分支处置：S6-T2（RN 切片）、S6-T4（分发/eject/registry/MCP）按 ADR defer，不实现；S7-T1 的 RN 部分随之 defer，AI 产物部分执行；无半成品 API/服务残留。

## 4. 验证记录

执行时间：2026-12-23。环境：macOS arm64，Node v24.22.0，pnpm 11.7.0，Chrome 159.0.8154.112（Playwright `channel: "chrome"`）。

### 4.1 AI 文档生成与门禁

- 命令：`pnpm --filter @visible-ui/docs build && pnpm docs:generate` → 写入 `apps/docs/public/llms.txt` + **37** 个页面（`overview`、5 foundations、27 components、4 patterns）；生成脚本 `apps/docs/scripts/generate-llms.mjs`。
- 生成源：`apps/docs/src/nav.ts` 的分组/标题/摘要/顺序 + docs 实际渲染内容（标题、说明、代码块、Props/变量/令牌表、无障碍与键盘、Do/Don't、Pattern 状态/契约/边界）；生成物带「返回文档索引」链接。
- `pnpm docs:check` → **PASS docs llms check: 37 markdown pages + llms.txt match docs source; 105 internal links valid**；校验覆盖：逐文件内容一致、缺失/多余文件、站内 `#/slug` 路由存在、`/llms/...` 与 `/llms.txt` 公共文件存在。外部 `http(s)` 链接不做网络抓取（离线门禁）。
- 生成物位于 `apps/docs/public`，docs 构建时随站点发布为 `/llms.txt` 与 `/llms/<slug>.md`；已加入 `pnpm check`（`test → contrast → build → check:size → docs:check → docs E2E`）。

### 4.2 本地 agent 检索验收（仅使用生成文档）

| # | 问题 | 只读文件 | 文档给出的答案 | 核对 |
|---|---|---|---|---|
| 1 | 如何做异步 Combobox，多选受控值类型是什么？ | `llms.txt` → `llms/components/combobox.md` | `loading` / `loadError` + `onInputValueChange`；外部已过滤时 `filter={false}`；`value/defaultValue` 单选 `string \| null`、多选 `string[]`；`loading` 时弹层 `aria-busy`、显示 `loadingMessage` | 与实际 Props/实现一致 |
| 2 | 如何集中覆写 Toast 文案并做带撤销的 Toast？ | `llms.txt` → `llms/components/toast.md`、`llms/foundations/contracts.md` | Provider 键 `toastDismiss`（关闭通知 aria-label）与 `toastRegion`（视口 aria-label）；`toast.add({ title, description, type: "danger", timeout: 0, actionProps: { children: "撤销", onClick } })`；视口 `role="region"` + `aria-live="polite"` | 与实际 Provider/Toast 实现一致 |
| 3 | DataTable 怎么受控行选择？虚拟滚动边界？ | `llms.txt` → `llms/components/data-table.md`、`llms/patterns/table-toolbar.md` | `selectable` + `selectedKeys` / `onSelectionChange`（受控）或 `defaultSelectedKeys`（非受控）；`Table` 保持纯语义；<1000 行客户端筛选/分页，超过约 1000 行服务端分页/另行评估虚拟滚动（TanStack Virtual），核心不内置 | 与实际 DataTable/Pattern 约定一致 |

- 结论：生成文档足以在无源码阅读路径下完成组件 API/文案/边界检索；未验证真实外部 agent 调用量（无遥测），MCP/Skills 保持 defer。

### 4.3 总门禁与回归

- `pnpm test` → **133 / 133**（tokens 6、icons 5、react 118 / 22 文件、native 4；本轮未新增单测文件）。
- `pnpm check:contrast` → **128 / 128**。
- `pnpm build` → 全绿（tokens、icons、react 27 入口、native、rsc-smoke、consumer-smoke、docs 37 路由；docs 构建包含 public `/llms.txt` 与 `/llms/**`）。
- `pnpm check:size` → **PASS**：JS 67.22 kB raw / 14.68 kB gzip（≤80/17）；CSS 58.60 kB raw / 7.29 kB gzip（≤70/9）；27 个组件模块保留 `"use client"`；Button-only 237.65 kB JS / 58.84 kB CSS、0 未用标记；consumer 主夹具 513.11 kB JS / 58.84 kB CSS；Next RSC 预检通过；**无新增运行时依赖**。
- `pnpm docs:check` → **PASS**（37 页 + llms.txt 一致；105 站内链接有效）。
- `pnpm --filter @visible-ui/docs test:e2e` → **136 passed**：docs 8、interactions 29、a11y 82 测试/83 次 axe 0 critical/serious、visual 17 用例/47 张基线；因 docs 版本标注 v0.5 与 Contracts 新增 AI 文档段，重新生成 47 张截图基线（已抽查 overview/contracts 版本与新段渲染正常）。
- 未新增组件 API、主题、token、运行时依赖；`@visible-ui/native` 仍只有由 DTCG 生成的 RN 主题，未新增 RN 组件。

### 4.4 未验证项与限制

- 生成与 `docs:check` 依赖已构建的 `apps/docs/dist` 与本机 Chrome（与现有 E2E 相同）；纯 Node/无浏览器 CI 无法执行生成，需带 Chrome 的 CI 或在有浏览器环境执行。
- 站内链接已校验；外部 `http(s)` 链接未做网络拉取校验（避免离线/外网抖动）。
- 真实外部 agent 检索频率/延迟没有遥测数据；本轮只有本地 3 个查询验收。
- RN 组件切片、universal runtime、eject/registry/MCP/Skills 未实现（按 ADR defer，重评触发条件见 ADR）；真实 Safari 指针交互、真实读屏（VoiceOver/NVDA/JAWS/TalkBack）、移动端软键盘、Expo/RN 真机与模拟器渲染仍未验证（沿用 v0.4 未验证项）。
- 包版本仍为 0.1.0、未发布 npm；未执行 push（等主人明确指令）。

## 5. Change Log

- **v1.0** 2026-12-23 — 主人指令「继续 forge next」；完成 G-v0.5 触发核查与 ADR：RN 切片与分发/MCP 延后，AI 可读文档（静态 Markdown + llms.txt）实现。
- **v1.1** 2026-12-23 — Forge v0.5 执行：新增 `apps/docs/scripts/generate-llms.mjs`、`docs:generate`/`docs:check` 并接入 `pnpm check`；生成 37 页 Markdown + `llms.txt`（105 站内链接校验）；docs 版本标注 v0.5、Contracts 页补充 AI 文档说明、README/CONTRIBUTING/architecture/CHANGELOG/roadmap/ADR 同步；47 基线刷新；未新增运行时依赖、未 push。
