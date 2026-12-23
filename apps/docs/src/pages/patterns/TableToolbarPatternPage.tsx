import { useState } from "react";
import { Badge, Button, DataTable, Select, Switch } from "@visible-ui/react";
import type { DataTableColumn, DataTableFilter } from "@visible-ui/react";
import {
  A11y,
  Control,
  Demo,
  DoDont,
  PageHeader,
  Section,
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
      <Badge
        tone={
          row.status === "suspended"
            ? "danger"
            : row.status === "invited"
              ? "warning"
              : "success"
        }
      >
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
/>`;

export function TableToolbarPatternPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [density, setDensity] = useState<"comfortable" | "compact">("comfortable");
  const [selected, setSelected] = useState<string[]>([]);

  return (
    <>
      <PageHeader
        eyebrow="PATTERNS · DATA"
        title="表格工具栏与筛选"
        lead="数据表组合模式：工具栏搜索 + 多列筛选 + 右侧批量操作，表格内排序、选择与分页，状态区处理加载/错误/空结果。Table 仍保持纯语义，不因组合层变复杂而污染基础组件。"
      />

      <Section
        title="实时示例"
        description="输入不存在的成员名触发空结果与清除筛选；切换加载/错误/密度；勾选成员后在工具栏右侧执行批量操作。"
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
              searchable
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
              error={error ? "无法加载成员列表，请重试。" : undefined}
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
                    <Button variant="secondary" size="sm" onClick={() => setSelected([])}>
                      清空选择
                    </Button>
                  </span>
                ) : (
                  <Button variant="secondary" size="sm" onClick={() => setSelected([])}>
                    刷新选择
                  </Button>
                )
              }
            />
          </div>
        </Demo>
      </Section>

      <Section title="状态与规格" description="工具栏始终保留上下文，状态区占据表格位置，避免布局跳动与筛选不可用。">
        <div className="docs-state-stack docs-state-stack--two">
          <div className="docs-state">
            <span className="docs-state__label">工具栏</span>
            <span className="docs-state__text">
              左侧搜索框 + 多个 Select 筛选；右侧 actions 槽位放批量操作或添加按钮；换行时保持底部对齐。
            </span>
          </div>
          <div className="docs-state">
            <span className="docs-state__label">空结果</span>
            <span className="docs-state__text">
              有搜索/筛选时显示空态说明与「清除筛选」按钮，点击后回到第一页并恢复全部行；没有筛选时仍显示空态说明。
            </span>
          </div>
          <div className="docs-state">
            <span className="docs-state__label">加载与错误</span>
            <span className="docs-state__text">
              加载态使用 Skeleton（role=status + aria-live）；错误态使用 role=alert 与重试按钮；根容器同步 aria-busy。
            </span>
          </div>
          <div className="docs-state">
            <span className="docs-state__label">排序 / 分页 / 选择</span>
            <span className="docs-state__text">
              表头按钮切换升序/降序并设置 aria-sort；页脚显示起止与总数、上下页、每页条数；表头复选框只全选当前页并支持不确定态。
            </span>
          </div>
        </div>
      </Section>

      <Section title="契约与结构" description="DataTable 是组合层而不是新的表格原语；基础 Table 的语义与 API 保持不变。">
        <ul className="docs-note-list">
          <li>
            <strong>组合来源：</strong> Table / TableHeader / TableBody / TableRow / TableHead / TableCell + TextField（搜索）+ Select（筛选与每页条数）+ Checkbox（选择）+ Skeleton（加载）+ Button（分页/重试/清除）。
          </li>
          <li>
            <strong>占位与样式：</strong> 根 .vis-data-table + data-density；工具栏 .vis-data-table__toolbar；状态 .vis-data-table__state；页脚 .vis-data-table__footer。所有间距/颜色来自 --vis-data-table-* 与全局令牌。
          </li>
          <li>
            <strong>状态所有权：</strong> 搜索、筛选、排序、分页可由 DataTable 内部管理，选择支持受控 selectedKeys；异步数据由调用方传入 loading/error/onRetry，不耦合具体数据请求库。
          </li>
          <li>
            <strong>不纳入核心：</strong> 虚拟滚动、列宽拖拽、列显隐持久化、分组聚合、导出 CSV 等留给独立 Scene/Pattern；无新增第三方数据组件依赖。
          </li>
        </ul>
      </Section>

      <Section title="无障碍与键盘">
        <A11y
          items={[
            "表格区域有可访问名称（label），滚动容器可聚焦以便键盘横向滚动；表格保持原生列/行/单元格语义。",
            "搜索框带 aria-label；筛选与每页条数使用 Select 的 combobox 键盘行为；空态/错误态有明确可读文本与操作按钮。",
            "排序表头是 th 内的 button，选中列带 aria-sort；行选择为真实 checkbox 并带行名；全选仅作用于当前页。",
            "分页按钮在首页/末页禁用；页脚范围文本与当前页/总页数可供读屏读取；加载与错误状态分别通过 role=status / role=alert 播报。",
          ]}
          keys={[
            { keys: ["Tab"], action: "依次经过搜索、筛选、表头排序、行复选框与分页" },
            { keys: ["Enter", "Space"], action: "触发表头排序、行勾选或分页" },
            { keys: ["ArrowDown", "Escape"], action: "在筛选 Select 中移动 / 关闭弹层" },
            { keys: ["Tab"], action: "在工具栏操作与表格之间移动" },
          ]}
        />
      </Section>

      <Section title="Do / Don't">
        <DoDont
          dos={[
            "工具栏筛选与表格筛选共享同一数据源；空结果提供清除筛选，而不是让用户逐个手动清空。",
            "加载与错误状态仍展示工具栏，用户可以直接改筛选或重试。",
            "表格选择数量放在工具栏操作旁，危险批量操作前保留确认与撤销。",
          ]}
          donts={[
            "不要在列头堆叠多项交互排序/筛选/菜单而无键盘可达名称。",
            "不要用未受控的 DOM 操作过滤行；通过 columns[].value 与 filters[].predicate 保持单一数据来源。",
            "不要在 <1000 行时引入虚拟滚动与复杂状态缓存；真实大数据场景另行评估 TanStack Virtual 并记录收益。",
          ]}
        />
      </Section>

      <Section title="性能与边界">
        <ul className="docs-note-list">
          <li>客户端筛选/排序/分页在每次状态变化时用 useMemo 计算；8–数百行规模足够，文档页与设置页无额外网络层。</li>
          <li>超过约 1000 行或需要服务端搜索/分页时，使用 <code>loading</code>、外部 rows 与受控 <code>selectedKeys</code>，由服务端返回当前页即可；不在核心引入虚拟滚动，触发时优先复用成熟 headless 方案并记录体积/许可。</li>
          <li>不使用 JS 动画库或运行时样式注入；筛选/分页控件沿用组件库 CSS 与令牌。</li>
        </ul>
      </Section>
    </>
  );
}
