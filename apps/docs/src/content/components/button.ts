const en = {
  metaTitle: "Button",
  metaDescription:
    "Primary button for triggering actions, with four variants, three heights and loading/disabled states.",
  eyebrow: "COMPONENTS · ACTIONS",
  title: "Button",
  lead: "Primary button for triggering actions, with four variants, three heights and loading/disabled states.",
  specimenCaption: "Primary, secondary, ghost and danger across sm / md / lg, with loading and disabled states.",
  code: `<Button variant="primary" size="md" onClick={() => save()}>
  Save changes
</Button>

<Button variant="secondary" iconStart={<Check size={14} />}>
  Cancel
</Button>`,
  demoTitle: "Playground",
  demoDescription:
    "Switch variant, size and state to update the button instantly. The code panel shows minimal usage.",
  demoVariantLabel: "variant",
  demoSizeLabel: "size",
  sizeSm: "sm · 32px",
  sizeMd: "md · 36px",
  sizeLg: "lg · 40px",
  demoLoadingLabel: "loading",
  demoDisabledLabel: "disabled",
  demoSave: "Save changes",
  demoCancel: "Cancel",
  clickedStatus: (count: number) => `Clicked ${count} times`,
  clickHint: "Try clicking the button",
  statesTitle: "States",
  statesDescription:
    "Variant × state matrix plus three sizes. Hover and press are driven by CSS pseudo-classes; try them in the live demo above.",
  statePrimaryDefaultLabel: "primary · default",
  statePrimaryLoadingLabel: "primary · loading",
  statePrimaryDisabledLabel: "primary · disabled",
  stateSecondaryDefaultLabel: "secondary · default",
  stateSecondaryLoadingLabel: "secondary · loading",
  stateSecondaryDisabledLabel: "secondary · disabled",
  stateGhostDefaultLabel: "ghost · default",
  stateGhostDisabledLabel: "ghost · disabled",
  stateDangerDefaultLabel: "danger · default",
  stateDangerLoadingLabel: "danger · loading",
  stateDangerDisabledLabel: "danger · disabled",
  stateFullWidthLabel: "fullWidth · sm",
  stateSmLabel: "sm · 32px",
  stateMdLabel: "md · 36px",
  stateLgLabel: "lg · 40px",
  saveChanges: "Save changes",
  cancel: "Cancel",
  loadingText: "Loading",
  learnMore: "Learn more",
  deleteText: "Delete",
  fullWidthText: "Full-width button",
  createText: "Create",
  propsTitle: "Props",
  propsCaption: "Button props",
  propVariantDesc:
    "Visual hierarchy. primary is a solid muted purple fill; secondary has a 1px border; ghost has no border; danger has a brick-red border.",
  propSizeDesc: "Height 32 / 36 / 40px; sm also tightens padding and font size.",
  propLoadingDesc:
    "Shows a spinner, disables the button automatically and sets aria-busy.",
  propIconStartDesc:
    "Decorative icon before the label, wrapped in an aria-hidden container.",
  propIconEndDesc: "Decorative icon after the label (such as an arrow).",
  propFullWidthDesc: "Stretches to the container width.",
  propDisabledDesc: "Disabled state: not clickable or focusable.",
  propTypeDesc:
    "Does not submit forms by default; set submit explicitly on submit buttons.",
  a11yTitle: "Accessibility and keyboard",
  a11yItems: [
    "Renders a native <button> with type=\"button\" by default to avoid accidental submits in forms.",
    "While loading, sets both disabled and aria-busy=\"true\" to prevent duplicate submits.",
    "Decorative icons live in an aria-hidden container so the button name comes only from visible text.",
    "Focus ring uses :focus-visible and --vis-color-focus-ring, 2px wide with a 2px offset.",
    "Disabled state uses fg.disabled / bg.subtle tokens instead of whole-element opacity.",
  ],
  keys: [
    { keys: ["Tab"], action: "Move to the next focusable control" },
    { keys: ["Enter"], action: "Activate the button" },
    { keys: ["Space"], action: "Activate the button" },
  ],
  dos: [
    "Keep one primary action per screen; use secondary or ghost for the rest.",
    "Use loading for async submits and keep the label unchanged (such as \"Save changes\") to avoid layout shift.",
    "Use the danger variant for destructive actions (brick-red border, light fill on hover) together with a confirmation dialog or clear consequence text.",
  ],
  donts: [
    "Don't use ghost for dangerous actions, and don't fill the whole toolbar with primary buttons.",
    "Don't use disabled instead of validation hints; tell users why they can't continue and what to change.",
    "Don't put meaningless icons in buttons; icons should match the action's meaning.",
  ],
};

const zh: typeof en = {
  metaTitle: "Button",
  metaDescription: "触发操作的主按钮，提供四种变体、三档高度与加载/禁用态。",
  eyebrow: "COMPONENTS · ACTIONS",
  title: "Button",
  lead: "触发操作的主按钮，提供四种变体、三档高度与加载/禁用态。",
  specimenCaption: "主操作、次要、幽灵与危险四个变体，覆盖 sm / md / lg，并同时展示加载与禁用态。",
  code: `<Button variant="primary" size="md" onClick={() => save()}>
  保存更改
</Button>

<Button variant="secondary" iconStart={<Check size={14} />}>
  取消
</Button>`,
  demoTitle: "实时示例",
  demoDescription: "切换变体、尺寸与状态，按钮即时更新。代码区为最小用法。",
  demoVariantLabel: "variant",
  demoSizeLabel: "size",
  sizeSm: "sm · 32px",
  sizeMd: "md · 36px",
  sizeLg: "lg · 40px",
  demoLoadingLabel: "loading",
  demoDisabledLabel: "disabled",
  demoSave: "保存更改",
  demoCancel: "取消",
  clickedStatus: (count) => `已点击 ${count} 次`,
  clickHint: "点击按钮试试",
  statesTitle: "状态",
  statesDescription:
    "变体 × 状态矩阵，外加三档尺寸。悬停与按下由 CSS 伪类驱动，可用上方示例实时感受。",
  statePrimaryDefaultLabel: "primary · 默认",
  statePrimaryLoadingLabel: "primary · 加载中",
  statePrimaryDisabledLabel: "primary · 禁用",
  stateSecondaryDefaultLabel: "secondary · 默认",
  stateSecondaryLoadingLabel: "secondary · 加载中",
  stateSecondaryDisabledLabel: "secondary · 禁用",
  stateGhostDefaultLabel: "ghost · 默认",
  stateGhostDisabledLabel: "ghost · 禁用",
  stateDangerDefaultLabel: "danger · 默认",
  stateDangerLoadingLabel: "danger · 加载中",
  stateDangerDisabledLabel: "danger · 禁用",
  stateFullWidthLabel: "fullWidth · sm",
  stateSmLabel: "sm · 32px",
  stateMdLabel: "md · 36px",
  stateLgLabel: "lg · 40px",
  saveChanges: "保存更改",
  cancel: "取消",
  loadingText: "加载",
  learnMore: "了解更多",
  deleteText: "删除",
  fullWidthText: "全宽按钮",
  createText: "新建",
  propsTitle: "Props",
  propsCaption: "Button props",
  propVariantDesc:
    "视觉层级。primary 为灰紫实底；secondary 为 1px 描边；ghost 无边框；danger 为砖红描边。",
  propSizeDesc: "高度 32 / 36 / 40px，sm 同时收窄内边距与字号。",
  propLoadingDesc: "显示旋转指示，自动禁用并设置 aria-busy。",
  propIconStartDesc: "文字前的装饰图标，包裹在 aria-hidden 容器中。",
  propIconEndDesc: "文字后的装饰图标（如箭头）。",
  propFullWidthDesc: "撑满容器宽度。",
  propDisabledDesc: "禁用态：不可点击、不可聚焦。",
  propTypeDesc: "默认不提交表单，提交按钮请显式指定 submit。",
  a11yTitle: "无障碍与键盘",
  a11yItems: [
    "渲染原生 <button>，默认 type=\"button\"，避免在表单里误触发提交。",
    "loading 时同时设置 disabled 与 aria-busy=\"true\"，防止重复提交。",
    "装饰图标位于 aria-hidden 容器内，按钮名称只来自可见文字。",
    "焦点环使用 :focus-visible 与 --vis-color-focus-ring，2px 宽、外偏移 2px。",
    "禁用态改用 fg.disabled / bg.subtle 令牌，而非整体透明度。",
  ],
  keys: [
    { keys: ["Tab"], action: "移动到下一个可聚焦控件" },
    { keys: ["Enter"], action: "激活按钮" },
    { keys: ["Space"], action: "激活按钮" },
  ],
  dos: [
    "一屏只放一个 primary 主操作，其余使用 secondary 或 ghost。",
    "异步提交使用 loading，并保持文案不变（如「保存更改」），避免布局跳动。",
    "破坏性操作使用 danger 变体（砖红描边，悬停转为浅底），并配合确认对话框或清晰的后果说明。",
  ],
  donts: [
    "不要用 ghost 承载危险操作，也不要用 primary 堆满整个工具条。",
    "不要用 disabled 代替校验提示；告诉用户为什么不能继续、需要改什么。",
    "不要在按钮里放无意义的图标；图标应与动作含义一致。",
  ],
};

export const buttonCopy = { en, "zh-CN": zh };
