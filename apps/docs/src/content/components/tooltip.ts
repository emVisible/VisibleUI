const en = {
  metaTitle: "Tooltip",
  metaDescription: "Short explanation shown on hover or focus.",
  eyebrow: "COMPONENTS · OVERLAY",
  title: "Tooltip",
  lead: "Short explanation shown on hover or focus.",
  code: `<Tooltip content="Copy link">
  <IconButton icon={<Copy size={16} />} label="Copy link" />
</Tooltip>

<Tooltip content="Switch to Dark mode" side="bottom" delay={300}>
  <Button variant="secondary" iconStart={<Moon size={14} />}>
    Switch mode
  </Button>
</Tooltip>`,
  demoTitle: "Playground",
  demoDescription:
    "Hover or press Tab to focus any demo trigger; the tooltip opens after 300ms and closes with Esc.",
  demoLabel: "Tooltip demo",
  triggerCopyTopContent: "Top: copy link",
  triggerCopyTopLabel: "Copy (top tooltip)",
  triggerSwitchRightContent: "Right: switch mode",
  triggerSwitchRightLabel: "Switch mode (right tooltip)",
  triggerSettingsBottomContent: "Bottom: open settings",
  triggerSettingsBottomLabel: "Settings (bottom tooltip)",
  triggerDeleteLeftContent: "Left: delete draft",
  triggerDeleteLeftLabel: "Delete (left tooltip)",
  triggerButtonContent: "Buttons can be triggers too",
  triggerButtonLabel: "Info",
  statesTitle: "States",
  stateClosedLabel: "Closed (default)",
  stateClosedText:
    "The tooltip is not in the DOM; the trigger keeps its existing name and description.",
  stateHoverLabel: "Open on hover",
  stateHoverBefore: "The pointer rests for ",
  stateHoverAfter: " ms to open; closes on pointer leave or click.",
  stateFocusLabel: "Keyboard focus",
  stateFocusBefore: "Opens immediately when Tab focuses the trigger and sets ",
  stateFocusAfter: ".",
  stateEscLabel: "Close with Esc",
  stateEscText:
    "Press Esc to close the tooltip; focus remains on the trigger.",
  propsTitle: "Props",
  propsCaption: "Tooltip props",
  propsContentDesc:
    "Tooltip content; one or two short sentences work best and may include simple text and inline code.",
  propsChildrenDesc:
    "The single trigger element; Tooltip's trigger attributes merge onto it (no extra wrapper div needed).",
  propsSideDesc: "Preferred side; flips automatically when space is tight.",
  propsAlignDesc: "Alignment relative to the trigger.",
  propsSideOffsetDesc: "Pixel spacing between the tooltip and the trigger.",
  propsDelayDesc:
    "Milliseconds to wait after hover before opening; keyboard focus opens immediately.",
  propsDisabledDesc:
    "When disabled, the tooltip does not open and other trigger behavior is not intercepted.",
  propsOpenKey: "open / defaultOpen / onOpenChange",
  propsOpenType: "Controlled or uncontrolled",
  propsOpenDesc:
    "Use for programmatic control; TooltipProvider can share delay across multiple tooltips.",
  a11yTitle: "Accessibility & keyboard",
  a11yItems: [
    'The tooltip renders role="tooltip"; while open, the trigger points aria-describedby at the tooltip id, and the association is removed on close.',
    "Both hover and keyboard focus trigger it; Esc closes it; when disabled, no tooltip renders.",
    "The trigger itself must have an accessible name (such as IconButton's label); Tooltip only supplements it and never replaces the name.",
    "Tooltip content is for short text only — no links, buttons, or form controls; put interactive elements in Popover or Dialog.",
    "The tooltip uses an inverted ink block (fg.primary background, fg.inverse text) with ≥ 12:1 contrast in both modes; small 11px monospace type.",
  ],
  a11yKeys: [
    { keys: ["Tab"], action: "Focus the trigger and show the tooltip immediately" },
    { keys: ["Esc"], action: "Close the tooltip while focus stays on the trigger" },
    { keys: ["Tab"], action: "Leave the trigger and close the tooltip automatically" },
  ],
  dos: [
    "Add short explanations for icon buttons, truncated text, or unfamiliar icons.",
    "Keep tooltip copy consistent with or complementary to the trigger's accessible name; never contradict it.",
    "For longer explanations or rich content, use Popover, Dialog, or inline page copy instead.",
  ],
  donts: [
    "Don't put critical information only in a Tooltip — touch and keyboard users may not see it.",
    "Don't place buttons, links, or inputs in a tooltip, and don't nest another Tooltip inside it.",
    "Don't add a Tooltip to every element; when visible text is already clear, it is redundant.",
  ],
};

const zh: typeof en = {
  metaTitle: "Tooltip",
  metaDescription: "悬浮或聚焦时的简短说明。",
  eyebrow: "COMPONENTS · OVERLAY",
  title: "Tooltip",
  lead: "悬浮或聚焦时的简短说明。",
  code: `<Tooltip content="复制链接">
  <IconButton icon={<Copy size={16} />} label="复制链接" />
</Tooltip>

<Tooltip content="切换为 Dark 模式" side="bottom" delay={300}>
  <Button variant="secondary" iconStart={<Moon size={14} />}>
    切换模式
  </Button>
</Tooltip>`,
  demoTitle: "实时示例",
  demoDescription:
    "悬停或按 Tab 聚焦触发任意示例；气泡 300ms 后打开，按 Esc 关闭。",
  demoLabel: "Tooltip 示例",
  triggerCopyTopContent: "上方：复制链接",
  triggerCopyTopLabel: "复制（上方提示）",
  triggerSwitchRightContent: "右侧：切换模式",
  triggerSwitchRightLabel: "切换模式（右侧提示）",
  triggerSettingsBottomContent: "下方：打开设置",
  triggerSettingsBottomLabel: "设置（下方提示）",
  triggerDeleteLeftContent: "左侧：删除草稿",
  triggerDeleteLeftLabel: "删除（左侧提示）",
  triggerButtonContent: "按钮同样可以作为触发器",
  triggerButtonLabel: "说明",
  statesTitle: "状态",
  stateClosedLabel: "关闭（默认）",
  stateClosedText: "气泡不在 DOM 中；触发器保持既有名称与描述。",
  stateHoverLabel: "悬停打开",
  stateHoverBefore: "指针停留 ",
  stateHoverAfter: " 毫秒后打开；移出或点击后关闭。",
  stateFocusLabel: "键盘聚焦",
  stateFocusBefore: "Tab 聚焦触发器时立即打开，并设置 ",
  stateFocusAfter: "。",
  stateEscLabel: "Esc 关闭",
  stateEscText: "按 Esc 关闭气泡；焦点仍停留在触发器上。",
  propsTitle: "Props",
  propsCaption: "Tooltip props",
  propsContentDesc: "气泡内容，建议一两个短句；可包含简单文本与行内代码。",
  propsChildrenDesc:
    "唯一触发器元素；Tooltip 的触发属性会合并到它上面（不需要额外包裹 div）。",
  propsSideDesc: "优先出现的一侧，空间不足时自动翻转。",
  propsAlignDesc: "相对于触发器的对齐方式。",
  propsSideOffsetDesc: "气泡与触发器之间的像素间距。",
  propsDelayDesc: "悬停后延迟打开毫秒数；键盘聚焦立即打开。",
  propsDisabledDesc: "禁用时不打开气泡，也不拦截触发器的其他行为。",
  propsOpenKey: "open / defaultOpen / onOpenChange",
  propsOpenType: "受控或非受控",
  propsOpenDesc:
    "需要程序化控制时使用；TooltipProvider 可为多个气泡提供共享延迟。",
  a11yTitle: "无障碍与键盘",
  a11yItems: [
    '气泡渲染 role="tooltip"；打开时触发器通过 aria-describedby 指向气泡 id，关闭时移除该关联。',
    "悬停与键盘聚焦都可触发；按 Esc 关闭；disabled 时不渲染气泡。",
    "触发器本身必须有可访问名称（如 IconButton 的 label）；Tooltip 只是补充说明，不替代名称。",
    "气泡内容只放简短文字，不放链接、按钮或表单控件——交互元素请放入 Popover 或 Dialog。",
    "气泡使用反色墨块（fg.primary 底、fg.inverse 文字），两种模式对比度 ≥ 12:1；等宽 11px 小字。",
  ],
  a11yKeys: [
    { keys: ["Tab"], action: "聚焦触发器立即显示气泡" },
    { keys: ["Esc"], action: "关闭气泡，焦点留在触发器" },
    { keys: ["Tab"], action: "离开触发器后气泡自动关闭" },
  ],
  dos: [
    "为图标按钮、截断的文本或陌生图标补充简短解释。",
    "气泡文案与触发器的可访问名称保持一致或互补，不写矛盾信息。",
    "需要展示较长说明或富内容时，改用 Popover、Dialog 或页内说明文字。",
  ],
  donts: [
    "不要把关键信息只放在 Tooltip 里——触屏与键盘用户可能看不到。",
    "不要在气泡里放按钮、链接或输入框，也不要在其中嵌套另一个 Tooltip。",
    "不要给每个元素都加 Tooltip；可见文字已经清楚时它是多余的。",
  ],
};

export const tooltipCopy = { en, "zh-CN": zh };
