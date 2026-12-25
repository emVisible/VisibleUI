const en = {
  metaTitle: "Switch",
  metaDescription:
    "Binary switch that takes effect immediately; clicking the label toggles it too.",
  eyebrow: "COMPONENTS · FORMS",
  title: "Switch",
  lead: "Binary switch that takes effect immediately; clicking the label toggles it too.",
  code: `<Switch
  label="Auto-save"
  description="Write to the local draft immediately after editing tokens."
  checked={autoSave}
  onCheckedChange={setAutoSave}
/>`,
  demoTitle: "Playground",
  demoDescription:
    "Three settings rows driven by Switch; the track switches to the accent color with state, and the thumb moves in 150ms.",
  demoLabel: "Settings demo",
  autoSaveLabel: "Auto-save",
  autoSaveDescription:
    "Write to the local draft immediately after editing tokens.",
  digestLabel: "Weekly digest",
  digestDescription: "Sends a Monday summary of changes and to-dos.",
  updatesLabel: "Product updates",
  updatesDescription: "Notify me when a new version ships.",
  enabledStatus: (count: number) => `Enabled ${count} of 3`,
  statesTitle: "States",
  stateOffLabel: "Off",
  stateOnLabel: "On",
  stateWithDescLabel: "With description",
  stateDigestDescription: "Sent every Monday.",
  stateDisabledOffLabel: "Disabled · off",
  stateDisabledOnLabel: "Disabled · on",
  propsTitle: "Props",
  propsCaption: "Switch props",
  propLabelDesc:
    "Visible label that also provides the accessible name via aria-labelledby.",
  propDescriptionDesc: "Supporting description linked via aria-describedby.",
  propCheckedDesc: "Controlled or uncontrolled on state.",
  propOnCheckedChangeDesc:
    "Called when the state changes (Base UI signature).",
  propDisabledDesc: "Disables interaction; sets aria-disabled.",
  propReadOnlyDesc: "Read-only or required state (form semantics).",
  propNameDesc: "Form submission field name and value.",
  propIdDesc:
    "id is passed to the root element; className applies to the outermost wrapper.",
  a11yTitle: "Accessibility and keyboard",
  a11yItems: [
    "Renders role=\"switch\" and aria-checked, with the name pointed at the visible label via aria-labelledby.",
    "Clicking either the label text or the track toggles state; description is linked via aria-describedby.",
    "The track border uses border.control (off) and accent.default (on), meeting at least 3:1 against both canvas and raised surfaces.",
    "The thumb uses accent.on when on and fg.secondary when off, with at least 5.5:1 contrast against the track in both modes.",
    "Disabled state sets aria-disabled=\"true\"; the label turns gray and no longer toggles.",
  ],
  keys: [
    { keys: ["Tab"], action: "Move to the next control" },
    { keys: ["Space"], action: "Toggle on / off" },
  ],
  dos: [
    "Use for settings that take effect immediately, and state the on outcome in the label.",
    "Stack settings vertically by group, keeping one description sentence per item to explain the impact.",
    "Choose the default that is safer or more common for most users.",
  ],
  donts: [
    "Don't use Switch instead of Checkbox in forms to collect multiple choices.",
    "Don't use Switch for irreversible dangerous actions such as deleting data.",
    "Don't claim something is saved without instant feedback; it should take effect immediately or show loading feedback after toggling.",
  ],
};

const zh: typeof en = {
  metaTitle: "Switch",
  metaDescription: "即时生效的二元开关，点击标签同样切换。",
  eyebrow: "COMPONENTS · FORMS",
  title: "Switch",
  lead: "即时生效的二元开关，点击标签同样切换。",
  code: `<Switch
  label="自动保存"
  description="编辑令牌后立即写入本地草稿。"
  checked={autoSave}
  onCheckedChange={setAutoSave}
/>`,
  demoTitle: "实时示例",
  demoDescription:
    "三行设置项由 Switch 驱动，轨道随状态切换为强调色，滑块位移 150ms。",
  demoLabel: "设置示例",
  autoSaveLabel: "自动保存",
  autoSaveDescription: "编辑令牌后立即写入本地草稿。",
  digestLabel: "每周摘要",
  digestDescription: "每周一发送变更与待办汇总。",
  updatesLabel: "产品更新",
  updatesDescription: "新版本发布时通知我。",
  enabledStatus: (count) => `已启用 ${count} / 3 项`,
  statesTitle: "状态",
  stateOffLabel: "关闭",
  stateOnLabel: "开启",
  stateWithDescLabel: "带说明",
  stateDigestDescription: "每周一发送。",
  stateDisabledOffLabel: "禁用 · 关",
  stateDisabledOnLabel: "禁用 · 开",
  propsTitle: "Props",
  propsCaption: "Switch props",
  propLabelDesc: "可见标签，同时通过 aria-labelledby 提供可访问名称。",
  propDescriptionDesc: "辅助说明，通过 aria-describedby 关联。",
  propCheckedDesc: "受控或非受控的开启状态。",
  propOnCheckedChangeDesc: "状态变化时回调（Base UI 签名）。",
  propDisabledDesc: "禁用交互，设置 aria-disabled。",
  propReadOnlyDesc: "只读或必填状态（表单语义）。",
  propNameDesc: "表单提交字段名与值。",
  propIdDesc: "id 传给根元素；className 作用于最外层包装。",
  a11yTitle: "无障碍与键盘",
  a11yItems: [
    "渲染 role=\"switch\" 与 aria-checked，名称由 aria-labelledby 指向可见标签。",
    "点击标签文字与点击轨道都会切换状态；description 经 aria-describedby 关联。",
    "轨道边框使用 border.control（未选）与 accent.default（选中），对画布与浮起层均满足 ≥ 3:1。",
    "滑块在选中态使用 accent.on，未选态使用 fg.secondary，两种模式下与轨道的对比度均 ≥ 5.5:1。",
    "禁用态设置 aria-disabled=\"true\"，标签变灰且不再切换。",
  ],
  keys: [
    { keys: ["Tab"], action: "移动到下一个控件" },
    { keys: ["Space"], action: "切换开启 / 关闭" },
  ],
  dos: [
    "用于立即生效的设置项，并在标签里写清开启后的状态。",
    "按设置分组纵向排列，每项保留一句 description 解释影响。",
    "默认值选择对大多数用户更安全或更常用的一侧。",
  ],
  donts: [
    "不要在表单里用 Switch 代替 Checkbox 收集多项选择。",
    "不要用 Switch 触发不可撤销的危险动作（如删除数据）。",
    "不要在没有即时反馈的情况下声称已保存；切换后应立刻生效或显示加载反馈。",
  ],
};

export const switchCopy = { en, "zh-CN": zh };
