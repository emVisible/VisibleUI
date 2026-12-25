# 契约

白盒组合、CSS 级联层与组件变量、文案覆写、按需导入与 RSC 边界的契约。

## CSS 级联层

组件样式统一落入可预测的层顺序，消费者覆盖优先使用组件变量或稳定类名，不依赖 !important。单份 CSS 体积保持小量；组件 JS 按入口 tree-shake。

**packages/react/src/styles/visible-ui.css**

```
@layer vis-tokens, vis-base, vis-components, vis-utils;

/* 组件覆盖用 --vis-<component>-* 变量，不改主题： */
.my-toolbar .vis-button { --vis-button-height: 44px; }
.my-form .vis-combobox__control { --vis-combobox-height: 40px; }
```

- **vis-tokens**（令牌层名）→ **vis-base**（盒模型）→ **vis-components**（组件与 reduced-motion）→ **vis-utils**（工具类）。
- 组件变量默认值保持现有视觉；不新增主题预设，Light / Dark 仍只由 data-mode 切换。
- 样式仍只消费 --vis-* 令牌与 Base UI 运行时变量；128 组对比度门禁不放宽。

## 组件变量与实机示例

在组件类或祖先上设置 --vis-<component>-* 即可局部覆盖；下方按钮通过变量改为 44px 高，Alert 与 Link 使用中文文案 Provider。

| 组件 | 公开变量 |
| --- | --- |
| Button | --vis-button-height · padding-x · gap |
| IconButton | --vis-icon-button-size |
| Field / Fieldset | --vis-field-gap · --vis-fieldset-gap · --vis-field-control-height · padding-x |
| TextField | --vis-text-field-height · padding-x |
| TextArea | --vis-text-area-min-height · padding-y · padding-x |
| Select | --vis-select-height · padding-x · item-min-height · item-padding-y/x |
| Combobox | --vis-combobox-height · padding-x · button-size · item-min-height · item-padding-y/x |
| NumberField | --vis-number-field-height · padding-x · step-width |
| Checkbox / Switch | --vis-checkbox-size · --vis-switch-width · height · thumb-size · travel |
| Badge | --vis-badge-height · padding-x |
| Alert | --vis-alert-padding-y · padding-x · rule-width |
| Card | --vis-card-padding |
| Tabs | --vis-tabs-gap · tab-height · tab-padding-x |
| Dialog | --vis-dialog-max-width · padding |
| Drawer | --vis-drawer-width · sheet-height · padding · max-width |
| Toast | --vis-toast-max-width · padding-y · padding-x |
| Tooltip | --vis-tooltip-max-width · padding-y · padding-x |
| Popover | --vis-popover-width · padding |
| Menu | --vis-menu-min-width · max-width · padding · item-min-height · item-padding-y/x |
| Accordion | --vis-accordion-trigger-min-height · trigger-padding-y · content-max-width |
| Table | --vis-table-radius · cell-padding-y · cell-padding-x |
| DataTable | --vis-data-table-gap · radius · toolbar-gap · cell-padding-y/x |
| Link / Kbd | --vis-link-color · underline-offset · --vis-kbd-height · min-width · padding-x |
| Separator / Skeleton | --vis-separator-thickness · --vis-skeleton-line-height |
| NavList | --vis-nav-list-gap · group-gap · item-height · padding-x · font-size |
| ScrollArea | --vis-scroll-area-size · thumb · thumb-hover · thumb-inset · track |
| CodeBlock | --vis-code-block-padding-x · padding-y · font-size · header-height · bg · header-bg · border |

完整变量清单与合并规则见 `docs/architecture.md`；每个变量均有默认值，并由样式单测覆盖。

[Theme Contract v1：品牌覆盖、密度、形状与可选阴影 →](/zh/foundations/theming)

## 白盒组合与 props 合并

组件由语义子部件组成，槽位使用稳定.vis-* 类与导出子部件；状态通过 data-* 暴露，不泄漏 Base UI 内部命名空间。

**组合契约**

```
<Card className="plan-card">
  <CardHeader>
    <CardTitle as="h2">Billing</CardTitle>
  </CardHeader>
  <CardContent>Monthly</CardContent>
</Card>

// slot 类：.vis-card__header / .vis-card__title / .vis-card__content
// 状态：data-padding="md"；Dialog/Card 等均为可拆子部件，不依赖私有 DOM 顺序
```

- className 与稳定.vis-* 类合并；style 与原生属性透传；实现 forwardRef 的部件转发 ref。
- Base UI 支持的部件（DialogTrigger/Content、Popover、Menu、Tabs 等）接受 render 委托；合并规则沿用 Base UI（className/style/事件/ref 合并，消费者值在冲突时优先）。纯 HTML 部件不伪造 render。
- 状态属性：data-variant / data-size / data-tone / data-disabled / data-invalid / data-mode，以及各原语公开的状态 data 属性；样式只响应属性与 CSS 变量。

## 文案、locale 与 i18n

VisibleUIProvider 接受显式 BCP 47 locale（内置 en-US / zh-CN 语言包）与局部 messages 覆写，不引入 i18n 运行时；局部 props 始终优先。

**@visible-ui/react/provider**

```
<VisibleUIProvider
  locale="zh-CN"
  messages={{
    dialogClose: "关闭对话框",
    toastRegion: "通知中心",
  }}
>
  <App />
</VisibleUIProvider>

// 优先级：组件局部 props > VisibleUIProvider messages > 当前 locale 语言包 > 英文默认
```

- 键：alertDismiss、dialogClose、linkExternalHint、codeCopy / codeCopied / codeCopyFailed、numberFieldDecrement / numberFieldIncrement、comboboxClear / comboboxToggle / comboboxRemove / comboboxEmptyMessage / comboboxLoadingMessage、selectEmptyMessage、toastDismiss / toastRegion，以及 dataTableLabel、dataTableSearch*、dataTableEmptyMessage、dataTableAllLabel、dataTableSelectAllLabel、dataTableSelectRowLabel(row)、dataTable*Page*、dataTablePageStatus(page, totalPages)。
- 无 Provider 时回退到 en-US 英文；可在应用根部传 locale，合并局部 messages，或按子树/页面单独覆写。
- 应用负责文档 lang 与页面翻译；表单错误文案属于校验逻辑，由 FieldError 传入。方向/RTL 暂不属于本 locale 契约。

## 表单与导入边界

Field/Fieldset 位于 /field；新组件提供 /combobox、/number-field、/toast、/drawer、/data-table 子路径与根入口导出。每个组件都可按需导入；需要 RSC 时由 Next App Router 直接消费。

- 根入口 `@visible-ui/react` 保持兼容；按需入口如 `@visible-ui/react/button` /`@visible-ui/react/field`。样式显式导入一次 `@visible-ui/react/styles.css`，无需 Tailwind/PostCSS 配置。
- 每个客户端组件模块带 `"use client"`；`apps/rsc-smoke` 验证 Server Component 可直接消费，`apps/consumer-smoke` 验证仅导入 Button 的 JS 裁剪。
- 体积门禁：整包 JS ≤ 45 kB min / 8.5 kB gzip、CSS ≤ 48 kB min / 6.5 kB gzip；超出需在设计记录中说明。

## v0.4 组合与行为边界

新组件继续遵守同一白盒契约：Base UI 原语在内部，公开 API 与样式槽位稳定；Pattern、表单库与复杂数据组合只做组合，不另造行为层。

- **表单闭环：** NumberField（step/min/max/格式化/禁用/只读）与 Combobox（单选/多选、异步 loading/loadError、标签移除）可独立带字段壳或配合 Field/Fieldset；字段错误统一通过 error / FieldError 关联。
- **反馈与浮层：** ToastProvider + useToast 提供队列、live region、自动关闭、撤销 action 与 promise；Drawer 提供四个 placement（bottom 即 Sheet）与焦点陷阱/滚动锁；破坏性确认复用 Dialog 的 `role="alertdialog"`。
- **数据组合：** DataTable 仅组合 Table + TextField/Select/Checkbox/Button/Skeleton，不改变 Table 语义，不引入虚拟滚动或重型数据依赖；大数据与服务端筛选按 loading/error/onRetry/受控选择接入。
- **决策与延后：** DatePicker/Calendar、OTP/Password、Command Palette 未触发真实任务需求，保持延后并记录触发条件；不产生半成品 API；表单状态由 React Hook Form / TanStack Form 或应用管理。

## AI 可读文档（v0.5）

从 docs 单一源生成静态 Markdown 与 llms.txt，供 agent 检索；生成物禁手改，stale 与站内链接由门禁校验。

- [/llms.txt](/llms.txt)：全部 39 页的标题、摘要、站内链接与分组索引。
- `/llms/<slug>.md`：每页 Markdown（标题、说明、示例、Props、无障碍/键盘、Do / Don't 与 Pattern 边界）。
- 生成：先 `pnpm build`，再 `pnpm docs:generate`；校验：`pnpm docs:check`，已接入 `pnpm check`。
- MCP / Agent Skills 未触发真实调用需求，按 `docs/adr-v0.5-gate.md` 记录延后与重评条件；不手改生成物。

---

[返回文档索引](/zh/llms.txt)
