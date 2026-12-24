const en = {
  metaTitle: "TextField",
  metaDescription:
    "Single-line input field that wraps label, description, error and affixes in one field shell.",
  eyebrow: "COMPONENTS · FORMS",
  title: "TextField",
  lead: "Single-line input field that wraps label, description, error and affixes in one field shell.",
  code: `<TextField
  label="Workspace name"
  description="Shown in the sidebar and invitation emails."
  placeholder="e.g. Ametrine"
  leading={<Search size={14} />}
/>`,
  demoTitle: "Live demo",
  demoDescription:
    "Type a value, or toggle field size, error and disabled states.",
  demoSizeLabel: "size",
  sizeSm: "sm · 32px",
  sizeMd: "md · 36px",
  errorSwitchLabel: "Error state",
  disabledSwitchLabel: "Disabled",
  leadingSwitchLabel: "Leading icon",
  fieldLabel: "Workspace name",
  fieldDescription: "Shown in the sidebar and invitation emails.",
  fieldError: "Name cannot be empty. Enter 2–32 characters.",
  fieldPlaceholder: "e.g. Ametrine",
  typedPrefix: "Current input: ",
  typedHint: "Start typing",
  statesTitle: "States",
  stateDefaultLabel: "Default",
  stateDefaultPlaceholder: "e.g. Ametrine",
  stateWithDescLabel: "With description",
  stateWithDescText: "Up to 32 characters.",
  stateRequiredLabel: "Required",
  stateNameLabel: "Name",
  stateRequiredPlaceholder: "Required",
  stateErrorLabel: "Error",
  stateEmailLabel: "Email",
  stateErrorMessage: "Enter a valid email address.",
  stateDisabledLabel: "Disabled",
  stateWorkspaceIdLabel: "Workspace ID",
  stateSmPlaceholder: "Compact",
  stateLeadingPlaceholder: "Search…",
  stateAffixLabel: "Affixes",
  propsTitle: "Props",
  propsCaption: "TextField props",
  propLabelDesc: "Field label linked to the input via htmlFor.",
  propDescriptionDesc:
    "Supporting description linked via aria-describedby; hidden when error is present.",
  propErrorDesc:
    "Error message; replaces the description and sets aria-invalid when present.",
  propSizeDesc: "Control height 32 / 36px.",
  propAffixDesc:
    "Leading and trailing content inside the control; leading is wrapped in aria-hidden.",
  propContainerClassNameDesc:
    "className for the outer field container; className applies to the input itself.",
  propIdDesc:
    "Custom input id; generated with useId by default so it never collides.",
  propRestDesc:
    "Remaining native input attributes (placeholder, value, onChange, name and more) are forwarded as-is.",
  a11yTitle: "Accessibility and keyboard",
  a11yItems: [
    "label links to the generated id via htmlFor; provide aria-label when there is no visible label.",
    "description and error share aria-describedby; when an error appears the description is temporarily hidden to avoid duplicate announcements.",
    "When error is present it sets aria-invalid=\"true\", switches the border to the danger token and updates the focus ring color.",
    "required sets both the native required attribute and the aria-hidden visual asterisk.",
    "The focus ring is drawn on the whole control shell (:focus-within), not a thin native outline.",
  ],
  keys: [
    { keys: ["Tab"], action: "Enter / leave the field" },
    { keys: ["Shift", "Tab"], action: "Return to the previous field" },
    { keys: ["⌘", "A"], action: "Select all text" },
  ],
  dos: [
    "Always provide a visible label; use description for format or impact instead of repeating the label.",
    "Error messages should explain the cause and fix, such as \"Enter a valid email address\".",
    "Leading icons are decorative only (like a search magnifier); put meaningful units in trailing.",
  ],
  donts: [
    "Don't use placeholder in place of a label; the hint disappears once you type.",
    "Don't rely on a red border alone for errors; always provide error text and aria-invalid.",
    "Don't stack conflicting error messages beside a field; show only the most important issue at a time.",
  ],
};

const zh: typeof en = {
  metaTitle: "TextField",
  metaDescription: "单行输入字段，把标签、说明、错误与前后缀收在同一个字段外壳里。",
  eyebrow: "COMPONENTS · FORMS",
  title: "TextField",
  lead: "单行输入字段，把标签、说明、错误与前后缀收在同一个字段外壳里。",
  code: `<TextField
  label="工作区名称"
  description="显示在侧边栏与邀请邮件中。"
  placeholder="例如：Ametrine"
  leading={<Search size={14} />}
/>`,
  demoTitle: "实时示例",
  demoDescription: "输入内容，或切换字段尺寸、错误与禁用状态。",
  demoSizeLabel: "size",
  sizeSm: "sm · 32px",
  sizeMd: "md · 36px",
  errorSwitchLabel: "错误态",
  disabledSwitchLabel: "禁用",
  leadingSwitchLabel: "前置图标",
  fieldLabel: "工作区名称",
  fieldDescription: "显示在侧边栏与邀请邮件中。",
  fieldError: "名称不能为空，请输入 2–32 个字符。",
  fieldPlaceholder: "例如：Ametrine",
  typedPrefix: "当前输入：",
  typedHint: "开始输入试试",
  statesTitle: "状态",
  stateDefaultLabel: "默认",
  stateDefaultPlaceholder: "例如：Ametrine",
  stateWithDescLabel: "带说明",
  stateWithDescText: "最多 32 个字符。",
  stateRequiredLabel: "必填",
  stateNameLabel: "名称",
  stateRequiredPlaceholder: "必填",
  stateErrorLabel: "错误",
  stateEmailLabel: "邮箱",
  stateErrorMessage: "请输入有效的邮箱地址。",
  stateDisabledLabel: "禁用",
  stateWorkspaceIdLabel: "工作区 ID",
  stateSmPlaceholder: "紧凑尺寸",
  stateLeadingPlaceholder: "搜索…",
  stateAffixLabel: "前后缀",
  propsTitle: "Props",
  propsCaption: "TextField props",
  propLabelDesc: "字段标签，通过 htmlFor 与输入框关联。",
  propDescriptionDesc: "辅助说明，通过 aria-describedby 关联；有 error 时隐藏。",
  propErrorDesc: "错误消息；存在时替换说明并设置 aria-invalid。",
  propSizeDesc: "控件高度 32 / 36px。",
  propAffixDesc: "控件内部的前后缀；leading 包裹在 aria-hidden 中。",
  propContainerClassNameDesc: "外层字段容器的 className；className 作用于 input 本体。",
  propIdDesc: "自定义输入框 id；默认由 useId 生成，不会冲突。",
  propRestDesc:
    "其余原生 input 属性（placeholder、value、onChange、name 等）原样透传。",
  a11yTitle: "无障碍与键盘",
  a11yItems: [
    "label 通过 htmlFor 关联自动生成的 id；没有可见标签时必须传 aria-label。",
    "description 与 error 共用 aria-describedby；错误出现时说明文字暂时隐藏，避免重复朗读。",
    "error 存在时设置 aria-invalid=\"true\"，边框切换为 danger 令牌并同步焦点环颜色。",
    "required 同时设置原生 required 与 aria-hidden 的视觉星号。",
    "焦点环绘制在整个控件外壳（:focus-within）上，而不是细窄的原生 outline。",
  ],
  keys: [
    { keys: ["Tab"], action: "进入 / 离开字段" },
    { keys: ["Shift", "Tab"], action: "返回上一个字段" },
    { keys: ["⌘", "A"], action: "选择全部文本" },
  ],
  dos: [
    "始终提供可见 label；description 用来说明格式或影响，而不是重复 label。",
    "错误消息说明原因与修复方式，例如「请输入有效的邮箱地址」。",
    "前缀图标只作装饰（如搜索放大镜）；有语义的单位放在 trailing。",
  ],
  donts: [
    "不要只用 placeholder 代替 label——输入后提示就消失了。",
    "不要只靠红色边框表达错误；必须同时提供错误文字与 aria-invalid。",
    "不要在字段旁并列多个互相矛盾的错误提示；一次只显示最需要修复的问题。",
  ],
};

export const textFieldCopy = { en, "zh-CN": zh };
