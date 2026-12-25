const en = {
  metaTitle: "DataTable",
  metaDescription: "Table layer with search, filter, sort, pagination, selection and density.",
  eyebrow: "COMPONENTS · DATA",
  title: "DataTable",
  lead: "A table layer composing Table with existing controls: search, filter, sort, pagination, selection and density.",
  roleLabels: {
    owner: "Owner",
    admin: "Admin",
    editor: "Editor",
    viewer: "Viewer",
  },
  statusLabels: {
    active: "Active",
    invited: "Invited",
    suspended: "Suspended",
  },
  colName: "Member",
  colRole: "Role",
  colStatus: "Status",
  colSeats: "Seats",
  colLastActive: "Last active",
  filterRoleLabel: "Role",
  filterRoleAll: "All roles",
  filterStatusLabel: "Status",
  filterStatusAll: "All statuses",
  code: `<DataTable
  label="Workspace members"
  columns={columns}
  rows={members}
  rowKey={(row) => row.id}
  filters={[
    { id: "role", label: "Role", options: roleOptions, predicate: (row, value) => row.role === value },
  ]}
  selectable
  selectedKeys={selected}
  onSelectionChange={setSelected}
  pageSizeOptions={[3, 5, 10]}
  defaultPageSize={3}
  loading={loading}
  error={error}
  onRetry={reload}
  actions={<Button size="sm">Add member</Button>}
  density={density}
/>`,
  demoTitle: "Playground",
  demoDescription:
    "Search, filter, click headers to sort, page through and select rows; toggle loading, error and density to verify states and layout.",
  controlTableState: "Table state",
  switchLoading: "Loading",
  controlError: "Error",
  switchLoadError: "Load error",
  controlDensity: "Density",
  densityAria: "Table density",
  densityComfortable: "Comfortable",
  densityCompact: "Compact",
  tableLabel: "Workspace members",
  searchPlaceholder: "Search name or email…",
  searchLabel: "Search members",
  clearSearchLabel: "Clear search",
  selectAllLabel: "Select all members on this page",
  selectRowLabel: (name: string) => `Select ${name}`,
  loadingLabel: "Loading members…",
  errorMessage: "Couldn't load the member list. Check your network and try again.",
  retryLabel: "Retry",
  emptyMessage: "No matching members",
  clearFiltersLabel: "Clear filters",
  previousPageLabel: "Previous page",
  nextPageLabel: "Next page",
  pageSizeLabel: "Rows per page",
  selectedCount: (count: number) => `${count} selected`,
  clearSelection: "Clear selection",
  statesTitle: "States and specs",
  statesDescription:
    "Empty, loading and error states all keep the toolbar and accessible feedback; loading uses skeletons and errors offer a retry action.",
  stateEmptyLabel: "Empty result",
  stateLoadingLabel: "Loading",
  stateErrorRetryLabel: "Error + retry",
  stateEmptyTableLabel: "Empty members table example",
  emptyMembersMessage: "No members yet. Invite a teammate to get started.",
  stateLoadingTableLabel: "Loading table example",
  stateErrorTableLabel: "Error state example",
  stateErrorMessage: "Couldn't load the member list.",
  stateComfortableLabel: "Comfortable density",
  stateCompactLabel: "Compact density",
  stateComfortableTableLabel: "Comfortable density example",
  stateCompactTableLabel: "Compact density example",
  propsTitle: "Props",
  propsCaption: "DataTable props",
  propsColumnsDesc:
    "Per column: id, header, cell(row), value?(row) (used for sorting and search; numbers sort numerically), sortable?, numeric?, width?.",
  propsRowsDesc: "Data rows and a stable key; row selection and React keys share rowKey.",
  propsLabelDesc:
    "label is the accessible name for the region and table; caption renders a note below the table.",
  propsSearchDesc:
    "Built-in search input (searches all column value()), with localizable clear button and accessible labels.",
  propsFiltersDesc:
    "Per filter: id, label, options, predicate(row, value), allLabel?; renders a Select and resets the page on change.",
  propsInitialSortDesc:
    "Initial sort column; sortable column headers toggle ascending/descending via a button and sync aria-sort.",
  propsPageSizeDesc:
    "Page size options and initial value; the footer shows the range, current/total pages and previous/next buttons.",
  propsPageSizeDefault: "[5,10,20] / first option",
  propsLoadingDesc:
    "Skeleton loading area with role=\"status\" + aria-live; root element sets aria-busy.",
  propsErrorDesc:
    "Error state uses role=\"alert\"; a retry button appears when onRetry is provided.",
  propsEmptyDesc:
    "Shows the empty state when no rows match; a clear button appears when search or filters are active.",
  propsSelectionDesc:
    "Row selection supports controlled and uncontrolled modes; the header checkbox selects the current page and shows an indeterminate state when partially selected.",
  propsSelectionLabelsDesc:
    "Accessible names for checkboxes; the row label is generated per row (for example \"Select Ada Lovelace\").",
  propsDensityDesc:
    "Cell padding density: compact or comfortable; writes data-density. Omit it to inherit an ancestor data-density; an explicit value overrides the ancestor. Also exposes --vis-data-table-* variables.",
  propsActionsDesc:
    "Action area on the right of the toolbar; can hold buttons, badges or custom filter actions.",
  propsPaginationCopyDesc: "Localization props for pagination copy; defaults are English.",
  propsClassNamesDesc:
    "Merged into .vis-data-table and .vis-data-table__toolbar respectively.",
  a11yTitle: "Accessibility and keyboard",
  a11yItems: [
    "The table keeps native table/thead/tbody/th/td semantics; the scroll wrapper has role=\"region\", an accessible name and tabIndex=0 for keyboard horizontal scrolling.",
    "Sortable columns expose aria-sort=\"ascending|descending|none\" on th, with a real button inside the header that is Tab-reachable and toggles sorting with Enter/Space.",
    "The search input has an accessible name; filters use VisibleUI Select's keyboard and screen-reader behavior; clear filters, paging and page size are real buttons or selectors.",
    "Row selection uses a Checkbox with role=\"checkbox\"; the header select-all exposes a mixed state when partially selected, and each row label comes from selectRowLabel.",
    "Loading uses role=\"status\" + aria-live and errors use role=\"alert\", so status is never conveyed by color alone.",
  ],
  a11yKeys: [
    { keys: ["Tab"], action: "Move between search, filters, sortable headers, row checkboxes and pagination" },
    { keys: ["Enter", "Space"], action: "Toggle sort, select a row or trigger pagination buttons" },
    { keys: ["ArrowDown"], action: "Move through Select filter options (when open)" },
    { keys: ["Esc"], action: "Close the Select popover" },
  ],
  dos: [
    "Use DataTable when a list needs search, filtering, sorting or pagination; keep minimal static displays on Table.",
    "Map async loading, error and retry states to loading / error / onRetry, and keep contextual actions in the toolbar.",
    "Provide sort/search values explicitly via columns[].value; keep a single source when display copy and sort values differ.",
  ],
  donts: [
    "Don't pile column resizing, tree expansion, aggregation or virtual scrolling into DataTable — evaluate those as patterns or separate requests first.",
    "Don't rely on color alone for selection or status; row selection syncs checkbox aria-checked and status includes text or a badge.",
    "Don't mark every column sortable without value(); sortable flags must rest on an explicit value.",
  ],
};

const zh: typeof en = {
  metaTitle: "DataTable",
  metaDescription: "组合 Table 与现有控件的表格层：搜索、筛选、排序、分页、选择与密度。",
  eyebrow: "COMPONENTS · DATA",
  title: "DataTable",
  lead: "组合 Table 与现有控件的表格层：搜索、筛选、排序、分页、选择与密度。",
  roleLabels: {
    owner: "所有者",
    admin: "管理员",
    editor: "编辑",
    viewer: "只读",
  },
  statusLabels: {
    active: "已启用",
    invited: "待接受",
    suspended: "已停用",
  },
  colName: "成员",
  colRole: "角色",
  colStatus: "状态",
  colSeats: "席位",
  colLastActive: "最近活跃",
  filterRoleLabel: "角色",
  filterRoleAll: "全部角色",
  filterStatusLabel: "状态",
  filterStatusAll: "全部状态",
  code: `<DataTable
  label="工作区成员"
  columns={columns}
  rows={members}
  rowKey={(row) => row.id}
  filters={[
    { id: "role", label: "角色", options: roleOptions, predicate: (row, value) => row.role === value },
  ]}
  selectable
  selectedKeys={selected}
  onSelectionChange={setSelected}
  pageSizeOptions={[3, 5, 10]}
  defaultPageSize={3}
  loading={loading}
  error={error}
  onRetry={reload}
  actions={<Button size="sm">添加成员</Button>}
  density={density}
/>`,
  demoTitle: "实时示例",
  demoDescription:
    "搜索、筛选、点击表头排序、翻页与勾选行；切换加载/错误/密度验证状态与布局。",
  controlTableState: "表格状态",
  switchLoading: "加载中",
  controlError: "错误",
  switchLoadError: "加载错误",
  controlDensity: "密度",
  densityAria: "表格密度",
  densityComfortable: "舒适",
  densityCompact: "紧凑",
  tableLabel: "工作区成员",
  searchPlaceholder: "搜索姓名或邮箱…",
  searchLabel: "搜索成员",
  clearSearchLabel: "清空搜索",
  selectAllLabel: "选择当前页全部成员",
  selectRowLabel: (name: string) => `选择 ${name}`,
  loadingLabel: "正在加载成员…",
  errorMessage: "无法加载成员列表，请检查网络后重试。",
  retryLabel: "重试",
  emptyMessage: "没有匹配的成员",
  clearFiltersLabel: "清除筛选",
  previousPageLabel: "上一页",
  nextPageLabel: "下一页",
  pageSizeLabel: "每页",
  selectedCount: (count: number) => `已选 ${count}`,
  clearSelection: "清空选择",
  statesTitle: "状态与规格",
  statesDescription:
    "空结果、加载与错误状态都保留工具栏与可访问反馈；加载状态用骨架屏，错误状态提供重试动作。",
  stateEmptyLabel: "空结果",
  stateLoadingLabel: "加载中",
  stateErrorRetryLabel: "错误 + 重试",
  stateEmptyTableLabel: "空成员表示例",
  emptyMembersMessage: "还没有成员，先邀请一位同事吧。",
  stateLoadingTableLabel: "加载中表示例",
  stateErrorTableLabel: "错误状态示例",
  stateErrorMessage: "无法加载成员列表。",
  stateComfortableLabel: "舒适密度",
  stateCompactLabel: "紧凑密度",
  stateComfortableTableLabel: "舒适密度示例",
  stateCompactTableLabel: "紧凑密度示例",
  propsTitle: "Props",
  propsCaption: "DataTable props",
  propsColumnsDesc:
    "每列：id、header、cell(row)、value?(row)（用于排序与搜索，数字按数值排序）、sortable?、numeric?、width?。",
  propsRowsDesc: "数据行与稳定键；行选择与 React key 共用 rowKey。",
  propsLabelDesc: "label 作为区域与表格的可访问名称；caption 渲染在表格底部说明。",
  propsSearchDesc: "内置搜索框（搜索所有列 value()），清除按钮与可访问名称均可本地化。",
  propsFiltersDesc:
    "每个筛选项：id、label、options、predicate(row, value)、allLabel?；自动渲染 Select 并在变更时重置页码。",
  propsInitialSortDesc:
    "初始排序列；可排序列点击表头按钮切换升/降序，表头同步 aria-sort。",
  propsPageSizeDesc:
    "每页条数选项与初始值；页脚显示范围、当前页/总页数与上一页/下一页按钮。",
  propsPageSizeDefault: "[5,10,20] / 首项",
  propsLoadingDesc: "骨架加载区域 role=\"status\" + aria-live；根元素 aria-busy。",
  propsErrorDesc: "错误态 role=\"alert\"；传入 onRetry 时显示重试按钮。",
  propsEmptyDesc: "无匹配行时显示空态；有搜索/筛选时提供清除按钮。",
  propsSelectionDesc:
    "行选择支持受控与非受控；表头复选框全选当前页，部分选中呈不确定态。",
  propsSelectionLabelsDesc:
    "复选框可访问名称；行标签按行生成（例如「选择 Ada Lovelace」）。",
  propsDensityDesc:
    "单元格内边距密度：compact 或 comfortable，写入 data-density；省略时继承祖先 data-density，显式值优先。并公开 --vis-data-table-* 变量。",
  propsActionsDesc: "工具栏右侧操作区；可为按钮、徽标或自定义筛选操作。",
  propsPaginationCopyDesc: "分页文案本地化属性，默认英文。",
  propsClassNamesDesc: "分别合并到 .vis-data-table 与 .vis-data-table__toolbar。",
  a11yTitle: "无障碍与键盘",
  a11yItems: [
    "表格保留原生 table/thead/tbody/th/td 语义；滚动包装容器带 role=\"region\"、可访问名称与 tabIndex=0，可键盘横向滚动。",
    "可排序列的 th 暴露 aria-sort=\"ascending|descending|none\"，表头内为真实 button，Tab 可达、Enter/Space 切换排序。",
    "搜索输入有可访问名称；筛选使用 VisibleUI Select 的键盘/读屏行为；清除筛选、翻页、每页条数均为真实按钮/选择器。",
    "行选择使用 role=\"checkbox\" 的 Checkbox，表头全选在部分选中时暴露混合状态；每行标签由 selectRowLabel 生成。",
    "加载区域 role=\"status\" + aria-live，错误区域 role=\"alert\"，避免仅凭视觉颜色传达状态。",
  ],
  a11yKeys: [
    { keys: ["Tab"], action: "在搜索、筛选、表头排序、行复选框与分页间移动" },
    { keys: ["Enter", "Space"], action: "切换排序、勾选行或触发分页按钮" },
    { keys: ["ArrowDown"], action: "在 Select 筛选器中移动选项（打开后）" },
    { keys: ["Esc"], action: "关闭 Select 弹层" },
  ],
  dos: [
    "列表需要搜索、筛选、排序或分页时用 DataTable；极简静态展示继续用 Table。",
    "把异步加载/错误/重试状态映射到 loading / error / onRetry，并在工具栏保留上下文操作。",
    "排序/搜索的值由 columns[].value 明确提供；显示文案（如角色中文名）与排序值分离时保持单一来源。",
  ],
  donts: [
    "不要在 DataTable 里堆叠拖拽列宽、树形展开、聚合汇总或虚拟滚动——先作为 Pattern/独立需求评估。",
    "不要只靠颜色表示选中或状态；行选中同步复选框 aria-checked，状态加文本/徽标。",
    "不要给每列都开排序而没有 value()；可排序标志必须建立在明确值上。",
  ],
};

export const dataTableCopy = { en, "zh-CN": zh };
