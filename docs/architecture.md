# VisibleUI 架构与白盒契约

> v0.6 · 2026-12-24（多端扩展 Forge 完成；验证与未验证项见 Blueprint §9）
> 适用：`@visible-ui/react`、`@visible-ui/tokens`、`@visible-ui/icons`、`apps/docs` 与后续组件。
> 本文是公共契约的单一说明；路线与验收见 [`roadmap.md`](roadmap.md)，v0.4 证据见 [`blueprint-v0.4.md`](internal/blueprint-v0.4.md)，v0.5 判定/证据见 [`adr-v0.5-gate.md`](adr-v0.5-gate.md) 与 [`blueprint-v0.5.md`](internal/blueprint-v0.5.md)，多端扩展任务/验收/验证见 [`blueprint-platforms.md`](internal/blueprint-platforms.md)。

## 1. 包与交付边界

- `@visible-ui/tokens`：DTCG 单一源 → CSS 变量、TS、RN 主题、manifest。组件 CSS 不写裸色。
- `@visible-ui/icons`：Visible Icons 自有图标集（72 个 24 网格线性图标 + `VisibleMark`）；源文件 `icons/<name>.svg` + `<name>.json`，构建生成 React 组件、`svg/*` 原始文件与 `manifest.json`；`exports` 提供 `.`、`./svg/*`、`./manifest.json`；`sideEffects: false`。
- `@visible-ui/react`：Base UI 行为原语 + 自有 token-only CSS；**零运行时 CSS-in-JS**；37 个 Web 组件（v0.6 的 30 个保持不变 + v0.7 新增 7 个 P0）与根/子路径导出。
- `@visible-ui/native`：同令牌源生成的 RN 主题（根入口保持纯数据）+ `./theme` 可选 Provider/hook + 14 个组件子路径（Button / IconButton / Badge / Card / Field / TextField / TextArea / Checkbox / Switch / Tabs / Dialog / Sheet / Toast）。静态原语零动画/Skia 依赖；本轮浮层用 RN 内置 Modal / Animated / PanResponder；RN 侧无独立文档侧栏，文档通过右侧 `Web / 移动端` 切换呈现（见 [`blueprint-platforms.md`](internal/blueprint-platforms.md)）。
- `@visible-ui/charts`：独立图表包，`./core`（纯 TS：比例尺、布局、LTTB 降采样、Scene、无障碍摘要、命中测试；零运行时依赖）、`./web`（DOM 渲染器：小图 SVG / 大图 Canvas 2D，600 图元预算）、`./native`（Skia v3 `react-native-skia@^3` Graphite，可选 peer）。两档 API：基础预设（Sparkline / Line / Area / Bar / Donut）与高级组合原语（Chart / RadialChart / ChartPlot / marks / Legend / ChartTooltip / hooks / CustomMark）。
- `apps/docs`：双语文档站与验收夹具（`src/routes.ts` 单一路由/locale 清单，英文 `/`、中文 `/zh`，50 条 slug；`src/content/**` 为 typed locale 文案；构建时 Vite SSR 预渲染 100 页静态 HTML + sitemap/robots）；新增 `05 数据展示 → Chart`、`01 开始 → 桌面端` 与 `foundations/icons` 图标浏览器（搜索、分类、16/20/24/32 预览、复制 React/SVG、`?icon=` 直达，并接入 `⌘K` 搜索）；共享组件页/快速开始/Chart 在页面 header 提供 `Web / 移动端` 平台切换（`?platform=mobile`，侧栏与路由不变，偏好写入 localStorage 并跨页面/刷新保留；移动档内容由 `src/mobile/content.ts` 提供，含无障碍/触控/验证状态；移动端组件页有独立的 `MobileSpecimen` 手持设备 plate 与统一章节间距；简介内嵌 38 张可交互的活体组件索引）；`apps/consumer-smoke` 验证按需导入/零配置；`apps/rsc-smoke` 验证 Next App Router/RSC 消费；`apps/native-smoke`（独立 Expo 夹具，排除出根 workspace）与 `apps/desktop-smoke`（独立 Electron 夹具，含冒烟脚本/截图）用于移动端与桌面宿主验证；静态 AI 可读文档（`/llms.txt`、`/zh/llms.txt` + 每语言每页 `/llms/<slug>.md` + 移动端章节）由 docs 单一源生成。

### 导入方式

- 根入口：`import { Button, Card } from "@visible-ui/react"`（兼容既有用法；打包器可 tree-shake）。
- 按组件入口：`import { Button } from "@visible-ui/react/button"`；当前覆盖全部 37 个组件入口（含 `field`、`combobox`、`number-field`、`toast`、`drawer`、`data-table`、`nav-list`、`scroll-area`、`code-block`）。
- 基础入口：`import { VisibleUIProvider } from "@visible-ui/react/provider"`；Toast 入口 `@visible-ui/react/toast` 同时导出 `ToastProvider` / `useToast` 与子部件。
- 样式：显式 `import "@visible-ui/react/styles.css"`；不需要 Tailwind/PostCSS 配置。样式文件保持单份（当前 `check:size` 实测 81.71 kB raw / 10.42 kB gzip），组件 JS 不重复注入样式。
- 每个使用 hooks/context/forwardRef/客户端 API 的组件模块在源文件顶部声明 `"use client"`；构建保留组件模块边界，Next App Router 可从 Server Component 直接消费。

### 构建与体积

- `packages/react` 使用多入口库构建（根入口、provider、37 个按组件入口），共享 chunk 由 Rolldown 输出，保留模块级 `"use client"`。
- 体积门禁（`pnpm check:size`，由 `pnpm check` 执行；v0.4 根据新增 5 个组件的实测在 roadmap §8 调整）：
  - 整包 JS 汇总 ≤ **110 kB** min / **25.5 kB** gzip（v0.4 起 80/17，i18n 后 90/21，v0.7 新增 7 个 P0 组件后按实测 101.13/23.42 调整为 110/25.5）；
  - 整包 CSS ≤ **90 kB** min / **11.5 kB** gzip（v0.4 起 70/9，i18n 后 75/10，v0.7 实测 81.71/10.42 后调整为 90/11.5）；
  - **多端包预算（`check:size` 扩展）**：Charts `/core` ≤ 40 kB raw / 12 kB gzip、`/web` ≤ 90 kB / 24 kB、`/native` ≤ 85 kB / 23 kB、`charts.css` ≤ 4 kB / 1.2 kB；`/core` 不得引入 React，`/web` 不得引入 react-native，`/native` 不得引入 DOM/React DOM；Native 全部 JS ≤ 60 kB / 13 kB、最大子路径（Sheet）≤ 18 kB / 5.5 kB，14 个组件子路径输出齐全，根入口保持纯数据（不 import react-native），且不得引入 react-native-skia/reanimated/gesture-handler；
  - 只导入 `@visible-ui/react/button` 的 consumer 构建不得包含未用组件代码（含新增组件标记）；
  - consumer 主夹具需包含 Field/Combobox/NumberField/Toast/Drawer/DataTable 打包产物标记；RSC 夹具预渲染需含 Field、NumberField、Provider 文案；
  - 超出预算或新增依赖必须在 PR/Change Log 写明理由与影响；不能通过删无障碍/语义换体积。

## 2. 组件槽位（slots）与组合

VisibleUI 组件是**可拆的白盒部件**，不是不可拆黑盒：

- 复合组件导出语义化子部件：如 `Card` / `CardHeader` / `CardTitle` / `CardContent` / `CardFooter`，`Dialog` / `DialogTrigger` / `DialogContent` / `DialogHeader` / `DialogTitle` / `DialogBody` / `DialogFooter` / `DialogClose`，`Drawer` / `DrawerTrigger` / `DrawerContent` / `DrawerHeader` / `DrawerTitle` / `DrawerDescription` / `DrawerBody` / `DrawerFooter` / `DrawerClose`，`Menu` / `MenuTrigger` / `MenuContent` / `MenuItem` / `MenuSeparator`，`Tabs` / `TabsList` / `TabsTrigger` / `TabsContent`，`Accordion*`、`Popover*`、`Field*` / `Fieldset*`、`Toast*` 子部件。
- **slot 名称**：稳定的 `.vis-<component>__<part>` 类名（如 `.vis-card__header`、`.vis-dialog__footer`、`.vis-combobox__chip`、`.vis-data-table__toolbar`）与导出子部件共同构成公共槽位；不要依赖私有 DOM 嵌套顺序。新子部件必须同时更新类型、样式、测试与文档。
- **组合优先**：消费者用子部件自由替换/移动/省略内部部件；组件根与子部件允许传 `className`、`style`、原生属性与 `ref`（实现 `forwardRef` 的部件）。
- **Base UI `render` 委托**：继承 Base UI 原语的部件（Dialog/DrawerTrigger 与 Close/Content、Popover、Menu、Tabs、Select 等）接受 Base UI 的 `render` prop；className/style/事件/ref 合并遵循 Base UI 规则（消费者值在冲突时优先）。纯 HTML 部件（Button、Card、Field 等）不伪造 `render`，通过组合或 `as`（CardTitle 的 `as`）表达元素替换。
- **不泄漏内部实现**：组件对外 Props 不暴露 Base UI 的命名空间/私有 data 属性；只记录下表中的 VisibleUI `data-*` 状态与必要的 ARIA 属性。换内部原语是实现细节，不破坏公共 API。

### 公共状态属性

| 属性 | 使用组件（示例） | 说明 |
|---|---|---|
| `data-variant` | Button | primary / secondary / ghost / danger |
| `data-size` | Button / Badge / Select / Combobox / NumberField / DialogContent / DrawerContent / IconButton 等 | sm / md / lg 等尺寸档 |
| `data-tone` | Badge / Alert / Link / MenuItem / Toast | 语义色或语气 |
| `data-state` / Base UI 状态 | Tabs / Accordion / Select / Combobox / Menu / Checkbox / Switch | 组件状态（`data-active`、`data-selected`、`data-highlighted`、`data-checked`、`data-open` 等） |
| `data-disabled` / `disabled` | 表单类组件 | 禁用态；样式与语义一致 |
| `data-invalid` / `aria-invalid` | Field 族 / 既有输入组件 / NumberField / Combobox | 错误态与说明关联 |
| `data-multiple` | Combobox | 多选标签布局 |
| `data-density` | DataTable | comfortable / compact 单元格间距 |
| `data-placement` | DrawerContent（面板与 Viewport） | right / left / top / bottom；bottom 即 Sheet |
| `data-mode` | 主题根 / Portal 层 | `light` / `dark`；Portal 继承最近祖先模式 |

样式只能通过 `data-*`、`:focus-visible`、CSS 变量与 `className` 响应状态，不依赖 JS 切换内联 style。

## 3. CSS 级联层与组件变量

`packages/react/src/styles/visible-ui.css` 开头声明：

```css
@layer vis-tokens, vis-base, vis-components, vis-utils;
```

- **层顺序**：`vis-tokens`（预留的令牌层名）→ `vis-base`（盒模型/基础）→ `vis-components`（组件与 reduced-motion）→ `vis-utils`（`.vis-visually-hidden` 等工具类）。最后声明的层优先级最高；消费者未分层的覆盖样式优先于命名层。迁移/覆盖请使用组件变量或稳定类名，不依赖 `!important`。
- **消费者基础样式**：未分层的元素规则（例如全局 `a { color: ... }`）优先级高于所有命名层，会压过 `vis-components` 的组件样式；应用的基础 reset 应放进 `@layer vis-base`（docs 自身即这样处理），或用 `:where()` 降权/改用组件变量。需要覆盖组件的规则可保留未分层或放入更高层。
- **组件级变量**：每个组件族都有 `--vis-<component>-*` 可覆写变量，默认值保持当前视觉。服务端/应用可在祖先或组件类上设置变量覆盖，不新增主题预设。

当前公开的组件变量（清单随源码测试同步）：

| 组件 | 变量（默认值见样式表） |
|---|---|
| Button | `--vis-button-height`, `--vis-button-padding-x`, `--vis-button-gap` |
| IconButton | `--vis-icon-button-size` |
| Field / Fieldset | `--vis-field-gap`, `--vis-fieldset-gap`, `--vis-field-control-height`, `--vis-field-control-padding-x` |
| TextField | `--vis-text-field-height`, `--vis-text-field-padding-x` |
| TextArea | `--vis-text-area-min-height`, `--vis-text-area-padding-y`, `--vis-text-area-padding-x` |
| Select | `--vis-select-height`, `--vis-select-padding-x`, `--vis-select-item-min-height`, `--vis-select-item-padding-y`, `--vis-select-item-padding-x` |
| Combobox | `--vis-combobox-height`, `--vis-combobox-padding-x`, `--vis-combobox-button-size`, `--vis-combobox-item-min-height`, `--vis-combobox-item-padding-y`, `--vis-combobox-item-padding-x` |
| NumberField | `--vis-number-field-height`, `--vis-number-field-padding-x`, `--vis-number-field-step-width` |
| Checkbox / Switch | `--vis-checkbox-size`, `--vis-switch-width`, `--vis-switch-height`, `--vis-switch-thumb-size`, `--vis-switch-travel` |
| Badge | `--vis-badge-height`, `--vis-badge-padding-x` |
| Alert | `--vis-alert-padding-y`, `--vis-alert-padding-x`, `--vis-alert-rule-width` |
| Toast | `--vis-toast-max-width`, `--vis-toast-padding-y`, `--vis-toast-padding-x` |
| Card | `--vis-card-padding` |
| Tabs | `--vis-tabs-gap`, `--vis-tabs-tab-height`, `--vis-tabs-tab-padding-x` |
| Dialog | `--vis-dialog-max-width`, `--vis-dialog-padding` |
| Drawer | `--vis-drawer-width`, `--vis-drawer-sheet-height`, `--vis-drawer-padding`, `--vis-drawer-max-width` |
| Tooltip | `--vis-tooltip-max-width`, `--vis-tooltip-padding-y`, `--vis-tooltip-padding-x` |
| Popover | `--vis-popover-width`, `--vis-popover-padding` |
| Menu | `--vis-menu-min-width`, `--vis-menu-max-width`, `--vis-menu-padding`, `--vis-menu-item-min-height`, `--vis-menu-item-padding-y`, `--vis-menu-item-padding-x` |
| Accordion | `--vis-accordion-trigger-min-height`, `--vis-accordion-trigger-padding-y`, `--vis-accordion-content-max-width` |
| Table | `--vis-table-radius`, `--vis-table-cell-padding-y`, `--vis-table-cell-padding-x` |
| DataTable | `--vis-data-table-gap`, `--vis-data-table-radius`, `--vis-data-table-toolbar-gap`, `--vis-data-table-cell-padding-y`, `--vis-data-table-cell-padding-x` |
| Link | `--vis-link-color`, `--vis-link-underline-offset` |
| Kbd | `--vis-kbd-height`, `--vis-kbd-min-width`, `--vis-kbd-padding-x` |
| Separator | `--vis-separator-thickness` |
| Skeleton | `--vis-skeleton-line-height` |

规则：组件变量只覆盖尺寸/布局/局部语义别名；颜色只引用语义令牌，不引入裸色；全局主题切换仍只用 `data-mode="light" | "dark"`。完整对比度门禁（128 组）与视觉基线不变。

## 4. 文案与国际化（locale 契约）

```tsx
import { VisibleUIProvider } from "@visible-ui/react";
import { zhCN } from "@visible-ui/react/locale/zh-cn"; // 或直接传 locale="zh-CN"

<VisibleUIProvider locale="zh-CN" messages={{ dialogClose: "关闭对话框" }}>
  <App />
</VisibleUIProvider>
```

- `VisibleUIProvider` 接受显式 `locale`（BCP 47，默认 `en-US`）与可选 `messages`；内置语言包 `en-US` / `zh-CN`（`@visible-ui/react/locale/en`、`@visible-ui/react/locale/zh-cn`，也可从根入口导入 `enUS` / `zhCN` 类型安全地扩展）。
- 合并顺序：**组件局部 props > Provider `messages` > 当前 locale 语言包 > 英文默认**；`useMessages()` / `useLocale()` / `useMessage(key)` 暴露解析结果；`NumberField` 的 `locale` 缺省取 `useLocale()`（显式 `locale` / `format` 仍优先）。
- 键覆盖全部组件自有文案：`alertDismiss`、`dialogClose`、`linkExternalHint`、`codeCopy` / `codeCopied` / `codeCopyFailed`、`numberFieldDecrement` / `numberFieldIncrement`、`comboboxClear` / `comboboxToggle` / `comboboxRemove` / `comboboxEmptyMessage` / `comboboxLoadingMessage`、`selectEmptyMessage`、`toastDismiss` / `toastRegion`，以及 `dataTable*` 系列（`dataTableLabel`、`dataTableSearchPlaceholder`、`dataTableSearchLabel`、`dataTableClearSearchLabel`、`dataTableLoadingLabel`、`dataTableRetryLabel`、`dataTableEmptyMessage`、`dataTableClearFiltersLabel`、`dataTableAllLabel`、`dataTableSelectAllLabel`、`dataTableSelectRowLabel(row)`、`dataTablePreviousPageLabel`、`dataTableNextPageLabel`、`dataTablePageSizeLabel`、`dataTablePageStatus(page, totalPages)`）。
- SSR 必须显式传 `locale`（或保持默认 `en-US`），不要在渲染中读 `navigator.language`；未在 Provider 内的组件回退到 `en-US` 默认英文。未知 locale 的文案回退 `en-US`，但 `useLocale()` 原样传给 `Intl`（如 `de-DE` 的 `NumberField` 格式化）。
- 本轮只支持 LTR 的 `en-US` / `zh-CN`；RTL 需要单独的方向支持（CSS 逻辑属性 + Base UI `DirectionProvider` + RTL 门禁），**不要**把 `direction` 当作已支持的公开能力。文档站 bilingual 与路由/SSR 细节见 `docs/internal/blueprint-i18n.md` 与 `apps/docs/src/routes.ts`。

## 5. 表单底座与高级表单（v0.3–v0.4）

- `Field` / `FieldLabel` / `FieldControl` / `FieldDescription` / `FieldError` / `Fieldset` / `FieldsetLegend` 基于 Base UI Field/Fieldset。
- Base UI 自动连接标签、描述、错误消息与 `aria-describedby`/`aria-invalid`，支持原生约束验证（`required`/`minLength`/`pattern`/`validate`）与外部错误状态（`invalid`）。`FieldError` 默认 `role="alert"`。
- 既有 `TextField` / `TextArea` / `Select` 保留现成壳层；需要自定义组合、原生校验或表单状态库集成时使用 `Field*`。
- **NumberField**：Base UI NumberField，支持 `min`/`max`/`step`/`smallStep`/`largeStep`、`format`/`locale`、禁用/只读/必填、错误关联；`ref` 指向可见输入框，可独立带字段壳或放进 `Field` / `Fieldset`。
- **Combobox**：Base UI Combobox，单选/多选、受控/非受控、客户端过滤或异步 `loading`/`loadError`/`onInputValueChange`，多选 Chips 可逐个移除与清空。`Combobox` 在弹层打开时会给 Base UI 标记为 `aria-hidden` 的外部区域补上 `inert`（防止焦点落入背景并满足 axe `aria-hidden-focus`），关闭时清理。
- **表单库集成**：React Hook Form / TanStack Form 用受控 `Field invalid={...}` / `FieldControl` / `NumberField` / `Combobox`；库不提供自建表单状态管理；服务端错误通过 `invalid` + `FieldError match` 呈现。`packages/react/test/forms.test.tsx` 用两个库实际执行验证（含 pending 与错误映射）。TanStack Form 的 pending 需用 `<form.Subscribe selector={(s) => s.isSubmitting}>` 订阅。
- **Pilot 任务页**：`apps/docs/src/pages/patterns/PatternsPage.tsx` 用 `Tabs` 把 `SettingsPatternPage.tsx`（设置页任务闭环）、`FormErrorsPatternPage.tsx`、`ConfirmUndoPatternPage.tsx`、`TableToolbarPatternPage.tsx` 四类任务收在单一 `patterns` 页面中（`keepMounted` 保留全部内容；旧 `patterns/<task>` 哈希别名到 `patterns` 并定位对应 Tab）。破坏性确认复用 `Dialog` 并传 `role="alertdialog"`，不新增第二套确认弹窗 API。
- **延后控件**：DatePicker/Calendar、OTP/Password、Command Palette 未触发真实任务需求，记录在 `blueprint-v0.4.md` §2.3；若启动优先 Base UI，缺失项内部适配 React Aria 等并隐藏在 VisibleUI API 后，不暴露双重 API。

## 6. 反馈、浮层与数据组合（v0.4）

- **Toast**：`ToastProvider` 包裹应用并在 Portal 渲染唯一视口与默认渲染器；`useToast()` 暴露 `add` / `update` / `close` / `promise` 与 `toasts`。视口 `role="region"` + `aria-live="polite"`；单个 Toast `role="dialog"`（高优先级 `alertdialog`）并通过标题/描述关联；关闭按钮与视口名称走 Provider messages；默认叠放为普通纵向列表（非绝对堆叠），超出 limit 的旧 Toast 标记 `data-limited` 并隐藏。
- **Drawer / Sheet**：单个 `Drawer` 组件通过 `placement: right | left | top | bottom` 表达侧边抽屉与上下 Sheet；Base UI Drawer 负责焦点陷阱/归还、Esc/遮罩、滚动锁与 swipe；Portal 带走触发按钮最近的 `data-mode`；`DrawerContent` 暴露 `size`、`showClose`、`closeLabel`，`DrawerTrigger`/`DrawerClose` 支持 `render` 委托。
- **DataTable**：组合层，不是新表格原语。`Table` 仍为纯语义表格（API 不变）；DataTable 组合 `Table*` + `TextField` + `Select` + `Checkbox` + `Button` + `Skeleton`，提供列排序（`aria-sort`）、搜索（columns[].value）、谓词筛选、分页、行选择（当前页全选 + 不确定态）、密度、空/载/错/重试与清除筛选。选择支持受控 `selectedKeys`；搜索/筛选/排序/分页由组件内部管理，异步数据由 `loading`/`error`/`onRetry` 外部驱动。
- **虚拟滚动**：未引入（无真实大数据用例）。触发条件：>1000 行且实测滚动/渲染成本不达标；届时单独评估成熟 headless 方案并记录体积/许可/回退，不污染 Table 核心。

## 7. 双语文档、静态预渲染与 AI 可读文档

- **Locale/路由**：`apps/docs/src/routes.ts` 是唯一清单：`en`（无前缀，`/`）/`zh-CN`（`/zh`）、49 条 slug（含 `start/desktop`、`components/chart`）、canonical path、旧 `#/slug` 与 `patterns/*`/`start/installation` 别名，`/start/components` 重定向至简介；默认英文，中文镜像 `/zh/...`；不按浏览器语言自动跳转。`apps/docs/src/platform.ts` 维护 16 个支持移动档的 slug；`?platform=mobile` 只切正文（`PlatformSwitch` 位于页面 header：tablist/`aria-selected`/方向键/Home/End），不改变侧栏、路由与 SEO canonical；偏好写入 `localStorage("vis-docs-platform")`，跨 Web-only 组件页与刷新保留，直到手动切回；Web-only 组件页在移动端偏好下显示说明条（Preview 覆盖 14 组件 + 图表）。
- **内容**：`apps/docs/src/content/{pages}` 每页导出 `{ en, "zh-CN" }` typed copy（`const zh: typeof en` 保证键一致，含 `metaTitle`/`metaDescription` 与演示/代码/aria 文案）；`src/content/chrome.ts` 与 `src/i18n/nav.ts` 提供 chrome/导航双语；页面组件只消费 `pickCopy(useDocsLocale(), …)`，交互逻辑只写一份；`zh-CN` 保留中文原文，`en` 不得残留 CJK。
- **预渲染/运行时**：`apps/docs/src/entry-server.tsx` + `apps/docs/scripts/prerender.mjs` 在 `pnpm build` 时以 Vite SSR + Node 生成 98 个页面 HTML（49 路由 × 2 语言）、`404.html`/`zh/404.html`、`sitemap.xml`、`robots.txt`（无浏览器依赖）；客户端 `hydrateRoot` 后通过 History API 拦截站内链接并保留懒加载/预取/过渡，旧 hash 链接客户端 `replaceState` 跳转。平台切换在 hydration 之后通过 URL 查询同步，服务端首屏始终输出 Web 档，避免 SSR 文本不匹配。
- **SEO/GEO**：`src/seo.ts` 由同一路由/文案清单生成每页 title/description/canonical/OG/Twitter、`rel="alternate" hreflang="en|zh-CN|x-default"`、`rel="alternate" type="text/markdown"`、`rel="describedby"`、`WebSite`/`SoftwareApplication`/`TechArticle`/`BreadcrumbList` JSON-LD；`SITE_URL` 提供生产绝对 URL（默认 `http://localhost:4173`）；Google Search 忽略 llms.txt，该层服务于 AI agents。
- **全局搜索**：`src/search.ts` 提供轻量评分（标签/摘要/关键词/分组包含 + 标签顺序子序列模糊匹配）；`CommandPalette` 用 VisibleUI `Dialog` 渲染 `combobox`/`listbox` 命令面板，`⌘K`/`Ctrl+K` 全局打开，支持 ↑/↓/Home/End/Enter/Esc、高亮命中、快捷操作（切换 Web/移动端偏好、Light/Dark 模式）；唯一入口为 header 的 240px 搜索按钮（≤760px 仅图标）；侧栏不放内联搜索，首个分组无标题/分割线，其余分组只保留文字与分割线（无数字前缀）。
- **llms/Markdown**：`apps/docs/scripts/generate-llms.mjs` 从双语渲染页生成 `/llms.txt` + 英文 49 页与 `/zh/llms.txt` + 中文 49 页；每个支持移动端的页面在 Web 正文后追加 `## Mobile (React Native)` / `## 移动端（React Native）` 章节（通过 `?platform=mobile` 读取移动档并跳过平台切换条）；`pnpm docs:check` 校验 98 页 + 2 个索引与源一致、无缺失/多余/过期、链接无死链（302 条）；生成物禁止手改，修改 docs 后执行 `pnpm build && pnpm docs:generate`。`/llms.txt`、`/zh/llms.txt` 与 `.md` 页面返回 UTF-8 `Content-Type`（`apps/docs/vite.config.ts` 覆盖 dev/preview，`apps/docs/vercel.json` 覆盖 Vercel），浏览器直接打开不乱码。
- **风格提示词（Style prompt）**：`/start/style-prompt` 与 `/zh/start/style-prompt` 提供完整版 + 精简版可复制提示词（`apps/docs/src/content/start/style-prompt.ts`；`apps/docs/src/pages/start/StylePromptPage.tsx`）。内容事实（关键语义色、字号/间距/圆角/动效/焦点刻度、37 个组件清单）由 `apps/docs/src/stylePromptFacts.ts` 从令牌 manifest 与导航派生，供页面与 `apps/docs/scripts/check-style-prompt.mjs` 共用；提示词是给 AI 的入口，权威仍是令牌源、契约与组件文档。`check:style-prompt` 校验 token/路径/子路径导出/命令引用、7 节结构与关键规则、长度区间及英文无 CJK，并接入 `pnpm check`；提示词正文同时进入 `/llms/start/style-prompt.md` 与中文镜像。
- **首页 Visible Field**：`apps/docs/src/components/HeroField.tsx` 以单文件 WebGL1 fragment shader 渲染 VisibleMark 四带母题的 24s 无缝循环（sin/cos 整数相位谐波、24 阶颗粒抖动、像素级发丝轮廓、指针光圈与光扫）；颜色从 `--vis-color-bg-canvas` / `--vis-color-fg-primary` / `--vis-color-accent-default` 运行时读取并随 `data-mode` 刷新；DPR 上限 2、离屏/隐藏暂停、`prefers-reduced-motion` 静态帧、上下文丢失重建、WebGL 不可用静默降级；按产品决定不提供可见暂停按钮（`data-hero-field` 状态为 `running` / `static` / `unavailable`；WCAG 2.2.2 的显式暂停机制随之移除，仅保留 reduced-motion 静态帧，记录在研究报告中）；canvas `aria-hidden`。研究见 `docs/internal/research/hero-loop/REPORT.md`，视觉基线在 reduced-motion 下取静态帧。
- **滚动区域对齐**：docs 的表格/令牌目录/提示词区统一由 `ScrollArea` 承载（不再使用原生 `overflow: auto` 的 `docs-table-wrap` / `docs-prompt`）；`ScrollArea` 默认 `autoHide` 静态 1.2s 后淡出滑块（`autoHideDelay` 可调、`autoHide={false}` 常显），淡出用 `data-scrollbar-visible` + opacity 过渡；组件内部的原生滚动面（CodeBlock pre、Select/Combobox 弹层、Menu、Dialog/Drawer 面板、Table wrap、Tabs 列表与 TextArea）统一使用 `--vis-color-border-strong` / accent 的 4px 直角 token 滚动条，与 `ScrollArea` 语言一致。
- **门禁**：`pnpm check` 含 docs typecheck、`check:size`、`docs:check`、`check:style-prompt`、`check:seo`（100 页静态 head/JSON-LD/hreflang/canonical/404/sitemap/robots）、`check:i18n`（英文主内容无 CJK、中文存在）与 E2E（双语路由/axe/交互/视觉）。
- 当前不做 MCP server / Agent Skills / registry / eject；RTL 与 `direction` 公开 API 未实现；`docs/internal/blueprint-i18n.md` §4 记录验证与限制。

## 8. 验收与门禁

- 单测：`pnpm test`（tokens、icons、react、charts、native）；charts 覆盖 Core 比例尺/模型/降采样/Scene/摘要/径向/命中、Web 基础与高级组合 + Canvas painter + renderer 选择、Native 基础与高级组合（jsdom + mock RN/Skia）；native 覆盖主题 Provider、14 个组件与 4 个测试（theme 数据由 Node 校验）；react 覆盖契约、i18n、Field、NumberField、Combobox、Toast、Drawer、DataTable、表单库集成与既有行为。
- 类型检查：`pnpm typecheck`（React 源码 + 测试文件、docs 源码/测试）；`pnpm check` 已包含。
- CI：GitHub Actions `.github/workflows/check.yml` 在 push/PR 运行 `pnpm check`（Node 24 + Playwright bundled Chromium；Linux 上跳过 macOS 截图基线的像素对比，其余视觉流程/交互/axe 照常执行）。
- 消费验证：`pnpm --filter @visible-ui/consumer-smoke build`、`pnpm --filter @visible-ui/rsc-smoke build`。
- 体积/裁剪/RSC 指令：`pnpm check:size`。
- 文档/E2E/axe/视觉：`pnpm --filter @visible-ui/docs test:e2e`（50 路由 × 2 语言 + 平台切换/移动档 axe + 桌面端指南）；对比度：`pnpm check:contrast`（388 组：Visible 194 + Ledger 品牌样例 194，含 `color.chart.*`）；AI 文档：`pnpm docs:check`（100 页 + 2 索引）；风格提示词：`pnpm check:style-prompt`（37 个 React 组件，Chart 属于独立 charts 包不计入）；SEO/i18n：`pnpm check:seo` / `pnpm check:i18n`；图表基准：`pnpm --filter @visible-ui/charts bench`；桌面冒烟：`ELECTRON_BIN=… node apps/desktop-smoke/scripts/smoke.mjs`；总门禁：`pnpm check`（含 React/charts/native/docs typecheck、docs:check、check:style-prompt、check:seo、check:i18n；CI 同款命令）。
- 基线环境：Chrome 159/macOS；Safari/Firefox 与真实读屏人工清单按 `blueprint-v0.4.md` §4 记录，不把未验证项写成已通过。

## 9. 多端扩展与图表（v0.6 Forge）

> 任务、验收、文件清单、偏差与未验证项见 [`blueprint-platforms.md`](internal/blueprint-platforms.md)；调研见 [`research/mobile-reacticx/REPORT.md`](internal/research/mobile-reacticx/REPORT.md)（顶部修订说明优先）；性能实测见 [`research/charts-perf/REPORT.md`](internal/research/charts-perf/REPORT.md)。

- **定位**：一个源（DTCG `tokens` + 共享契约/Scene/文案键）→ 两套渲染器（DOM 与 React Native）→ 三种载体（浏览器、移动端、桌面 WebView 壳）。桌面端不新建组件库，直接复用 `@visible-ui/react` + `@visible-ui/charts/web`；Electron 先行验证，Tauri 延后；不做原生桌面工具包或 RN Windows/Linux。
- **图表数据流**：`data → @visible-ui/charts/core（归一化 → 比例尺/刻度 → 布局/堆叠 → LTTB 降采样 → Scene）→ 渲染器`。Web 用 `SceneSurface`（≤600 图元 SVG，超出/密集用 Canvas 2D，DPR ≤2，基础层与覆盖层分离）；Native 在 `Chart`/`ChartPlot` 外层求值标记声明后把同一 Scene 翻译为 Skia v3 图元（单 Canvas，`react-native-skia@^3`，Expo Go 不支持，Android minSdk 26 + Vulkan 1.1 / iOS 15.1+）。两档 API 共用同一模型：`Sparkline / LineChart / AreaChart / BarChart / DonutChart` 预设 + `Chart / RadialChart / ChartPlot / CartesianGrid / XAxis / YAxis / LineMark / AreaMark / BarMark / ArcMark / CustomMark / Legend / ChartTooltip` 与 `useChart / useScales / useNearestPoint` hooks。
- **Native 包边界**：根入口 `@visible-ui/native` 保持 DTCG 主题纯数据；`@visible-ui/native/theme` 提供 `NativeThemeProvider` / `useNativeTheme` / `NATIVE_FONT_FAMILIES`（默认跟随 `useColorScheme`）；14 个组件各有子路径；所有静态组件最小命中区 iOS 44pt / Android 48dp（`useNativeTheme().minTouchTarget`）、发丝线使用 `StyleSheet.hairlineWidth`、0 圆角、令牌色；浮层使用 RN 内置 Modal/Animated/PanResponder 与减弱动效监听；本轮未引入 Reanimated/Gesture Handler 运行时依赖（可选 peer 留待后续真实手势性能需求，Blueprint 中已记录偏差）。
- **依赖与体积**：Charts 不引入任何图表第三方库或 Skia Web WASM；`/core` 不依赖 React；`/web` 不依赖 RN；`/native` 不依赖 DOM；`@visible-ui/charts` 构建时将 token 语义值内联（构建期单一源，发布物无需运行时导入 tokens TS）；`@visible-ui/native` 同样内联生成主题，组件仅 peer `react` / `react-native`。
- **验证现状（详见 Blueprint §9 与 `blueprint-icons.md` §7 验证记录）**：单测 253（tokens 6、icons 11、react 158 / 27 files、charts 55 / 3 files、native 组件 19 + native theme 4）；docs 50 路由 / 100 静态页 / 100 llms 页；平台切换与 16 个移动档页面 axe 0 critical/serious；docs E2E 334 通过（12 个 spec；含 162 张 PNG 视觉基线：76 张 38 页 × Light/Dark 样张、14 张 P0 样张、8 张 pilot 样张、64 张全页视觉；38 页 × Light/Dark、图标页与索引 axe 0 critical/serious）；Charts Core 基准（Apple M4）已记录；Electron macOS 冒烟通过（复用 Electron 45.0.0，Electron 45.8.2 下载超时未安装）；跨引擎烟雾（Chrome 159 / Firefox 162 / WebKit 27.2）33 项通过、Charts UI 更新耗时已记录（`docs/internal/research/charts-perf/REPORT.md` §5）；真机 `apps/native-smoke`（iPhone 12 / iOS 27.2.1）Release 构建、安装与触控交互通过，9 张设备截图 + 25.5s 录屏保存在 `apps/native-smoke/evidence/`（`expo export` 修复重复 React Native 后 iOS 873 modules / Android 871 modules，各 2.1MB `.hbc`；`metro.config.js` 固定 pnpm store + `disableHierarchicalLookup`，补 `babel-preset-expo@58.0.32`）；未验证：VoiceOver/TalkBack 实机读屏、AppState 后台/离屏停画、减动效、Android 真机、原生逐帧 FPS/JS-UI 线程剖析（已采 App Launch 生命周期 145.37ms 与 1s Activity Monitor CPU/内存/线程，见 `docs/internal/research/charts-perf/device-ios.md`）、Electron Windows/Linux、Tauri、Safari/Firefox 人工指针与读屏实操（自动跨引擎烟雾通过）、VoiceOver/NVDA/TalkBack 真实读屏、Web 低端设备图表帧耗时。Fixture 侧 Jest-expo + RNTL + react-native-skia Jest 环境（CanvasKit）测试通过（2 suites / 3 tests）。

## 10. Theme Contract v1（v0.7）

权威说明见 [`docs/theme-contract.md`](theme-contract.md)。要点：

- `Visible` 仍是唯一默认主题（Light / Dark），不新增主题预设、不引入运行时 CSS-in-JS 或第二份色表。
- 公开覆盖层：语义变量（按 `[data-mode="light"]` / `[data-mode="dark"]` 作用域）→ 品牌变量（accent 族、focus ring、chart series 1–5）→ `data-density="comfortable|compact"` → `data-shape="sharp|soft"` → 可选 `--vis-shadow-raised` / `--vis-shadow-overlay`（默认 `var(--vis-shadow-none)`）。优先级：组件级 `--vis-<component>-*` > 公开语义变量 > DTCG 默认值。
- 密度只收紧共享组件变量（Button/IconButton、TextField/TextArea、FieldControl、Select、Combobox、NumberField、Checkbox、Switch、Tabs、Table、DataTable）；DataTable 显式 `density` prop 优先于祖先 `data-density`，省略时继承。
- `data-shape="soft"` 仅映射 `--vis-radius-xs..xl`（2/4/6/8/10px）；`sharp` 保持 0px；`--vis-radius-full` 恒为 9999px。阴影默认关闭，变量在文档化清单上 opt-in。
- 对比度门禁：`pnpm check:contrast` 同时校验 Visible 默认（194 组）与 `packages/tokens/test/fixtures/ledger-brand.json` 品牌样例（194 组），共 388 组；自定义品牌值的对比度由使用方负责。
- 文档：`/foundations/theming`（双语）提供 live Ledger 品牌 + compact + soft + shadow 示例、密度/形状对照与可复制 CSS；`docs/theme-contract.md` 是变量目录与稳定性契约。
- 边界：仅 LTR；`@visible-ui/native` 继续消费同一 DTCG 主题，v0.7 不宣称 RN 支持 density/shape/shadow Web 覆盖层。
