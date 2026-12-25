const en = {
  metaTitle: "Toast",
  metaDescription: "Global notification queue supporting auto-dismiss, undo actions and promise progress.",
  eyebrow: "COMPONENTS · FEEDBACK",
  title: "Toast",
  lead: "Global notification queue supporting auto-dismiss, undo actions and promise progress.",
  demoTitle: "Playground",
  demoDescription:
    "Click to trigger different tones and interactions; Toasts render in the single viewport at the app root, and the queue persists until timeout even after leaving the page.",
  code: `<ToastProvider timeout={5000} limit={3} position="bottom-right">
  <App />
</ToastProvider>

const toast = useToast();
toast.add({ title: "Settings saved", description: "Notification preferences updated.", type: "success" });
toast.add({
  title: "Member removed",
  description: "Grace was removed from the workspace.",
  type: "danger",
  timeout: 0,
  actionProps: { children: "Undo", onClick: restore },
});
toast.promise(save(), {
  loading: "Saving…",
  success: "Saved and applied",
  error: "Save failed",
});`,
  providerCode: `// Wrap once at the app root (or any subtree); defaults to English copy when omitted
import { ToastProvider } from "@visible-ui/react/toast";

<ToastProvider timeout={5000} limit={3} position="bottom-right">
  <App />
</ToastProvider>`,
  providerFilename: "App root",
  statusLine: (undoCount: number, promiseState: string) =>
    `Undo count: ${undoCount} · Promise: ${promiseState}`,
  closeAll: "Close all",
  btnSaveSuccess: "Save success",
  btnInfo: "Info toast",
  btnWarning: "Warning toast",
  btnError: "Error toast",
  btnUndo: "With undo action",
  btnPromise: "Promise progress",
  toasts: {
    saved: { title: "Settings saved", description: "Notification preferences updated." },
    synced: { title: "Synced 12 records", description: "Next sync in 5 minutes." },
    quota: { title: "Quota almost used up", description: "2 deployment credits left this month." },
    saveFailed: { title: "Save failed", description: "Network unavailable. Please try again." },
    memberRemoved: { title: "Member removed", description: "Grace was removed from the workspace." },
    removalUndone: { title: "Removal undone" },
  },
  undoAction: "Undo",
  promiseMessages: {
    loading: "Saving workspace settings…",
    success: "Saved and applied",
    error: "Save failed",
  },
  statesTitle: "States and specs",
  statesDescription:
    "Each of the four tones shows a 3px status bar and matching icon on the left; titles use medium sans-serif weight and descriptions use secondary text.",
  stateInfoLabel: "Info",
  stateSuccessLabel: "Success",
  stateWarningLabel: "Warning",
  stateErrorActionLabel: "Error + action",
  providerTitle: "Provider and default viewport",
  providerDescription:
    "ToastProvider renders a single portal viewport and manages the queue; pages use useToast to access add / update / close / promise.",
  notePositionIntro: "supports ",
  noteSep: ", ",
  noteAfterList: "; on mobile the width is automatically capped at ",
  noteAfterCalc: ". The viewport is ",
  noteRoleJoin: " with ",
  noteHiddenIntro: ", and high-priority Toasts also enter a visually hidden ",
  noteHiddenOutro: " region.",
  propsTitle: "Props",
  propsCaption: "Toast props",
  propsChildrenDesc:
    "App content; the single viewport and default Toast renderer are rendered after it automatically.",
  propsTimeoutLimitDesc:
    "Default auto-dismiss time (0 disables auto-dismiss) and maximum simultaneously visible Toasts; older Toasts beyond the limit are marked data-limited and hidden.",
  propsPositionDesc: "Viewport position; narrows automatically on mobile.",
  propsToastManagerDesc:
    "Optional global manager (Toast.createToastManager()) for adding Toasts outside the React tree.",
  propsAddDesc:
    "Adds a Toast or updates one by id: title, description, type (info/success/warning/danger/loading), priority (low/high), timeout, actionProps, positionerProps, data.",
  propsUpdateDesc:
    "Updates a Toast's content or timeout; may also take a function based on the previous value.",
  propsCloseDesc:
    "Closes the specified Toast; when no id is given, closes all Toasts currently in the queue.",
  propsPromiseDesc:
    "Creates a loading Toast automatically and switches to success or error copy when the promise settles; the success value may be a function that builds the description.",
  propsClassNamesDesc:
    "Merged into .vis-toast__viewport / .vis-toast for scoped style extensions.",
  propsPartsName: "Subcomponent exports",
  propsPartsDesc:
    "The default renderer is composed of these public parts; reuse the stable class names and data attributes when customizing Toast appearance.",
  propsCopyName: "Copy overrides",
  propsCopyDesc:
    "toastDismiss (dismiss button aria-label) and toastRegion (viewport aria-label) are read from VisibleUIProvider by default and can be overridden centrally.",
  a11yTitle: "Accessibility and keyboard",
  a11yItems: [
    "The viewport is always role=\"region\", aria-live=\"polite\", aria-atomic=\"false\" so new Toasts are announced; priority=\"high\" is also written to a hidden role=\"alert\" region.",
    "Each Toast uses role=\"dialog\" (alertdialog for high priority) with aria-labelledby/aria-describedby pointing to title and description, and can be closed with Esc.",
    "The dismiss button's accessible name comes from VisibleUIProvider messages.toastDismiss; actions such as Undo are real buttons that can be focused and triggered by keyboard.",
    "Hovering or focusing the viewport with the keyboard pauses auto-dismiss timers, resuming when hover/focus leaves; F6 jumps between the viewport and the page.",
    "Enter/exit only use CSS transform/opacity transitions, shortened to 0.01ms under prefers-reduced-motion.",
  ],
  a11yKeys: [
    { keys: ["F6"], action: "Jump to the Toast viewport; press again to return to the previous focus" },
    { keys: ["Tab"], action: "Move between a Toast's action and dismiss buttons" },
    { keys: ["Esc"], action: "Close the currently focused Toast" },
    { keys: ["Enter", "Space"], action: "Trigger the focused action or dismiss button" },
  ],
  dos: [
    "Use Toast for lightweight completed actions (saved, invite sent, removable with undo); keep field errors in FieldError.",
    "After a destructive removal, offer an undo action with a generous timeout (timeout: 0 or long), while keeping persistent page state.",
    "Use toast.promise for async tasks instead of managing separate loading, success and error Toasts.",
  ],
  donts: [
    "Don't make Toast the only error channel; errors that need handling or retry should be visible in the page or form.",
    "Don't flood screen readers with Toasts in a short window (the default limit is 3, and older items are hidden beyond it).",
    "Don't use JS animation libraries or runtime style injection; keep CSS transitions and reduced-motion support only.",
  ],
};

const zh: typeof en = {
  metaTitle: "Toast",
  metaDescription: "全局通知队列，支持自动关闭、撤销动作与 promise 进度。",
  eyebrow: "COMPONENTS · FEEDBACK",
  title: "Toast",
  lead: "全局通知队列，支持自动关闭、撤销动作与 promise 进度。",
  demoTitle: "实时示例",
  demoDescription:
    "点击触发不同语气与交互；Toast 渲染在页面根部的唯一视口中，离开页面时队列也会保留到超时。",
  code: `<ToastProvider timeout={5000} limit={3} position="bottom-right">
  <App />
</ToastProvider>

const toast = useToast();
toast.add({ title: "设置已保存", description: "通知偏好已更新。", type: "success" });
toast.add({
  title: "成员已移除",
  description: "Grace 已从工作区移除。",
  type: "danger",
  timeout: 0,
  actionProps: { children: "撤销", onClick: restore },
});
toast.promise(save(), {
  loading: "正在保存…",
  success: "已保存并生效",
  error: "保存失败",
});`,
  providerCode: `// 应用根部（或任意子树）包一层即可；不包裹时默认英文文案
import { ToastProvider } from "@visible-ui/react/toast";

<ToastProvider timeout={5000} limit={3} position="bottom-right">
  <App />
</ToastProvider>`,
  providerFilename: "应用根部",
  statusLine: (undoCount: number, promiseState: string) =>
    `撤销次数：${undoCount} · Promise：${promiseState}`,
  closeAll: "全部关闭",
  btnSaveSuccess: "保存成功",
  btnInfo: "信息提示",
  btnWarning: "警告提示",
  btnError: "错误提示",
  btnUndo: "带撤销 action",
  btnPromise: "Promise 进度",
  toasts: {
    saved: { title: "设置已保存", description: "通知偏好已更新。" },
    synced: { title: "已同步 12 条记录", description: "下次同步将在 5 分钟后进行。" },
    quota: { title: "配额即将用尽", description: "本月还剩 2 次部署额度。" },
    saveFailed: { title: "保存失败", description: "网络不可用，请重试。" },
    memberRemoved: { title: "成员已移除", description: "Grace 已从工作区移除。" },
    removalUndone: { title: "已撤销移除" },
  },
  undoAction: "撤销",
  promiseMessages: {
    loading: "正在保存工作区设置…",
    success: "已保存并生效",
    error: "保存失败",
  },
  statesTitle: "状态与规格",
  statesDescription:
    "四种语气在左侧显示 3px 状态色条与对应图标；标题用无衬线中等字重，说明用次要文本。",
  stateInfoLabel: "信息",
  stateSuccessLabel: "成功",
  stateWarningLabel: "警告",
  stateErrorActionLabel: "错误 + 动作",
  providerTitle: "Provider 与默认视口",
  providerDescription:
    "ToastProvider 只渲染一个 Portal 视口并管理队列；页面通过 useToast 获得 add / update / close / promise。",
  notePositionIntro: "支持 ",
  noteSep: "、",
  noteAfterList: "；移动端宽度自动限制为 ",
  noteAfterCalc: "。视口为 ",
  noteRoleJoin: " 且 ",
  noteHiddenIntro: "，高优先级 Toast 会额外进入可视隐藏的 ",
  noteHiddenOutro: " 区域。",
  propsTitle: "Props",
  propsCaption: "Toast props",
  propsChildrenDesc: "应用内容；其后自动渲染唯一视口与默认 Toast 渲染器。",
  propsTimeoutLimitDesc:
    "默认自动关闭时间（0 为不自动关闭）与同时可见的最大数量；超出时旧 Toast 标记 data-limited 并隐藏。",
  propsPositionDesc: "视口位置；移动端自动收窄。",
  propsToastManagerDesc:
    "可选全局管理器（Toast.createToastManager()），用于在 React 树外添加 Toast。",
  propsAddDesc:
    "添加或按 id 更新 Toast：title、description、type（info/success/warning/danger/loading）、priority（low/high）、timeout、actionProps、positionerProps、data。",
  propsUpdateDesc: "更新指定 Toast 的内容或超时；也可传函数基于前值更新。",
  propsCloseDesc: "关闭指定 Toast；不传 id 时关闭当前队列中全部 Toast。",
  propsPromiseDesc:
    "自动创建 loading Toast，并在 promise 完成后切换为 success 或 error 文案；成功值可传入函数生成说明。",
  propsClassNamesDesc: "合并到 .vis-toast__viewport / .vis-toast，用于局部样式扩展。",
  propsPartsName: "子部件导出",
  propsPartsDesc:
    "默认渲染器由这些公开子部件组成，需要自定义 Toast 外观时可直接复用稳定类名与 data 属性。",
  propsCopyName: "文案覆写",
  propsCopyDesc:
    "toastDismiss（关闭按钮 aria-label）与 toastRegion（视口 aria-label）默认读取 VisibleUIProvider，可集中覆写。",
  a11yTitle: "无障碍与键盘",
  a11yItems: [
    "视口固定为 role=\"region\"、aria-live=\"polite\"、aria-atomic=\"false\"，新增 Toast 会被读屏播报；priority=\"high\" 同时写入隐藏的 role=\"alert\" 区域。",
    "单个 Toast 使用 role=\"dialog\"（高优先级为 alertdialog）、aria-labelledby/aria-describedby 指向标题与描述，可用 Esc 关闭当前 Toast。",
    "关闭按钮可访问名称来自 VisibleUIProvider messages.toastDismiss；撤销等动作是真实 button，可键盘聚焦与触发。",
    "悬停或键盘聚焦视口会暂停自动关闭计时器，移出/失焦后恢复；F6 可在视口与页面之间跳转。",
    "进出场只使用 CSS transform/opacity 过渡，prefers-reduced-motion 下缩短为 0.01ms。",
  ],
  a11yKeys: [
    { keys: ["F6"], action: "跳到 Toast 视口；再次按返回原焦点" },
    { keys: ["Tab"], action: "在 Toast 的动作与关闭按钮间移动" },
    { keys: ["Esc"], action: "关闭当前聚焦的 Toast" },
    { keys: ["Enter", "Space"], action: "触发当前聚焦的动作或关闭按钮" },
  ],
  dos: [
    "用 Toast 反馈已完成的轻量操作（保存成功、邀请发送、移除后可撤销）；字段错误留在 FieldError。",
    "破坏性操作移除后提供撤销 action，并给足超时（timeout: 0 或较长）；同时保留持久页面状态。",
    "异步任务用 toast.promise，避免自己维护 loading→success→error 三个独立 Toast。",
  ],
  donts: [
    "不要把 Toast 当唯一错误通道；需要用户处理或重试的错误应在页面/表单内可见。",
    "不要在短时间内用 Toast 推送大量信息轰炸读屏（默认 limit 3，超出会隐藏旧项）。",
    "不要用 JS 动画库或运行时样式注入；只保留 CSS 过渡与 reduced-motion。",
  ],
};

export const toastCopy = { en, "zh-CN": zh };
