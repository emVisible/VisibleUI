const en = {
  metaTitle: "Dialog",
  metaDescription: "Modal dialog with built-in focus trapping, Esc to close, and focus return.",
  eyebrow: "COMPONENTS · OVERLAY",
  title: "Dialog",
  lead: "Modal dialog with built-in focus trapping, Esc to close, and focus return.",
  specimenCaption: "The dialog surface at rest inside its backdrop: header, body and footer actions together.",
  code: `<Dialog>
  <DialogTrigger render={<Button />}>Rename workspace</DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Rename workspace</DialogTitle>
      <DialogDescription>All members will see the new name.</DialogDescription>
    </DialogHeader>
    <DialogBody>
      <TextField label="Workspace name" defaultValue="Ametrine" />
    </DialogBody>
    <DialogFooter>
      <DialogClose render={<Button variant="ghost" />}>Cancel</DialogClose>
      <DialogClose render={<Button />}>Save</DialogClose>
    </DialogFooter>
  </DialogContent>
</Dialog>`,
  sizeCode: `<DialogContent size="sm">…</DialogContent>
<DialogContent size="md">…</DialogContent>
<DialogContent size="lg">…</DialogContent>`,
  demoTitle: "Playground",
  demoDescription:
    "After opening the dialog, focus enters and stays inside it; pressing Esc, clicking the backdrop, or using a close button closes it and returns focus to the trigger.",
  demoLabel: "Dialog demo",
  triggerLabel: "Rename workspace",
  dialogTitle: "Rename workspace",
  dialogDescription: "All members will see the new name; existing links keep working.",
  workspaceNameLabel: "Workspace name",
  workspaceNameDescription: "2–32 characters.",
  cancel: "Cancel",
  saveChanges: "Save changes",
  savedPrefix: "Saved: ",
  triggerPrompt: "Click the button to open the dialog",
  sizesTitle: "Sizes",
  sizesDescription:
    "Three maximum widths: sm 400px, md 480px (default), lg 640px. Content taller than the viewport scrolls inside the dialog; surfaces are always square with no shadow.",
  sizesDemoLabel: "Dialog size demo",
  sizeTitlePrefix: "Size ",
  sizeDescriptionBefore: "Maximum width ",
  sizeDescriptionAfter: "; scrolls when taller than the viewport.",
  sizeBody:
    "Dialog surfaces use bg.raised, 0 radius, and a 1px border with no shadow; the backdrop uses bg.overlay.",
  close: "Close",
  statesTitle: "States",
  stateClosedLabel: "Closed",
  stateClosedText:
    "The Portal does not render; focus stays on the trigger and the background remains operable.",
  stateOpenLabel: "Open",
  stateOpenBefore: "Renders the backdrop and dialog; ",
  stateOpenAfter: "focus is trapped inside the overlay.",
  stateTransitionLabel: "Enter / exit",
  stateTransitionText:
    "Backdrop and surface fade in over 220ms, with the surface moving up 4px from below; exit reverses this without scaling.",
  stateAfterCloseLabel: "After close",
  stateAfterCloseText:
    "The overlay unmounts, scroll lock is released, and focus returns to the triggering button automatically.",
  propsTitle: "Props",
  propsCaption: "Dialog props",
  propsOpenDesc: "Controlled or uncontrolled open state.",
  propsPrimitiveType: "Base UI primitive",
  propsOnOpenChangeDesc:
    "Called when the open state changes (triggered by Esc, backdrop click, or close buttons).",
  propsModalDesc:
    "Whether the dialog is modal: blocks outside interaction, locks scroll, and traps focus.",
  propsSizeDesc: "Maximum surface width: 400 / 480 / 640px.",
  propsShowCloseDesc: "Whether to render the built-in top-right close button.",
  propsCloseLabelDesc: "aria-label for the built-in close button.",
  propsAriaModalDesc:
    "Semantic flag for modal dialogs; when using a non-modal dialog with Root modal={false}, explicitly set this to false.",
  propsTriggerCloseDesc:
    "Use render={<Button />} to merge behavior into a VisibleUI button.",
  propsTitleDesc:
    "Automatically provides aria-labelledby / aria-describedby for the overlay.",
  propsLayoutDesc:
    "Structural containers for the header group, body area, and right-aligned footer.",
  a11yTitle: "Accessibility & keyboard",
  a11yItems: [
    'The overlay has role="dialog" and aria-modal="true"; DialogTitle / DialogDescription automatically associate aria-labelledby / aria-describedby.',
    "After opening, focus enters the dialog and stays inside it; Tab never escapes to the background page.",
    "Esc closes; clicking the backdrop closes; the top-right close button has a configurable closeLabel.",
    "On close, focus returns to the triggering element; background scrolling is locked while open and restored on close.",
    "DialogClose merges into a Button via render, preserving VisibleUI focus rings, loading, and disabled states.",
  ],
  a11yKeys: [
    { keys: ["Enter", "Space"], action: "Open the dialog on the trigger" },
    { keys: ["Tab"], action: "Move forward between focusable elements in the dialog" },
    { keys: ["Shift", "Tab"], action: "Move backward within the dialog (no escape)" },
    { keys: ["Esc"], action: "Close the dialog and return focus" },
  ],
  dos: [
    'Titles state the task directly ("Rename workspace"), and descriptions explain the consequences.',
    "Provide explicit cancel and confirm actions; for destructive confirmations, place the danger button on the right and label the action clearly.",
    "Keep only the fields and explanations required to complete the task; split long content into steps or a separate page.",
  ],
  donts: [
    "Don't open a dialog automatically on page load or use it for marketing notices.",
    "Don't open another Dialog from inside a Dialog; use routes or steps for multi-step flows.",
    "Don't remove the title or description; dialogs without an accessible name are skipped by screen readers.",
  ],
};

const zh: typeof en = {
  metaTitle: "Dialog",
  metaDescription: "模态对话框，内置焦点陷阱、Esc 关闭与焦点归还。",
  eyebrow: "COMPONENTS · OVERLAY",
  title: "Dialog",
  lead: "模态对话框，内置焦点陷阱、Esc 关闭与焦点归还。",
  specimenCaption: "对话框在遮罩中的完整表面：标题区、正文与底部操作同时呈现。",
  code: `<Dialog>
  <DialogTrigger render={<Button />}>重命名工作区</DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>重命名工作区</DialogTitle>
      <DialogDescription>所有成员都会看到新名称。</DialogDescription>
    </DialogHeader>
    <DialogBody>
      <TextField label="工作区名称" defaultValue="Ametrine" />
    </DialogBody>
    <DialogFooter>
      <DialogClose render={<Button variant="ghost" />}>取消</DialogClose>
      <DialogClose render={<Button />}>保存</DialogClose>
    </DialogFooter>
  </DialogContent>
</Dialog>`,
  sizeCode: `<DialogContent size="sm">…</DialogContent>
<DialogContent size="md">…</DialogContent>
<DialogContent size="lg">…</DialogContent>`,
  demoTitle: "实时示例",
  demoDescription: "打开对话框后：焦点进入并限制在内部；按 Esc、点击遮罩或关闭按钮都会关闭并把焦点还给触发器。",
  demoLabel: "Dialog 示例",
  triggerLabel: "重命名工作区",
  dialogTitle: "重命名工作区",
  dialogDescription: "所有成员都会看到新名称，历史链接不会失效。",
  workspaceNameLabel: "工作区名称",
  workspaceNameDescription: "2–32 个字符。",
  cancel: "取消",
  saveChanges: "保存更改",
  savedPrefix: "已保存：",
  triggerPrompt: "点击按钮打开对话框",
  sizesTitle: "尺寸",
  sizesDescription:
    "三档最大宽度：sm 400px、md 480px（默认）、lg 640px。内容超出视口高度时在对话框内滚动；表面始终直角、无阴影。",
  sizesDemoLabel: "Dialog 尺寸示例",
  sizeTitlePrefix: "尺寸 ",
  sizeDescriptionBefore: "最大宽度 ",
  sizeDescriptionAfter: "，高度超出视口时可滚动。",
  sizeBody:
    "对话框表面使用 bg.raised、0 圆角与 1px 边框，不投阴影；遮罩使用 bg.overlay。",
  close: "关闭",
  statesTitle: "状态",
  stateClosedLabel: "关闭",
  stateClosedText:
    "Portal 不渲染；焦点停留在触发器上，背景可正常操作。",
  stateOpenLabel: "打开",
  stateOpenBefore: "渲染遮罩与对话框；",
  stateOpenAfter: "焦点被限制在弹层内部。",
  stateTransitionLabel: "进入 / 退出",
  stateTransitionText:
    "遮罩与表面 220ms 淡入，表面从下方 4px 上移；退出反向，不做缩放。",
  stateAfterCloseLabel: "关闭后",
  stateAfterCloseText:
    "弹层卸载，滚动锁定解除，焦点自动回到触发它的按钮。",
  propsTitle: "Props",
  propsCaption: "Dialog props",
  propsOpenDesc: "受控或非受控打开状态。",
  propsPrimitiveType: "Base UI 原语",
  propsOnOpenChangeDesc:
    "打开状态变化时回调（Esc、遮罩、关闭按钮都会触发）。",
  propsModalDesc: "是否模态：限制外部交互、锁定滚动、焦点陷阱。",
  propsSizeDesc: "表面最大宽度 400 / 480 / 640px。",
  propsShowCloseDesc: "是否渲染右上角内置关闭按钮。",
  propsCloseLabelDesc: "内置关闭按钮的 aria-label。",
  propsAriaModalDesc:
    "模态弹窗的语义标记；配合 Root 的 modal={false} 使用非模态时请显式设为 false。",
  propsTriggerCloseDesc: "用 render={<Button />} 把行为合并进 VisibleUI 按钮。",
  propsTitleDesc: "自动为弹层提供 aria-labelledby / aria-describedby。",
  propsLayoutDesc: "标题组、正文区与右对齐页脚的结构容器。",
  a11yTitle: "无障碍与键盘",
  a11yItems: [
    '弹层具有 role="dialog" 与 aria-modal="true"；DialogTitle / DialogDescription 自动关联 aria-labelledby / aria-describedby。',
    "打开后焦点进入对话框并被限制在内部，Tab 不会跑到背景页面。",
    "Esc 关闭；点击遮罩关闭；右上角关闭按钮带可配置的 closeLabel。",
    "关闭后焦点归还触发元素；背景滚动被锁定，关闭时恢复。",
    "DialogClose 通过 render 合并到 Button，保留 VisibleUI 的焦点环、加载与禁用态。",
  ],
  a11yKeys: [
    { keys: ["Enter", "Space"], action: "在触发器上打开对话框" },
    { keys: ["Tab"], action: "在对话框内可聚焦元素间前进" },
    { keys: ["Shift", "Tab"], action: "在对话框内反向移动（不逃逸）" },
    { keys: ["Esc"], action: "关闭对话框并归还焦点" },
  ],
  dos: [
    "标题直接说明任务（「重命名工作区」），描述说明后果。",
    "提供明确的取消与确认动作；破坏性确认把危险按钮放在右侧并写清动作。",
    "对话框内只保留完成任务必需的字段与说明，长内容拆成步骤或独立页面。",
  ],
  donts: [
    "不要在页面加载时自动弹出对话框，或用它承载营销通知。",
    "不要在 Dialog 里再打开另一个 Dialog；需要多层流程时用路由或步骤。",
    "不要移除标题或描述；没有可访问名称的 dialog 会被读屏拒读。",
  ],
};

export const dialogCopy = { en, "zh-CN": zh };
