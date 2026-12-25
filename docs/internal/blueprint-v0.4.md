---
status: confirmed v1.0
date: 2026-12-23
tier: standard
---

# VisibleUI v0.4 Blueprint（Forge：任务闭环与 Pattern）

依据：[`docs/roadmap.md`](../roadmap.md) v0.4 目标 G7–G12、成功标准 SC10–SC16、里程碑 M4/M5 与进入门 G-v0.4；主人指令「继续 forge」。方向不变：Axis × Stoa 锐利平面系统、单一 DTCG 令牌源、Light / Dark 统一主题、Base UI 行为层、零运行时 CSS-in-JS。

## 1. 进入门 G-v0.4 核对

| 条件 | 结论 | 证据 |
|---|---|---|
| v0.3 全部退出门通过 | 满足 | v0.3 已提交 `1a9a990`；`pnpm check` 全绿（111 单测、128 对比度、体积/裁剪/RSC、102 E2E） |
| 选定一个真实任务页 | 满足（选定） | 当前个人仓库中尚无外部应用依赖 `@visible-ui/react`（已检索 `~/Self` 下各仓，Ametrine/Axis/Stoa 等均无该依赖）；v0.4 以 docs 内完整「工作区设置」任务页 `patterns/settings` 为验收对象，按真实自用设置页实现全部状态，同时作为 Settings Pattern 文档；不伪造外部消费者 |
| 写出任务清单与验收（另开 Blueprint） | 满足 | 本文 §2–§4 |
| 确认高级控件行为层边界 | 满足 | 继续 Base UI 1.10：Combobox、NumberField、Toast、Drawer、Dialog（`role="alertdialog"` 用于破坏性确认）均有原语；不引入 React Aria / JS 动画库 / 表单状态库。若 Base UI 出现缺口，只在 VisibleUI 内部适配并保持单一公共 API |

## 2. 任务页与范围

### 2.1 试点任务页：工作区设置（`patterns/settings`）

一个完整、可交互的设置页，全部用 VisibleUI 组件组成，不写行为补丁：

- **工作区资料表单**：名称/标识（Field/FieldControl，必填、禁用、服务端错误）、席位数与数据保留天数（NumberField：步进、min/max、格式化、错误态）、通知渠道（Combobox：多选 Chips、异步搜索审批人 loading/空/错、清空、Esc 焦点归还）。
- **通知偏好**：Switch/Checkbox 设置项，禁用与说明。
- **成员表**：DataTable 组合层（搜索、角色/状态筛选、排序、分页、行选择、空/载/错状态、密度、重试）；「添加成员」打开右侧 Drawer（焦点陷阱、归还、Esc/遮罩、滚动锁），成功后 Toast 反馈；移除所选进入 `role="alertdialog"` 确认并从 Toast 撤销恢复。
- **保存流程**：提交按钮 pending/loading、成功 Toast、模拟服务端错误映射回字段。
- **状态矩阵**：正常、空、载入、错误、成功、pending、禁用；键盘与读屏路径有说明。

### 2.2 组件范围（全部新模块保留 `"use client"` 与独立 subpath）

| 组件 | 行为原语 | 公开契约 |
|---|---|---|
| `Combobox` | Base UI Combobox | 单选/多选、受控/非受控、客户端过滤或异步远程搜索、loading/空/错误状态、清空、键盘导航、Esc 关闭与焦点归还；`.vis-combobox*` + 状态 data 属性；弹层打开时对 Base UI `aria-hidden` 外部区域补 `inert` 并在关闭时清理 |
| `NumberField` | Base UI NumberField | step/min/max、格式化/locale、禁用/只读/必填/无效、Field/Fieldset 集成、ref 指向可见 input；`.vis-number-field*` |
| `Toast` | Base UI Toast | `ToastProvider` + `useToast` + 默认视口/纵向堆叠；`role="region"` live region，自动关闭、悬停/聚焦暂停、关闭、可选 action、promise/loading/success/error；CSS 动画 + reduced-motion；Provider 文案可覆写；公开 `Toast*` 子部件 |
| `Drawer` | Base UI Drawer | `Drawer`/`DrawerTrigger`/`DrawerContent`/`DrawerHeader`/`DrawerTitle`/`DrawerDescription`/`DrawerBody`/`DrawerFooter`/`DrawerClose`；`placement: right/left/top/bottom`（底部即 Sheet）；焦点陷阱/归还、Esc/遮罩/滚动锁、Portal 模式继承；`.vis-drawer*` |
| `DataTable` | 现有 `Table` + VisibleUI 控件 | 组合层：列定义、排序（aria-sort）、文本搜索、谓词筛选、分页、行选择（当前页全选/不确定）、密度、空/载/错/重试；不改变 `Table` 语义；无虚拟滚动（未触发） |

### 2.3 条件型控件决策

- **实现**：无新增条件型控件（本轮已覆盖表单闭环所需 Combobox/NumberField）。
- **延后**：DatePicker/Calendar（触发：真实日程/日期范围任务出现）、OTP/Password（触发：登录/验证码流程进入 Component 范围）、Command Palette（当前任务页不需要；若后续出现全局搜索/跳转需求再评估，不先造半成品）。若启动，优先 Base UI（OTP/Password 已有原语），缺失项内部适配 React Aria，不暴露第二套 API。
- **虚拟滚动**：未引入（无真实大数据用例）；记录重评条件（例如 >1000 行且实测滚动/渲染成本不达标）。

## 3. 任务与验收

- [x] V4-T1 任务选型、行为层与条件控件决策记录 | Acceptance: 本文 §1–§2 完成并经主人指令进入 Forge；记录未验证外部消费仓与延后项 | M4
- [x] V4-T2 Combobox 组件、样式、导出与单测 | Acceptance: 单选/多选、受控/非受控、客户端过滤与异步 loading/空/错误、清空、键盘/Esc/焦点归还、axe 通过；`.vis-combobox*` 变量与文档化 | M4
- [x] V4-T3 NumberField 组件、样式、导出与单测 | Acceptance: 步进/min/max/格式化/禁用/只读/无效/必填；与 Field/Fieldset 集成；RHF/TanStack 表单集成示例可运行验证；axe 通过 | M4
- [x] V4-T4 Toast 组件、Provider、样式与单测 | Acceptance: `ToastProvider`/`useToast` 默认视口、role/live region、自动关闭/悬停暂停/关闭/action/promise；CSS 动画与 reduced-motion；文案 messages 可覆写；axe 通过 | M4
- [x] V4-T5 Drawer/Sheet 组件、样式与单测 | Acceptance: placement 四向、焦点陷阱/归还、Esc/遮罩/滚动锁、Portal `data-mode`、reduced-motion；基本与 Sheet 演示 | M4
- [x] V4-T6 DataTable 组合层与单测 | Acceptance: 排序 aria-sort、搜索、筛选、分页、选择/不确定、密度、空/载/错/重试；Table 语义与 API 不变；无新增重型依赖 | M5
- [x] V4-T7 文档组件页（Combobox/NumberField/Toast/Drawer/DataTable） | Acceptance: 5 页均含实时示例、状态、Props、无障碍与键盘、Do/Don't；注册路由/侧栏/搜索 | M5
- [x] V4-T8 Pattern 文档（Settings/表单错误提交/危险确认撤销/表格工具栏筛选） | Acceptance: 4 页均含真实可交互示例、空/载/错/成功/禁用/pending、Props/契约、键盘/读屏、Do/Don't、性能/边界；Settings 页为真实任务闭环 | M5
- [x] V4-T9 RHF/TanStack 集成示例与运行验证 | Acceptance: 表单错误/提交 Pattern 页展示可运行代码；react 测试中接入两个库验证 Field+NumberField+Combobox 集成与 pending/服务端错误 | M5
- [x] V4-T10 回归、a11y、跨浏览器 smoke 与视觉基线 | Acceptance: 新路由/交互/axe/视觉基线更新且人工抽查；人工键盘/读屏可执行清单与 Safari/Firefox smoke 记录；`pnpm check` 全绿 | M5
- [x] V4-T11 体积预算、消费/RSC 夹具与架构/契约同步 | Acceptance: 预算按实测更新并记入 roadmap §8；consumer/rsc 夹具消费新打包产物；architecture/Contracts 页变量与 messages 清单同步 | M5
- [x] V4-T12 README/CONTRIBUTING/验证记录与本地提交 | Acceptance: 中英 README、CONTRIBUTING、roadmap 任务/§8/§9 与 Blueprint 验证记录同步；工作区干净；本地提交（不 push） | M5

不做（v0.4 边界）：全量 75–80 组件、重型 DataGrid/图表/富文本/文件上传、自建表单状态库、多主题、RN 组件、copy-to-own CLI/Registry/MCP、JS 动画库、虚拟滚动（未触发）。

## 4. 验证记录

执行时间：2026-12-23。环境：macOS（darwin，arm64），Node v24.22.0，pnpm 11.7.0，Chrome 159.0.8154.112（Playwright `channel: "chrome"`）；跨浏览器 smoke 使用 Playwright WebKit 27.2 与 Firefox 162.0.1（本机 Playwright 缓存中安装）。

### 4.1 单测

- `pnpm test` → **133 / 133 通过**：
  - tokens **6 / 6**、icons **5 / 5**、native **4 / 4**。
  - react **118 / 118（22 个测试文件）**：在 v0.3 的 96 条基础上新增
    - `combobox.test.tsx`（5：单选指针/键盘/清空、Esc 焦点与禁用项、受控多选 Chips 移除、异步 loading/error/empty 与输入回调、客户端 filter/错误/禁用/Provider labels）；
    - `number-field.test.tsx`（5：步进/边界/可访问描述、键盘步进与直接输入、受控/格式化/禁用/只读、错误与 ref/描述关联、Field/Fieldset 集成与自定义按钮 label）；
    - `toast.test.tsx`（3：live region/文案覆写/关闭、action 撤销与 promise 状态、自动关闭与 limit 限制）；
    - `drawer.test.tsx`（3：触发打开/Esc/焦点归还、底部 Sheet/关闭按钮文案/Portal `data-mode`、受控状态/ref/自定义关闭标签）；
    - `data-table.test.tsx`（3：语义表/排序/搜索/筛选/分页、选择/不确定/密度、受控选择/空载错/清除筛选）；
    - `forms.test.tsx`（3：React Hook Form 7.94.0 的 validation/pending/服务端错误映射、TanStack Form 1.33.6 的本地校验/pending/成功、TanStack 服务端错误根提示；两库仅作为 react 包的 devDependencies，不进入运行时依赖）。
- `pnpm check:contrast` → **128 / 128 pairs** 全部通过（无新增颜色）。

### 4.2 构建、体积与消费夹具

`pnpm build` 全绿（tokens → icons → react 27 入口 → native → rsc-smoke Next 16.5.3 → consumer-smoke 主页面 + button-only → docs 37 路由）：

`pnpm check:size` → **PASS**：

| 指标 | 实测 | 预算（roadmap §8 v1.3 更新） |
|---|---|---|
| 整包 JS 汇总 | 67.22 kB raw / 14.68 kB gzip | ≤ 80 kB / ≤ 17 kB gzip |
| 整包 CSS | 58.60 kB raw / 7.29 kB gzip | ≤ 70 kB / ≤ 9 kB gzip |
| 组件模块 `"use client"` | 27 / 27 全部保留 | 全部组件入口 |
| Button-only Vite 消费构建 | JS 237.65 kB / CSS 58.84 kB，未使用组件标记 0 | 无泄漏 |
| consumer-smoke 主页面 | JS 513.11 kB / CSS 58.84 kB；含 Field/Combobox/NumberField/Toast/Drawer/DataTable 打包标记与 Provider 文案 `关闭`/`通知` | 全部新子路径可用 |
| rsc-smoke（Next App Router） | 构建 + 预渲染 HTML 含 `vis-field__control`、`vis-number-field__group`、Server Component Fieldset 与 `关闭`；客户端边界含 Combobox/NumberField 表单 | Server Component 直接消费 |

- 新增运行时依赖：**0**（仍为 Base UI 1.10 + 内部 tokens/icons/React）；仅新增 devDependencies `react-hook-form` 与 `@tanstack/react-form` 用于集成测试；无 JS 动画库、无表单状态库、无虚拟滚动/headless 表格依赖。
- `packages/react` 输出 27 个组件入口 + `index` + `provider`；`dist` 共享 chunk 保留模块边界；`@visible-ui/react/styles.css` 仍单份。

### 4.3 文档、E2E、axe 与视觉基线

- docs 路由 28 → **37**：新增组件页 `components/{combobox,number-field,toast,drawer,data-table}` 与 Pattern 页 `patterns/{settings,form-errors,confirm-undo,table-toolbar}`；侧栏 39 项分组（37 链接 + 分组标题）、搜索/侧栏路由测试更新；概览更新为 27 组件、v0.4；契约页补充 5 组变量与 7 个新 messages 键；docs 页面版本标注 v0.4。
- `pnpm --filter @visible-ui/docs test:e2e` → **136 passed（约 2.7m）**：
  - `docs.spec.ts` **8 条**：37 路由全遍历与固定章节（超时调到 90s 以覆盖 37 页渲染）、搜索 37 链接/空态/清空等；
  - `interactions.spec.ts` **29 条**（+9）：Combobox 异步搜索/选择/多选移除、NumberField 步进/错误/禁用、Toast 语气/关闭/撤销/Promise、Drawer 焦点/Esc/校验/成功、DataTable 排序/分页/搜索/选择/状态、Settings 完整保存/服务端错误/抽屉添加/确认移除/撤销、表单错误与提交、确认与撤销 pending/焦点/恢复、表格工具栏筛选/清除/加载/错误；
  - `a11y.spec.ts` **82 条测试 / 83 次 axe 检查**：37 路由 × Light/Dark（74）+ Dialog（2 次）/ Select / Tooltip / Popover / Menu / Combobox / Drawer / Toast 打开态；critical/serious = **0**；
  - `visual.spec.ts` **17 条用例 / 47 张基线**（+14）：新增 `combobox-{light,open,dark}`、`number-field-light`、`toast-open`、`drawer-{light,open}`、`data-table-light`、`settings-{light,dark}`、`form-errors-light`、`confirm-undo-light`、`confirm-dialog`、`table-toolbar-light`；其余因侧栏新增条目/版本号 v0.4/契约页内容更新重新生成。已人工查看关键新基线（Combobox open、NumberField、Toast open、Drawer open、DataTable、Table toolbar、Settings light/dark、Form errors、Confirm undo + dialog），对齐/间距/层级与令牌正常。

### 4.4 人工键盘清单与跨浏览器 smoke

- **Chrome 159 键盘清单**（Playwright 真实键盘事件，10 / 10 PASS）：
  - Combobox：焦点输入 + Meta+A + 输入 "Grace" → ArrowDown → Enter 选中（状态显示 `当前审批人：grace`）；ArrowDown 打开列表 → Esc 关闭且输入框保持焦点。
  - DataTable：聚焦表头排序按钮，Enter 两次 → `aria-sort` `ascending→descending`。
  - Drawer：键盘 Enter 打开 → 连续 Tab 8 次焦点始终留在 `role="dialog"` 内 → Esc 关闭并归还焦点到触发按钮。
  - 确认对话框：键盘 Enter 打开 → 初始焦点在「取消」→ Tab 到「确认吊销」→ Esc 关闭并归还焦点到触发按钮。
  - Toast：键盘 Enter 触发保存成功 → `role="dialog"` 位于 `role="region"` + `aria-live="polite"` → 聚焦关闭按钮 Enter 关闭。
- **WebKit 27.2 与 Firefox 162.0.1 smoke**（`node` + Playwright WebKit/Firefox，对 docs preview）：
  - 每个引擎覆盖 10 条路由（overview、4 个 patterns、5 个新组件页）渲染，console/pageerror 0，无水平文档溢出；
  - 暗色切换、Combobox 搜索选择、Settings 保存成功 + Drawer Esc 关闭、Toast 打开/关闭、Confirm `alertdialog` 初始焦点「取消」+ Esc 焦点归还全部通过（`errors=0`）。
  - **限制说明**：本机 Playwright WebKit 的合成指针 `locator.click()` 对任意页面（包括 `setContent` 的最简 button）都会报告被 `<html>` 拦截，因此跨浏览器脚本对 WebKit/Firefox 使用 DOM `.click()` 触发 React 事件、Esc 使用真实键盘事件；真实 Safari 的指针点击/滚动/触控仍未人工验证。Firefox 的真实指针点击未另行执行（由 Chrome 159 完整 Playwright 用例覆盖指针交互）。
- **读屏**：当前 headless 环境无法运行 VoiceOver/NVDA/JAWS/TalkBack，真实读屏仍未验证；可执行替代证据为 ARIA 关联/role/aria-live 单测、83 次 axe 0 critical/serious、上述键盘清单与 docs 交互用例。读屏人工步骤保留为未验证项。

### 4.5 过程中发现并修复的问题

- **Base UI Combobox `aria-hidden-focus`**：打开弹层时 Base UI 会将外部区域标记 `aria-hidden` 但不加 `inert`，axe 报 serious。VisibleUI 在 `Combobox` 打开期间把同一批外部元素镜像加上 `inert`（带 `data-vis-combobox-inert` 标记，跳过自己的根/门户/已 inert 元素），关闭时清理；不改变 Base UI 行为，axe 通过。
- **Toast 关闭按钮不可见性**：Base UI `ToastClose` 默认在未展开时 `aria-hidden=true`；VisibleUI 纵向堆叠布局始终展示关闭按钮，默认渲染器显式 `aria-hidden={false}` 并覆盖 `data-limited` 旧 Toast 的隐藏（CSS opacity 0 + pointer-events none）。
- **NumberField ref 指向**：Base UI Root 的 `inputRef` 是隐藏原生 number input；VisibleUI 的 forwardRef 改挂到可见 `NumberField.Input` 上，并在 `onBlur` 透传给表单库；`Field` 集成沿用 Base UI Field context。
- **DataTable 选择表头重复名称**：初始 hidden span 与 Checkbox `aria-label` 重复导致可访问名称重复，改为 `th aria-label` + Checkbox `aria-label` 同值；可排序表头 `aria-sort` 与 `exact` 名称核对通过。
- **TanStack Form pending 订阅**：TanStack Form 1.33 的 `form.state.isSubmitting` 不会让读取它的组件自动重渲染，集成示例改用 `<form.Subscribe selector={(state) => state.isSubmitting}>` 驱动 `Button loading`；已写入 formulation pattern 页与测试。
- **文档代码块 axe `scrollable-region-focusable`**：长 RHF/TanStack 代码块在窄容器内横向溢出触发 serious；`.docs-code-block pre` 改为 `white-space: pre-wrap; overflow-wrap: anywhere`，不新增 tab stop。
- **文档路由测试超时**：37 页遍历接近 30s 默认超时，测试内显式 `test.setTimeout(90_000)`；不影响产品代码。
- **跨浏览器证据边界**：WebKit 合成点击不触发已在 `setContent` 简单按钮复现，按 §4.4 记录限制而非冒充真实 Safari 通过。

### 4.6 最终计数与已知未验证项

- 最终：`pnpm test` 133（tokens 6、icons 5、react 118、native 4）；`check:contrast` 128；`pnpm build` 全绿；`pnpm check:size` PASS；`pnpm check` 全绿（136 E2E / 83 axe checks / 47 baselines）。
- 未验证项：真实 Safari 指针/滚动/触控与 Firefox 真实指针交互未人工验证（仅 WebKit/Firefox 渲染与 DOM click smoke + Esc 键盘）；VoiceOver/NVDA/JAWS/TalkBack 未实测；真实移动端触控/软键盘未测；Native 仍只有主题数据/类型/构建，未在 Expo/RN 真机或模拟器渲染；v0.5 未进入，无触发即 defer；包版本仍为 0.1.0、未发布 npm、未 push。

## 5. Change Log

- **v1.0** 2026-12-23 — 主人指令「继续 forge」；按进入门 G-v0.4 选定 docs `patterns/settings` 工作区设置任务页，确认 Base UI 行为层边界，锁定 v0.4 组件与 Pattern 范围。
- **v1.1** 2026-12-23 — Forge v0.4 执行：新增 Combobox、NumberField、Toast、Drawer、DataTable 与 5 个组件页、4 个 Pattern 页（docs 路由 28→37）；体积预算按新增组件实测更新为 JS ≤80 kB min / 17 kB gzip、CSS ≤70 kB min / 9 kB gzip（roadmap §8 v1.3）；新增 React Hook Form / TanStack Form devDependencies 与 `forms.test.tsx`；Combobox 增加 `inert` 镜像补偿；视觉基线 33→47；E2E 102→136；单测 111→133；README/CONTRIBUTING/architecture/Contracts/roadmap 同步；未 push。
