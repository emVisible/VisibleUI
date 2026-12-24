# 表格工具栏与筛选

数据表组合模式：工具栏搜索 + 多列筛选 + 右侧批量操作，表格内排序、选择与分页，状态区处理加载/错误/空结果。Table 仍保持纯语义，不因组合层变复杂而污染基础组件。

## 实时示例

输入不存在的成员名触发空结果与清除筛选；切换加载/错误/密度；勾选成员后在工具栏右侧执行批量操作。

```
<DataTable
  label="工作区成员"
  columns={columns}
  rows={rows}
  rowKey={(row) => row.id}
  searchable
  filters={filters}
  pageSizeOptions={[3, 5]}
  defaultPageSize={3}
  selectable
  selectedKeys={selected}
  onSelectionChange={setSelected}
  loading={loading}
  error={error}
  onRetry={retry}
  emptyMessage="没有匹配的成员"
  clearFiltersLabel="清除筛选"
  density={density}
  actions={<Button size="sm">添加成员</Button>}
/>
```

## 状态与规格

工具栏始终保留上下文，状态区占据表格位置，避免布局跳动与筛选不可用。

- **工具栏**: 左侧搜索框 + 多个 Select 筛选；右侧 actions 槽位放批量操作或添加按钮；换行时保持底部对齐。
- **空结果**: 有搜索/筛选时显示空态说明与「清除筛选」按钮，点击后回到第一页并恢复全部行；没有筛选时仍显示空态说明。
- **加载与错误**: 加载态使用 Skeleton（role=status + aria-live）；错误态使用 role=alert 与重试按钮；根容器同步 aria-busy。
- **排序 / 分页 / 选择**: 表头按钮切换升序/降序并设置 aria-sort；页脚显示起止与总数、上下页、每页条数；表头复选框只全选当前页并支持不确定态。

## 契约与结构

DataTable 是组合层而不是新的表格原语；基础 Table 的语义与 API 保持不变。

- **组合来源：** Table / TableHeader / TableBody / TableRow / TableHead / TableCell + TextField（搜索）+ Select（筛选与每页条数）+ Checkbox（选择）+ Skeleton（加载）+ Button（分页/重试/清除）。
- **占位与样式：** 根.vis-data-table + data-density；工具栏.vis-data-table__toolbar；状态.vis-data-table__state；页脚.vis-data-table__footer。所有间距/颜色来自 --vis-data-table-* 与全局令牌。
- **状态所有权：** 搜索、筛选、排序、分页可由 DataTable 内部管理，选择支持受控 selectedKeys；异步数据由调用方传入 loading/error/onRetry，不耦合具体数据请求库。
- **不纳入核心：** 虚拟滚动、列宽拖拽、列显隐持久化、分组聚合、导出 CSV 等留给独立 Scene/Pattern；无新增第三方数据组件依赖。

## 无障碍与键盘

### 无障碍

- 表格区域有可访问名称（label），滚动容器可聚焦以便键盘横向滚动；表格保持原生列/行/单元格语义。
- 搜索框带 aria-label；筛选与每页条数使用 Select 的 combobox 键盘行为；空态/错误态有明确可读文本与操作按钮。
- 排序表头是 th 内的 button，选中列带 aria-sort；行选择为真实 checkbox 并带行名；全选仅作用于当前页。
- 分页按钮在首页/末页禁用；页脚范围文本与当前页/总页数可供读屏读取；加载与错误状态分别通过 role=status / role=alert 播报。

### 键盘

- **`Tab`**: 依次经过搜索、筛选、表头排序、行复选框与分页
- **`Enter` + `Space`**: 触发表头排序、行勾选或分页
- **`ArrowDown` + `Escape`**: 在筛选 Select 中移动 / 关闭弹层
- **`Tab`**: 在工具栏操作与表格之间移动

## Do / Don't

### 推荐

- 工具栏筛选与表格筛选共享同一数据源；空结果提供清除筛选，而不是让用户逐个手动清空。
- 加载与错误状态仍展示工具栏，用户可以直接改筛选或重试。
- 表格选择数量放在工具栏操作旁，危险批量操作前保留确认与撤销。

### 避免

- 不要在列头堆叠多项交互排序/筛选/菜单而无键盘可达名称。
- 不要用未受控的 DOM 操作过滤行；通过 columns[].value 与 filters[].predicate 保持单一数据来源。
- 不要在 <1000 行时引入虚拟滚动与复杂状态缓存；真实大数据场景另行评估 TanStack Virtual 并记录收益。

## 性能与边界

- 客户端筛选/排序/分页在每次状态变化时用 useMemo 计算；8–数百行规模足够，文档页与设置页无额外网络层。
- 超过约 1000 行或需要服务端搜索/分页时，使用 `loading`、外部 rows 与受控 `selectedKeys`，由服务端返回当前页即可；不在核心引入虚拟滚动，触发时优先复用成熟 headless 方案并记录体积/许可。
- 不使用 JS 动画库或运行时样式注入；筛选/分页控件沿用组件库 CSS 与令牌。

---

[返回文档索引](/llms.txt)
