const en = {
  metaTitle: "Select",
  metaDescription:
    "Single-select dropdown with keyboard support, type-ahead and an empty state.",
  eyebrow: "COMPONENTS · FORMS",
  title: "Select",
  lead: "Single-select dropdown with keyboard support, type-ahead and an empty state.",
  options: [
    { value: "sans", label: "Sans-serif · Sans" },
    { value: "serif", label: "Serif · Serif" },
    { value: "mono", label: "Monospace · Mono" },
    { value: "script", label: "Handwriting (not yet available)", disabled: true },
  ],
  code: `<Select
  label="Font stack"
  description="Used for body and interface text."
  placeholder="Choose a font stack"
  options={options}
  value={value}
  onValueChange={setValue}
/>`,
  demoTitle: "Playground",
  demoDescription:
    "Click or use the keyboard to open the list; try arrow keys to highlight, Enter to select, Esc to close and letter keys to type ahead.",
  demoSizeLabel: "size",
  sizeSm: "sm · 32px",
  sizeMd: "md · 36px",
  errorSwitchLabel: "Error state",
  disabledSwitchLabel: "Disabled",
  fieldLabel: "Font stack",
  fieldDescription: "Used for body and interface text.",
  fieldError: "Choose an available font stack.",
  fieldPlaceholder: "Choose a font stack",
  statesTitle: "States",
  stateDefaultLabel: "Default · placeholder",
  stateDefaultAriaLabel: "Default",
  stateDefaultPlaceholder: "Choose a font stack",
  stateSelectedLabel: "Selected value",
  stateSmLabel: "sm · 32px",
  stateWithDescLabel: "With description",
  stateWithDescText: "Can be changed anytime in settings.",
  statePlaceholder: "Select an option",
  stateErrorLabel: "Error",
  stateErrorMessage: "Select an option.",
  stateDisabledLabel: "Disabled",
  propsTitle: "Props",
  propsCaption: "Select props",
  propOptionsDesc: "List of options; shows emptyMessage when the array is empty.",
  propValueDesc: "Controlled / uncontrolled value; null shows the placeholder.",
  propOnValueChangeDesc:
    "Called when the selected option changes, with the option value as argument.",
  propPlaceholderDesc: "Hint text inside the trigger when nothing is selected.",
  propLabelDesc: "Field label linked to the trigger via htmlFor.",
  propDescriptionErrorDesc:
    "Description or error linked via aria-describedby; sets aria-invalid on error.",
  propSizeDesc: "Trigger height 32 / 36px.",
  propDisabledRequiredDesc: "Disabled or required state.",
  propNameDesc:
    "Form field name (Base UI renders a hidden input for submission).",
  propAriaDesc: "Provide an accessible name when there is no visible label.",
  propClassNameDesc:
    "Applied to the outer field container and the trigger button respectively.",
  propSideDesc: "Preferred direction for the popup list.",
  propAlignDesc:
    "Aligns the selected item with the trigger text (native Base UI behavior).",
  propEmptyMessageDesc: "Empty-state message when options is empty.",
  a11yTitle: "Accessibility and keyboard",
  a11yItems: [
    "The trigger is a button with role=\"combobox\", aria-haspopup=\"listbox\" and aria-expanded.",
    "label links to the trigger id via htmlFor; description and error are linked via aria-describedby.",
    "The popup list uses role=\"listbox\" and role=\"option\", selected items carry aria-selected, and disabled items skip selection.",
    "The popup mounts to body through a Portal but stays within the root data-mode CSS variable scope.",
    "Disabled state uses native disabled / aria-disabled so the trigger cannot open the list.",
  ],
  keys: [
    { keys: ["Enter", "Space", "↓"], action: "Open the list and highlight the current item" },
    { keys: ["↑", "↓"], action: "Move the highlight between options" },
    { keys: ["Home", "End"], action: "Jump to the first / last item" },
    { keys: ["a–z"], action: "Type-ahead lookup by option text (built into Base UI)" },
    { keys: ["Enter"], action: "Select the highlighted option and close the list" },
    { keys: ["Esc"], action: "Close the list and return focus to the trigger" },
  ],
  dos: [
    "Use Select when there are up to 10–15 options; for longer lists consider a searchable picker or filtering.",
    "Give explicit placeholder copy such as \"Choose a font stack\" rather than \"Select\".",
    "Keep disabled options in the list to help users understand why they are unavailable.",
  ],
  donts: [
    "Don't use Select for binary toggles; use Switch.",
    "Don't omit label; when there is no visible space, provide at least aria-label.",
    "Don't rely on placeholder to convey the field's purpose; it disappears after selection.",
  ],
};

const zh: typeof en = {
  metaTitle: "Select",
  metaDescription: "下拉单选控件，支持键盘、类型查找与空状态。",
  eyebrow: "COMPONENTS · FORMS",
  title: "Select",
  lead: "下拉单选控件，支持键盘、类型查找与空状态。",
  options: [
    { value: "sans", label: "无衬线 · Sans" },
    { value: "serif", label: "衬线 · Serif" },
    { value: "mono", label: "等宽 · Mono" },
    { value: "script", label: "手写体（尚未提供）", disabled: true },
  ],
  code: `<Select
  label="字体栈"
  description="用于正文与界面文字。"
  placeholder="选择字体栈"
  options={options}
  value={value}
  onValueChange={setValue}
/>`,
  demoTitle: "实时示例",
  demoDescription:
    "点击或用键盘打开列表；试试方向键高亮、Enter 选择、Esc 关闭与字母键查找。",
  demoSizeLabel: "size",
  sizeSm: "sm · 32px",
  sizeMd: "md · 36px",
  errorSwitchLabel: "错误态",
  disabledSwitchLabel: "禁用",
  fieldLabel: "字体栈",
  fieldDescription: "用于正文与界面文字。",
  fieldError: "请选择一个可用的字体栈。",
  fieldPlaceholder: "选择字体栈",
  statesTitle: "状态",
  stateDefaultLabel: "默认 · 占位",
  stateDefaultAriaLabel: "默认",
  stateDefaultPlaceholder: "选择字体栈",
  stateSelectedLabel: "已选值",
  stateSmLabel: "sm · 32px",
  stateWithDescLabel: "带说明",
  stateWithDescText: "可随时在设置中修改。",
  statePlaceholder: "请选择",
  stateErrorLabel: "错误",
  stateErrorMessage: "请选择一个选项。",
  stateDisabledLabel: "禁用",
  propsTitle: "Props",
  propsCaption: "Select props",
  propOptionsDesc: "选项列表；空数组时显示 emptyMessage。",
  propValueDesc: "受控 / 非受控值；null 显示 placeholder。",
  propOnValueChangeDesc: "选中项变化时回调，参数为选项 value。",
  propPlaceholderDesc: "未选择时触发器内的提示文字。",
  propLabelDesc: "字段标签，通过 htmlFor 关联触发器。",
  propDescriptionErrorDesc:
    "说明或错误，经 aria-describedby 关联；错误时设置 aria-invalid。",
  propSizeDesc: "触发器高度 32 / 36px。",
  propDisabledRequiredDesc: "禁用或必填状态。",
  propNameDesc: "表单字段名（Base UI 会渲染隐藏 input 参与提交）。",
  propAriaDesc: "没有可见 label 时提供可访问名称。",
  propClassNameDesc: "分别作用于外层字段容器与触发器按钮。",
  propSideDesc: "弹出列表优先出现的方向。",
  propAlignDesc: "让选中项与触发器文字对齐（Base UI 原生能力）。",
  propEmptyMessageDesc: "options 为空时的空状态文案。",
  a11yTitle: "无障碍与键盘",
  a11yItems: [
    "触发器是 role=\"combobox\" 的按钮，带 aria-haspopup=\"listbox\" 与 aria-expanded。",
    "label 通过 htmlFor 关联触发器 id；说明与错误通过 aria-describedby 关联。",
    "弹出列表使用 role=\"listbox\" 与 role=\"option\"，选中项带 aria-selected，禁用项跳过选择。",
    "弹出层通过 Portal 挂载到 body，但仍在根 data-mode 的 CSS 变量作用域内。",
    "禁用态使用原生 disabled / aria-disabled，触发器不可打开列表。",
  ],
  keys: [
    { keys: ["Enter", "Space", "↓"], action: "打开列表并高亮当前项" },
    { keys: ["↑", "↓"], action: "在选项之间移动高亮" },
    { keys: ["Home", "End"], action: "跳到首项 / 末项" },
    { keys: ["a–z"], action: "按文本类型查找选项（Base UI 内置）" },
    { keys: ["Enter"], action: "选择高亮项并关闭列表" },
    { keys: ["Esc"], action: "关闭列表，焦点回到触发器" },
  ],
  dos: [
    "选项不超过 10–15 个时使用 Select；更长的列表考虑可搜索的选择器或筛选。",
    "给出明确的空白占位文案，例如「选择字体栈」，而不是「请选择」。",
    "禁用选项保留在列表里，帮助用户理解为什么不可用。",
  ],
  donts: [
    "不要用 Select 承担二元开关——使用 Switch。",
    "不要省略 label；没有可见空间时至少提供 aria-label。",
    "不要依赖 placeholder 传达字段用途，它会在选择后消失。",
  ],
};

export const selectCopy = { en, "zh-CN": zh };
