const en = {
  metaTitle: "Card",
  metaDescription: "Combines title, description, body and actions into a scannable content card.",
  eyebrow: "COMPONENTS · LAYOUT",
  title: "Card",
  lead: "Combines title, description, body and actions into a scannable content card.",
  demoTitle: "Playground",
  demoDescription:
    "Switch padding levels; card titles use 17px serif and the action area is right-aligned.",
  paddingLabel: "padding",
  paddingOptions: {
    none: "none",
    sm: "sm · 12px",
    md: "md · 20px",
    lg: "lg · 32px",
  },
  code: `<Card>
  <CardHeader>
    <CardTitle as="h2">Token pipeline</CardTitle>
    <CardDescription>One JSON file, four outputs.</CardDescription>
  </CardHeader>
  <CardContent>
    Edit visible.tokens.json and run pnpm build:tokens.
  </CardContent>
  <CardFooter>
    <Button variant="ghost">View diff</Button>
    <Button variant="secondary" iconEnd={<ArrowRight size={14} />}>
      Open docs
    </Button>
  </CardFooter>
</Card>`,
  demoTitleText: "Token pipeline",
  demoDescriptionText: "One JSON file, four outputs.",
  demoContentBefore: "Edit ",
  demoContentMiddle: " and run ",
  demoContentAfter:
    "; CSS variables, TS, the RN theme and the manifest update together.",
  demoViewDiff: "View diff",
  demoOpenDocs: "Open docs",
  statesTitle: "States and specs",
  stateDefaultLabel: "md · Default padding",
  stateDefaultTitle: "Default density",
  stateDefaultDescription: "20px padding, suited to most dashboard cards.",
  stateDefaultBody: "Body 14px / 1.55.",
  stateCompactLabel: "sm · Compact",
  stateCompactTitle: "Compact card",
  stateCompactDescription: "12px padding, suited to sidebars and lists.",
  stateContentOnlyLabel: "Content only",
  stateContentOnlyText:
    "Without a header or footer, Card is just a surface with a hairline border.",
  stateFieldsLabel: "Embedded fields and actions",
  stateFieldsText:
    "Cards can directly wrap form controls, with spacing managed by padding.",
  save: "Save",
  propsTitle: "Props",
  propsCaption: "Card props",
  propsPaddingDesc: "Padding: 0 / 12 / 20 / 32px.",
  propsTitleAsDesc:
    "Heading element or component; choose the right level for the page outline.",
  propsContainersDesc:
    "Structural spacing containers; Header stacks title and description vertically, Footer right-aligns actions.",
  propsDescriptionDesc: "Supporting text under the title using fg.secondary.",
  propsRestDesc: "Remaining attributes are forwarded to the Card root div.",
  a11yTitle: "Accessibility",
  a11yItems: [
    "Titles render a real heading element through CardTitle's as prop (default h3); docs pages should choose a level matching their outline.",
    "The card itself is not a click target and sets no tabIndex or role; keep interaction on inner buttons or links to avoid nested interaction.",
    "Titles use a serif stack at weight 500 with tightened tracking to set clear hierarchy while maintaining ≥ 4.5:1 text contrast.",
    "The border.subtle border and bg.surface surface create a quiet yet legible boundary on the canvas.",
    "Code inside cards uses a monospace font on bg.subtle and never relies on color alone to convey meaning.",
  ],
  dos: [
    "Use CardTitle to summarize the card topic and CardDescription to answer \"what is this / why it matters\".",
    "Limit the action area to two actions: secondary on the left, primary on the right.",
    "Keep padding consistent across cards on the same page.",
  ],
  donts: [
    "Don't make the whole card clickable and place buttons inside — that creates nested interaction and focus confusion.",
    "Don't nest cards too deeply; prefer separators or spacing when grouping content.",
    "Don't use a card to hold an entire page; express page structure with layouts and Section.",
  ],
};

const zh: typeof en = {
  metaTitle: "Card",
  metaDescription: "把标题、说明、正文与操作区组合成一张可扫读的内容卡片。",
  eyebrow: "COMPONENTS · LAYOUT",
  title: "Card",
  lead: "把标题、说明、正文与操作区组合成一张可扫读的内容卡片。",
  demoTitle: "实时示例",
  demoDescription: "切换内边距档位；卡片标题为衬线 17px，操作区右对齐。",
  paddingLabel: "padding",
  paddingOptions: {
    none: "none",
    sm: "sm · 12px",
    md: "md · 20px",
    lg: "lg · 32px",
  },
  code: `<Card>
  <CardHeader>
    <CardTitle as="h2">令牌管线</CardTitle>
    <CardDescription>一份 JSON，四种产物。</CardDescription>
  </CardHeader>
  <CardContent>
    修改 visible.tokens.json 后运行 pnpm build:tokens。
  </CardContent>
  <CardFooter>
    <Button variant="ghost">查看差异</Button>
    <Button variant="secondary" iconEnd={<ArrowRight size={14} />}>
      打开文档
    </Button>
  </CardFooter>
</Card>`,
  demoTitleText: "令牌管线",
  demoDescriptionText: "一份 JSON，四种产物。",
  demoContentBefore: "修改 ",
  demoContentMiddle: " 后运行 ",
  demoContentAfter: "，CSS 变量、TS、RN 主题与清单会同步更新。",
  demoViewDiff: "查看差异",
  demoOpenDocs: "打开文档",
  statesTitle: "状态与规格",
  stateDefaultLabel: "md · 默认内边距",
  stateDefaultTitle: "默认密度",
  stateDefaultDescription: "20px 内边距，适合大多数仪表盘卡片。",
  stateDefaultBody: "正文 14px / 1.55。",
  stateCompactLabel: "sm · 紧凑",
  stateCompactTitle: "紧凑卡片",
  stateCompactDescription: "12px 内边距，适合侧栏与列表。",
  stateContentOnlyLabel: "仅内容",
  stateContentOnlyText: "没有标题与页脚时，Card 只是一块带发丝边框的表面。",
  stateFieldsLabel: "内嵌字段与操作",
  stateFieldsText: "卡片可以直接包裹表单控件，间距由内边距统一管理。",
  save: "保存",
  propsTitle: "Props",
  propsCaption: "Card props",
  propsPaddingDesc: "内边距：0 / 12 / 20 / 32px。",
  propsTitleAsDesc: "标题元素或组件，按页面大纲选择合适层级。",
  propsContainersDesc:
    "结构与间距容器；Header 纵向排列标题与说明，Footer 右对齐操作区。",
  propsDescriptionDesc: "标题下的说明文字，使用 fg.secondary。",
  propsRestDesc: "Card 根 div 的其余属性透传。",
  a11yTitle: "无障碍",
  a11yItems: [
    "标题通过 CardTitle 的 as 属性输出真实标题元素，默认 h3；文档页应选择与大纲匹配的层级。",
    "卡片本身不是可点击区域，不设置 tabIndex 与 role；交互只放在内部按钮或链接上，避免嵌套交互。",
    "标题使用衬线栈 + 500 字重与收紧字距，与正文形成明确层级，同时保持文本对比度 ≥ 4.5:1。",
    "边框 border.subtle 与表面 bg.surface 在画布上形成低噪音但可辨的边界。",
    "卡片内代码使用等宽字体与 bg.subtle 底色，不依赖颜色传达信息。",
  ],
  dos: [
    "用 CardTitle 概括卡片主题，说明文字回答「这是什么 / 为什么重要」。",
    "操作区最多放两个动作，次要动作在左、主要动作在右。",
    "同一页面里的卡片保持一致的 padding 档位。",
  ],
  donts: [
    "不要把整张卡片做成可点击区域并在里面再放按钮——会造成嵌套交互与焦点混乱。",
    "不要在卡片里嵌套过深的卡片层级；需要分组时优先用分隔线或间距。",
    "不要用卡片承载整页内容；页面结构用布局与 Section 表达。",
  ],
};

export const cardCopy = { en, "zh-CN": zh };
