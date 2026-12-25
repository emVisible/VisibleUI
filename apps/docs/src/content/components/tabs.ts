const en = {
  metaTitle: "Tabs",
  metaDescription: "Underlined tabs for switching between peer content in the same region.",
  eyebrow: "COMPONENTS · NAVIGATION",
  title: "Tabs",
  lead: "Underlined tabs for switching between peer content in the same region.",
  code: `<Tabs defaultValue="overview">
  <TabsList aria-label="Token scope">
    <TabsTrigger value="overview">Overview</TabsTrigger>
    <TabsTrigger value="tokens">Tokens</TabsTrigger>
    <TabsTrigger value="a11y">Accessibility</TabsTrigger>
  </TabsList>
  <TabsContent value="overview">…</TabsContent>
  <TabsContent value="tokens">…</TabsContent>
  <TabsContent value="a11y">…</TabsContent>
</Tabs>`,
  demoTitle: "Playground",
  demoDescription:
    "Click a tab, or focus it and use ← → to switch. The active state is a 2px muted purple underline; try the fourth, disabled tab.",
  demoLabel: "Tabs demo",
  tabsLabel: "Token scope",
  tabOverview: "Overview",
  tabTokens: "Tokens",
  tabA11y: "Accessibility",
  tabExperimental: "Experimental",
  overviewBefore:
    "VisibleUI has a single theme, Visible; Light and Dark are two values of the same semantic tokens. Switch ",
  overviewCode: "data-mode",
  overviewAfter: " to reskin everything.",
  a11yBefore: "The tab list uses ",
  a11yCodeRole: 'role="tablist"',
  a11yMiddle: ", and tabs and panels are linked through ",
  a11yCodeControls: "aria-controls",
  a11ySlash: " / ",
  a11yCodeLabelledby: "aria-labelledby",
  a11yAfter: "; only the current panel is mounted when switching.",
  experimentalCopy: "This panel cannot be activated by click or keyboard.",
  statesTitle: "States",
  stateDefaultLabel: "Default · active / inactive / disabled",
  stateDefaultListLabel: "State demo",
  stateActiveTab: "Active",
  stateInactiveTab: "Inactive",
  stateDisabledTab: "Disabled",
  stateActiveContent: "Current panel content",
  stateInactiveContent: "Another panel",
  stateDisabledContent: "Unreachable",
  stateManualLabel: "Manual activation (activateOnFocus=false)",
  stateManualListLabel: "Manual activation demo",
  stateManualContentA: "Switch only with Enter / Space",
  stateManualContentB: "Panel B",
  propsTitle: "Props",
  propsCaption: "Tabs props",
  propsValueDesc: "Default or controlled active tab value.",
  propsOnValueDesc: "Called when the active tab changes (Base UI signature).",
  propsOrientationDesc: "Orientation; affects arrow keys and aria-orientation.",
  propsActivateOnFocusDesc:
    "Whether arrow-key focus movement activates the tab immediately (enabled by default in this library).",
  propsLoopFocusDesc: "Whether focus wraps at the first and last tabs.",
  propsTriggerValueDesc: "Required. Value for the tab, matched with the panel value.",
  propsTriggerDisabledDesc:
    "Disabled tab: aria-disabled, focusable but not activatable.",
  propsContentValueDesc: "Required. Panel matched to the tab value.",
  propsKeepMountedDesc:
    "Whether inactive panels stay in the DOM (to preserve internal state).",
  a11yTitle: "Accessibility & keyboard",
  a11yItems: [
    'The tab list root has role="tablist" and panels have role="tabpanel", both with aria-orientation.',
    "Tabs use aria-selected and aria-controls; panels use aria-labelledby and tabIndex=0 so Tab enters the content.",
    "Roving tabindex: only the current tab has tabIndex=0, and the rest are -1.",
    "Arrow keys move focus between tabs and activate automatically; Home / End jump to the ends; loopFocus wraps by default.",
    "Disabled tabs stay in the DOM to be discoverable but cannot be selected; inactive panels are unmounted or hidden and removed from the accessibility tree.",
  ],
  a11yKeys: [
    { keys: ["←", "→"], action: "Switch to the adjacent tab (auto-activates)" },
    { keys: ["Home", "End"], action: "Jump to the first / last tab" },
    { keys: ["Tab"], action: "Move from the tab list into the current panel content" },
    { keys: ["Enter", "Space"], action: "Activate the focused tab when activateOnFocus=false" },
  ],
  dos: [
    "Use for switching between peer, mutually exclusive content: Overview / Tokens / Accessibility.",
    "Keep tab labels to short 2–6 character words, ordered by content grouping.",
    "When a panel has a lot of content, ensure the first focusable element follows the tabs.",
  ],
  donts: [
    "Don't use Tabs for page-level navigation — use links (hash routing or a router).",
    "Don't place more than 7 tabs at once; split larger groups into a sidebar or Select.",
    "Don't hide the current active state; background and text contrast changes must be clearly visible.",
  ],
};

const zh: typeof en = {
  metaTitle: "Tabs",
  metaDescription: "在同一区域切换同级内容的下划线标签页。",
  eyebrow: "COMPONENTS · NAVIGATION",
  title: "Tabs",
  lead: "在同一区域切换同级内容的下划线标签页。",
  code: `<Tabs defaultValue="overview">
  <TabsList aria-label="令牌范围">
    <TabsTrigger value="overview">概览</TabsTrigger>
    <TabsTrigger value="tokens">令牌</TabsTrigger>
    <TabsTrigger value="a11y">无障碍</TabsTrigger>
  </TabsList>
  <TabsContent value="overview">…</TabsContent>
  <TabsContent value="tokens">…</TabsContent>
  <TabsContent value="a11y">…</TabsContent>
</Tabs>`,
  demoTitle: "实时示例",
  demoDescription:
    "点击标签，或聚焦标签后用 ← → 切换。激活态是 2px 灰紫下划线；试试第四个被禁用的标签。",
  demoLabel: "Tabs 示例",
  tabsLabel: "令牌范围",
  tabOverview: "概览",
  tabTokens: "令牌",
  tabA11y: "无障碍",
  tabExperimental: "实验性",
  overviewBefore:
    "VisibleUI 只有一个主题 Visible，Light 与 Dark 是同一组语义令牌的两种取值；切换",
  overviewCode: "data-mode",
  overviewAfter: " 即可整体换肤。",
  a11yBefore: "标签列表使用 ",
  a11yCodeRole: 'role="tablist"',
  a11yMiddle: "，标签与面板通过",
  a11yCodeControls: "aria-controls",
  a11ySlash: " / ",
  a11yCodeLabelledby: "aria-labelledby",
  a11yAfter: " 关联；切换时只挂载当前面板。",
  experimentalCopy: "这个面板不会通过点击或键盘被激活。",
  statesTitle: "状态",
  stateDefaultLabel: "默认 · 激活 / 未激活 / 禁用",
  stateDefaultListLabel: "状态示例",
  stateActiveTab: "激活",
  stateInactiveTab: "未激活",
  stateDisabledTab: "禁用",
  stateActiveContent: "当前面板内容",
  stateInactiveContent: "另一个面板",
  stateDisabledContent: "不可达",
  stateManualLabel: "自定义激活（activateOnFocus=false）",
  stateManualListLabel: "手动激活示例",
  stateManualContentA: "按 Enter / Space 才切换",
  stateManualContentB: "面板 B",
  propsTitle: "Props",
  propsCaption: "Tabs props",
  propsValueDesc: "默认或受控的激活标签值。",
  propsOnValueDesc: "激活标签变化时回调（Base UI 签名）。",
  propsOrientationDesc: "方向；影响方向键与 aria-orientation。",
  propsActivateOnFocusDesc:
    "方向键移动焦点时是否立即激活标签（本库默认开启）。",
  propsLoopFocusDesc: "到达首尾时是否循环。",
  propsTriggerValueDesc: "必填。标签对应的值，与面板 value 匹配。",
  propsTriggerDisabledDesc: "禁用标签：aria-disabled，可获得焦点但不激活。",
  propsContentValueDesc: "必填。与标签值匹配的面板。",
  propsKeepMountedDesc: "非激活时是否保留面板 DOM（用于保留内部状态）。",
  a11yTitle: "无障碍与键盘",
  a11yItems: [
    '根元素为 role="tablist" 的标签列表与 role="tabpanel" 的面板，均带 aria-orientation。',
    "标签使用 aria-selected、aria-controls；面板使用 aria-labelledby、tabIndex=0 便于 Tab 进入内容。",
    "roving tabindex：只有当前标签 tabIndex=0，其余为 -1。",
    "方向键在标签间移动焦点并自动激活；Home / End 跳到首尾；loopFocus 默认循环。",
    "禁用标签保留在 DOM 中可被发现，但不能被选中；非激活面板卸载或 hidden 并从可访问树隐藏。",
  ],
  a11yKeys: [
    { keys: ["←", "→"], action: "切换到相邻标签（自动激活）" },
    { keys: ["Home", "End"], action: "跳到第一个 / 最后一个标签" },
    { keys: ["Tab"], action: "从标签列表进入当前面板内容" },
    { keys: ["Enter", "Space"], action: "在 activateOnFocus=false 时激活聚焦的标签" },
  ],
  dos: [
    "用于同级、互斥内容的切换：概览 / 令牌 / 无障碍。",
    "标签名称保持 2–6 个字的短词，按内容分组顺序排列。",
    "面板内容较多时，确保面板内首个可聚焦元素紧跟在标签之后。",
  ],
  donts: [
    "不要把 Tabs 当作页面级导航使用——导航用链接（hash 路由或路由库）。",
    "不要同时放超过 7 个标签；更多分组请拆成侧栏或 Select。",
    "不要隐藏当前激活状态；背景与文字的对比变化必须清晰可见。",
  ],
};

export const tabsCopy = { en, "zh-CN": zh };
