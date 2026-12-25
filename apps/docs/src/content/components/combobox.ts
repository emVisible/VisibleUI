const en = {
  metaTitle: "Combobox",
  metaDescription:
    "Searchable single- or multi-select combobox with async search, loading and error states.",
  eyebrow: "COMPONENTS · FORMS",
  title: "Combobox",
  lead: "Searchable single- or multi-select combobox with async search, loading and error states.",
  channelOptions: [
    { value: "email", label: "Email", description: "Sent to all workspace admins" },
    { value: "slack", label: "Slack", description: "#workspace-alerts channel" },
    { value: "webhook", label: "Webhook", description: "POST to the configured HTTPS endpoint" },
    { value: "sms", label: "SMS", description: "Critical incidents only (opt-in)" },
  ],
  code: `<Combobox
  label="Approver"
  options={options}
  value={value}
  onValueChange={setValue}
  onInputValueChange={search}
  loading={loading}
  loadError={error}
  error={fieldError}
  description="Search directory members asynchronously"
/>

<Combobox
  label="Notification channels"
  options={channelOptions}
  multiple
  defaultValue={["email", "slack"]}
/>`,
  multipleCode: `const [channels, setChannels] = useState<string[]>(["email"]);
<Combobox
  label="Notification channels"
  options={channelOptions}
  multiple
  value={channels}
  onValueChange={(next) => setChannels(Array.isArray(next) ? next : [])}
/>`,
  demoTitle: "Playground",
  demoDescription:
    "Typing a name simulates a 220ms async search; toggle the directory error to preview the err state. The second combobox shows multi-select chips, individual removal and clear-all.",
  controlAsyncLabel: "Async state",
  directoryErrorLabel: "Simulate directory error",
  controlValidationLabel: "Validation",
  requiredErrorLabel: "Required error",
  approverLabel: "Approver",
  directoryErrorText: "Directory service is temporarily unavailable. Try again shortly.",
  approverError: "Choose an approver.",
  approverDescription:
    "Type a name to search directory members; after selection the input keeps the label.",
  approverPlaceholder: "Search members…",
  channelLabel: "Notification channels",
  channelDescription:
    "Multi-select values appear as chips that can be removed individually or cleared; arrow keys move between chips.",
  channelPlaceholder: "Add a channel…",
  currentApproverPrefix: "Current approver: ",
  noneSelected: "None selected",
  resetButton: "Reset demo",
  statesTitle: "States and specs",
  statesDescription:
    "State comparison for the standalone field shell and multi-select chips; field validation and popup async states are expressed separately.",
  stateDefaultLabel: "Default + description",
  stateDefaultFieldLabel: "Default",
  stateDefaultDescription: "Type to filter",
  stateRequiredLabel: "Required",
  stateErrorLabel: "Error",
  stateErrorMessage: "Choose a valid option.",
  stateDisabledLabel: "Disabled",
  stateMultipleLabel: "Multi-select",
  multipleTitle: "Multi-select and controlled usage",
  multipleDescription:
    "Multi-select values are always string[]; single-select is string | null and returns to null when cleared.",
  multipleFilename: "Controlled multi-select",
  propsTitle: "Props",
  propsCaption: "Combobox props",
  propOptionsDesc:
    "Option array: { value, label, description?, disabled? }. value is the form and controlled value; label is displayed and used for default filtering.",
  propMultipleDesc:
    "Enables multi-select; selected items appear as chips that can be removed individually or cleared.",
  propValueDesc:
    "string | null for single-select, string[] for multi-select; uncontrolled when value is omitted.",
  propOnValueChangeDesc:
    "Called when the value changes after selecting, deselecting or clearing.",
  propOnInputValueChangeDesc:
    "Fires when the input text changes, for async search; sync options yourself when the initial input value does not include the selected label.",
  propFilterDesc:
    "true uses Base UI's default filtering; false disables internal filtering so the caller updates options from input; a function provides custom matching.",
  propLoadingDesc:
    "Async search state. loading shows a loading row in the popup and sets aria-busy; loadError shows an error message without the empty state.",
  propFieldDesc:
    "Built-in field shell: the label links to the input automatically, description and error enter aria-describedby, and error also sets aria-invalid.",
  propPlaceholderDesc:
    "Copy for the input placeholder, empty results and loading state.",
  propSizeDesc: "Control height 32px / 36px.",
  propClearToggleDesc:
    "Accessible names for the clear and toggle buttons; defaults to VisibleUIProvider messages.comboboxClear / comboboxToggle.",
  propOpenDesc: "Controlled popup open state; uncontrolled when open is omitted.",
  nativeType: "Native semantic attributes",
  propSemanticDesc:
    "required shows * in the label and sets required; name is written to a hidden form input for submission.",
  propClassNameDesc:
    "className merges into the outer .vis-field; inputClassName merges into .vis-combobox__input.",
  propSideDesc: "Popup direction and whether to auto-highlight the first match.",
  a11yTitle: "Accessibility and keyboard",
  a11yItems: [
    "The input has role=\"combobox\", aria-expanded, aria-haspopup=\"listbox\" and aria-controls; the list uses role=\"listbox\" and options use role=\"option\" with aria-selected/aria-disabled.",
    "Async states are announced through the Base UI Status region (loading, error or empty results appear when the list is empty) without removing the whole popup from the screen reader tree.",
    "The multi-select chip container has toolbar semantics, each remove button exposes \"Remove + chip label\", and the clear and toggle buttons have localized accessible names.",
    "After Esc closes the popup focus stays on the input; outside clicks are handled by Base UI; disabled options cannot be selected but remain perceivable to screen readers.",
    "Field errors are linked via aria-invalid and aria-describedby, with input and error text both visible rather than relying on color.",
  ],
  keys: [
    { keys: ["ArrowDown", "ArrowUp"], action: "Open the popup or move the option highlight" },
    { keys: ["Enter"], action: "Select the currently highlighted option" },
    { keys: ["Esc"], action: "Close the popup and return focus to the input" },
    { keys: ["Backspace"], action: "Remove the last chip / selected item when the multi-select input is empty" },
    { keys: ["Tab"], action: "Leave the combobox and close the popup" },
  ],
  dos: [
    "Use Combobox when there are many options or you need search or async loading; keep Select for dropdowns with a small fixed set of options.",
    "During async search, give clear feedback with loading and loadError, and keep the selected option so its chip does not disappear while results refresh.",
    "Use multi-select chips for 2–4 short values; for very long or numerous values consider a checkbox group in a list or drawer.",
  ],
  donts: [
    "Don't show a blank popup when options is empty; provide emptyMessage or loadingMessage.",
    "Don't mix up error and loadError: put field validation errors in error and remote directory errors in loadError.",
    "Don't rely on placeholder as a label; provide aria-label when there is no visible label.",
  ],
};

const zh: typeof en = {
  metaTitle: "Combobox",
  metaDescription: "可搜索的单选或多选组合框，支持异步搜索、加载与错误态。",
  eyebrow: "COMPONENTS · FORMS",
  title: "Combobox",
  lead: "可搜索的单选或多选组合框，支持异步搜索、加载与错误态。",
  channelOptions: [
    { value: "email", label: "邮件", description: "发送到工作区所有管理员" },
    { value: "slack", label: "Slack", description: "#workspace-alerts 频道" },
    { value: "webhook", label: "Webhook", description: "POST 到已配置的 HTTPS 端点" },
    { value: "sms", label: "短信", description: "仅用于严重事故（需开启）" },
  ],
  code: `<Combobox
  label="审批人"
  options={options}
  value={value}
  onValueChange={setValue}
  onInputValueChange={search}
  loading={loading}
  loadError={error}
  error={fieldError}
  description="异步搜索目录成员"
/>

<Combobox
  label="通知渠道"
  options={channelOptions}
  multiple
  defaultValue={["email", "slack"]}
/>`,
  multipleCode: `const [channels, setChannels] = useState<string[]>(["email"]);
<Combobox
  label="通知渠道"
  options={channelOptions}
  multiple
  value={channels}
  onValueChange={(next) => setChannels(Array.isArray(next) ? next : [])}
/>`,
  demoTitle: "实时示例",
  demoDescription:
    "输入姓名时模拟 220ms 异步搜索，可切换目录错误查看 err 态；第二个组合框展示多选标签、逐个移除与清空。",
  controlAsyncLabel: "异步状态",
  directoryErrorLabel: "模拟目录错误",
  controlValidationLabel: "校验",
  requiredErrorLabel: "必填错误",
  approverLabel: "审批人",
  directoryErrorText: "目录服务暂不可用，请稍后重试。",
  approverError: "请选择一名审批人。",
  approverDescription: "输入姓名搜索目录成员，选中后输入框保留标签。",
  approverPlaceholder: "搜索成员…",
  channelLabel: "通知渠道",
  channelDescription:
    "多选以标签展示，可逐个移除或清空；方向键在标签间移动。",
  channelPlaceholder: "添加渠道…",
  currentApproverPrefix: "当前审批人：",
  noneSelected: "未选择",
  resetButton: "重置示例",
  statesTitle: "状态与规格",
  statesDescription: "独立字段壳与多选标签的状态对照；字段校验与弹层异步状态分开表达。",
  stateDefaultLabel: "默认 + 描述",
  stateDefaultFieldLabel: "默认",
  stateDefaultDescription: "支持输入筛选",
  stateRequiredLabel: "必填",
  stateErrorLabel: "错误",
  stateErrorMessage: "请选择一个有效选项。",
  stateDisabledLabel: "禁用",
  stateMultipleLabel: "多选",
  multipleTitle: "多选与受控组合",
  multipleDescription: "多选值始终为 string[]；单选为 string | null，清空后回到 null。",
  multipleFilename: "受控多选",
  propsTitle: "Props",
  propsCaption: "Combobox props",
  propOptionsDesc:
    "选项数组：{ value, label, description?, disabled? }。value 作为表单值与受控值，label 用于显示与默认过滤。",
  propMultipleDesc: "开启多选，已选项以 Chips 展示，可逐个移除或清空。",
  propValueDesc: "单选为 string | null，多选为 string[]；不传 value 时非受控。",
  propOnValueChangeDesc: "选中、取消或清空后的值变化回调。",
  propOnInputValueChangeDesc:
    "输入文字变化时触发，用于异步搜索；初始输入值不会携带已选项标签时请自行同步 options。",
  propFilterDesc:
    "true 使用 Base UI 默认过滤；false 关闭内部过滤，由调用方按输入更新 options；函数自定义匹配。",
  propLoadingDesc:
    "异步搜索状态。loading 在弹层内显示加载行并设置 aria-busy；loadError 显示错误文案且不显示空状态。",
  propFieldDesc:
    "内置字段壳：标签自动关联输入框，description 与 error 进入 aria-describedby；error 同时设置 aria-invalid。",
  propPlaceholderDesc: "输入占位、空结果与加载中文案。",
  propSizeDesc: "控件高度 32px / 36px。",
  propClearToggleDesc:
    "清空按钮与展开按钮的可访问名称；默认读取 VisibleUIProvider messages.comboboxClear / comboboxToggle。",
  propOpenDesc: "受控弹层开关；不传 open 时非受控。",
  nativeType: "原生语义属性",
  propSemanticDesc: "必填在标签显示 * 并设置 required；name 写到隐藏表单输入用于提交。",
  propClassNameDesc:
    "className 合并到外层 .vis-field；inputClassName 合并到 .vis-combobox__input。",
  propSideDesc: "弹层方向与是否自动高亮首个匹配项。",
  a11yTitle: "无障碍与键盘",
  a11yItems: [
    "输入框具备 role=\"combobox\"、aria-expanded、aria-haspopup=\"listbox\" 与 aria-controls；列表使用 role=\"listbox\"，选项使用 role=\"option\" 并暴露 aria-selected/aria-disabled。",
    "异步状态通过 Base UI Status 区域播报（列表为空时显示加载/错误/空结果），不会把整块弹层从读屏树移除。",
    "多选标签容器为 toolbar 语义，每个移除按钮暴露「移除 + 标签名」，清空与展开按钮有本地化可访问名称。",
    "Esc 关闭弹层后焦点留在输入框；点击外部关闭由 Base UI 处理；禁用选项不可选但仍可被读屏感知。",
    "字段错误通过 aria-invalid 与 aria-describedby 关联，输入与错误文案同时可见，不只依赖颜色。",
  ],
  keys: [
    { keys: ["ArrowDown", "ArrowUp"], action: "打开或移动选项高亮" },
    { keys: ["Enter"], action: "选择当前高亮选项" },
    { keys: ["Esc"], action: "关闭弹层，焦点回到输入框" },
    { keys: ["Backspace"], action: "在多选输入为空时移除末尾标签/选中项" },
    { keys: ["Tab"], action: "离开组合框并关闭弹层" },
  ],
  dos: [
    "选项多、需要搜索或异步获取时使用 Combobox；固定少选项的下拉继续用 Select。",
    "异步搜索时用 loading 与 loadError 明确反馈，保留已选项避免刷新结果时标签丢失。",
    "多选标签用于 2–4 个短值；值很长或很多时考虑列表/抽屉里的复选组合。",
  ],
  donts: [
    "不要在 options 为空时只显示空白弹层——提供 emptyMessage 或 loadingMessage。",
    "不要把 error 与 loadError 混用：字段校验错误放 error，远程目录错误放 loadError。",
    "不要依赖 placeholder 当标签；没有可见 label 时必须提供 aria-label。",
  ],
};

export const comboboxCopy = { en, "zh-CN": zh };
