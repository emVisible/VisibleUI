const en = {
  metaTitle: "Kbd",
  metaDescription: "Keycap styling for shortcuts and key sequences.",
  eyebrow: "COMPONENTS · DATA DISPLAY",
  title: "Kbd",
  lead: "Keycap styling for shortcuts and key sequences.",
  demoTitle: "Playground",
  demoDescription:
    "Switch the size, or focus the key capture area below and press any key.",
  code: `<Kbd>⌘</Kbd> <Kbd>K</Kbd> Open command palette
<Kbd>Esc</Kbd> Close

<Kbd size="sm">Tab</Kbd>`,
  sizeLabel: "size",
  sizeOptions: {
    md: "md · 22px",
    sm: "sm · 20px",
  },
  demoOpenPalette: "Open command palette",
  demoToggleTheme: "Toggle Light / Dark",
  demoDialogMove: "Move or close in a dialog",
  captureLastKey: "Last key",
  capturePrompt: "Press any key after focusing",
  statesTitle: "States",
  stateMdLabel: "md · 22px",
  stateSmLabel: "sm · 20px",
  stateComboLabel: "Key combination",
  stateArrowsLabel: "Arrow keys",
  stateInlineLabel: "Inline in text",
  stateInlineBefore: "Press ",
  stateInlineAfter: " to close the popover",
  statePlusLabel: "Joined with +",
  propsTitle: "Props",
  propsCaption: "Kbd props",
  propsSizeDesc: "Keycap height 20 / 22px; sm also tightens padding and font size.",
  propsChildrenDesc: "Key text or symbol (such as Esc, ⌘, K).",
  propsRestDesc: "Remaining native kbd attributes are forwarded.",
  a11yTitle: "Accessibility and keyboard",
  a11yItems: [
    "Renders a native <kbd>; screen readers read key names as plain text with no extra role.",
    "Use only for keyboard input or shortcut hints, not to decorate ordinary text or act as a button — Kbd is not focusable and does not respond to clicks.",
    "Split combined keys into multiple <Kbd> separated by a visible + or space; pair symbol keys (⌘, ↑) with descriptive text.",
    "Keycap text uses fg.primary on bg.raised with border.strong, meeting non-text and text contrast in both modes.",
    "The key capture example uses its visible text as the button's accessible name, with no aria-label that differs from visible text; the Tab key keeps default focus behavior.",
  ],
  dos: [
    "Show Kbd in menu items, command palette hints and shortcut lists to help users discover keyboard actions.",
    "Show modifier keys for the actual platform (⌘ on macOS, Ctrl on Windows / Linux).",
    "Split a shortcut into multiple keycaps, ordered left to right to match the action.",
  ],
  donts: [
    "Don't make Kbd a clickable button; use Button when an action needs to be triggered.",
    "Don't stack keycaps heavily in body copy and break the reading flow.",
    "Don't use emoji or icons instead of text to explain what a shortcut does.",
  ],
};

const zh: typeof en = {
  metaTitle: "Kbd",
  metaDescription: "用于快捷键与按键序列的键帽样式。",
  eyebrow: "COMPONENTS · DATA DISPLAY",
  title: "Kbd",
  lead: "用于快捷键与按键序列的键帽样式。",
  demoTitle: "实时示例",
  demoDescription: "切换尺寸，或聚焦下方的按键捕获区域按下任意键。",
  code: `<Kbd>⌘</Kbd> <Kbd>K</Kbd> 打开命令面板
<Kbd>Esc</Kbd> 关闭

<Kbd size="sm">Tab</Kbd>`,
  sizeLabel: "size",
  sizeOptions: {
    md: "md · 22px",
    sm: "sm · 20px",
  },
  demoOpenPalette: "打开命令面板",
  demoToggleTheme: "切换 Light / Dark",
  demoDialogMove: "在对话框中移动或关闭",
  captureLastKey: "上次按键",
  capturePrompt: "聚焦后按任意键",
  statesTitle: "状态",
  stateMdLabel: "md · 22px",
  stateSmLabel: "sm · 20px",
  stateComboLabel: "组合键",
  stateArrowsLabel: "方向键",
  stateInlineLabel: "内嵌正文",
  stateInlineBefore: "按 ",
  stateInlineAfter: " 关闭气泡",
  statePlusLabel: "与 + 连接",
  propsTitle: "Props",
  propsCaption: "Kbd props",
  propsSizeDesc: "键帽高度 20 / 22px；sm 同时收窄内边距与字号。",
  propsChildrenDesc: "按键文字或符号（如 Esc、⌘、K）。",
  propsRestDesc: "其余原生 kbd 属性透传。",
  a11yTitle: "无障碍与键盘",
  a11yItems: [
    "渲染原生 <kbd>，读屏按普通文本朗读键名；不添加多余 role。",
    "只用于键盘输入或快捷键提示，不用于装饰普通文字，也不充当按钮——Kbd 本身不可聚焦、不响应点击。",
    "组合键拆成多个 <Kbd>，用可见的 + 或空格分隔；符号键（⌘、↑）旁应提供动作说明文字。",
    "键帽文字使用 fg.primary 配 bg.raised 与 border.strong，两种模式下均满足非文本与文本对比度。",
    "按键捕获示例直接用可见文案作为按钮的可访问名称，不写与可见文字不一致的 aria-label；Tab 键保留默认焦点行为。",
  ],
  dos: [
    "在菜单项、命令面板说明与快捷键列表中展示 Kbd，帮助用户发现键盘操作。",
    "按实际平台展示修饰键（macOS 用 ⌘，Windows / Linux 用 Ctrl）。",
    "一个组合键拆成多个键帽，按键顺序从左到右与操作顺序一致。",
  ],
  donts: [
    "不要把 Kbd 做成可点击按钮；需要触发动作请使用 Button。",
    "不要在正文里大量堆叠键帽，打断阅读节奏。",
    "不要用 emoji 或图标替代文字来说明快捷键的作用。",
  ],
};

export const kbdCopy = { en, "zh-CN": zh };
