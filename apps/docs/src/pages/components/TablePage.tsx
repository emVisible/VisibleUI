import { useState } from "react";
import {
  Badge,
  Select,
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@visible-ui/react";
import {
  A11y,
  Control,
  Demo,
  DoDont,
  PageHeader,
  PropsTable,
  Section,
} from "../../components/PageBlocks";

const ROWS = [
  { name: "tokens.css", type: "CSS", status: "已生成", size: "4.0 kB" },
  { name: "index.js", type: "React", status: "已生成", size: "26.5 kB" },
  { name: "visible-ui.css", type: "CSS", status: "已生成", size: "32.1 kB" },
  { name: "native.ts", type: "React Native", status: "待生成", size: "—" },
];

const code = `<Table wrapperLabel="构建产物">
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
</Table>`;

export function TablePage() {
  const [filter, setFilter] = useState<"all" | "done" | "pending">("all");
  const rows = ROWS.filter((row) =>
    filter === "all" ? true : filter === "done" ? row.status === "已生成" : row.status === "待生成"
  );

  return (
    <>
      <PageHeader
        eyebrow="COMPONENTS · DATA DISPLAY"
        title="Table"
        lead="结构化数据表格，纯语义化原生 table + 自有直角样式：1px 发丝网格、等宽大写表头、numeric 列右对齐等宽数字、caption 置于底部说明数据。v0.2 不含排序、分页与虚拟滚动。"
      />

      <Section title="实时示例" description="切换状态筛选，表格行与底部状态同步更新；表格可横向滚动时通过 wrapperLabel 成为可聚焦区域。">
        <Demo
          layout="column"
          code={code}
          controls={
            <Control label="状态">
              <Select
                aria-label="状态筛选"
                size="sm"
                options={[
                  { value: "all", label: "全部" },
                  { value: "done", label: "已生成" },
                  { value: "pending", label: "待生成" },
                ]}
                value={filter}
                onValueChange={(value) =>
                  setFilter((value ?? "all") as "all" | "done" | "pending")
                }
              />
            </Control>
          }
        >
          <Table wrapperLabel="构建产物示例表格">
            <TableCaption>示例数据，非真实构建结果。</TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead scope="col">产物</TableHead>
                <TableHead scope="col">类型</TableHead>
                <TableHead scope="col">状态</TableHead>
                <TableHead scope="col" numeric>
                  大小
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={4} className="docs-table-empty">
                    没有匹配的记录
                  </TableCell>
                </TableRow>
              ) : (
                rows.map((row) => (
                  <TableRow key={row.name}>
                    <TableCell>{row.name}</TableCell>
                    <TableCell>{row.type}</TableCell>
                    <TableCell>
                      <Badge tone={row.status === "已生成" ? "success" : "warning"}>
                        {row.status}
                      </Badge>
                    </TableCell>
                    <TableCell numeric>{row.size}</TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
          <span className="docs-live" role="status" aria-live="polite">
            显示 {rows.length} / {ROWS.length} 行
          </span>
        </Demo>
      </Section>

      <Section title="状态">
        <div className="docs-table-states">
          <div className="docs-table-state">
            <span className="docs-state__label">基础 · 表头与三行数据</span>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead scope="col">令牌</TableHead>
                  <TableHead scope="col">类型</TableHead>
                  <TableHead scope="col" numeric>
                    数量
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell>font.size</TableCell>
                  <TableCell>dimension</TableCell>
                  <TableCell numeric>11</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>layer</TableCell>
                  <TableCell>number</TableCell>
                  <TableCell numeric>5</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>shadow</TableCell>
                  <TableCell>shadow</TableCell>
                  <TableCell numeric>1</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </div>
          <div className="docs-table-state">
            <span className="docs-state__label">空状态 · colSpan 提示</span>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead scope="col">产物</TableHead>
                  <TableHead scope="col">状态</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell colSpan={2} className="docs-table-empty">
                    没有匹配「已归档」的记录
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </div>
          <div className="docs-table-state">
            <span className="docs-state__label">带 caption 与行表头</span>
            <Table>
              <TableCaption>行表头用 TableHead scope="row"，读屏按行读取名称。</TableCaption>
              <TableBody>
                <TableRow>
                  <TableHead scope="row">直角令牌</TableHead>
                  <TableCell numeric>6</TableCell>
                </TableRow>
                <TableRow>
                  <TableHead scope="row">状态色</TableHead>
                  <TableCell numeric>4</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </div>
        </div>
      </Section>

      <Section title="Props">
        <PropsTable
          caption="Table props"
          rows={[
            {
              name: "Table · wrapperClassName",
              type: "string",
              description: "横向滚动包装容器的样式类。",
            },
            {
              name: "Table · wrapperLabel",
              type: "string",
              description: "提供后包装容器成为可聚焦的 region（role=\"region\"、aria-label、tabIndex=0），便于键盘横向滚动宽表。",
            },
            {
              name: "Table · …rest",
              type: "TableHTMLAttributes<HTMLTableElement>",
              description: "原生 table 属性透传到 <table>。",
            },
            {
              name: "TableHeader / TableBody / TableFooter",
              type: "HTMLAttributes<HTMLTableSectionElement>",
              description: "对应 thead / tbody / tfoot。",
            },
            {
              name: "TableRow",
              type: "HTMLAttributes<HTMLTableRowElement>",
              description: "对应 tr。",
            },
            {
              name: "TableHead · numeric",
              type: "boolean",
              default: "false",
              description: "右对齐并使用等宽数字；其余 th 属性（scope 等）原样透传。",
            },
            {
              name: "TableCell · numeric",
              type: "boolean",
              default: "false",
              description: "右对齐等宽数字；支持 colSpan 等原生 td 属性。",
            },
            {
              name: "TableCaption",
              type: "HTMLAttributes<HTMLTableCaptionElement>",
              description: "底部说明文字（caption-side: bottom），同时作为表格的可访问名称。",
            },
          ]}
        />
      </Section>

      <Section title="无障碍与键盘">
        <A11y
          items={[
            "渲染原生 table / thead / tbody / tfoot / tr / th / td，读屏自动获得 table、row、columnheader、cell 等角色与行列关系。",
            "TableCaption 放在底部说明数据口径，同时作为表格的可访问名称（优先于 aria-label）。",
            "表头单元格传 scope=\"col\"，行表头传 scope=\"row\"，复杂表格也保持行列语义清晰。",
            "numeric 只改变对齐与等宽字体，不改变文本内容；数字仍按原样朗读。",
            "传 wrapperLabel 时，横向滚动容器成为可聚焦 region，键盘用户可聚焦后用方向键滚动宽表；表格无排序/分页交互，因此不添加多余按钮或 tabIndex。",
          ]}
          keys={[
            { keys: ["Tab"], action: "聚焦可滚动表格区域（传入 wrapperLabel 时）" },
            { keys: ["←", "→"], action: "在可聚焦区域内横向滚动宽表" },
          ]}
        />
      </Section>

      <Section title="Do / Don't">
        <DoDont
          dos={[
            "用 caption 说明数据来源或口径，用 scope 标明列表头与行表头。",
            "数值、大小、计数等列使用 numeric，让小数点与位数纵向对齐。",
            "宽表传入 wrapperLabel，让键盘用户也能横向滚动。",
          ]}
          donts={[
            "不要用 Table 做页面布局或卡片栅格——那是布局容器的职责。",
            "不要在单元格里堆叠整段说明或操作菜单；把主要信息放前两列，次要操作另设入口。",
            "不要在大数据量场景硬用静态表格；排序、分页、虚拟滚动留给后续版本或专门组件。",
          ]}
        />
      </Section>
    </>
  );
}
