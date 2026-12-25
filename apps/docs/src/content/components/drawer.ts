const en = {
  metaTitle: "Drawer",
  metaDescription: "Edge drawers and bottom sheets with four placements, focus trapping, and scroll locking.",
  eyebrow: "COMPONENTS · OVERLAYS",
  title: "Drawer",
  lead: "Edge drawers and bottom sheets with four placements, focus trapping, and scroll locking.",
  code: `<Drawer open={open} onOpenChange={setOpen}>
  <DrawerTrigger render={<Button variant="secondary" />}>
    Invite members
  </DrawerTrigger>
  <DrawerContent placement="right" size="md">
    <DrawerHeader>
      <DrawerTitle>Invite members</DrawerTitle>
      <DrawerDescription>Send an invite link; the recipient takes a seat once they accept.</DrawerDescription>
    </DrawerHeader>
    <DrawerBody>
      <Field name="email">
        <FieldLabel required>Email</FieldLabel>
        <FieldControl type="email" required />
      </Field>
    </DrawerBody>
    <DrawerFooter>
      <DrawerClose render={<Button variant="secondary" />}>Cancel</DrawerClose>
      <Button type="submit">Send invite</Button>
    </DrawerFooter>
  </DrawerContent>
</Drawer>`,
  inviteMembers: "Invite members",
  inviteMembersSheetTitle: "Invite members (Sheet)",
  inviteDescBefore: "Send an invite link; the recipient takes a seat once they accept; ",
  inviteDescSide: "the side Drawer",
  inviteDescBottom: "the bottom Sheet",
  inviteDescAfter: " supports Esc, backdrop click, and focus return.",
  invalidEmail: "Enter a valid email address.",
  emailLabel: "Email",
  emailPlaceholder: "name@company.com",
  roleLabel: "Role",
  roleDescription: "Admins can manage members and billing.",
  roleAdmin: "Admin",
  roleEditor: "Editor",
  roleViewer: "Viewer",
  cancel: "Cancel",
  sendInvite: "Send invite",
  sentPrefix: "Sent this session: ",
  toastTitle: "Invitation sent",
  toastDescriptionPrefix: "Invited ",
  toastDescriptionSuffix: " to join the workspace.",
  demoTitle: "Playground",
  demoDescription:
    "Switch placement and size, then open the panel; failed validation keeps the form inside the panel and focuses the error, while success closes the panel and shows a Toast.",
  placementLabel: "Placement",
  placementAriaLabel: "Drawer placement",
  placementRight: "Right (Drawer)",
  placementLeft: "Left (Drawer)",
  placementTop: "Top (Sheet)",
  placementBottom: "Bottom (Sheet)",
  sizeLabel: "Size",
  sizeAriaLabel: "Drawer size",
  currentSpecPrefix: "Current: ",
  statesTitle: "States & specs",
  statesDescription:
    "All four directions share one Drawer component: side widths vary by size, and top/bottom use Sheet.",
  stateRightLabel: "Right Drawer",
  stateRightTrigger: "Open right",
  stateLeftLabel: "Left Drawer",
  stateLeftTrigger: "Open left",
  stateBottomLabel: "Bottom Sheet",
  stateBottomTrigger: "Open bottom Sheet",
  stateTopLabel: "Top Sheet",
  stateTopTrigger: "Open top Sheet",
  propsTitle: "Props",
  propsCaption: "Drawer props",
  propsOpenDesc:
    "Controlled or uncontrolled open state; also supports Base UI root props such as modal, swipeDirection, snapPoints, and actionsRef.",
  propsTriggerDesc:
    "Renders a button by default; use render to delegate to a component such as Button. The trigger button's data-mode is carried through the Portal to the backdrop and panel.",
  propsPlacementDesc:
    "Direction the panel slides in from; bottom is the Sheet familiar on mobile.",
  propsSizeDesc:
    "Side width 340 / 420 / 560px; top/bottom Sheet height 300 / 420 / 560px, capped at 85dvh.",
  propsShowCloseDesc:
    "Built-in top-right close button; the label can be overridden locally or set globally via VisibleUIProvider dialogClose.",
  propsHeaderKey: "DrawerHeader / DrawerTitle / DrawerDescription",
  propsHeaderType: "Container / Title / Description",
  propsHeaderDesc:
    "The title automatically becomes the dialog's accessible name; the description goes into aria-describedby.",
  propsBodyKey: "DrawerBody / DrawerFooter",
  propsBodyType: "Layout slots",
  propsBodyDesc:
    "Body and footer action areas; Footer sticks to the bottom with long content, with buttons right-aligned.",
  propsCloseDesc:
    "Closes the panel on click and returns focus to the trigger button; can render as a Button.",
  propsRestDesc:
    "All parts forward className, style, ref, and native attributes; DrawerTrigger/Close/Title/Description inherit Base UI render delegation, and Panel merges .vis-drawer__panel with consumer class names.",
  a11yTitle: "Accessibility & keyboard",
  a11yItems: [
    'The panel is a modal dialog: role="dialog", aria-modal="true", named by DrawerTitle; after opening, focus enters the panel and stays inside.',
    "Esc or clicking the backdrop closes it; focus returns to the trigger button. Base UI handles scroll lock and nested overlay focus management.",
    "The Portal layer inherits the trigger button's nearest data-mode; a Drawer and backdrop opened in a dark subtree still use dark tokens.",
    "Enter/exit uses only transform/opacity CSS transitions, shortened to 0.01ms under prefers-reduced-motion; touch swipe-to-close is provided by Base UI.",
    "On narrow screens, bottom Sheets span full width and cap their height with internal scrolling, never covering the close button or bottom actions.",
  ],
  a11yKeys: [
    { keys: ["Enter", "Space"], action: "Open the Drawer on the trigger button" },
    { keys: ["Tab", "Shift+Tab"], action: "Cycle focus within the panel" },
    { keys: ["Esc"], action: "Close the Drawer and return focus" },
    { keys: ["ArrowUp", "ArrowDown"], action: "Scroll content within the panel" },
  ],
  dos: [
    "Use Drawer when the current page context should stay visible; use placement=bottom for mobile Sheets.",
    "Put one complete form or set of details in DrawerBody and submit/cancel actions in DrawerFooter, keeping the title and description clear.",
    "If lasting feedback is needed after closing (saved, undoable), pair it with a Toast; filter-like uses take effect on close without extra confirmation.",
  ],
  donts: [
    "Don't use Drawer as a second navigation bar or an empty panel; every drawer should have a clear task.",
    "Don't open a same-direction drawer inside a drawer (nesting needs dedicated snap point and back-path design).",
    "Don't implement autofocus and scroll locking yourself — Base UI manages them, and custom locks easily cause background scrolling or lost focus.",
  ],
};

const zh: typeof en = {
  metaTitle: "Drawer",
  metaDescription: "边缘抽屉与底部 Sheet，支持四向放置、焦点陷阱与滚动锁。",
  eyebrow: "COMPONENTS · OVERLAYS",
  title: "Drawer",
  lead: "边缘抽屉与底部 Sheet，支持四向放置、焦点陷阱与滚动锁。",
  code: `<Drawer open={open} onOpenChange={setOpen}>
  <DrawerTrigger render={<Button variant="secondary" />}>
    邀请成员
  </DrawerTrigger>
  <DrawerContent placement="right" size="md">
    <DrawerHeader>
      <DrawerTitle>邀请成员</DrawerTitle>
      <DrawerDescription>发送邀请链接，对方接受后占用一个席位。</DrawerDescription>
    </DrawerHeader>
    <DrawerBody>
      <Field name="email">
        <FieldLabel required>邮箱</FieldLabel>
        <FieldControl type="email" required />
      </Field>
    </DrawerBody>
    <DrawerFooter>
      <DrawerClose render={<Button variant="secondary" />}>取消</DrawerClose>
      <Button type="submit">发送邀请</Button>
    </DrawerFooter>
  </DrawerContent>
</Drawer>`,
  inviteMembers: "邀请成员",
  inviteMembersSheetTitle: "邀请成员（Sheet）",
  inviteDescBefore: "发送邀请链接，对方接受后占用一个席位；",
  inviteDescSide: "侧边 Drawer",
  inviteDescBottom: "底部 Sheet",
  inviteDescAfter: "支持 Esc、遮罩与焦点归还。",
  invalidEmail: "请输入有效的邮箱地址。",
  emailLabel: "邮箱",
  emailPlaceholder: "name@company.com",
  roleLabel: "角色",
  roleDescription: "管理员可管理成员与计费。",
  roleAdmin: "管理员",
  roleEditor: "编辑",
  roleViewer: "只读",
  cancel: "取消",
  sendInvite: "发送邀请",
  sentPrefix: "本次会话已发送：",
  toastTitle: "邀请已发送",
  toastDescriptionPrefix: "已邀请 ",
  toastDescriptionSuffix: " 加入工作区。",
  demoTitle: "实时示例",
  demoDescription:
    "切换位置与尺寸后打开面板；表单校验失败时保留在面板内并聚焦错误，成功后关闭面板并弹出 Toast。",
  placementLabel: "位置",
  placementAriaLabel: "抽屉位置",
  placementRight: "右侧（Drawer）",
  placementLeft: "左侧（Drawer）",
  placementTop: "顶部（Sheet）",
  placementBottom: "底部（Sheet）",
  sizeLabel: "尺寸",
  sizeAriaLabel: "抽屉尺寸",
  currentSpecPrefix: "当前：",
  statesTitle: "状态与规格",
  statesDescription:
    "四个方向共用一个 Drawer 组件：侧边最大宽度随尺寸变化，上下方向为 Sheet（顶部/底部）。",
  stateRightLabel: "右侧 Drawer",
  stateRightTrigger: "打开右侧",
  stateLeftLabel: "左侧 Drawer",
  stateLeftTrigger: "打开左侧",
  stateBottomLabel: "底部 Sheet",
  stateBottomTrigger: "打开底部 Sheet",
  stateTopLabel: "顶部 Sheet",
  stateTopTrigger: "打开顶部 Sheet",
  propsTitle: "Props",
  propsCaption: "Drawer props",
  propsOpenDesc:
    "受控或非受控开关；也支持 Base UI 的 modal、swipeDirection、snapPoints、actionsRef 等根属性。",
  propsTriggerDesc:
    "默认按钮，可用 render 委托给 Button 等组件；触发按钮的 data-mode 会随 Portal 携带到遮罩与面板。",
  propsPlacementDesc: "面板滑入方向；bottom 即移动端熟悉的 Sheet。",
  propsSizeDesc:
    "侧边宽度 340 / 420 / 560px；上下 Sheet 高度 300 / 420 / 560px，且不超过 85dvh。",
  propsShowCloseDesc:
    "内置右上角关闭按钮；标签可局部覆写或由 VisibleUIProvider dialogClose 统一提供。",
  propsHeaderKey: "DrawerHeader / DrawerTitle / DrawerDescription",
  propsHeaderType: "容器 / 标题 / 说明",
  propsHeaderDesc: "标题自动作为对话框可访问名称；描述进入 aria-describedby。",
  propsBodyKey: "DrawerBody / DrawerFooter",
  propsBodyType: "布局槽位",
  propsBodyDesc: "正文与底部操作区；Footer 在长内容中贴底，按钮右对齐。",
  propsCloseDesc: "点击关闭面板并把焦点归还触发按钮；可 render 成 Button。",
  propsRestDesc:
    "所有部件透明转发 className、style、ref 与原生属性；DrawerTrigger/Close/Title/Description 继承 Base UI render 委托，Panel 合并 .vis-drawer__panel 与消费者类名。",
  a11yTitle: "无障碍与键盘",
  a11yItems: [
    '面板为模态对话框：role="dialog"、aria-modal="true"，由 DrawerTitle 提供可访问名称；打开后焦点进入面板并限制在内部。',
    "Esc 或点击遮罩关闭；关闭后焦点归还到触发按钮。Base UI 负责 scroll lock 与嵌套浮层焦点管理。",
    "Portal 层继承触发按钮最近的 data-mode；暗色子树中打开的 Drawer 与遮罩仍使用暗色令牌。",
    "进出场只有 transform/opacity CSS 过渡，prefers-reduced-motion 下缩短为 0.01ms；触摸滑动关闭由 Base UI 提供。",
    "底部 Sheet 在窄屏占满宽度并限制高度，内部滚动，不遮挡关闭与底部操作按钮。",
  ],
  a11yKeys: [
    { keys: ["Enter", "Space"], action: "在触发按钮上打开 Drawer" },
    { keys: ["Tab", "Shift+Tab"], action: "在面板内循环移动焦点" },
    { keys: ["Esc"], action: "关闭 Drawer 并归还焦点" },
    { keys: ["ArrowUp", "ArrowDown"], action: "在面板内滚动内容" },
  ],
  dos: [
    "需要保留当前页面上下文时用 Drawer；底部 placement=bottom 作为移动端 Sheet。",
    "在 DrawerBody 中放一个完整表单或详情，把提交/取消放在 DrawerFooter，保持标题与描述清晰。",
    "关闭后如需持久反馈（保存成功、可撤销），配合 Toast；筛选用例关闭即生效，无需额外确认。",
  ],
  donts: [
    "不要把 Drawer 当作第二个导航栏或无内容的大空白面板；每个抽屉应有明确任务。",
    "不要在抽屉内再打开同方向抽屉（嵌套需要单独设计 snap point 与返回路径）。",
    "不要依赖 autofocus 与滚动锁由自己处理——Base UI 已代为管理，自行加锁容易导致背景滚动或焦点丢失。",
  ],
};

export const drawerCopy = { en, "zh-CN": zh };
