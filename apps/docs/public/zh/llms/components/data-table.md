# DataTable

组合 Table 与现有控件的表格层：搜索、筛选、排序、分页、选择与密度。

## 实时示例

搜索、筛选、点击表头排序、翻页与勾选行；切换加载/错误/密度验证状态与布局。

```
<DataTable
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
/>
```

## 状态与规格

空结果、加载与错误状态都保留工具栏与可访问反馈；加载状态用骨架屏，错误状态提供重试动作。

- **空结果**
- **加载中**
- **错误 + 重试**

- **舒适密度**
- **紧凑密度**

## Props

| Prop | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| columns | DataTableColumn<Row>[] | — | 每列：id、header、cell(row)、value?(row)（用于排序与搜索，数字按数值排序）、sortable?、numeric?、width?。 |
| rows / rowKey | Row[] / (row) => string | — | 数据行与稳定键；行选择与 React key 共用 rowKey。 |
| label / caption | string / ReactNode | — | label 作为区域与表格的可访问名称；caption 渲染在表格底部说明。 |
| searchable / searchPlaceholder / searchLabel / clearSearchLabel | boolean / string | true | 内置搜索框（搜索所有列 value()），清除按钮与可访问名称均可本地化。 |
| filters | DataTableFilter<Row>[] | — | 每个筛选项：id、label、options、predicate(row, value)、allLabel?；自动渲染 Select 并在变更时重置页码。 |
| initialSort | { id, direction: 'asc' \| 'desc' } \| null | — | 初始排序列；可排序列点击表头按钮切换升/降序，表头同步 aria-sort。 |
| pageSizeOptions / defaultPageSize | number[] / number | [5,10,20] / 首项 | 每页条数选项与初始值；页脚显示范围、当前页/总页数与上一页/下一页按钮。 |
| loading / loadingLabel | boolean / string | false / "Loading…" | 骨架加载区域 role="status" + aria-live；根元素 aria-busy。 |
| error / onRetry / retryLabel | ReactNode / () => void / string | — | 错误态 role="alert"；传入 onRetry 时显示重试按钮。 |
| emptyMessage / clearFiltersLabel | ReactNode / string | "No results." / "Clear filters" | 无匹配行时显示空态；有搜索/筛选时提供清除按钮。 |
| selectable / selectedKeys / defaultSelectedKeys / onSelectionChange | boolean / string[] / string[] / (keys) => void | — | 行选择支持受控与非受控；表头复选框全选当前页，部分选中呈不确定态。 |
| selectAllLabel / selectRowLabel | string / (row) => string | — | 复选框可访问名称；行标签按行生成（例如「选择 Ada Lovelace」）。 |
| density | "comfortable" \| "compact" | inherited (comfortable) | 单元格内边距密度：compact 或 comfortable，写入 data-density；省略时继承祖先 data-density，显式值优先。并公开 --vis-data-table-* 变量。 |
| actions | ReactNode | — | 工具栏右侧操作区；可为按钮、徽标或自定义筛选操作。 |
| previousPageLabel / nextPageLabel / pageSizeLabel | string | — | 分页文案本地化属性，默认英文。 |
| className / toolbarClassName | string | — | 分别合并到.vis-data-table 与.vis-data-table__toolbar。 |

## 边界：轻量表格 vs 重型网格

DataTable 只覆盖任务级轻量表格；列宽拖拽、固定列、列显隐、分组/树形、虚拟滚动与导出交给 @tanstack/react-table 配方。

[在 Patterns 中打开 TanStack 网格配方（TanStack 网格 tab）→](/zh/patterns)

## 无障碍与键盘

### 无障碍

- 表格保留原生 table/thead/tbody/th/td 语义；滚动包装容器带 role="region"、可访问名称与 tabIndex=0，可键盘横向滚动。
- 可排序列的 th 暴露 aria-sort="ascending|descending|none"，表头内为真实 button，Tab 可达、Enter/Space 切换排序。
- 搜索输入有可访问名称；筛选使用 VisibleUI Select 的键盘/读屏行为；清除筛选、翻页、每页条数均为真实按钮/选择器。
- 行选择使用 role="checkbox" 的 Checkbox，表头全选在部分选中时暴露混合状态；每行标签由 selectRowLabel 生成。
- 加载区域 role="status" + aria-live，错误区域 role="alert"，避免仅凭视觉颜色传达状态。

### 键盘

- **`Tab`**: 在搜索、筛选、表头排序、行复选框与分页间移动
- **`Enter` + `Space`**: 切换排序、勾选行或触发分页按钮
- **`ArrowDown`**: 在 Select 筛选器中移动选项（打开后）
- **`Esc`**: 关闭 Select 弹层

## Do / Don't

### 推荐

- 列表需要搜索、筛选、排序或分页时用 DataTable；极简静态展示继续用 Table。
- 把异步加载/错误/重试状态映射到 loading / error / onRetry，并在工具栏保留上下文操作。
- 排序/搜索的值由 columns[].value 明确提供；显示文案（如角色中文名）与排序值分离时保持单一来源。

### 避免

- 不要在 DataTable 里堆叠拖拽列宽、树形展开、聚合汇总或虚拟滚动——先作为 Pattern/独立需求评估。
- 不要只靠颜色表示选中或状态；行选中同步复选框 aria-checked，状态加文本/徽标。
- 不要给每列都开排序而没有 value()；可排序标志必须建立在明确值上。

---

[返回文档索引](/zh/llms.txt)
