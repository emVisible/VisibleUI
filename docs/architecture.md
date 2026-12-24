# VisibleUI 架构与白盒契约

> v0.5 · 2026-12-23
> 适用：`@visible-ui/react`、`@visible-ui/tokens`、`@visible-ui/icons`、`apps/docs` 与后续组件。
> 本文是公共契约的单一说明；路线与验收见 [`roadmap.md`](roadmap.md)，v0.4 证据见 [`blueprint-v0.4.md`](blueprint-v0.4.md)，v0.5 判定/证据见 [`adr-v0.5-gate.md`](adr-v0.5-gate.md) 与 [`blueprint-v0.5.md`](blueprint-v0.5.md)。

## 1. 包与交付边界

- `@visible-ui/tokens`：DTCG 单一源 → CSS 变量、TS、RN 主题、manifest。组件 CSS 不写裸色。
- `@visible-ui/icons`：Lucide 封装 + VisibleUI 标记；`sideEffects: false`。
- `@visible-ui/react`：Base UI 行为原语 + 自有 token-only CSS；**零运行时 CSS-in-JS**。
- `@visible-ui/native`：同令牌源生成的 RN 主题；当前仍只交付主题，不含 RN 组件（RN 切片按 ADR v0.5 延后，见 `docs/adr-v0.5-gate.md`）。
- `apps/docs`：文档站与验收夹具；`apps/consumer-smoke` 验证按需导入/零配置；`apps/rsc-smoke` 验证 Next App Router/RSC 消费；静态 AI 可读文档（`/llms.txt` + `/llms/<slug>.md`）由 docs 单一源生成。

### 导入方式

- 根入口：`import { Button, Card } from "@visible-ui/react"`（兼容既有用法；打包器可 tree-shake）。
- 按组件入口：`import { Button } from "@visible-ui/react/button"`；当前覆盖全部 30 个组件入口（含 `field`、`combobox`、`number-field`、`toast`、`drawer`、`data-table`、`nav-list`、`scroll-area`、`code-block`）。
- 基础入口：`import { VisibleUIProvider } from "@visible-ui/react/provider"`；Toast 入口 `@visible-ui/react/toast` 同时导出 `ToastProvider` / `useToast` 与子部件。
- 样式：显式 `import "@visible-ui/react/styles.css"`；不需要 Tailwind/PostCSS 配置。样式文件保持单份（当前约 7.3 kB gzip），组件 JS 不重复注入样式。
- 每个使用 hooks/context/forwardRef/客户端 API 的组件模块在源文件顶部声明 `"use client"`；构建保留组件模块边界，Next App Router 可从 Server Component 直接消费。

### 构建与体积

- `packages/react` 使用多入口库构建（根入口、provider、30 个按组件入口），共享 chunk 由 Rolldown 输出，保留模块级 `"use client"`。
- 体积门禁（`pnpm check:size`，由 `pnpm check` 执行；v0.4 根据新增 5 个组件的实测在 roadmap §8 调整）：
  - 整包 JS 汇总 ≤ **80 kB** min / **17 kB** gzip；
  - 整包 CSS ≤ **70 kB** min / **9 kB** gzip；
  - 只导入 `@visible-ui/react/button` 的 consumer 构建不得包含未用组件代码（含新增 5 个组件标记）；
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

## 4. 文案与国际化（轻量）

```tsx
<VisibleUIProvider
  messages={{
    alertDismiss: "关闭",
    dialogClose: "关闭对话框",
    linkExternalHint: "（在新标签页打开）",
    numberFieldDecrement: "减少",
    numberFieldIncrement: "增加",
    comboboxClear: "清除",
    comboboxToggle: "展开选项",
    comboboxRemove: "移除",
    toastDismiss: "关闭通知",
    toastRegion: "通知",
  }}
>
  <App />
</VisibleUIProvider>
```

- 键：`alertDismiss`（Alert 关闭，默认 `Dismiss`）、`dialogClose`（Dialog/Drawer 关闭，`Close`）、`linkExternalHint`（Link 外链提示，`(opens in a new tab)`）、`numberFieldDecrement` / `numberFieldIncrement`（`Decrease` / `Increase`）、`comboboxClear` / `comboboxToggle` / `comboboxRemove`（`Clear` / `Toggle options` / `Remove`）、`toastDismiss` / `toastRegion`（`Dismiss notification` / `Notifications`）。
- 优先级：**组件局部 props**（`dismissLabel` / `closeLabel` / `externalHint` / `clearLabel` / `toggleLabel` / `decrementLabel` / `incrementLabel`）> `VisibleUIProvider messages` > 默认英文常量。
- 无 Provider 时保持既有英文行为；不内置语言包、不引入 locale 库。使用 `lang` / `dir` 与逻辑布局由应用负责；RTL/日期/数字格式化扩展在出现高级控件需求时再评估。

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

## 7. AI 可读文档（v0.5）

- `llms.txt` 索引与每页 Markdown（`/llms/<slug>.md`）由 `apps/docs/scripts/generate-llms.mjs` 从 `apps/docs/src/nav.ts` + docs 实际渲染内容生成；输出到 `apps/docs/public/` 并随 docs 构建复制进 `dist`。
- 生成物是 docs 源的派生投影，**禁止手改**：修改 docs 页面/导航后执行 `pnpm build && pnpm docs:generate`。
- `pnpm docs:check`（接入 `pnpm check`）校验：39 页 + `llms.txt` 与源一致、无缺失/多余/过期文件、站内 `#/slug` 路由与 `/llms/...` 链接无死链；外部 `http(s)` 链接不在离线门禁抓取。
- 当前不做 MCP server / Agent Skills / registry / eject；触发条件与重评记录在 `docs/adr-v0.5-gate.md`。

## 8. 验收与门禁

- 单测：`pnpm test`（tokens、icons、react、native）；react 覆盖契约、i18n、Field、NumberField、Combobox、Toast、Drawer、DataTable、表单库集成与既有行为。
- 消费验证：`pnpm --filter @visible-ui/consumer-smoke build`、`pnpm --filter @visible-ui/rsc-smoke build`。
- 体积/裁剪/RSC 指令：`pnpm check:size`。
- 文档/E2E/axe/视觉：`pnpm --filter @visible-ui/docs test:e2e`；对比度：`pnpm check:contrast`；AI 文档：`pnpm docs:check`；总门禁：`pnpm check`（含 docs:check）。
- 基线环境：Chrome 159/macOS；Safari/Firefox 与真实读屏人工清单按 `blueprint-v0.4.md` §4 记录，不把未验证项写成已通过。
