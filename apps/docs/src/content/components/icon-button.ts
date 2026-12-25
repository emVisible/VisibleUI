const en = {
  metaTitle: "IconButton",
  metaDescription:
    "Square icon-only action button that requires an accessible label.",
  eyebrow: "COMPONENTS · ACTIONS",
  title: "IconButton",
  lead: "Square icon-only action button that requires an accessible label.",
  code: `<IconButton
  icon={<Copy size={16} />}
  label="Copy link"
  variant="ghost"
/>

<Tooltip content="Copy link">
  <IconButton icon={<Copy size={16} />} label="Copy link" />
</Tooltip>`,
  demoTitle: "Playground",
  demoDescription:
    "Square 32 / 36 / 40px, with the same four variants and all states as Button.",
  demoVariantLabel: "variant",
  demoSizeLabel: "size",
  sizeSm: "sm · 32px",
  sizeMd: "md · 36px",
  sizeLg: "lg · 40px",
  demoLoadingLabel: "loading",
  demoDisabledLabel: "disabled",
  copyLabel: "Copy link",
  editLabel: "Edit",
  deleteLabel: "Delete",
  copiedStatus: "Copied (demo feedback)",
  copyHint: "Hover or focus the copy button to see the Tooltip",
  statesTitle: "States",
  stateGhostDefaultLabel: "ghost · default",
  stateSecondaryDefaultLabel: "secondary · default",
  statePrimaryDefaultLabel: "primary · default",
  stateDangerDefaultLabel: "danger · default",
  stateGhostLoadingLabel: "ghost · loading",
  stateSecondaryDisabledLabel: "secondary · disabled",
  statePrimaryDisabledLabel: "primary · disabled",
  stateSmLabel: "sm · 32px",
  stateMdLabel: "md · 36px",
  stateLgLabel: "lg · 40px",
  searchLabel: "Search",
  createLabel: "Create",
  stateDeleteLabel: "Delete",
  stateCopyLabel: "Copy",
  propsTitle: "Props",
  propsCaption: "IconButton props",
  propIconDesc:
    "Icon element inside the button; 16px recommended (sm 14px / lg 18px).",
  propLabelDesc:
    "Required. Becomes aria-label and is the only source of the accessible name.",
  propVariantDesc: "Visual hierarchy; the default ghost suits toolbars.",
  propSizeDesc: "Square side length 32 / 36 / 40px.",
  propLoadingDesc:
    "Shows a spinner, disables the button automatically and sets aria-busy.",
  propDisabledDesc: "Disabled state: not clickable or focusable.",
  propTypeDesc: "Does not submit forms by default.",
  a11yTitle: "Accessibility and keyboard",
  a11yItems: [
    "label is a required string rendered as aria-label, meeting the naming requirement for non-text controls.",
    "The icon sits inside the button, and the button itself already provides the accessible name, so the icon is not announced twice.",
    "When paired with Tooltip, the Tooltip only adds supplementary detail and cannot replace label.",
    "While loading it sets aria-busy and keeps the existing aria-label so screen readers know work is in progress.",
    "Focus ring, disabled state and contrast rules share the same styles as Button.",
  ],
  keys: [
    { keys: ["Tab"], action: "Move to the next focusable control" },
    { keys: ["Enter"], action: "Activate the button" },
    { keys: ["Space"], action: "Activate the button" },
  ],
  dos: [
    "Always provide a label that describes the action, such as \"Copy link\" or \"Close dialog\".",
    "Use the ghost variant in toolbars to reduce visual noise.",
    "Pair with a Tooltip when helpful, showing text that matches label.",
  ],
  donts: [
    "Don't use an IconButton without a label, and don't use vague labels like \"Button\".",
    "Don't pack multiple IconButtons into a container without spacing; keep at least 4px between them for touch targets.",
    "Don't make an icon-only button the page's only primary submit action; pairing with text is clearer.",
  ],
};

const zh: typeof en = {
  metaTitle: "IconButton",
  metaDescription: "只有图标、需要可访问名称的方形操作按钮。",
  eyebrow: "COMPONENTS · ACTIONS",
  title: "IconButton",
  lead: "只有图标、需要可访问名称的方形操作按钮。",
  code: `<IconButton
  icon={<Copy size={16} />}
  label="复制链接"
  variant="ghost"
/>

<Tooltip content="复制链接">
  <IconButton icon={<Copy size={16} />} label="复制链接" />
</Tooltip>`,
  demoTitle: "实时示例",
  demoDescription: "方形 32 / 36 / 40px，沿用 Button 的四种变体与全部状态。",
  demoVariantLabel: "variant",
  demoSizeLabel: "size",
  sizeSm: "sm · 32px",
  sizeMd: "md · 36px",
  sizeLg: "lg · 40px",
  demoLoadingLabel: "loading",
  demoDisabledLabel: "disabled",
  copyLabel: "复制链接",
  editLabel: "编辑",
  deleteLabel: "删除",
  copiedStatus: "已复制（示例反馈）",
  copyHint: "悬停或聚焦复制按钮查看 Tooltip",
  statesTitle: "状态",
  stateGhostDefaultLabel: "ghost · 默认",
  stateSecondaryDefaultLabel: "secondary · 默认",
  statePrimaryDefaultLabel: "primary · 默认",
  stateDangerDefaultLabel: "danger · 默认",
  stateGhostLoadingLabel: "ghost · 加载中",
  stateSecondaryDisabledLabel: "secondary · 禁用",
  statePrimaryDisabledLabel: "primary · 禁用",
  stateSmLabel: "sm · 32px",
  stateMdLabel: "md · 36px",
  stateLgLabel: "lg · 40px",
  searchLabel: "搜索",
  createLabel: "新建",
  stateDeleteLabel: "删除",
  stateCopyLabel: "复制",
  propsTitle: "Props",
  propsCaption: "IconButton props",
  propIconDesc: "按钮内的图标元素，建议 16px（sm 14px / lg 18px）。",
  propLabelDesc: "必填。成为 aria-label，也是唯一可访问名称来源。",
  propVariantDesc: "视觉层级，默认 ghost 适合工具条。",
  propSizeDesc: "正方形边长 32 / 36 / 40px。",
  propLoadingDesc: "显示旋转指示，自动禁用并设置 aria-busy。",
  propDisabledDesc: "禁用态：不可点击、不可聚焦。",
  propTypeDesc: "默认不提交表单。",
  a11yTitle: "无障碍与键盘",
  a11yItems: [
    "label 为必填字符串，渲染为 aria-label，满足非文本控件的名称要求。",
    "图标位于按钮内部，按钮本身已是可访问名称来源，图标不再重复朗读。",
    "与 Tooltip 组合时，Tooltip 仅作补充说明，不能替代 label。",
    "loading 时设置 aria-busy，保留原 aria-label，方便读屏告知正在处理。",
    "焦点环、禁用态与对比度规则与 Button 共用同一套样式。",
  ],
  keys: [
    { keys: ["Tab"], action: "移动到下一个可聚焦控件" },
    { keys: ["Enter"], action: "激活按钮" },
    { keys: ["Space"], action: "激活按钮" },
  ],
  dos: [
    "始终提供描述动作的 label，例如「复制链接」「关闭对话框」。",
    "在工具条里使用 ghost 变体，减少视觉噪音。",
    "必要时配合 Tooltip 展示与 label 一致的说明文字。",
  ],
  donts: [
    "不要用没有 label 的 IconButton，也不要把 label 写成「按钮」这类空泛词。",
    "不要把多个 IconButton 挤在没有间距的容器里——保持至少 4px 间隔以保证触达。",
    "不要让仅图标按钮承担页面唯一的主要提交动作；搭配文字更清晰。",
  ],
};

export const iconButtonCopy = { en, "zh-CN": zh };
