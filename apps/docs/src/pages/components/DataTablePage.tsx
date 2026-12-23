import { useState } from "react";
import { Badge, Button, DataTable, Select, Switch } from "@visible-ui/react";
import type { DataTableColumn, DataTableFilter } from "@visible-ui/react";
import {
  A11y,
  Control,
  Demo,
  DoDont,
  PageHeader,
  PropsTable,
  Section,
  StateGrid,
} from "../../components/PageBlocks";
import {
  MEMBERS,
  ROLE_LABELS,
  STATUS_LABELS,
  type WorkspaceMember,
} from "../../demos/workspaceData";

const columns: DataTableColumn<WorkspaceMember>[] = [
  {
    id: "name",
    header: "成员",
    sortable: true,
    value: (row) => row.name,
    cell: (row) => (
      <span className="docs-cell-primary">
        <span>{row.name}</span>
        <span className="docs-cell-secondary">{row.email}</span>
      </span>
    ),
  },
  {
    id: "role",
    header: "角色",
    value: (row) => ROLE_LABELS[row.role],
    cell: (row) => ROLE_LABELS[row.role],
  },
  {
    id: "status",
    header: "状态",
    value: (row) => STATUS_LABELS[row.status],
    cell: (row) => (
      <Badge tone={row.status === "suspended" ? "danger" : row.status === "invited" ? "warning" : "success"}>
        {STATUS_LABELS[row.status]}
      </Badge>
    ),
  },
  {
    id: "seats",
    header: "席位",
    sortable: true,
    numeric: true,
    value: (row) => row.seats,
    cell: (row) => row.seats,
  },
  {
    id: "lastActive",
    header: "最近活跃",
    value: (row) => row.lastActive,
    numeric: true,
    cell: (row) => row.lastActive,
  },
];

const filters: DataTableFilter<WorkspaceMember>[] = [
  {
    id: "role",
    label: "角色",
    allLabel: "全部角色",
    options: Object.entries(ROLE_LABELS).map(([value, label]) => ({ value, label })),
    predicate: (row, value) => row.role === value,
  },
  {
    id: "status",
    label: "状态",
    allLabel: "全部状态",
    options: Object.entries(STATUS_LABELS).map(([value, label]) => ({ value, label })),
    predicate: (row, value) => row.status === value,
  },
];

const code = `<DataTable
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
/>`;

export function DataTablePage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [density, setDensity] = useState<"comfortable" | "compact">("comfortable");
  const [selected, setSelected] = useState<string[]>([]);

  return (
    <>
      <PageHeader
        eyebrow="COMPONENTS · DATA"
        title="DataTable"
        lead="基于现有 Table 语义原语与 VisibleUI 控件的组合层：内置搜索、列筛选、排序（aria-sort）、分页、行选择（全选/不确定）、密度与空/载/错/重试状态。Table 本身保持纯语义，不引入虚拟滚动或重型数据依赖。"
      />

      <Section
        title="实时示例"
        description="搜索、筛选、点击表头排序、翻页与勾选行；切换加载/错误/密度验证状态与布局。"
      >
        <Demo
          layout="column"
          code={code}
          controls={
            <>
              <Control label="表格状态">
                <Switch
                  label="加载中"
                  checked={loading}
                  onCheckedChange={(checked) => {
                    setLoading(checked);
                    if (checked) setError(false);
                  }}
                />
              </Control>
              <Control label="错误">
                <Switch
                  label="加载错误"
                  checked={error}
                  onCheckedChange={(checked) => {
                    setError(checked);
                    if (checked) setLoading(false);
                  }}
                />
              </Control>
              <Control label="密度">
                <Select
                  size="sm"
                  aria-label="表格密度"
                  options={[
                    { value: "comfortable", label: "舒适" },
                    { value: "compact", label: "紧凑" },
                  ]}
                  value={density}
                  onValueChange={(value) => {
                    if (value) setDensity(value as "comfortable" | "compact");
                  }}
                />
              </Control>
            </>
          }
        >
          <div className="docs-full-width">
            <DataTable
              label="工作区成员"
              columns={columns}
              rows={MEMBERS}
              rowKey={(row) => row.id}
              filters={filters}
              searchPlaceholder="搜索姓名或邮箱…"
              searchLabel="搜索成员"
              clearSearchLabel="清空搜索"
              selectable
              selectedKeys={selected}
              onSelectionChange={setSelected}
              selectAllLabel="选择当前页全部成员"
              selectRowLabel={(row) => `选择 ${row.name}`}
              pageSizeOptions={[3, 5]}
              defaultPageSize={3}
              density={density}
              loading={loading}
              loadingLabel="正在加载成员…"
              error={error ? "无法加载成员列表，请检查网络后重试。" : undefined}
              retryLabel="重试"
              onRetry={() => setError(false)}
              emptyMessage="没有匹配的成员"
              clearFiltersLabel="清除筛选"
              previousPageLabel="上一页"
              nextPageLabel="下一页"
              pageSizeLabel="每页"
              actions={
                selected.length > 0 ? (
                  <span className="docs-inline-flex">
                    <Badge tone="accent">已选 {selected.length}</Badge>
                    <Button variant="ghost" size="sm" onClick={() => setSelected([])}>
                      清空选择
                    </Button>
                  </span>
                ) : null
              }
            />
          </div>
        </Demo>
      </Section>

      <Section
        title="状态与规格"
        description="空结果、加载与错误状态都保留工具栏与可访问反馈；加载状态用骨架屏，错误状态提供重试动作。"
      >
        <div className="docs-state-stack">
          <div className="docs-state">
            <span className="docs-state__label">空结果</span>
            <DataTable
              label="空成员表示例"
              columns={columns.slice(0, 3)}
              rows={[]}
              rowKey={(row) => row.id}
              emptyMessage="还没有成员，先邀请一位同事吧。"
              searchable={false}
              pageSizeOptions={[3]}
            />
          </div>
          <div className="docs-state">
            <span className="docs-state__label">加载中</span>
            <DataTable
              label="加载中表示例"
              columns={columns.slice(0, 3)}
              rows={[]}
              rowKey={(row) => row.id}
              loading
              loadingLabel="正在加载成员…"
              searchable={false}
              pageSizeOptions={[3]}
            />
          </div>
          <div className="docs-state">
            <span className="docs-state__label">错误 + 重试</span>
            <DataTable
              label="错误状态示例"
              columns={columns.slice(0, 3)}
              rows={[]}
              rowKey={(row) => row.id}
              error="无法加载成员列表。"
              retryLabel="重试"
              onRetry={() => undefined}
              searchable={false}
              pageSizeOptions={[3]}
            />
          </div>
        </div>
        <StateGrid
          items={[
            {
              label: "舒适密度",
              children: (
                <DataTable
                  label="舒适密度示例"
                  columns={columns.slice(0, 2)}
                  rows={MEMBERS.slice(0, 2)}
                  rowKey={(row) => row.id}
                  searchable={false}
                  pageSizeOptions={[3]}
                  density="comfortable"
                />
              ),
            },
            {
              label: "紧凑密度",
              children: (
                <DataTable
                  label="紧凑密度示例"
                  columns={columns.slice(0, 2)}
                  rows={MEMBERS.slice(0, 2)}
                  rowKey={(row) => row.id}
                  searchable={false}
                  pageSizeOptions={[3]}
                  density="compact"
                />
              ),
            },
          ]}
        />
      </Section>

      <Section title="Props">
        <PropsTable
          caption="DataTable props"
          rows={[
            {
              name: "columns",
              type: "DataTableColumn<Row>[]",
              description:
                "每列：id、header、cell(row)、value?(row)（用于排序与搜索，数字按数值排序）、sortable?、numeric?、width?。",
            },
            {
              name: "rows / rowKey",
              type: "Row[] / (row) => string",
              description: "数据行与稳定键；行选择与 React key 共用 rowKey。",
            },
            {
              name: "label / caption",
              type: "string / ReactNode",
              description: "label 作为区域与表格的可访问名称；caption 渲染在表格底部说明。",
            },
            {
              name: "searchable / searchPlaceholder / searchLabel / clearSearchLabel",
              type: "boolean / string",
              default: "true",
              description: "内置搜索框（搜索所有列 value()），清除按钮与可访问名称均可本地化。",
            },
            {
              name: "filters",
              type: "DataTableFilter<Row>[]",
              description:
                "每个筛选项：id、label、options、predicate(row, value)、allLabel?；自动渲染 Select 并在变更时重置页码。",
            },
            {
              name: "initialSort",
              type: "{ id, direction: 'asc' | 'desc' } | null",
              description: "初始排序列；可排序列点击表头按钮切换升/降序，表头同步 aria-sort。",
            },
            {
              name: "pageSizeOptions / defaultPageSize",
              type: "number[] / number",
              default: "[5,10,20] / 首项",
              description: "每页条数选项与初始值；页脚显示范围、当前页/总页数与上一页/下一页按钮。",
            },
            {
              name: "loading / loadingLabel",
              type: "boolean / string",
              default: 'false / "Loading…"',
              description: "骨架加载区域 role=\"status\" + aria-live；根元素 aria-busy。",
            },
            {
              name: "error / onRetry / retryLabel",
              type: "ReactNode / () => void / string",
              description: "错误态 role=\"alert\"；传入 onRetry 时显示重试按钮。",
            },
            {
              name: "emptyMessage / clearFiltersLabel",
              type: "ReactNode / string",
              default: '"No results." / "Clear filters"',
              description: "无匹配行时显示空态；有搜索/筛选时提供清除按钮。",
            },
            {
              name: "selectable / selectedKeys / defaultSelectedKeys / onSelectionChange",
              type: "boolean / string[] / string[] / (keys) => void",
              description:
                "行选择支持受控与非受控；表头复选框全选当前页，部分选中呈不确定态。",
            },
            {
              name: "selectAllLabel / selectRowLabel",
              type: "string / (row) => string",
              description: "复选框可访问名称；行标签按行生成（例如「选择 Ada Lovelace」）。",
            },
            {
              name: "density",
              type: '"comfortable" | "compact"',
              default: '"comfortable"',
              description: "单元格内边距与字号密度；写入 data-density 并公开 --vis-data-table-* 变量。",
            },
            {
              name: "actions",
              type: "ReactNode",
              description: "工具栏右侧操作区；可为按钮、徽标或自定义筛选操作。",
            },
            {
              name: "previousPageLabel / nextPageLabel / pageSizeLabel",
              type: "string",
              description: "分页文案本地化属性，默认英文。",
            },
            {
              name: "className / toolbarClassName",
              type: "string",
              description: "分别合并到 .vis-data-table 与 .vis-data-table__toolbar。",
            },
          ]}
        />
      </Section>

      <Section title="无障碍与键盘">
        <A11y
          items={[
            "表格保留原生 table/thead/tbody/th/td 语义；滚动包装容器带 role=\"region\"、可访问名称与 tabIndex=0，可键盘横向滚动。",
            "可排序列的 th 暴露 aria-sort=\"ascending|descending|none\"，表头内为真实 button，Tab 可达、Enter/Space 切换排序。",
            "搜索输入有可访问名称；筛选使用 VisibleUI Select 的键盘/读屏行为；清除筛选、翻页、每页条数均为真实按钮/选择器。",
            "行选择使用 role=\"checkbox\" 的 Checkbox，表头全选在部分选中时暴露混合状态；每行标签由 selectRowLabel 生成。",
            "加载区域 role=\"status\" + aria-live，错误区域 role=\"alert\"，避免仅凭视觉颜色传达状态。",
          ]}
          keys={[
            { keys: ["Tab"], action: "在搜索、筛选、表头排序、行复选框与分页间移动" },
            { keys: ["Enter", "Space"], action: "切换排序、勾选行或触发分页按钮" },
            { keys: ["ArrowDown"], action: "在 Select 筛选器中移动选项（打开后）" },
            { keys: ["Esc"], action: "关闭 Select 弹层" },
          ]}
        />
      </Section>

      <Section title="Do / Don't">
        <DoDont
          dos={[
            "列表需要搜索、筛选、排序或分页时用 DataTable；极简静态展示继续用 Table。",
            "把异步加载/错误/重试状态映射到 loading / error / onRetry，并在工具栏保留上下文操作。",
            "排序/搜索的值由 columns[].value 明确提供；显示文案（如角色中文名）与排序值分离时保持单一来源。",
          ]}
          donts={[
            "不要在 DataTable 里堆叠拖拽列宽、树形展开、聚合汇总或虚拟滚动——先作为 Pattern/独立需求评估。",
            "不要只靠颜色表示选中或状态；行选中同步复选框 aria-checked，状态加文本/徽标。",
            "不要给每列都开排序而没有 value()；可排序标志必须建立在明确值上。",
          ]}
        />
      </Section>
    </>
  );
}
