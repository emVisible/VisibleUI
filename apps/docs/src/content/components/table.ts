const en = {
  metaTitle: "Table",
  metaDescription: "Semantic data table with hairline grid lines and tabular numeric columns.",
  eyebrow: "COMPONENTS · DATA DISPLAY",
  title: "Table",
  lead: "Semantic data table with hairline grid lines and tabular numeric columns.",
  demoTitle: "Playground",
  demoDescription:
    "Switch the status filter and the table rows and footer status update together; when the table scrolls horizontally, wrapperLabel makes it a focusable region.",
  code: `<Table wrapperLabel="Build artifacts">
  <TableCaption>Sample data, not a real build output.</TableCaption>
  <TableHeader>
    <TableRow>
      <TableHead scope="col">Artifact</TableHead>
      <TableHead scope="col">Type</TableHead>
      <TableHead scope="col" numeric>Size</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell>tokens.css</TableCell>
      <TableCell>CSS</TableCell>
      <TableCell numeric>4.0 kB</TableCell>
    </TableRow>
  </TableBody>
</Table>`,
  statusLabel: "Status",
  statusFilterLabel: "Status filter",
  statusOptions: {
    all: "All",
    done: "Generated",
    pending: "Pending",
  },
  statusDone: "Generated",
  statusPending: "Pending",
  tableLabel: "Build artifacts example table",
  caption: "Sample data, not a real build output.",
  headers: {
    artifact: "Artifact",
    type: "Type",
    status: "Status",
    size: "Size",
  },
  emptyRow: "No matching records",
  showingRows: (count: number, total: number) => `Showing ${count} / ${total} rows`,
  statesTitle: "States",
  stateBasicLabel: "Basic · Header and three rows",
  stateBasicHeaders: {
    token: "Token",
    type: "Type",
    count: "Count",
  },
  stateEmptyLabel: "Empty state · colSpan hint",
  stateEmptyHeaders: {
    artifact: "Artifact",
    status: "Status",
  },
  stateEmptyText: "No records matching \"Archived\"",
  stateCaptionLabel: "With caption and row headers",
  stateCaption: "Row headers use TableHead scope=\"row\" so screen readers read names by row.",
  stateRowTokens: "Zero-radius tokens",
  stateRowStatus: "Status colors",
  propsTitle: "Props",
  propsCaption: "Table props",
  propsWrapperClassNameDesc: "Style class for the horizontal-scroll wrapper.",
  propsWrapperLabelDesc:
    "When provided, the wrapper becomes a focusable region (role=\"region\", aria-label, tabIndex=0) so wide tables can be scrolled horizontally by keyboard.",
  propsTableRestDesc: "Native table attributes are forwarded to <table>.",
  propsSectionsDesc: "Map to thead / tbody / tfoot.",
  propsRowDesc: "Maps to tr.",
  propsHeadNumericDesc:
    "Right-aligns and uses tabular numerals; other th attributes (scope, etc.) are forwarded unchanged.",
  propsCellNumericDesc:
    "Right-aligns tabular numerals; supports native td attributes such as colSpan.",
  propsCaptionDesc:
    "Bottom caption (caption-side: bottom) that also serves as the table's accessible name.",
  a11yTitle: "Accessibility and keyboard",
  a11yItems: [
    "Renders native table / thead / tbody / tfoot / tr / th / td, giving screen readers table, row, columnheader and cell roles with row/column relationships.",
    "TableCaption sits at the bottom to explain the data and also acts as the table's accessible name (taking precedence over aria-label).",
    "Pass scope=\"col\" on column headers and scope=\"row\" on row headers to keep row/column semantics clear even in complex tables.",
    "numeric only changes alignment and tabular numerals without altering text; numbers are still read as-is.",
    "With wrapperLabel, the horizontal scroll container becomes a focusable region so keyboard users can focus it and scroll wide tables with arrow keys; the table has no sorting or pagination, so no extra buttons or tabIndex are added.",
  ],
  a11yKeys: [
    { keys: ["Tab"], action: "Focus the scrollable table region (when wrapperLabel is provided)" },
    { keys: ["←", "→"], action: "Scroll a wide table horizontally within the focusable region" },
  ],
  dos: [
    "Use caption to state the data source or scope, and scope to mark column and row headers.",
    "Use numeric for values, sizes and counts so decimals and digits align vertically.",
    "Pass wrapperLabel on wide tables so keyboard users can scroll horizontally too.",
  ],
  donts: [
    "Don't use Table for page layout or card grids — that's the job of layout containers.",
    "Don't stack full paragraphs or action menus inside cells; put key info in the first two columns and give secondary actions their own entry point.",
    "Don't force a static table onto large datasets; leave sorting, pagination and virtual scrolling to future versions or dedicated components.",
  ],
};

const zh: typeof en = {
  metaTitle: "Table",
  metaDescription: "语义化数据表格，提供发丝网格与等宽数字列。",
  eyebrow: "COMPONENTS · DATA DISPLAY",
  title: "Table",
  lead: "语义化数据表格，提供发丝网格与等宽数字列。",
  demoTitle: "实时示例",
  demoDescription:
    "切换状态筛选，表格行与底部状态同步更新；表格可横向滚动时通过 wrapperLabel 成为可聚焦区域。",
  code: `<Table wrapperLabel="构建产物">
  <TableCaption>示例数据，非真实构建结果。</TableCaption>
  <TableHeader>
    <TableRow>
      <TableHead scope="col">产物</TableHead>
      <TableHead scope="col">类型</TableHead>
      <TableHead scope="col" numeric>大小</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell>tokens.css</TableCell>
      <TableCell>CSS</TableCell>
      <TableCell numeric>4.0 kB</TableCell>
    </TableRow>
  </TableBody>
</Table>`,
  statusLabel: "状态",
  statusFilterLabel: "状态筛选",
  statusOptions: {
    all: "全部",
    done: "已生成",
    pending: "待生成",
  },
  statusDone: "已生成",
  statusPending: "待生成",
  tableLabel: "构建产物示例表格",
  caption: "示例数据，非真实构建结果。",
  headers: {
    artifact: "产物",
    type: "类型",
    status: "状态",
    size: "大小",
  },
  emptyRow: "没有匹配的记录",
  showingRows: (count: number, total: number) => `显示 ${count} / ${total} 行`,
  statesTitle: "状态",
  stateBasicLabel: "基础 · 表头与三行数据",
  stateBasicHeaders: {
    token: "令牌",
    type: "类型",
    count: "数量",
  },
  stateEmptyLabel: "空状态 · colSpan 提示",
  stateEmptyHeaders: {
    artifact: "产物",
    status: "状态",
  },
  stateEmptyText: "没有匹配「已归档」的记录",
  stateCaptionLabel: "带 caption 与行表头",
  stateCaption: "行表头用 TableHead scope=\"row\"，读屏按行读取名称。",
  stateRowTokens: "直角令牌",
  stateRowStatus: "状态色",
  propsTitle: "Props",
  propsCaption: "Table props",
  propsWrapperClassNameDesc: "横向滚动包装容器的样式类。",
  propsWrapperLabelDesc:
    "提供后包装容器成为可聚焦的 region（role=\"region\"、aria-label、tabIndex=0），便于键盘横向滚动宽表。",
  propsTableRestDesc: "原生 table 属性透传到 <table>。",
  propsSectionsDesc: "对应 thead / tbody / tfoot。",
  propsRowDesc: "对应 tr。",
  propsHeadNumericDesc: "右对齐并使用等宽数字；其余 th 属性（scope 等）原样透传。",
  propsCellNumericDesc: "右对齐等宽数字；支持 colSpan 等原生 td 属性。",
  propsCaptionDesc: "底部说明文字（caption-side: bottom），同时作为表格的可访问名称。",
  a11yTitle: "无障碍与键盘",
  a11yItems: [
    "渲染原生 table / thead / tbody / tfoot / tr / th / td，读屏自动获得 table、row、columnheader、cell 等角色与行列关系。",
    "TableCaption 放在底部说明数据口径，同时作为表格的可访问名称（优先于 aria-label）。",
    "表头单元格传 scope=\"col\"，行表头传 scope=\"row\"，复杂表格也保持行列语义清晰。",
    "numeric 只改变对齐与等宽字体，不改变文本内容；数字仍按原样朗读。",
    "传 wrapperLabel 时，横向滚动容器成为可聚焦 region，键盘用户可聚焦后用方向键滚动宽表；表格无排序/分页交互，因此不添加多余按钮或 tabIndex。",
  ],
  a11yKeys: [
    { keys: ["Tab"], action: "聚焦可滚动表格区域（传入 wrapperLabel 时）" },
    { keys: ["←", "→"], action: "在可聚焦区域内横向滚动宽表" },
  ],
  dos: [
    "用 caption 说明数据来源或口径，用 scope 标明列表头与行表头。",
    "数值、大小、计数等列使用 numeric，让小数点与位数纵向对齐。",
    "宽表传入 wrapperLabel，让键盘用户也能横向滚动。",
  ],
  donts: [
    "不要用 Table 做页面布局或卡片栅格——那是布局容器的职责。",
    "不要在单元格里堆叠整段说明或操作菜单；把主要信息放前两列，次要操作另设入口。",
    "不要在大数据量场景硬用静态表格；排序、分页、虚拟滚动留给后续版本或专门组件。",
  ],
};

export const tableCopy = { en, "zh-CN": zh };
