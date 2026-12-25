const en = {
  metaTitle: "NavList",
  metaDescription: "Grouped navigation list for sidebars and tables of contents.",
  eyebrow: "COMPONENTS · NAVIGATION",
  title: "NavList",
  lead: "Grouped navigation list for sidebars and tables of contents, with numbered group headings, two-column indexes, and current-item marking.",
  code: `<NavList aria-label="Docs navigation">
  <NavListGroup index="01" label="Start">
    <NavListLink href="/" current>Overview</NavListLink>
  </NavListGroup>
  <NavListGroup index="02" label="Components · Actions" columns={2}>
    <NavListLink href="/components/button">Button</NavListLink>
    <NavListLink href="/components/icon-button">IconButton</NavListLink>
  </NavListGroup>
</NavList>`,
  demoTitle: "Playground",
  demoDescription:
    "Switch the column count within groups: one column for long labels and reading-oriented lists, two columns for component indexes, arranged in row-major order inside narrow sidebars.",
  demoNavLabel: "Demo navigation",
  demoGroupStart: "Start",
  demoOverview: "Overview",
  demoGroupActions: "Components · Actions",
  demoGroupForms: "Components · Forms",
  demoGroupData: "Components · Data display",
  demoGroupPanels: "Panels",
  tokensLabel: "Tokens",
  componentsLabel: "Components",
  statesTitle: "States",
  stateCurrentLabel: "Current item · aria-current=page",
  stateCurrentNavLabel: "Current item demo",
  stateCurrentStartGroup: "Start",
  stateCurrentLink: "Overview",
  stateInstallLink: "Installation",
  stateTwoColumnLabel: "Two-column index · narrow sidebar",
  stateTwoColumnNavLabel: "Two-column index demo",
  stateTwoColumnGroup: "Components · Data display",
  stateMetaLabel: "Right-side meta",
  stateMetaNavLabel: "Meta demo",
  stateMetaGroup: "Panels",
  stateLongLabel: "Long label · single-line ellipsis",
  stateLongNavLabel: "Long label demo",
  stateLongGroup: "Patterns",
  stateLongLink: "Table toolbar and filters",
  propsTitle: "Props",
  propsNavCaption: "NavList props",
  propsNavAriaDesc:
    "Navigation landmarks must have an accessible name; forwarded to the root <nav>.",
  propsNavRestDesc:
    "Style class and remaining attributes are forwarded to the root nav; ref points to the nav.",
  propsGroupCaption: "NavListGroup props",
  propsGroupLabelDesc:
    "Group heading; rendered as a monospace uppercase micro-label with a 1px guide line extending to the container edge, and used as the list's aria-labelledby.",
  propsGroupIndexDesc:
    'Optional number (such as "02") shown in monospace before the group heading to establish directory order.',
  propsGroupColumnsDesc:
    "Number of item columns in the group; two columns use a fixed-width grid, and DOM order is row-major reading order.",
  propsLinkCaption: "NavListLink props",
  propsLinkCurrentDesc:
    'Current page; sets aria-current="page" and shows a surface background with a 2px inset accent bar.',
  propsLinkMetaDesc:
    "Right-aligned metadata slot (count, shortcut, or short badge) in small monospace type; excluded from the link name.",
  propsLinkRestDesc:
    "Native anchor attributes are forwarded to <a>; the outer <li> is rendered by the component and ref points to <a>.",
  a11yTitle: "Accessibility",
  a11yItems: [
    'The root element is a named <nav> landmark, such as aria-label="Site directory"; each group list is a <ul> associated with its group heading via aria-labelledby.',
    'The current page automatically gets aria-current="page", so screen readers announce the position; never hand-roll only a visual highlight.',
    "All interaction uses native links: Tab order matches DOM order, and the 2px inset accent bar marks the active item without relying on color alone.",
    "The two-column grid flows in row-major order so DOM order matches visual order; long labels are visually truncated while the full text remains the accessible name.",
    "The focus ring is a 2px inset focus.ring outline; group headings and the right guide line are purely decorative and excluded from the accessible name.",
  ],
  a11yKeys: [
    {
      keys: ["Tab"],
      action: "Move focus in order across PageHeader, search, and navigation links.",
    },
    { keys: ["Enter"], action: "Open the currently focused link." },
  ],
  dos: [
    "Use NavList for site or app directories, settings sections, and documentation sidebars; keep each group to 2–10 items with short, clear group headings.",
    "Group directories with many components by domain and enable columns={2}, and check truncation in a narrow 240px sidebar.",
    "Mark the current item with the current prop so styling and aria-current stay in sync.",
  ],
  donts: [
    "Don't put commands or actions in NavList — use Menu or Button; this is for navigation only.",
    "Don't pile extra decorative icons into group headings; numbers, monospace headings, and guide lines are enough for orientation.",
    "Don't stack more than two levels of NavList directories on the same page; nested navigation adds keyboard and screen reader burden.",
  ],
};

const zh: typeof en = {
  metaTitle: "NavList",
  metaDescription: "面向侧栏与目录的分组导航列表。",
  eyebrow: "COMPONENTS · NAVIGATION",
  title: "NavList",
  lead: "面向侧栏与目录的分组导航列表，支持编号组标题、双列索引与当前项标记。",
  code: `<NavList aria-label="文档导航">
  <NavListGroup index="01" label="开始">
    <NavListLink href="/zh" current>简介</NavListLink>
  </NavListGroup>
  <NavListGroup index="02" label="组件 · 操作" columns={2}>
    <NavListLink href="/zh/components/button">Button</NavListLink>
    <NavListLink href="/zh/components/icon-button">IconButton</NavListLink>
  </NavListGroup>
</NavList>`,
  demoTitle: "实时示例",
  demoDescription:
    "切换组内列数：单列用于长标签与阅读型目录，双列用于组件索引，在较窄的侧栏里按行主序排列。",
  demoNavLabel: "示例导航",
  demoGroupStart: "开始",
  demoOverview: "简介",
  demoGroupActions: "组件 · 操作",
  demoGroupForms: "组件 · 表单",
  demoGroupData: "组件 · 数据展示",
  demoGroupPanels: "面板",
  tokensLabel: "令牌",
  componentsLabel: "组件",
  statesTitle: "状态",
  stateCurrentLabel: "当前项 · aria-current=page",
  stateCurrentNavLabel: "当前项示例",
  stateCurrentStartGroup: "开始",
  stateCurrentLink: "简介",
  stateInstallLink: "安装",
  stateTwoColumnLabel: "双列索引 · 窄侧栏",
  stateTwoColumnNavLabel: "双列索引示例",
  stateTwoColumnGroup: "组件 · 数据展示",
  stateMetaLabel: "右侧 meta 元数据",
  stateMetaNavLabel: "meta 示例",
  stateMetaGroup: "面板",
  stateLongLabel: "长标签 · 单行省略",
  stateLongNavLabel: "长标签示例",
  stateLongGroup: "Patterns 模式",
  stateLongLink: "表格工具栏与筛选",
  propsTitle: "Props",
  propsNavCaption: "NavList props",
  propsNavAriaDesc: "导航地标必须提供可访问名称；透传到根 <nav>。",
  propsNavRestDesc: "根 nav 的样式类与其余属性透传，ref 指向 nav。",
  propsGroupCaption: "NavListGroup props",
  propsGroupLabelDesc:
    "分组标题；渲染为等宽大写微标签，右侧以 1px 引导线延伸到容器边缘，并作为列表的 aria-labelledby。",
  propsGroupIndexDesc:
    '可选编号（如 "02"），等宽数字排在组标题前，用于建立目录顺序。',
  propsGroupColumnsDesc:
    "组内条目列数；双列采用等宽网格，DOM 顺序即行主序阅读顺序。",
  propsLinkCaption: "NavListLink props",
  propsLinkCurrentDesc:
    '当前页；设置 aria-current="page" 并显示表面底色与 2px 内缩强调条。',
  propsLinkMetaDesc:
    "右侧对齐的元数据位（计数、快捷键或短标记），等宽小字，不参与链接名称。",
  propsLinkRestDesc:
    "原生锚点属性透传到 <a>；外层 <li> 由组件渲染，ref 指向 <a>。",
  a11yTitle: "无障碍",
  a11yItems: [
    '根元素是带名称的 <nav> 地标，例如 aria-label="站点目录"；每组列表是 <ul>，通过 aria-labelledby 关联组标题。',
    '当前页自动设置 aria-current="page"，读屏可播报当前位置；不要只手写视觉高亮。',
    "全部交互是原生链接：Tab 顺序与 DOM 顺序一致，2px 内缩强调条让激活项不依赖颜色单独传达。",
    "双列网格按行主序排列，DOM 顺序与视觉顺序一致；标签超长时视觉省略，但文本仍保持完整的可访问名称。",
    "焦点环为 2px focus.ring 内缩描边；组标题与右侧引导线为纯装饰，不进入可访问名称。",
  ],
  a11yKeys: [
    { keys: ["Tab"], action: "在 PageHeader / 搜索框 / 各导航链接间顺序移动焦点。" },
    { keys: ["Enter"], action: "打开当前聚焦的链接页面。" },
  ],
  dos: [
    "用 NavList 承载网站或应用的目录、设置分区与文档侧栏；每组 2–10 项，组标题短而明确。",
    "组件多的目录按领域分组并启用 columns={2}，同时在较窄的 240px 侧栏里检查截断。",
    "当前项用 current 属性表达，让样式与 aria-current 同步。",
  ],
  donts: [
    "不要把命令或动作放进 NavList——用 Menu 或 Button；这里只做导航。",
    "不要在组标题里堆额外装饰图标；编号、等宽标题与引导线已经足够定位。",
    "不要在同一页叠放两级以上 NavList 目录，嵌套导航会加重键盘与读屏负担。",
  ],
};

export const navListCopy = { en, "zh-CN": zh };
