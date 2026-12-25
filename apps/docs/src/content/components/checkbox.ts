const en = {
  metaTitle: "Checkbox",
  metaDescription:
    "Checkbox and indeterminate state control; click the label to toggle.",
  eyebrow: "COMPONENTS · FORMS",
  title: "Checkbox",
  lead: "Checkbox and indeterminate state control; click the label to toggle.",
  items: ["Email notifications", "Weekly digest", "Product updates"],
  code: `<Checkbox
  label="All notifications"
  description="Controls all three items below."
  checked={all}
  indeterminate={some}
  onCheckedChange={...}
/>

<Checkbox label="Weekly digest" checked={...} onCheckedChange={...} />`,
  demoTitle: "Playground",
  demoDescription:
    "The parent \"All notifications\" checkbox demonstrates indeterminate: aria-checked=\"mixed\" when partially selected, and clicking selects or clears all.",
  demoLabel: "Notification preferences demo",
  allLabel: "All notifications",
  allDescription: "Controls all three items below.",
  selectedStatus: (selected: number, total: number) =>
    `${selected} of ${total} selected`,
  statesTitle: "States",
  stateUncheckedLabel: "Unchecked",
  stateCheckedLabel: "Checked",
  stateIndeterminateLabel: "Indeterminate",
  stateWithDescLabel: "With description",
  stateDisabledUncheckedLabel: "Disabled · unchecked",
  stateDisabledCheckedLabel: "Disabled · checked",
  emailLabel: "Email notifications",
  digestLabel: "Weekly digest",
  digestDescription: "Sent Monday morning.",
  updatesLabel: "Product updates",
  propsTitle: "Props",
  propsCaption: "Checkbox props",
  propLabelDesc:
    "Visible label that also provides the accessible name via aria-labelledby.",
  propDescriptionDesc: "Supporting description linked via aria-describedby.",
  propCheckedDesc: "Controlled or uncontrolled checked state.",
  propOnCheckedChangeDesc:
    "Called when the checked state changes (Base UI signature).",
  propIndeterminateDesc:
    "Indeterminate state: aria-checked=\"mixed\" with a dash icon.",
  propDisabledDesc: "Disables interaction and toggling; sets aria-disabled.",
  propReadOnlyDesc: "Read-only or required state (form semantics).",
  propNameDesc:
    "Form submission field name and value (Base UI renders a hidden input).",
  propIdDesc:
    "id is passed to the root element; className applies to the outermost wrapper.",
  a11yTitle: "Accessibility and keyboard",
  a11yItems: [
    "Renders an element with role=\"checkbox\" plus a hidden input; aria-checked is true / false / mixed.",
    "The label text is linked via aria-labelledby; clicking the label text toggles the checked state.",
    "Description is linked via aria-describedby and read by screen readers alongside the state.",
    "When indeterminate is true, aria-checked=\"mixed\" matches the visual dash icon.",
    "Disabled state sets aria-disabled=\"true\"; clicking either the root or the label will not toggle it.",
  ],
  keys: [
    { keys: ["Tab"], action: "Move to the next control" },
    { keys: ["Space"], action: "Toggle checked / unchecked" },
  ],
  dos: [
    "Use one sentence to state what checking does, such as \"Send a digest every week\".",
    "When several options belong to one group, add an \"Select all\" parent and use indeterminate correctly.",
    "Defaults should match most users' expectations to reduce unnecessary actions.",
  ],
  donts: [
    "Don't use Checkbox for settings that take effect immediately; use Switch with save or instant feedback.",
    "Don't use indeterminate to mean \"disabled\" or \"loading\".",
    "Don't make the label depend on the description to be understood; the label must make sense on its own.",
  ],
};

const zh: typeof en = {
  metaTitle: "Checkbox",
  metaDescription: "复选与不确定态控件，点击标签即可切换。",
  eyebrow: "COMPONENTS · FORMS",
  title: "Checkbox",
  lead: "复选与不确定态控件，点击标签即可切换。",
  items: ["邮件通知", "每周摘要", "产品更新"],
  code: `<Checkbox
  label="全部通知"
  description="同时控制以下三项。"
  checked={all}
  indeterminate={some}
  onCheckedChange={...}
/>

<Checkbox label="每周摘要" checked={...} onCheckedChange={...} />`,
  demoTitle: "实时示例",
  demoDescription:
    '父级「全部通知」演示不确定态（indeterminate）：部分选中时 aria-checked="mixed"，点击后全选或清空。',
  demoLabel: "通知偏好示例",
  allLabel: "全部通知",
  allDescription: "同时控制以下三项。",
  selectedStatus: (selected, total) => `已选 ${selected} / ${total} 项`,
  statesTitle: "状态",
  stateUncheckedLabel: "未选中",
  stateCheckedLabel: "已选中",
  stateIndeterminateLabel: "不确定",
  stateWithDescLabel: "带说明",
  stateDisabledUncheckedLabel: "禁用 · 未选",
  stateDisabledCheckedLabel: "禁用 · 已选",
  emailLabel: "邮件通知",
  digestLabel: "每周摘要",
  digestDescription: "每周一上午发送。",
  updatesLabel: "产品更新",
  propsTitle: "Props",
  propsCaption: "Checkbox props",
  propLabelDesc: "可见标签，同时作为 aria-labelledby 的可访问名称。",
  propDescriptionDesc: "辅助说明，通过 aria-describedby 关联。",
  propCheckedDesc: "受控或非受控的选中状态。",
  propOnCheckedChangeDesc: "选中状态变化时回调（Base UI 签名）。",
  propIndeterminateDesc: "不确定态：aria-checked=\"mixed\"，显示短横线图标。",
  propDisabledDesc: "禁用交互与切换，设置 aria-disabled。",
  propReadOnlyDesc: "只读或必填状态（表单语义）。",
  propNameDesc: "表单提交字段名与值（Base UI 渲染隐藏 input）。",
  propIdDesc: "id 传给根元素；className 作用于最外层包装。",
  a11yTitle: "无障碍与键盘",
  a11yItems: [
    "渲染 role=\"checkbox\" 的元素与隐藏 input，aria-checked 取 true / false / mixed。",
    "label 文本通过 aria-labelledby 关联；点击标签文字会切换选中状态。",
    "description 通过 aria-describedby 关联，读屏会跟随状态一起朗读。",
    "indeterminate 为 true 时 aria-checked=\"mixed\"，与视觉短横线一致。",
    "禁用态设置 aria-disabled=\"true\"，点击根元素或标签都不会切换。",
  ],
  keys: [
    { keys: ["Tab"], action: "移动到下一个控件" },
    { keys: ["Space"], action: "切换选中 / 未选中" },
  ],
  dos: [
    "用一句话写清选中后会发生什么，例如「每周发送摘要」。",
    "多个选项属于同一组时，可加一个「全选」父级并正确使用 indeterminate。",
    "默认值应符合多数用户的预期，减少不必要的操作。",
  ],
  donts: [
    "不要把需要即时生效的设置做成 Checkbox——用 Switch 并配合保存或即时反馈。",
    "不要用 indeterminate 表示「禁用」或「加载中」。",
    "不要让标签依赖描述文字才能理解；label 本身必须能独立表意。",
  ],
};

export const checkboxCopy = { en, "zh-CN": zh };
