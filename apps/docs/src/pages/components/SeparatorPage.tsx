import { useState } from "react";
import { Card, CardContent, Select, Separator } from "@visible-ui/react";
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

const code = `<Separator />

<Separator orientation="vertical" />

<Separator decorative />`;

export function SeparatorPage() {
  const [orientation, setOrientation] = useState<"horizontal" | "vertical">("horizontal");

  return (
    <>
      <PageHeader
        eyebrow="COMPONENTS · LAYOUT"
        title="Separator"
        lead="1px 发丝分隔线，用于划分内容或工具栏分组。水平贯穿容器，垂直随行高拉伸；可用 decorative 从读屏中隐藏，或被读屏识别为语义分隔符。"
      />

      <Section title="实时示例" description="切换方向，观察水平内容分隔与垂直工具栏分组。">
        <Demo
          layout="column"
          code={code}
          controls={
            <Control label="orientation">
              <Select
                aria-label="orientation"
                size="sm"
                options={[
                  { value: "horizontal", label: "horizontal" },
                  { value: "vertical", label: "vertical" },
                ]}
                value={orientation}
                onValueChange={(value) =>
                  setOrientation((value ?? "horizontal") as "horizontal" | "vertical")
                }
              />
            </Control>
          }
        >
          {orientation === "horizontal" ? (
            <div className="docs-sep-block">
              <p>令牌构建完成</p>
              <Separator />
              <p className="docs-caption">
                197 个令牌叶子已生成 CSS、TS、RN 主题与清单。
              </p>
            </div>
          ) : (
            <div className="docs-sep-toolbar">
              <span>文档</span>
              <Separator orientation="vertical" />
              <span>令牌</span>
              <Separator orientation="vertical" />
              <span>组件</span>
            </div>
          )}
        </Demo>
      </Section>

      <Section title="状态">
        <StateGrid
          items={[
            {
              label: "horizontal · 语义分隔符",
              children: (
                <div className="docs-sep-block">
                  <span className="docs-caption">构建产物</span>
                  <Separator />
                  <span className="docs-caption">对比度门禁</span>
                </div>
              ),
            },
            {
              label: "vertical · 工具栏",
              children: (
                <div className="docs-sep-toolbar">
                  <span>CSS</span>
                  <Separator orientation="vertical" />
                  <span>TS</span>
                  <Separator orientation="vertical" />
                  <span>RN</span>
                </div>
              ),
            },
            {
              label: "decorative · 仅装饰",
              children: (
                <div className="docs-sep-block">
                  <span className="docs-caption">读屏会忽略这条线</span>
                  <Separator decorative />
                  <span className="docs-caption">role=none + aria-hidden</span>
                </div>
              ),
            },
            {
              label: "卡片内分隔",
              children: (
                <Card padding="sm" style={{ width: "100%" }}>
                  <CardContent>
                    <p className="docs-card-copy">上面的说明文字</p>
                    <Separator className="docs-sep-spaced" />
                    <p className="docs-card-copy">下面的补充文字</p>
                  </CardContent>
                </Card>
              ),
            },
          ]}
        />
      </Section>

      <Section title="Props">
        <PropsTable
          caption="Separator props"
          rows={[
            {
              name: "orientation",
              type: '"horizontal" | "vertical"',
              default: '"horizontal"',
              description: "水平为 1px 高、撑满容器；垂直为 1px 宽、随父容器高度拉伸。",
            },
            {
              name: "decorative",
              type: "boolean",
              default: "false",
              description: "为 true 时设置 role=\"none\" 与 aria-hidden=\"true\"，读屏忽略。",
            },
            {
              name: "className / …rest",
              type: "HTMLAttributes<HTMLDivElement>",
              description: "根 div 的样式类与其余属性透传。",
            },
          ]}
        />
      </Section>

      <Section title="无障碍">
        <A11y
          items={[
            "默认渲染 role=\"separator\" 与 aria-orientation，读屏会在内容之间播报分隔。",
            "纯视觉用途（如卡片内的留白装饰）传 decorative：role=\"none\" + aria-hidden=\"true\"。",
            "分隔符不可聚焦、不响应点击；不要把需要操作的功能做成分隔线。",
            "颜色使用 border.default（比 border.subtle 更清晰），在画布、表面与浮起层上均可辨认。",
            "垂直分隔符不设置固定高度，由 align-self: stretch 跟随父容器行高；父容器需有明确高度（如 32px 工具栏）。",
          ]}
        />
      </Section>

      <Section title="Do / Don't">
        <DoDont
          dos={[
            "用 Separator 划分同一区域内的内容层级，或工具栏里的分组。",
            "结构上有意义时保留默认语义分隔符；只是装饰时传 decorative。",
            "垂直分隔符放在有明确高度的横向容器里（工具栏、按钮组）。",
          ]}
          donts={[
            "不要用分隔线堆叠出表格或卡片栅格——那是边框的职责。",
            "不要在已经用标题与留白清晰分组的区域再加多余分隔线。",
            "不要依赖分隔线表达唯一的关键信息；它只辅助结构。",
          ]}
        />
      </Section>
    </>
  );
}
