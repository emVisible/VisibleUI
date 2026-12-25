const en = {
  metaTitle: "Alert",
  metaDescription: "Inline feedback bar with four semantic tones for results, risks and states needing attention.",
  eyebrow: "COMPONENTS · FEEDBACK",
  title: "Alert",
  lead: "Inline feedback bar using four semantic tones to convey results, risks and states needing attention.",
  demoTitle: "Playground",
  demoDescription:
    "Each of the four tones has a dismiss button; once dismissed, use \"Restore all\" to reset.",
  demoLabel: "Alert example",
  code: `<Alert
  tone="warning"
  title="Token version expiring soon"
  onDismiss={() => dismiss("tokens")}
>
  Current tokens are out of sync with built artifacts. Re-run pnpm build:tokens.
</Alert>`,
  allDismissed: "All alerts dismissed",
  restoreAll: "Restore all",
  info: {
    title: "Token build complete",
    dismissLabel: "Dismiss token build notice",
    body: "197 token leaves were generated into CSS, TS, the RN theme and a manifest.",
    action: "View logs",
  },
  success: {
    title: "Contrast gate passed",
    dismissLabel: "Dismiss contrast notice",
    body: "All 128 pairs meet the WCAG 2.2 AA thresholds.",
  },
  warning: {
    title: "Artifacts out of date",
    dismissLabel: "Dismiss stale build notice",
    body: "Token sources changed 3 minutes ago. Re-run pnpm build:tokens.",
  },
  danger: {
    title: "Build failed",
    dismissLabel: "Dismiss build failure notice",
    body: "Unresolved token alias color.brand.primary found.",
  },
  statesTitle: "States",
  stateBodyOnlyLabel: "No title · Body only",
  stateBodyOnlyText: "This alert has body copy only, suited to one-line feedback.",
  stateIconOnlyLabel: "Icon only · No title",
  stateIconOnlyText: "Warnings can omit the title too, keeping the icon and body.",
  stateHideIconLabel: "Hide icon",
  stateHideIconTitle: "Saved",
  stateHideIconText: "Without an icon, only text and the soft background remain.",
  stateActionLabel: "With action",
  stateActionTitle: "Sync failed",
  stateActionText: "Network unavailable. Try again later.",
  retry: "Retry",
  propsTitle: "Props",
  propsCaption: "Alert props",
  propsToneDesc: "Semantic tone that sets the soft background, border, icon and text colors.",
  propsTitleDesc: "Bold title that lets you see the takeaway at a glance.",
  propsIconDefault: "Chosen by tone",
  propsIconDesc: "Overrides the default icon; pass null to hide it.",
  propsActionDesc: "Action area on the right, such as a Retry or View logs button.",
  propsOnDismissDesc: "Shows a dismiss button when provided; called on click.",
  propsDismissLabelDesc: "aria-label for the dismiss button; describe the specific alert.",
  propsRoleDefault: 'warning/danger → "alert", others → "status"',
  propsRoleDesc: "Optionally override the live region role.",
  propsRestDesc: "Remaining div attributes are forwarded.",
  a11yTitle: "Accessibility and keyboard",
  a11yItems: [
    "Warning and danger default to role=\"alert\" (assertive); info and success default to role=\"status\" (polite). Both can be overridden.",
    "The icon container is aria-hidden while the body keeps full semantics; the dismiss button's accessible name comes from dismissLabel.",
    "Body text uses fg.primary and titles use the matching status color, all at ≥ 4.5:1 contrast on the soft background (covered by the gate).",
    "The action area can hold a link or button with at least 8px spacing; the dismiss button has a 24px hit area.",
    "If an alert appears asynchronously, the live region announces it when inserted into the DOM; static alerts do not interrupt screen readers.",
  ],
  a11yKeys: [
    { keys: ["Tab"], action: "Move between the action button and dismiss button" },
    { keys: ["Enter", "Space"], action: "Trigger the action or dismiss the alert" },
  ],
  dos: [
    "Put the conclusion in the title (\"Build failed\") and the cause and next step in the body.",
    "Offer an action for recoverable issues (Retry / View logs); dismissing only hides the alert and does not resolve it.",
    "Show only one alert of each kind at a time to avoid stacked banners.",
  ],
  donts: [
    "Don't put forms that need user input in an Alert; use a Dialog or an inline form.",
    "Don't use the danger tone for ordinary notices; it dilutes genuinely dangerous signals.",
    "Don't auto-dismiss critical errors; let the user dismiss them or clear them after resolving the issue.",
  ],
};

const zh: typeof en = {
  metaTitle: "Alert",
  metaDescription: "页内反馈条，用四种语义色调传达结果、风险与需要用户注意的状态。",
  eyebrow: "COMPONENTS · FEEDBACK",
  title: "Alert",
  lead: "页内反馈条，用四种语义色调传达结果、风险与需要用户注意的状态。",
  demoTitle: "实时示例",
  demoDescription: "四种色调各带一个关闭按钮；关闭后可通过「恢复全部」重置。",
  demoLabel: "Alert 示例",
  code: `<Alert
  tone="warning"
  title="令牌版本即将过期"
  onDismiss={() => dismiss("tokens")}
>
  当前令牌与已构建产物不一致，请重新运行 pnpm build:tokens。
</Alert>`,
  allDismissed: "全部提示已关闭",
  restoreAll: "恢复全部",
  info: {
    title: "令牌构建完成",
    dismissLabel: "关闭令牌构建提示",
    body: "197 个令牌叶子已生成 CSS、TS、RN 主题与清单。",
    action: "查看日志",
  },
  success: {
    title: "对比度门禁通过",
    dismissLabel: "关闭对比度提示",
    body: "128 组配对全部满足 WCAG 2.2 AA 阈值。",
  },
  warning: {
    title: "产物已过期",
    dismissLabel: "关闭过期提示",
    body: "令牌源已修改 3 分钟，请重新运行 pnpm build:tokens。",
  },
  danger: {
    title: "构建失败",
    dismissLabel: "关闭失败提示",
    body: "发现未解析的令牌别名 color.brand.primary。",
  },
  statesTitle: "状态",
  stateBodyOnlyLabel: "无标题 · 仅正文",
  stateBodyOnlyText: "这是只有正文的提示条，适合一句话反馈。",
  stateIconOnlyLabel: "仅图标 · 无标题",
  stateIconOnlyText: "警告也能省略标题，保留图标与正文。",
  stateHideIconLabel: "隐藏图标",
  stateHideIconTitle: "已保存",
  stateHideIconText: "不显示图标时仅保留文本与浅底。",
  stateActionLabel: "带动作",
  stateActionTitle: "同步失败",
  stateActionText: "网络不可用，稍后再试。",
  retry: "重试",
  propsTitle: "Props",
  propsCaption: "Alert props",
  propsToneDesc: "语义色调，决定浅底、边框、图标与文字颜色。",
  propsTitleDesc: "加粗标题，帮助你一眼看清结论。",
  propsIconDefault: "按 tone 选择",
  propsIconDesc: "覆盖默认图标；传 null 可隐藏图标。",
  propsActionDesc: "右侧动作区，例如「重试」或「查看日志」按钮。",
  propsOnDismissDesc: "提供后显示关闭按钮；点击时调用。",
  propsDismissLabelDesc: "关闭按钮的 aria-label，建议描述具体提示。",
  propsRoleDefault: 'warning/danger → "alert"，其余 → "status"',
  propsRoleDesc: "可按需覆盖 live region 角色。",
  propsRestDesc: "其余 div 属性透传。",
  a11yTitle: "无障碍与键盘",
  a11yItems: [
    "警告与危险默认 role=\"alert\"（ assertive ），信息与成功默认 role=\"status\"（ polite ），可按需覆盖。",
    "图标容器带 aria-hidden，正文保留完整语义；关闭按钮的可访问名称来自 dismissLabel。",
    "正文使用 fg.primary，标题使用对应状态色，在 soft 浅底上对比度均 ≥ 4.5:1（已纳入门禁）。",
    "action 区可放链接或按钮，保持至少 8px 间距；关闭按钮 24px 命中区域。",
    "若提示是异步出现的，live region 会在插入 DOM 时自动播报；静态提示不会打断读屏。",
  ],
  a11yKeys: [
    { keys: ["Tab"], action: "在动作区按钮与关闭按钮之间移动" },
    { keys: ["Enter", "Space"], action: "触发动作或关闭提示" },
  ],
  dos: [
    "标题写结论（「构建失败」），正文写原因与下一步。",
    "可恢复的问题提供动作（重试 / 查看日志），关闭按钮只隐藏不解决。",
    "同一时刻同一类提示只出现一条，避免多条横幅叠在一起。",
  ],
  donts: [
    "不要用 Alert 承载需要用户输入的表单；用 Dialog 或页内表单。",
    "不要用 danger 色调表达普通提示，这会稀释真正危险的信号。",
    "不要自动消失关键错误；让用户自己关闭或解决问题后再消失。",
  ],
};

export const alertCopy = { en, "zh-CN": zh };
