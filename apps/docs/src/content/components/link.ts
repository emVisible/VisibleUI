const en = {
  metaTitle: "Link",
  metaDescription: "Inline text link that adds a decorative icon and screen reader hint to external links automatically.",
  eyebrow: "COMPONENTS · TYPOGRAPHY",
  title: "Link",
  lead: "Inline text link that adds a decorative icon and screen reader hint to external links automatically.",
  code: `<Link href="/components/button">Button component docs</Link>

<Link
  href="https://github.com/emVisible/VisibleUI"
  external
  externalHint="(opens in a new tab)"
>
  GitHub repository
</Link>`,
  demoTitle: "Playground",
  demoDescription: "Switch tone and external mode to see the underline, icon, and accessible name change.",
  externalModeLabel: "External mode",
  externalHint: "(opens in a new tab)",
  demoBefore: "Read the ",
  demoButtonLink: "Button component docs",
  demoMiddle: " to learn about button hierarchy, or visit the ",
  demoGithubLink: "GitHub repository",
  demoAfter: " to view the source.",
  statusExternal: "external (opens in a new tab)",
  statusInternal: "internal link",
  statesTitle: "States",
  stateDefaultLabel: "default",
  stateDefaultLink: "View overview",
  stateSubtleLabel: "subtle",
  stateSubtleLink: "Secondary link",
  stateExternalLabel: "external",
  stateExternalLink: "GitHub repository",
  stateInlineLabel: "Inline in body",
  stateInlineBefore: "Before running, read the ",
  stateInlineLink: "token reference",
  stateInlineBetween: " and ",
  stateInlineEnd: ".",
  stateLongLabel: "Long label wrapping",
  stateLongLink: "How one DTCG token source powers both Web and React Native",
  stateSubtleInlineLabel: "Subtle hint (subtle + body text)",
  stateSubtleInlineBefore: "See the ",
  stateSubtleInlineLink: "Alert",
  stateSubtleInlineAfter: " close and recovery demo.",
  propsTitle: "Props",
  propsCaption: "Link props",
  propsExternalDesc:
    'Adds an external-link icon, default target="_blank" / rel="noopener noreferrer", and a screen reader hint.',
  propsExternalHintDesc:
    "Screen reader hint for external links; merged into aria-label when children are plain text.",
  propsToneDesc:
    "default uses accent.fg; subtle uses fg.secondary for secondary inline links.",
  propsHrefDesc: "Native anchor destination URL.",
  propsTargetDesc:
    "Passed through as-is for internal links; secure defaults apply when external is set.",
  propsAriaLabelDesc:
    "Overrides the accessible name; when omitted, composed from the text and external hint.",
  propsRestDesc: "Remaining native a attributes are forwarded.",
  a11yTitle: "Accessibility & keyboard",
  a11yItems: [
    "Renders a native <a>; use it only for navigation. Actions such as opening dialogs, submitting, or deleting belong in Button.",
    "The underline is always present (1px line, 3px offset) and darkens on hover, so link semantics never rely on color alone.",
    'With external, adds a decorative icon (aria-hidden) and a screen reader hint; plain-text children get an aria-label of "text (opens in a new tab)" automatically.',
    "The accessible name matches the visible text (WCAG 2.5.3); keep the same meaning when using a custom externalHint.",
    "Focus ring is 2px with a 2px offset; accent.fg meets ≥ 4.5:1 contrast on canvas, surface, and raised layers (covered by the contrast gate).",
  ],
  a11yKeys: [
    { keys: ["Tab"], action: "Focus the link" },
    { keys: ["Enter"], action: "Open the link" },
  ],
  dos: [
    'Write link text that names the destination, such as "View token reference" or "GitHub repository".',
    "Use external on outbound links to get new-tab behavior, an icon, and a screen reader hint automatically.",
    "Keep the default underline on inline links so they stand out clearly from surrounding text.",
  ],
  donts: [
    "Don't use Link to trigger actions (opening dialogs, submitting forms) — use Button.",
    "Don't remove the underline or rely on the muted purple color alone to distinguish links.",
    'Don\'t use context-free text like "Click here" or "Learn more".',
  ],
};

const zh: typeof en = {
  metaTitle: "Link",
  metaDescription: "行内文本链接，可自动为外链补充图标与读屏提示。",
  eyebrow: "COMPONENTS · TYPOGRAPHY",
  title: "Link",
  lead: "行内文本链接，可自动为外链补充图标与读屏提示。",
  code: `<Link href="/zh/components/button">Button 组件文档</Link>

<Link
  href="https://github.com/emVisible/VisibleUI"
  external
  externalHint="（在新标签页打开）"
>
  GitHub 仓库
</Link>`,
  demoTitle: "实时示例",
  demoDescription: "切换色调与外链模式，观察下划线、图标与可访问名称的变化。",
  externalModeLabel: "外链模式",
  externalHint: "（在新标签页打开）",
  demoBefore: "阅读 ",
  demoButtonLink: "Button 组件文档",
  demoMiddle: " 了解操作按钮的层级；也可以前往 ",
  demoGithubLink: "GitHub 仓库",
  demoAfter: " 查看源码。",
  statusExternal: "外链（新标签页打开）",
  statusInternal: "站内链接",
  statesTitle: "状态",
  stateDefaultLabel: "default",
  stateDefaultLink: "查看简介",
  stateSubtleLabel: "subtle",
  stateSubtleLink: "次要链接",
  stateExternalLabel: "external",
  stateExternalLink: "GitHub 仓库",
  stateInlineLabel: "正文内嵌",
  stateInlineBefore: "运行前先阅读 ",
  stateInlineLink: "令牌参考",
  stateInlineBetween: " 与 ",
  stateInlineEnd: "。",
  stateLongLabel: "较长文案换行",
  stateLongLink: "如何用单一 DTCG 令牌源同时驱动 Web 与 React Native",
  stateSubtleInlineLabel: "微弱提示（subtle + 正文）",
  stateSubtleInlineBefore: "查看 ",
  stateSubtleInlineLink: "Alert",
  stateSubtleInlineAfter: " 的关闭与恢复示例。",
  propsTitle: "Props",
  propsCaption: "Link props",
  propsExternalDesc:
    '附加外链图标、默认 target="_blank" / rel="noopener noreferrer" 与读屏提示。',
  propsExternalHintDesc:
    "外链的读屏提示；纯文本子节点时会并入 aria-label。",
  propsToneDesc:
    "default 使用 accent.fg；subtle 使用 fg.secondary，适合次要内嵌链接。",
  propsHrefDesc: "原生锚点目标地址。",
  propsTargetDesc: "非外链时原样透传；external 时提供安全默认值。",
  propsAriaLabelDesc: "覆盖可访问名称；不传时由文案与外链提示合成。",
  propsRestDesc: "其余原生 a 属性透传。",
  a11yTitle: "无障碍与键盘",
  a11yItems: [
    "渲染原生 <a>；只用于导航，打开弹窗、提交或删除等动作应使用 Button。",
    "下划线始终存在（1px 线条、3px 偏移）并随悬停加深，不依赖颜色单独传达链接语义。",
    "external 时附加装饰图标（aria-hidden）与读屏提示；纯文本子节点会自动生成「文案 (opens in a new tab)」的 aria-label。",
    "可访问名称与可见文案一致（WCAG 2.5.3）；使用自定义 externalHint 时保持同样含义。",
    "焦点环 2px + 2px 偏移；accent.fg 在画布、表面与浮起层上对比度 ≥ 4.5:1（已纳入对比度门禁）。",
  ],
  a11yKeys: [
    { keys: ["Tab"], action: "聚焦链接" },
    { keys: ["Enter"], action: "打开链接" },
  ],
  dos: [
    "链接文案写清目的地，例如「查看令牌参考」或「GitHub 仓库」。",
    "外链使用 external，自动获得新标签页行为、图标与读屏提示。",
    "正文内链接保持默认下划线与周围文本形成清晰区分。",
  ],
  donts: [
    "不要用 Link 触发动作（打开对话框、提交表单）——使用 Button。",
    "不要移除下划线、只靠灰紫颜色区分链接。",
    "不要写「点击这里」「了解更多」这类脱离上下文的文案。",
  ],
};

export const linkCopy = { en, "zh-CN": zh };
