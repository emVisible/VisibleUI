const en = {
  metaTitle: "Contracts",
  metaDescription:
    "White-box composition, CSS layers and component variables, copy overrides, on-demand imports and RSC boundaries.",
  eyebrow: "FOUNDATIONS · CONTRACTS",
  title: "Contracts",
  lead: "Contracts for white-box composition, CSS layers and component variables, copy overrides, on-demand imports and RSC boundaries.",
  layerCode: `@layer vis-tokens, vis-base, vis-components, vis-utils;

/* Override components with --vis-<component>-* variables instead of changing the theme: */
.my-toolbar .vis-button { --vis-button-height: 44px; }
.my-form .vis-combobox__control { --vis-combobox-height: 40px; }`,
  messageCode: `<VisibleUIProvider
  locale="zh-CN"
  messages={{
    dialogClose: "关闭对话框",
    toastRegion: "通知中心",
  }}
>
  <App />
</VisibleUIProvider>

// Priority: component props > VisibleUIProvider messages > locale pack > en-US defaults`,
  whiteBoxCode: `<Card className="plan-card">
  <CardHeader>
    <CardTitle as="h2">Billing</CardTitle>
  </CardHeader>
  <CardContent>Monthly</CardContent>
</Card>

// slot classes: .vis-card__header / .vis-card__title / .vis-card__content
// state: data-padding="md"; Dialog/Card and others are composable subparts, not tied to a private DOM order`,
  cascadeTitle: "CSS cascade layers",
  cascadeDescription:
    "Component styles land in a predictable layer order; consumer overrides should prefer component variables or stable class names, never !important. The single CSS file stays small and component JS tree-shakes per entry.",
  layerNotes: {
    tokens: " (tokens layer)",
    base: " (box model)",
    components: " (components and reduced-motion)",
    utils: " (utilities)",
  },
  layerArrow: " → ",
  layerEnd: ".",
  cascadeDefaultsNote:
    "Component variable defaults preserve the current look; no new theme presets — Light / Dark still switches only via data-mode.",
  cascadeContrastNote:
    "Styles still consume only --vis-* tokens and Base UI runtime variables; the 128-pair contrast gate is not relaxed.",
  variablesTitle: "Component variables and live demo",
  variablesDescription:
    "Set --vis-<component>-* on a component class or ancestor for local overrides; the button below becomes 44px tall via a variable, and the Alert and Link use the copy Provider.",
  demoMessages: {
    alertDismiss: "Dismiss",
    dialogClose: "Close dialog",
    linkExternalHint: "(opens in a new tab)",
    toastDismiss: "Dismiss notification",
    toastRegion: "Notifications",
  },
  demoButtonLabel: "44px tall button",
  demoAlertTitle: "Overridable copy",
  demoAlertBody: 'The built-in dismiss button has been changed to "Dismiss" by the Provider.',
  demoLinkLabel: "VisibleUI repository",
  variablesTableAriaLabel: "Component variable list",
  variablesTableHeaders: {
    component: "Component",
    variables: "Public variables",
  },
  variablesNoteBefore: "See ",
  variablesNoteAfter:
    " for the full variable list and merge rules; every variable has a default and is covered by style unit tests.",
  whiteBoxTitle: "White-box composition and prop merging",
  whiteBoxDescription:
    "Components are composed of semantic subparts; slots use stable .vis-* classes and exported subparts, and state is exposed via data-* without leaking Base UI's internal namespace.",
  whiteBoxFilename: "Composition contract",
  whiteBoxNotes: [
    "className merges with stable .vis-* classes; style and native attributes pass through; parts implementing forwardRef forward refs.",
    "Parts backed by Base UI (DialogTrigger/Content, Popover, Menu, Tabs, etc.) accept a render prop and follow Base UI merge rules (className/style/events/ref merge with consumer values winning on conflict). Pure HTML parts do not fake render support.",
    "State attributes: data-variant / data-size / data-tone / data-disabled / data-invalid / data-mode, plus state data attributes exposed by each primitive; styles respond only to attributes and CSS variables.",
  ],
  copyTitle: "Copy, locale and i18n",
  copyDescription:
    "VisibleUIProvider takes an explicit BCP 47 locale with built-in en-US / zh-CN packs and partial messages overrides, without an i18n runtime; local props always win.",
  copyMessageKeys:
    "Keys: alertDismiss, dialogClose, linkExternalHint, codeCopy / codeCopied / codeCopyFailed, numberFieldDecrement / numberFieldIncrement, comboboxClear / comboboxToggle / comboboxRemove / comboboxEmptyMessage / comboboxLoadingMessage, selectEmptyMessage, toastDismiss / toastRegion, plus dataTableLabel, dataTableSearch*, dataTableEmptyMessage, dataTableAllLabel, dataTableSelectAllLabel, dataTableSelectRowLabel(row), dataTable*Page* and dataTablePageStatus(page, totalPages).",
  copyDefaultEnglish:
    "Without a Provider, copy stays en-US; wrap the app root with a locale, merge partial messages, or override locally per subtree or page.",
  copyAppOwns:
    "The app owns document lang and page translation; form error copy belongs to validation logic and is passed through FieldError. RTL direction is not part of this locale contract yet.",
  importsTitle: "Forms and import boundaries",
  importsDescription:
    "Field/Fieldset live at /field; new components provide /combobox, /number-field, /toast, /drawer and /data-table subpaths plus root exports. Every component can be imported on demand, and Next App Router consumes the RSC-ready entries directly.",
  importsRootBefore: "Root entry ",
  importsRootAfter: " stays compatible; on-demand entries such as ",
  importsSubpathSep: " / ",
  importsAfterSubpaths: ". Import styles once explicitly via ",
  importsAfterStyles: " — no Tailwind/PostCSS configuration needed.",
  importsClientBefore: "Every client component module carries ",
  importsClientAfter: "; ",
  importsRscNote: " verifies direct Server Component consumption, and ",
  importsConsumerNote: " verifies JS trimming when importing only Button.",
  importsSizeBudgetNote:
    "Size budgets: whole-package JS ≤ 45 kB min / 8.5 kB gzip, CSS ≤ 48 kB min / 6.5 kB gzip; exceeding them requires an explanation in the design record.",
  v04Title: "v0.4 composition and behavior boundaries",
  v04Description:
    "New components keep following the same white-box contract: Base UI primitives stay internal, public APIs and style slots remain stable; Patterns, form libraries and complex data composition only compose — they do not build a second behavior layer.",
  v04FormLabel: "Form flow:",
  v04FormBody:
    "NumberField (step/min/max/formatting/disabled/readOnly) and Combobox (single/multi-select, async loading/loadError, tag removal) work standalone with a field shell or with Field/Fieldset; field errors always associate via error / FieldError.",
  v04FeedbackLabel: "Feedback and overlays:",
  v04FeedbackBefore:
    "ToastProvider + useToast provides queues, a live region, auto-dismiss, undo actions and promises; Drawer provides four placements (bottom is the Sheet) with focus trap and scroll lock; destructive confirmations reuse Dialog's ",
  v04FeedbackAfter: ".",
  v04DataLabel: "Data composition:",
  v04DataBody:
    "DataTable only composes Table + TextField/Select/Checkbox/Button/Skeleton, without changing Table semantics or adding virtual scrolling or heavy data dependencies; large data and server-side filtering plug in via loading/error/onRetry/controlled selection.",
  v04DeferLabel: "Decisions and deferrals:",
  v04DeferBody:
    "DatePicker/Calendar, OTP/Password and Command Palette have not been triggered by real task needs, so they stay deferred with documented trigger conditions; no half-finished APIs are produced; form state is managed by React Hook Form / TanStack Form or the app.",
  aiDocsTitle: "AI-readable docs (v0.5)",
  aiDocsDescription:
    "Static Markdown and llms.txt are generated from the single docs source for agent retrieval; generated files must not be edited by hand, and staleness and internal links are checked by gates.",
  llmsLinkLabel: "/llms.txt",
  llmsLinkNote: ": titles, summaries, internal links and grouped indexes for all 39 pages.",
  llmsSlugNote:
    ": per-page Markdown (title, description, examples, Props, accessibility/keyboard, Do / Don't and Pattern boundaries).",
  aiGenerateBeforeBuild: "Generate: run ",
  aiGenerateThen: " first, then ",
  aiGenerateVerify: "; verify: ",
  aiGenerateWired: ", already wired into ",
  aiGenerateEnd: ".",
  aiMcpBefore:
    "MCP / Agent Skills have not been triggered by real usage needs; deferral and re-evaluation conditions are recorded in ",
  aiMcpAfter: "; do not edit generated files by hand.",
};

const zh: typeof en = {
  metaTitle: "契约",
  metaDescription: "白盒组合、CSS 级联层与组件变量、文案覆写、按需导入与 RSC 边界。",
  eyebrow: "FOUNDATIONS · CONTRACTS",
  title: "契约",
  lead: "白盒组合、CSS 级联层与组件变量、文案覆写、按需导入与 RSC 边界的契约。",
  layerCode: `@layer vis-tokens, vis-base, vis-components, vis-utils;

/* 组件覆盖用 --vis-<component>-* 变量，不改主题： */
.my-toolbar .vis-button { --vis-button-height: 44px; }
.my-form .vis-combobox__control { --vis-combobox-height: 40px; }`,
  messageCode: `<VisibleUIProvider
  locale="zh-CN"
  messages={{
    dialogClose: "关闭对话框",
    toastRegion: "通知中心",
  }}
>
  <App />
</VisibleUIProvider>

// 优先级：组件局部 props > VisibleUIProvider messages > 当前 locale 语言包 > 英文默认`,
  whiteBoxCode: `<Card className="plan-card">
  <CardHeader>
    <CardTitle as="h2">Billing</CardTitle>
  </CardHeader>
  <CardContent>Monthly</CardContent>
</Card>

// slot 类：.vis-card__header / .vis-card__title / .vis-card__content
// 状态：data-padding="md"；Dialog/Card 等均为可拆子部件，不依赖私有 DOM 顺序`,
  cascadeTitle: "CSS 级联层",
  cascadeDescription:
    "组件样式统一落入可预测的层顺序，消费者覆盖优先使用组件变量或稳定类名，不依赖 !important。单份 CSS 体积保持小量；组件 JS 按入口 tree-shake。",
  layerNotes: {
    tokens: "（令牌层名）",
    base: "（盒模型）",
    components: "（组件与 reduced-motion）",
    utils: "（工具类）",
  },
  layerArrow: "→ ",
  layerEnd: "。",
  cascadeDefaultsNote:
    "组件变量默认值保持现有视觉；不新增主题预设，Light / Dark 仍只由 data-mode 切换。",
  cascadeContrastNote:
    "样式仍只消费 --vis-* 令牌与 Base UI 运行时变量；128 组对比度门禁不放宽。",
  variablesTitle: "组件变量与实机示例",
  variablesDescription:
    "在组件类或祖先上设置 --vis-<component>-* 即可局部覆盖；下方按钮通过变量改为 44px 高，Alert 与 Link 使用中文文案 Provider。",
  demoMessages: {
    alertDismiss: "关闭",
    dialogClose: "关闭对话框",
    linkExternalHint: "（在新标签页打开）",
    toastDismiss: "关闭通知",
    toastRegion: "通知",
  },
  demoButtonLabel: "44px 高按钮",
  demoAlertTitle: "文案可覆写",
  demoAlertBody: "内置关闭按钮已由 Provider 改为「关闭」。",
  demoLinkLabel: "VisibleUI 仓库",
  variablesTableAriaLabel: "组件变量清单",
  variablesTableHeaders: {
    component: "组件",
    variables: "公开变量",
  },
  variablesNoteBefore: "完整变量清单与合并规则见 ",
  variablesNoteAfter: "；每个变量均有默认值，并由样式单测覆盖。",
  whiteBoxTitle: "白盒组合与 props 合并",
  whiteBoxDescription:
    "组件由语义子部件组成，槽位使用稳定 .vis-* 类与导出子部件；状态通过 data-* 暴露，不泄漏 Base UI 内部命名空间。",
  whiteBoxFilename: "组合契约",
  whiteBoxNotes: [
    "className 与稳定 .vis-* 类合并；style 与原生属性透传；实现 forwardRef 的部件转发 ref。",
    "Base UI 支持的部件（DialogTrigger/Content、Popover、Menu、Tabs 等）接受 render 委托；合并规则沿用 Base UI（className/style/事件/ref 合并，消费者值在冲突时优先）。纯 HTML 部件不伪造 render。",
    "状态属性：data-variant / data-size / data-tone / data-disabled / data-invalid / data-mode，以及各原语公开的状态 data 属性；样式只响应属性与 CSS 变量。",
  ],
  copyTitle: "文案、locale 与 i18n",
  copyDescription:
    "VisibleUIProvider 接受显式 BCP 47 locale（内置 en-US / zh-CN 语言包）与局部 messages 覆写，不引入 i18n 运行时；局部 props 始终优先。",
  copyMessageKeys:
    "键：alertDismiss、dialogClose、linkExternalHint、codeCopy / codeCopied / codeCopyFailed、numberFieldDecrement / numberFieldIncrement、comboboxClear / comboboxToggle / comboboxRemove / comboboxEmptyMessage / comboboxLoadingMessage、selectEmptyMessage、toastDismiss / toastRegion，以及 dataTableLabel、dataTableSearch*、dataTableEmptyMessage、dataTableAllLabel、dataTableSelectAllLabel、dataTableSelectRowLabel(row)、dataTable*Page*、dataTablePageStatus(page, totalPages)。",
  copyDefaultEnglish:
    "无 Provider 时回退到 en-US 英文；可在应用根部传 locale，合并局部 messages，或按子树/页面单独覆写。",
  copyAppOwns:
    "应用负责文档 lang 与页面翻译；表单错误文案属于校验逻辑，由 FieldError 传入。方向/RTL 暂不属于本 locale 契约。",
  importsTitle: "表单与导入边界",
  importsDescription:
    "Field/Fieldset 位于 /field；新组件提供 /combobox、/number-field、/toast、/drawer、/data-table 子路径与根入口导出。每个组件都可按需导入；需要 RSC 时由 Next App Router 直接消费。",
  importsRootBefore: "根入口 ",
  importsRootAfter: " 保持兼容；按需入口如 ",
  importsSubpathSep: " /",
  importsAfterSubpaths: "。样式显式导入一次 ",
  importsAfterStyles: "，无需 Tailwind/PostCSS 配置。",
  importsClientBefore: "每个客户端组件模块带 ",
  importsClientAfter: "；",
  importsRscNote: " 验证 Server Component 可直接消费，",
  importsConsumerNote: " 验证仅导入 Button 的 JS 裁剪。",
  importsSizeBudgetNote:
    "体积门禁：整包 JS ≤ 45 kB min / 8.5 kB gzip、CSS ≤ 48 kB min / 6.5 kB gzip；超出需在设计记录中说明。",
  v04Title: "v0.4 组合与行为边界",
  v04Description:
    "新组件继续遵守同一白盒契约：Base UI 原语在内部，公开 API 与样式槽位稳定；Pattern、表单库与复杂数据组合只做组合，不另造行为层。",
  v04FormLabel: "表单闭环：",
  v04FormBody:
    "NumberField（step/min/max/格式化/禁用/只读）与 Combobox（单选/多选、异步 loading/loadError、标签移除）可独立带字段壳或配合 Field/Fieldset；字段错误统一通过 error / FieldError 关联。",
  v04FeedbackLabel: "反馈与浮层：",
  v04FeedbackBefore:
    "ToastProvider + useToast 提供队列、live region、自动关闭、撤销 action 与 promise；Drawer 提供四个 placement（bottom 即 Sheet）与焦点陷阱/滚动锁；破坏性确认复用 Dialog 的 ",
  v04FeedbackAfter: "。",
  v04DataLabel: "数据组合：",
  v04DataBody:
    "DataTable 仅组合 Table + TextField/Select/Checkbox/Button/Skeleton，不改变 Table 语义，不引入虚拟滚动或重型数据依赖；大数据与服务端筛选按 loading/error/onRetry/受控选择接入。",
  v04DeferLabel: "决策与延后：",
  v04DeferBody:
    "DatePicker/Calendar、OTP/Password、Command Palette 未触发真实任务需求，保持延后并记录触发条件；不产生半成品 API；表单状态由 React Hook Form / TanStack Form 或应用管理。",
  aiDocsTitle: "AI 可读文档（v0.5）",
  aiDocsDescription:
    "从 docs 单一源生成静态 Markdown 与 llms.txt，供 agent 检索；生成物禁手改，stale 与站内链接由门禁校验。",
  llmsLinkLabel: "/llms.txt",
  llmsLinkNote: "：全部 39 页的标题、摘要、站内链接与分组索引。",
  llmsSlugNote: "：每页 Markdown（标题、说明、示例、Props、无障碍/键盘、Do / Don't 与 Pattern 边界）。",
  aiGenerateBeforeBuild: "生成：先 ",
  aiGenerateThen: "，再 ",
  aiGenerateVerify: "；校验：",
  aiGenerateWired: "，已接入 ",
  aiGenerateEnd: "。",
  aiMcpBefore: "MCP / Agent Skills 未触发真实调用需求，按 ",
  aiMcpAfter: " 记录延后与重评条件；不手改生成物。",
};

export const contractsCopy = { en, "zh-CN": zh };
