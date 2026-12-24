import { useState } from "react";
import { NavList, NavListGroup, NavListLink, Select } from "@visible-ui/react";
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

const code = `<NavList aria-label="文档导航">
  <NavListGroup index="01" label="开始">
    <NavListLink href="#/overview" current>概览</NavListLink>
  </NavListGroup>
  <NavListGroup index="02" label="组件 · 操作" columns={2}>
    <NavListLink href="#/components/button">Button</NavListLink>
    <NavListLink href="#/components/icon-button">IconButton</NavListLink>
  </NavListGroup>
</NavList>`;

export function NavListPage() {
  const [columns, setColumns] = useState<1 | 2>(2);

  return (
    <>
      <PageHeader
        eyebrow="COMPONENTS · NAVIGATION"
        title="NavList"
        lead="面向侧栏与目录的分组导航列表。组标题用等宽微标签配编号与右侧引导发丝线；组内支持 1 / 2 列索引网格，当前项用 2px 内缩强调条与表面底色标记。"
      />

      <Section
        title="实时示例"
        description="切换组内列数：单列用于长标签与阅读型目录，双列用于组件索引，在较窄的侧栏里按行主序排列。"
      >
        <Demo
          layout="start"
          code={code}
          controls={
            <Control label="columns">
              <Select
                aria-label="columns"
                size="sm"
                options={[
                  { value: "1", label: "1" },
                  { value: "2", label: "2" },
                ]}
                value={String(columns)}
                onValueChange={(value) => setColumns((value === "1" ? 1 : 2) as 1 | 2)}
              />
            </Control>
          }
        >
          <NavList aria-label="示例导航" className="docs-nav-demo docs-nav-demo--compact">
            <NavListGroup index="01" label="开始">
              <NavListLink href="#overview" current onClick={(event) => event.preventDefault()}>
                概览
              </NavListLink>
            </NavListGroup>
            <NavListGroup index="02" label="组件 · 操作" columns={columns}>
              <NavListLink href="#components/button" onClick={(event) => event.preventDefault()}>
                Button
              </NavListLink>
              <NavListLink
                href="#components/icon-button"
                onClick={(event) => event.preventDefault()}
              >
                IconButton
              </NavListLink>
            </NavListGroup>
            <NavListGroup index="03" label="组件 · 表单" columns={columns}>
              {["Checkbox", "Combobox", "Field", "NumberField", "Select", "Switch", "TextArea", "TextField"].map(
                (label) => (
                  <NavListLink
                    key={label}
                    href={`#components/${label.toLowerCase()}`}
                    onClick={(event) => event.preventDefault()}
                  >
                    {label}
                  </NavListLink>
                )
              )}
            </NavListGroup>
          </NavList>
        </Demo>
      </Section>

      <Section title="状态">
        <StateGrid
          items={[
            {
              label: "当前项 · aria-current=page",
              children: (
                <NavList aria-label="当前项示例" className="docs-nav-demo">
                  <NavListGroup index="01" label="开始">
                    <NavListLink href="#overview" current onClick={(event) => event.preventDefault()}>
                      概览
                    </NavListLink>
                    <NavListLink href="#install" onClick={(event) => event.preventDefault()}>
                      安装
                    </NavListLink>
                  </NavListGroup>
                </NavList>
              ),
            },
            {
              label: "双列索引 · 窄侧栏",
              children: (
                <NavList
                  aria-label="双列索引示例"
                  className="docs-nav-demo docs-nav-demo--compact"
                >
                  <NavListGroup index="04" label="组件 · 数据展示" columns={2}>
                    {["Badge", "DataTable", "Kbd", "Table"].map((label) => (
                      <NavListLink
                        key={label}
                        href={`#components/${label.toLowerCase()}`}
                        onClick={(event) => event.preventDefault()}
                      >
                        {label}
                      </NavListLink>
                    ))}
                  </NavListGroup>
                </NavList>
              ),
            },
            {
              label: "右侧 meta 元数据",
              children: (
                <NavList aria-label="meta 示例" className="docs-nav-demo">
                  <NavListGroup index="05" label="面板">
                    <NavListLink
                      href="#tokens"
                      meta="197"
                      onClick={(event) => event.preventDefault()}
                    >
                      令牌
                    </NavListLink>
                    <NavListLink
                      href="#components"
                      meta="29"
                      onClick={(event) => event.preventDefault()}
                    >
                      组件
                    </NavListLink>
                  </NavListGroup>
                </NavList>
              ),
            },
            {
              label: "长标签 · 单行省略",
              children: (
                <NavList aria-label="长标签示例" className="docs-nav-demo docs-nav-demo--compact">
                  <NavListGroup index="06" label="Patterns 模式">
                    <NavListLink
                      href="#patterns/table-toolbar"
                      onClick={(event) => event.preventDefault()}
                    >
                      表格工具栏与筛选
                    </NavListLink>
                  </NavListGroup>
                </NavList>
              ),
            },
          ]}
        />
      </Section>

      <Section title="Props">
        <PropsTable
          caption="NavList props"
          rows={[
            {
              name: "aria-label / aria-labelledby",
              type: "string",
              description: "导航地标必须提供可访问名称；透传到根 <nav>。",
            },
            {
              name: "className / …rest",
              type: "HTMLAttributes<HTMLElement>",
              description: "根 nav 的样式类与其余属性透传，ref 指向 nav。",
            },
          ]}
        />
        <PropsTable
          caption="NavListGroup props"
          rows={[
            {
              name: "label",
              type: "ReactNode",
              description: "分组标题；渲染为等宽大写微标签，右侧以 1px 引导线延伸到容器边缘，并作为列表的 aria-labelledby。",
            },
            {
              name: "index",
              type: "string",
              description: "可选编号（如 \"02\"），等宽数字排在组标题前，用于建立目录顺序。",
            },
            {
              name: "columns",
              type: "1 | 2",
              default: "1",
              description: "组内条目列数；双列采用等宽网格，DOM 顺序即行主序阅读顺序。",
            },
          ]}
        />
        <PropsTable
          caption="NavListLink props"
          rows={[
            {
              name: "current",
              type: "boolean",
              default: "false",
              description: "当前页；设置 aria-current=\"page\" 并显示表面底色与 2px 内缩强调条。",
            },
            {
              name: "meta",
              type: "ReactNode",
              description: "右侧对齐的元数据位（计数、快捷键或短标记），等宽小字，不参与链接名称。",
            },
            {
              name: "href / onClick / …rest",
              type: "AnchorHTMLAttributes<HTMLAnchorElement>",
              description: "原生锚点属性透传到 <a>；外层 <li> 由组件渲染，ref 指向 <a>。",
            },
          ]}
        />
      </Section>

      <Section title="无障碍">
        <A11y
          items={[
            "根元素是带名称的 <nav> 地标，例如 aria-label=\"站点目录\"；每组列表是 <ul>，通过 aria-labelledby 关联组标题。",
            "当前页自动设置 aria-current=\"page\"，读屏可播报当前位置；不要只手写视觉高亮。",
            "全部交互是原生链接：Tab 顺序与 DOM 顺序一致，2px 内缩强调条让激活项不依赖颜色单独传达。",
            "双列网格按行主序排列，DOM 顺序与视觉顺序一致；标签超长时视觉省略，但文本仍保持完整的可访问名称。",
            "焦点环为 2px focus.ring 内缩描边；组标题与右侧引导线为纯装饰，不进入可访问名称。",
          ]}
          keys={[
            { keys: ["Tab"], action: "在 PageHeader / 搜索框 / 各导航链接间顺序移动焦点。" },
            { keys: ["Enter"], action: "打开当前聚焦的链接页面。" },
          ]}
        />
      </Section>

      <Section title="Do / Don't">
        <DoDont
          dos={[
            "用 NavList 承载网站或应用的目录、设置分区与文档侧栏；每组 2–10 项，组标题短而明确。",
            "组件多的目录按领域分组并启用 columns={2}，同时在较窄的 240px 侧栏里检查截断。",
            "当前项用 current 属性表达，让样式与 aria-current 同步。",
          ]}
          donts={[
            "不要把命令或动作放进 NavList——用 Menu 或 Button；这里只做导航。",
            "不要在组标题里堆额外装饰图标；编号、等宽标题与引导线已经足够定位。",
            "不要在同一页叠放两级以上 NavList 目录，嵌套导航会加重键盘与读屏负担。",
          ]}
        />
      </Section>
    </>
  );
}
