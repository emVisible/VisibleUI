const en = {
  metaTitle: "Popover",
  metaDescription: "Non-modal overlay with interactive content.",
  eyebrow: "COMPONENTS · OVERLAY",
  title: "Popover",
  lead: "Non-modal overlay with interactive content.",
  code: `<Popover>
  <PopoverTrigger render={<Button variant="secondary" />}>
    Filter
  </PopoverTrigger>
  <PopoverContent>
    <PopoverTitle>Filter components</PopoverTitle>
    <PopoverDescription>Filter the component index by category.</PopoverDescription>
    <Checkbox label="Forms" />
    <PopoverClose render={<Button size="sm" />}>Apply</PopoverClose>
  </PopoverContent>
</Popover>`,
  demoTitle: "Playground",
  demoDescription:
    "Open the filter panel, check categories, and apply; Cancel restores the selection, and Esc or an outside click also closes the panel and returns focus.",
  filterOptions: ["Forms", "Overlays", "Data"],
  triggerLabel: "Filter",
  panelTitle: "Filter components",
  panelDescription: "Filter the component index by category.",
  cancel: "Cancel",
  apply: "Apply",
  appliedPrefix: "Applied: ",
  appliedSeparator: ", ",
  appliedNone: "None",
  statesTitle: "States",
  stateClosedLabel: "Closed (default)",
  stateClosedText:
    'Only the trigger renders and the Portal is not mounted; the trigger has aria-haspopup and aria-expanded="false".',
  stateOpenLabel: "Open",
  stateOpenText:
    'The panel mounts in a Portal: bg.raised, 1px border, 0 radius, no shadow; role="dialog" automatically associates the title and description.',
  stateCloseLabel: "Closing",
  stateCloseText:
    "Esc, clicking outside the panel, or PopoverClose closes it; focus returns to the button that triggered it.",
  statePortalThemeLabel: "Portal theme",
  statePortalThemeText:
    "The panel carries the data-mode of the trigger's nearest ancestor, so the subtree's Light / Dark mode also applies inside the overlay.",
  propsTitle: "Props",
  propsCaption: "Popover props",
  propsOpenDesc: "Controlled or uncontrolled open state (Base UI Root primitive).",
  propsPrimitiveType: "Base UI primitive",
  propsTriggerRenderDesc:
    "Merges trigger behavior onto an element such as a VisibleUI Button.",
  propsSideDesc: "Preferred side; flips automatically when space is tight.",
  propsAlignDesc: "Alignment relative to the trigger.",
  propsOffsetDesc: "Pixel spacing between the panel and the trigger.",
  propsTitleDesc:
    "Automatically provides aria-labelledby / aria-describedby for the panel.",
  propsCloseDesc:
    "Merge onto a visible button with render={<Button />}; clicking closes the panel and returns focus to the trigger.",
  propsContentRestDesc:
    "Panel styles and remaining Popup attributes are forwarded; default width is 280px.",
  a11yTitle: "Accessibility & keyboard",
  a11yItems: [
    'The panel renders role="dialog"; PopoverTitle / PopoverDescription automatically associate aria-labelledby / aria-describedby, so screen readers read the title and description on entry.',
    'The trigger keeps aria-haspopup="dialog" and aria-expanded; after opening, focus moves into the panel and Tab moves between controls inside it.',
    "Esc or clicking outside the panel closes it; focus returns to the trigger.",
    "Popover is non-modal: it does not lock page scroll or block background interaction; use Dialog when confirmation or blocking the background is required.",
    "The panel renders through a Portal but carries the data-mode of the trigger's nearest ancestor, so subtree theming applies.",
  ],
  a11yKeys: [
    { keys: ["Enter", "Space"], action: "Open / close the panel on the trigger" },
    { keys: ["Tab"], action: "Move between the panel and focusable controls on the page" },
    { keys: ["Esc"], action: "Close the panel and return focus" },
  ],
  dos: [
    "Use for filters, share panels, quick settings, and other secondary overlays with a small amount of interaction.",
    "Provide a PopoverTitle, and add PopoverDescription when the purpose needs explanation.",
    "Provide an explicit close or apply action (PopoverClose, or automatic close on outside click / Esc).",
  ],
  donts: [
    "Don't use Popover for destructive confirmation or tasks that must block the background — use Dialog.",
    "Don't stuff long forms or full-page content into the panel; keep it to 1–3 fields or control groups.",
    "Don't swallow selections without feedback: update visible state after confirming, or close while keeping the result.",
  ],
};

const zh: typeof en = {
  metaTitle: "Popover",
  metaDescription: "带交互内容的非模态浮层。",
  eyebrow: "COMPONENTS · OVERLAY",
  title: "Popover",
  lead: "带交互内容的非模态浮层。",
  code: `<Popover>
  <PopoverTrigger render={<Button variant="secondary" />}>
    筛选
  </PopoverTrigger>
  <PopoverContent>
    <PopoverTitle>筛选组件</PopoverTitle>
    <PopoverDescription>按分类过滤组件索引。</PopoverDescription>
    <Checkbox label="表单" />
    <PopoverClose render={<Button size="sm" />}>应用</PopoverClose>
  </PopoverContent>
</Popover>`,
  demoTitle: "实时示例",
  demoDescription: "打开筛选面板勾选分类并应用；取消会还原选择，Esc 与外点也会关闭并归还焦点。",
  filterOptions: ["表单", "浮层", "数据"],
  triggerLabel: "筛选",
  panelTitle: "筛选组件",
  panelDescription: "按分类过滤组件索引。",
  cancel: "取消",
  apply: "应用",
  appliedPrefix: "已应用：",
  appliedSeparator: "、",
  appliedNone: "无",
  statesTitle: "状态",
  stateClosedLabel: "关闭（默认）",
  stateClosedText:
    '仅渲染触发器，Portal 不挂载；触发器带 aria-haspopup 与 aria-expanded="false"。',
  stateOpenLabel: "打开",
  stateOpenText:
    '面板挂到 Portal：bg.raised、1px 边框、0 圆角、无阴影；role="dialog" 自动关联标题与描述。',
  stateCloseLabel: "关闭方式",
  stateCloseText:
    "Esc、点击面板外或 PopoverClose 关闭；焦点回到触发它的按钮。",
  statePortalThemeLabel: "Portal 主题",
  statePortalThemeText:
    "面板携带触发器最近祖先的 data-mode，子树的 Light / Dark 在浮层中同样生效。",
  propsTitle: "Props",
  propsCaption: "Popover props",
  propsOpenDesc: "受控或非受控的打开状态（Base UI Root 原语）。",
  propsPrimitiveType: "Base UI 原语",
  propsTriggerRenderDesc: "把触发行为合并到 VisibleUI Button 等元素上。",
  propsSideDesc: "优先出现的一侧，空间不足时自动翻转。",
  propsAlignDesc: "相对触发器的对齐方式。",
  propsOffsetDesc: "面板与触发器的像素间距。",
  propsTitleDesc: "自动为面板提供 aria-labelledby / aria-describedby。",
  propsCloseDesc:
    "用 render={<Button />} 合并到可见按钮；点击后面板关闭并把焦点还给触发器。",
  propsContentRestDesc:
    "面板样式与其余 Popup 属性透传；默认宽 280px。",
  a11yTitle: "无障碍与键盘",
  a11yItems: [
    '面板渲染 role="dialog"，PopoverTitle / PopoverDescription 自动关联 aria-labelledby / aria-describedby，读屏进入时先读标题与说明。',
    '触发器保留 aria-haspopup="dialog" 与 aria-expanded；打开后焦点移入面板，Tab 在面板内控件间移动。',
    "Esc 或点击面板外关闭；关闭后焦点回到触发器。",
    "Popover 是非模态的：不锁定页面滚动、不遮挡背景交互；需要聚焦确认或阻断背景时使用 Dialog。",
    "面板由 Portal 渲染但携带触发器最近祖先的 data-mode，子树主题同样生效。",
  ],
  a11yKeys: [
    { keys: ["Enter", "Space"], action: "在触发器上打开 / 关闭面板" },
    { keys: ["Tab"], action: "在面板与页面可聚焦控件间移动" },
    { keys: ["Esc"], action: "关闭面板并归还焦点" },
  ],
  dos: [
    "用于筛选器、分享面板、快捷设置等带少量交互的次级浮层。",
    "提供 PopoverTitle，必要时加 PopoverDescription 说明用途。",
    "提供明确的关闭或应用动作（PopoverClose 或外点 / Esc 自动关闭）。",
  ],
  donts: [
    "不要用 Popover 做破坏性确认或需要阻断背景的任务——使用 Dialog。",
    "不要在面板里塞长表单或整页内容；保持 1–3 个字段或控件组。",
    "不要没有反馈地吞掉选择：确认后更新可见状态或关闭并保留结果。",
  ],
};

export const popoverCopy = { en, "zh-CN": zh };
