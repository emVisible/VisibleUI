const en = {
  metaTitle: "TextArea",
  metaDescription:
    "Multiline text input that reuses the TextField field shell and validation semantics.",
  eyebrow: "COMPONENTS · FORMS",
  title: "TextArea",
  lead: "Multiline text input that reuses the TextField field shell and validation semantics.",
  code: `<TextArea
  label="Usage notes"
  description="Supports Markdown, up to 280 characters."
  rows={4}
  placeholder="Describe what this workspace is for…"
/>`,
  demoTitle: "Playground",
  demoDescription:
    "Four rows by default with vertical drag resize; toggle error and disabled states.",
  errorSwitchLabel: "Error state",
  disabledSwitchLabel: "Disabled",
  fieldLabel: "Usage notes",
  fieldDescription: "Supports Markdown, up to 280 characters.",
  fieldError: "Description must be at least 10 characters.",
  fieldPlaceholder: "Describe what this workspace is for…",
  charCount: (count: number) => `${count} characters`,
  statesTitle: "States",
  stateDefaultLabel: "Default",
  stateDefaultPlaceholder: "Enter multiline text…",
  stateWithDescLabel: "With description",
  stateWithDescText: "Up to 280 characters.",
  stateWithDescPlaceholder: "Write a description…",
  stateErrorLabel: "Error",
  stateDescriptionLabel: "Description",
  stateErrorMessage: "Description cannot be empty.",
  stateErrorValue: "Too short",
  stateDisabledLabel: "Disabled",
  stateDisabledValue: "Non-editable content",
  stateFilledLabel: "Filled",
  stateReleaseNotesLabel: "Release notes",
  stateFilledValue: "Token build artifacts updated.\nLight / Dark stay in sync.",
  stateRowsLabel: "rows = 2",
  stateRowsAriaLabel: "Two rows",
  stateRowsPlaceholder: "Compact multiline input",
  propsTitle: "Props",
  propsCaption: "TextArea props",
  propLabelDesc: "Field label linked to the textarea via htmlFor.",
  propDescriptionDesc:
    "Supporting description linked via aria-describedby; hidden when error is present.",
  propErrorDesc:
    "Error message; replaces the description and sets aria-invalid when present.",
  propRowsDesc: "Initial number of visible rows.",
  propContainerClassNameDesc:
    "className for the outer field container; className applies to the textarea itself.",
  propIdDesc: "Custom textarea id; generated with useId by default.",
  propRestDesc: "Remaining native textarea attributes are forwarded as-is.",
  a11yTitle: "Accessibility and keyboard",
  a11yItems: [
    "Shares the field structure with TextField: label links to the id, and description and error are linked via aria-describedby.",
    "When an error is present it sets aria-invalid=\"true\" and replaces description to avoid duplicate announcements.",
    "Disabled state uses the native disabled attribute, removing the control from tab order and form submission.",
    "Vertical resize is native browser behavior; user height adjustments are not blocked.",
    "The focus ring applies to the whole field shell and switches to the danger token on error.",
  ],
  keys: [
    { keys: ["Tab"], action: "Enter / leave the textarea" },
    { keys: ["Enter"], action: "Insert a line break (does not submit the form)" },
    { keys: ["⌘", "Enter"], action: "Submits only if the host form handles it (the component does not intercept)" },
  ],
  dos: [
    "Use TextArea for multiline or longer text such as descriptions, notes and release records.",
    "Use description to explain format and limits, such as whether Markdown is supported.",
    "Match TextArea width to other fields in the form layout so left edges align.",
  ],
  donts: [
    "Don't use TextArea for single-line short text (email, name); use TextField.",
    "Don't set rows too small, which clips content without a scroll hint.",
    "Don't rewrite user input inside the textarea (such as auto-capitalizing the first letter).",
  ],
};

const zh: typeof en = {
  metaTitle: "TextArea",
  metaDescription: "多行文本输入，沿用 TextField 的字段外壳与校验语义。",
  eyebrow: "COMPONENTS · FORMS",
  title: "TextArea",
  lead: "多行文本输入，沿用 TextField 的字段外壳与校验语义。",
  code: `<TextArea
  label="使用说明"
  description="支持 Markdown，最多 280 个字符。"
  rows={4}
  placeholder="写下这个工作区的用途…"
/>`,
  demoTitle: "实时示例",
  demoDescription: "默认 4 行，可垂直拖拽调整；切换错误与禁用状态。",
  errorSwitchLabel: "错误态",
  disabledSwitchLabel: "禁用",
  fieldLabel: "使用说明",
  fieldDescription: "支持 Markdown，最多 280 个字符。",
  fieldError: "说明不能少于 10 个字符。",
  fieldPlaceholder: "写下这个工作区的用途…",
  charCount: (count) => `${count} 个字符`,
  statesTitle: "状态",
  stateDefaultLabel: "默认",
  stateDefaultPlaceholder: "输入多行文本…",
  stateWithDescLabel: "带说明",
  stateWithDescText: "最多 280 个字符。",
  stateWithDescPlaceholder: "写下说明…",
  stateErrorLabel: "错误",
  stateDescriptionLabel: "说明",
  stateErrorMessage: "说明不能为空。",
  stateErrorValue: "太短",
  stateDisabledLabel: "禁用",
  stateDisabledValue: "不可编辑的内容",
  stateFilledLabel: "已填充",
  stateReleaseNotesLabel: "发布说明",
  stateFilledValue: "令牌构建产物已更新。\nLight / Dark 保持同步。",
  stateRowsLabel: "rows = 2",
  stateRowsAriaLabel: "两行",
  stateRowsPlaceholder: "紧凑多行输入",
  propsTitle: "Props",
  propsCaption: "TextArea props",
  propLabelDesc: "字段标签，通过 htmlFor 与文本域关联。",
  propDescriptionDesc: "辅助说明，通过 aria-describedby 关联；有 error 时隐藏。",
  propErrorDesc: "错误消息；存在时替换说明并设置 aria-invalid。",
  propRowsDesc: "初始可见行数。",
  propContainerClassNameDesc:
    "外层字段容器的 className；className 作用于 textarea 本体。",
  propIdDesc: "自定义文本域 id；默认由 useId 生成。",
  propRestDesc: "其余原生 textarea 属性原样透传。",
  a11yTitle: "无障碍与键盘",
  a11yItems: [
    "与 TextField 共用字段结构：label 关联 id，说明与错误通过 aria-describedby 关联。",
    "错误存在时设置 aria-invalid=\"true\"，并替换 description 防止读屏重复。",
    "禁用态使用原生 disabled 属性，不参与 Tab 顺序与表单提交。",
    "垂直 resize 是浏览器原生行为，不阻止用户调整高度。",
    "焦点环作用于整个字段外壳，错误时切换为 danger 令牌。",
  ],
  keys: [
    { keys: ["Tab"], action: "进入 / 离开文本域" },
    { keys: ["Enter"], action: "插入换行（不提交表单）" },
    { keys: ["⌘", "Enter"], action: "由宿主表单决定是否提交（组件不拦截）" },
  ],
  dos: [
    "需要多行输入或较长文本（说明、备注、发布记录）时使用 TextArea。",
    "用 description 说明格式与限制，例如是否支持 Markdown。",
    "在表单布局中让 TextArea 与其他字段同宽，保持左边缘对齐。",
  ],
  donts: [
    "不要用 TextArea 收集单行短文本（邮箱、名称）——使用 TextField。",
    "不要把 rows 设得过小导致内容被截断且没有滚动提示。",
    "不要在文本域里自动改写用户输入（如自动首字母大写）。",
  ],
};

export const textAreaCopy = { en, "zh-CN": zh };
