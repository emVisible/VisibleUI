const en = {
  metaTitle: "Menu",
  metaDescription: "Keyboard-first action menu with destructive items, disabled items, and shortcut hints.",
  eyebrow: "COMPONENTS · OVERLAY",
  title: "Menu",
  lead: "Keyboard-first action menu with destructive items, disabled items, and shortcut hints.",
  code: `<Menu>
  <MenuTrigger render={<Button variant="secondary" />}>Actions</MenuTrigger>
  <MenuContent>
    <MenuItem hint="⌘R" onClick={rename}>Rename</MenuItem>
    <MenuItem hint="⌘C" onClick={copy}>Copy link</MenuItem>
    <MenuSeparator />
    <MenuItem disabled>Move to archive</MenuItem>
    <MenuItem tone="danger" hint="⌘⌫" onClick={remove}>Delete</MenuItem>
  </MenuContent>
</Menu>`,
  demoTitle: "Playground",
  demoDescription:
    'Click "Actions" or open the menu with the keyboard; select an item and read the status below.',
  triggerLabel: "Actions",
  actionRename: "Rename",
  actionCopyLink: "Copy link",
  actionArchive: "Move to archive",
  actionDelete: "Delete",
  statusLastActionPrefix: "Last action: ",
  statusNone: "No action selected yet",
  statesTitle: "States",
  stateClosedLabel: "Closed (default)",
  stateClosedText:
    'Only the trigger renders: aria-haspopup="menu", aria-expanded="false".',
  stateOpenLabel: "Open",
  stateOpenText:
    'The list has role="menu" and items role="menuitem"; the first item is highlighted and focus enters the menu.',
  stateHighlightLabel: "Highlight and selection",
  stateHighlightText:
    "Arrow keys move the highlight (bg.hover); Enter / Space or click fires onClick and closes.",
  stateDisabledLabel: "Disabled and destructive items",
  stateDisabledText:
    "Disabled items use aria-disabled (not native disabled), cannot be triggered, and are skipped; destructive items use brick-red text that turns on a light background when highlighted.",
  stateSeparatorLabel: "Separators and hints",
  stateSeparatorText:
    'MenuSeparator renders role="separator"; hint shows a keyboard shortcut right-aligned in small monospace type.',
  statePortalThemeLabel: "Portal theme",
  statePortalThemeText:
    "The list carries the data-mode of the trigger's nearest ancestor, so subtree theming applies inside the menu as well.",
  propsTitle: "Props",
  propsCaption: "Menu props",
  propsOpenDesc: "Controlled or uncontrolled open state (Base UI Root primitive).",
  propsTriggerRenderDesc:
    "Merges trigger behavior onto an element such as a Button.",
  propsSideAlignDesc:
    "Preferred side and alignment; flips automatically when space is tight.",
  propsOffsetDesc: "Pixel spacing between the list and the trigger.",
  propsToneDesc:
    "danger marks destructive actions with brick-red text and a light highlight background.",
  propsHintDesc:
    "Right-side monospace hint for showing keyboard shortcuts (such as ⌘R).",
  propsDisabledKey: "MenuItem · disabled / onClick / closeOnClick / label",
  propsDisabledType: "Base UI Item props",
  propsDisabledDesc:
    "Disabled state, selection callback, whether to close after selection (closes by default), and text used for typeahead.",
  propsSeparatorKey: "MenuSeparator",
  propsSeparatorType: "Base UI Separator",
  propsSeparatorDesc: '1px divider rendered with role="separator".',
  a11yTitle: "Accessibility & keyboard",
  a11yItems: [
    'The trigger has aria-haspopup="menu" and aria-expanded; the list has role="menu" and each item has role="menuitem".',
    "After opening, focus enters the menu and is contained within it; arrow keys move the highlight, Home / End jump to the ends, and letter keys type ahead by text.",
    "Enter / Space or click selects the current item and closes; Esc closes and returns focus to the trigger.",
    "Destructive items have explicit text (such as \"Delete\") plus brick-red color, so color is never the only signal; disabled items are rendered by Base UI as div[role='menuitem'] with aria-disabled (not native disabled).",
    "hint is part of the visible text (included in the accessible name), so screen readers announce the shortcut; MenuSeparator is announced as a separator.",
  ],
  a11yKeys: [
    { keys: ["Enter", "Space", "↓"], action: "Open the menu on the trigger" },
    { keys: ["↑", "↓"], action: "Move the highlight between menu items" },
    { keys: ["Home", "End"], action: "Jump to the first / last item" },
    { keys: ["a–z"], action: "Type ahead to find a menu item" },
    { keys: ["Enter", "Space"], action: "Select the highlighted item and close the menu" },
    { keys: ["Esc"], action: "Close the menu and return focus to the trigger" },
  ],
  dos: [
    "Use for compact action sets: rename, copy, archive, delete.",
    "Place destructive actions after a separator at the end of the list, and use tone=\"danger\".",
    "Provide hint shortcut hints for common actions, and start labels with a verb.",
  ],
  donts: [
    "Don't use Menu for page navigation (use Link or a sidebar), and don't put long forms in a menu.",
    "Don't hide the only entry point in a menu without leaving a visible entry or alternative on the page.",
    "Don't put more than about 10 items in a menu; group more content or use another selector.",
  ],
};

const zh: typeof en = {
  metaTitle: "Menu",
  metaDescription: "键盘优先的动作菜单，支持危险项、禁用项与快捷键提示。",
  eyebrow: "COMPONENTS · OVERLAY",
  title: "Menu",
  lead: "键盘优先的动作菜单，支持危险项、禁用项与快捷键提示。",
  code: `<Menu>
  <MenuTrigger render={<Button variant="secondary" />}>操作</MenuTrigger>
  <MenuContent>
    <MenuItem hint="⌘R" onClick={rename}>重命名</MenuItem>
    <MenuItem hint="⌘C" onClick={copy}>复制链接</MenuItem>
    <MenuSeparator />
    <MenuItem disabled>移动到归档</MenuItem>
    <MenuItem tone="danger" hint="⌘⌫" onClick={remove}>删除</MenuItem>
  </MenuContent>
</Menu>`,
  demoTitle: "实时示例",
  demoDescription: "点击「操作」或用键盘打开菜单；选择一项后读取下方状态。",
  triggerLabel: "操作",
  actionRename: "重命名",
  actionCopyLink: "复制链接",
  actionArchive: "移动到归档",
  actionDelete: "删除",
  statusLastActionPrefix: "上次动作：",
  statusNone: "尚未选择动作",
  statesTitle: "状态",
  stateClosedLabel: "关闭（默认）",
  stateClosedText:
    '仅渲染触发器：aria-haspopup="menu"、aria-expanded="false"。',
  stateOpenLabel: "打开",
  stateOpenText:
    '列表 role="menu"、项 role="menuitem"；首项高亮，焦点进入菜单。',
  stateHighlightLabel: "高亮与选择",
  stateHighlightText:
    "方向键移动高亮（bg.hover），Enter / Space 或点击触发 onClick 并关闭。",
  stateDisabledLabel: "禁用与危险项",
  stateDisabledText:
    "禁用项 aria-disabled（非原生 disabled）、不触发并可跳过；危险项砖红文字，高亮转浅底。",
  stateSeparatorLabel: "分隔线与提示",
  stateSeparatorText:
    'MenuSeparator 渲染 role="separator"；hint 右对齐等宽小字展示快捷键。',
  statePortalThemeLabel: "Portal 主题",
  statePortalThemeText:
    "列表携带触发器最近祖先的 data-mode，子树主题在菜单中同样生效。",
  propsTitle: "Props",
  propsCaption: "Menu props",
  propsOpenDesc: "受控或非受控的打开状态（Base UI Root 原语）。",
  propsTriggerRenderDesc: "把触发行为合并到 Button 等元素上。",
  propsSideAlignDesc: "优先出现方向与对齐方式，空间不足自动翻转。",
  propsOffsetDesc: "列表与触发器的像素间距。",
  propsToneDesc: "danger 用砖红文字与浅底高亮标示破坏性动作。",
  propsHintDesc: "右侧等宽提示，展示快捷键（如 ⌘R）。",
  propsDisabledKey: "MenuItem · disabled / onClick / closeOnClick / label",
  propsDisabledType: "Base UI Item 属性",
  propsDisabledDesc: "禁用、选择回调、选择后是否关闭（默认关闭）与类型查找用的文本。",
  propsSeparatorKey: "MenuSeparator",
  propsSeparatorType: "Base UI Separator",
  propsSeparatorDesc: '1px 分隔线，渲染 role="separator"。',
  a11yTitle: "无障碍与键盘",
  a11yItems: [
    '触发器带 aria-haspopup="menu" 与 aria-expanded；列表 role="menu"，每一项 role="menuitem"。',
    "打开后焦点进入菜单并被限制在菜单内；方向键移动高亮，Home / End 跳到首尾，字母键按文本类型查找。",
    "Enter / Space 或点击选择当前项并关闭；Esc 关闭并把焦点归还触发器。",
    "危险项同时有明确文案（如「删除」）与砖红着色，颜色不是唯一信号；禁用项由 Base UI 渲染为 div[role='menuitem'] 并设置 aria-disabled（不是原生 disabled）。",
    "hint 是可见文本的一部分（会并入可访问名称），读屏可获知快捷键；MenuSeparator 由读屏按分隔符播报。",
  ],
  a11yKeys: [
    { keys: ["Enter", "Space", "↓"], action: "在触发器上打开菜单" },
    { keys: ["↑", "↓"], action: "在菜单项之间移动高亮" },
    { keys: ["Home", "End"], action: "跳到第一项 / 最后一项" },
    { keys: ["a–z"], action: "按文本类型查找菜单项" },
    { keys: ["Enter", "Space"], action: "选择高亮项并关闭菜单" },
    { keys: ["Esc"], action: "关闭菜单，焦点回到触发器" },
  ],
  dos: [
    "用于紧凑的动作集合：重命名、复制、归档、删除。",
    "把破坏性动作放在分隔线之后、列表末尾，并使用 tone=\"danger\"。",
    "为常用动作提供 hint 快捷键提示，并让文案以动词开头。",
  ],
  donts: [
    "不要用 Menu 做页面导航（用 Link 或侧栏），也不要在菜单里放长表单。",
    "不要把唯一入口藏进菜单而不在界面上留下可见入口或替代方式。",
    "不要在菜单里放超过约 10 项；更多内容分组或改用其他选择器。",
  ],
};

export const menuCopy = { en, "zh-CN": zh };
