# VisibleUI 架构与白盒契约

> v0.3 · 2026-12-23  
> 适用：`@visible-ui/react`、`@visible-ui/tokens`、`@visible-ui/icons`、`apps/docs` 与后续组件。  
> 本文是公共契约的单一说明；路线与验收见 [`roadmap.md`](roadmap.md)。

## 1. 包与交付边界

- `@visible-ui/tokens`：DTCG 单一源 → CSS 变量、TS、RN 主题、manifest。组件 CSS 不写裸色。
- `@visible-ui/icons`：Lucide 封装 + VisibleUI 标记；`sideEffects: false`。
- `@visible-ui/react`：Base UI 行为原语 + 自有 token-only CSS；**零运行时 CSS-in-JS**。
- `@visible-ui/native`：同令牌源生成的 RN 主题；v0.3 仍只交付主题，不含 RN 组件。
- `apps/docs`：自建陈列室与验收场；`apps/consumer-smoke` 验证按需导入/零配置；`apps/rsc-smoke` 验证 Next App Router/RSC 消费。

### 导入方式

- 根入口：`import { Button, Card } from "@visible-ui/react"`（兼容既有用法；打包器可 tree-shake）。
- 按组件入口：`import { Button } from "@visible-ui/react/button"`；当前覆盖 21 个既有组件 + `field` 子路径（Field/Fieldset 等）。
- 基础入口：`import { VisibleUIProvider } from "@visible-ui/react/provider"`。
- 样式：显式 `import "@visible-ui/react/styles.css"`；不需要 Tailwind/PostCSS 配置。样式文件保持单份（约 5.17 kB gzip），组件 JS 不重复注入样式。
- 每个使用 hooks/context/forwardRef/客户端 API 的组件模块在源文件顶部声明 `"use client"`；构建保留组件模块边界，Next App Router 可从 Server Component 直接消费。

### 构建与体积

- `packages/react` 使用多入口库构建（根入口、provider、按组件入口），共享 chunk 由 Rolldown 输出，保留模块级 `"use client"`。
- 体积门禁（`pnpm check:size`，由 `pnpm check` 执行）：
  - 整包 JS 汇总 ≤ **45 kB** min / **8.5 kB** gzip；
  - 整包 CSS ≤ **48 kB** min / **6.5 kB** gzip；
  - 只导入 `@visible-ui/react/button` 的 consumer 构建不得包含未用组件代码；
  - docs/consumer/rsc 产物与基线不可回退。
- 超出预算或新增依赖必须在 PR/Change Log 写明理由与影响；不能通过删无障碍/语义换体积。

## 2. 组件槽位（slots）与组合

VisibleUI 组件是**可拆的白盒部件**，不是不可拆黑盒：

- 复合组件导出语义化子部件：如 `Card` / `CardHeader` / `CardTitle` / `CardContent` / `CardFooter`，`Dialog` / `DialogTrigger` / `DialogContent` / `DialogHeader` / `DialogTitle` / `DialogBody` / `DialogFooter` / `DialogClose`，`Menu` / `MenuTrigger` / `MenuContent` / `MenuItem` / `MenuSeparator`，`Tabs` / `TabsList` / `TabsTrigger` / `TabsContent`，`Accordion*`、`Popover*`、`Field*` / `Fieldset*`。
- **slot 名称**：稳定的 `.vis-<component>__<part>` 类名（如 `.vis-card__header`、`.vis-dialog__footer`）与导出子部件共同构成公共槽位；不要依赖私有 DOM 嵌套顺序。新子部件必须同时更新类型、样式、测试与文档。
- **组合优先**：消费者用子部件自由替换/移动/省略内部部件；组件根与子部件允许传 `className`、`style`、原生属性与 `ref`（实现 `forwardRef` 的部件）。
- **Base UI `render` 委托**：继承 Base UI 原语的部件（DialogTrigger/Content、Popover、Menu、Tabs、Select 等）接受 Base UI 的 `render` prop；className/style/事件/ref 合并遵循 Base UI 规则（消费者值在冲突时优先）。纯 HTML 部件（Button、Card、Field 等）不伪造 `render`，通过组合或 `as`（CardTitle 的 `as`）表达元素替换。
- **不泄漏内部实现**：组件对外 Props 不暴露 Base UI 的命名空间/私有 data 属性；只记录下表中的 VisibleUI `data-*` 状态与必要的 ARIA 属性。换内部原语是实现细节，不破坏公共 API。

### 公共状态属性

| 属性 | 使用组件（示例） | 说明 |
|---|---|---|
| `data-variant` | Button | primary / secondary / ghost / danger |
| `data-size` | Button / Badge / Select / DialogContent / IconButton 等 | sm / md / lg 等尺寸档 |
| `data-tone` | Badge / Alert / Link / MenuItem | 语义色或语气 |
| `data-state` / Base UI 状态 | Tabs / Accordion / Select / Menu / Checkbox / Switch | 组件状态（`data-active`、`data-selected`、`data-highlighted`、`data-checked`、`data-open` 等） |
| `data-disabled` / `disabled` | 表单类组件 | 禁用态；样式与语义一致 |
| `data-invalid` / `aria-invalid` | Field 族 / 既有输入组件 | 错误态与说明关联 |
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
| Checkbox / Switch | `--vis-checkbox-size`, `--vis-switch-width`, `--vis-switch-height`, `--vis-switch-thumb-size`, `--vis-switch-travel` |
| Badge | `--vis-badge-height`, `--vis-badge-padding-x` |
| Alert | `--vis-alert-padding-y`, `--vis-alert-padding-x`, `--vis-alert-rule-width` |
| Card | `--vis-card-padding` |
| Tabs | `--vis-tabs-gap`, `--vis-tabs-tab-height`, `--vis-tabs-tab-padding-x` |
| Dialog | `--vis-dialog-max-width`, `--vis-dialog-padding` |
| Tooltip | `--vis-tooltip-max-width`, `--vis-tooltip-padding-y`, `--vis-tooltip-padding-x` |
| Popover | `--vis-popover-width`, `--vis-popover-padding` |
| Menu | `--vis-menu-min-width`, `--vis-menu-max-width`, `--vis-menu-padding`, `--vis-menu-item-min-height`, `--vis-menu-item-padding-y`, `--vis-menu-item-padding-x` |
| Accordion | `--vis-accordion-trigger-min-height`, `--vis-accordion-trigger-padding-y`, `--vis-accordion-content-max-width` |
| Table | `--vis-table-radius`, `--vis-table-cell-padding-y`, `--vis-table-cell-padding-x` |
| Link | `--vis-link-color`, `--vis-link-underline-offset` |
| Kbd | `--vis-kbd-height`, `--vis-kbd-min-width`, `--vis-kbd-padding-x` |
| Separator | `--vis-separator-thickness` |
| Skeleton | `--vis-skeleton-line-height` |

规则：组件变量只覆盖尺寸/布局/局部语义别名；颜色只引用语义令牌，不引入裸色；全局主题切换仍只用 `data-mode="light" | "dark"`。完整对比度门禁（128 组）与视觉基线不变。

## 4. 文案与国际化（轻量）

```tsx
<VisibleUIProvider messages={{ alertDismiss: "关闭", dialogClose: "关闭", linkExternalHint: "（在新标签页打开）" }}>
  <App />
</VisibleUIProvider>
```

- 键：`alertDismiss`（Alert 内置关闭按钮默认 `Dismiss`）、`dialogClose`（DialogContent 内置关闭按钮默认 `Close`）、`linkExternalHint`（Link 外链读屏提示默认 `(opens in a new tab)`）。
- 优先级：**组件局部 props**（`dismissLabel` / `closeLabel` / `externalHint`）> `VisibleUIProvider messages` > 默认英文常量。
- 无 Provider 时保持既有英文行为；不内置语言包、不引入 locale 库。使用 `lang` / `dir` 与逻辑布局由应用负责；RTL/日期/数字格式化扩展在出现高级控件需求时再评估。

## 5. 表单底座（v0.3）

- `Field` / `FieldLabel` / `FieldControl` / `FieldDescription` / `FieldError` / `Fieldset` / `FieldsetLegend` 基于 Base UI Field/Fieldset。
- Base UI 自动连接标签、描述、错误消息与 `aria-describedby`/`aria-invalid`，支持原生约束验证（`required`/`minLength`/`pattern`/`validate`）与外部错误状态（`invalid`）。`FieldError` 默认 `role="alert"`。
- 既有 `TextField` / `TextArea` / `Select` 保留现成壳层；需要自定义组合、原生校验或表单状态库集成时使用 `Field*`。
- 集成方式（文档示例）：React Hook Form / TanStack Form 用受控 `Field invalid={...}` / `FieldControl` 或现有输入组件；库不提供自建表单状态管理；服务端错误通过 `invalid` + `FieldError match`（或 `Form errors` 属性能在 Base UI 中传递）呈现。
- 后续高级控件先遵守 Field 的语义/错误/disabled 契约；若必须引入 React Aria 等内部行为层，隐藏在 VisibleUI API 后，不暴露双重 API。

## 6. 验收与门禁

- 单测：`pnpm test`（tokens、icons、react、native）；react 覆盖契约、i18n、字段与既有行为。
- 消费验证：`pnpm --filter @visible-ui/consumer-smoke build`、`pnpm --filter @visible-ui/rsc-smoke build`。
- 体积/裁剪/RSC 指令：`pnpm check:size`。
- 文档/E2E/axe/视觉：`pnpm --filter @visible-ui/docs test:e2e`；对比度：`pnpm check:contrast`；总门禁：`pnpm check`。
- 基线环境：Chrome 159/macOS；Safari/Firefox 与真实读屏人工清单在后续路线任务中补记，不把未验证项写成已通过。
