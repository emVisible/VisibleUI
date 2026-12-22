import { CircleCheck, CircleDot, Sparkles } from "@visible-ui/icons";
import { Badge } from "@visible-ui/react";
import {
  A11y,
  Demo,
  DoDont,
  PageHeader,
  PropsTable,
  Section,
} from "../../components/PageBlocks";

const code = `<Badge tone="success" dot>已发布</Badge>
<Badge tone="accent" icon={<Sparkles size={12} />}>新功能</Badge>
<Badge tone="warning" size="md">待审核</Badge>`;

const tones = [
  { tone: "neutral", label: "中性" },
  { tone: "accent", label: "强调" },
  { tone: "success", label: "成功" },
  { tone: "warning", label: "警告" },
  { tone: "danger", label: "危险" },
  { tone: "info", label: "信息" },
] as const;

export function BadgePage() {
  return (
    <>
      <PageHeader
        eyebrow="COMPONENTS · DATA DISPLAY"
        title="Badge"
        lead="紧凑的状态标签，用于元数据、计数与状态标记。六种语义色调、两档尺寸，可选状态圆点或图标；文本对比度在浅色底上全部 ≥ 4.5:1。"
      />

      <Section title="实时示例" description="切换右上角模式，观察浅色底与文字在两种模式下的映射。">
        <Demo layout="column" code={code} label="Badge 示例">
          <div className="docs-row">
            {tones.map((item) => (
              <Badge key={item.tone} tone={item.tone}>
                {item.label}
              </Badge>
            ))}
          </div>
          <div className="docs-row">
            {tones.map((item) => (
              <Badge key={item.tone} tone={item.tone} size="md" dot>
                {item.label}
              </Badge>
            ))}
          </div>
          <div className="docs-row">
            <Badge tone="accent" icon={<Sparkles size={12} />}>
              新功能
            </Badge>
            <Badge tone="success" icon={<CircleCheck size={12} />}>
              已发布
            </Badge>
            <Badge tone="neutral" icon={<CircleDot size={12} />}>
              草稿
            </Badge>
            <Badge tone="danger" dot>
              已阻塞
            </Badge>
          </div>
        </Demo>
      </Section>

      <Section title="状态与规格">
        <div className="docs-table-wrap">
          <table className="docs-table">
            <thead>
              <tr>
                <th scope="col">色调</th>
                <th scope="col">前景</th>
                <th scope="col">浅底</th>
                <th scope="col">边框</th>
                <th scope="col">典型用途</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["neutral", "fg.secondary", "bg.subtle", "border.subtle", "草稿、标签、分类"],
                ["accent", "accent.fg", "accent.soft", "accent.border", "新功能、选中、强调"],
                ["success", "status.successFg", "status.successSoft", "status.successBorder", "已发布、通过、完成"],
                ["warning", "status.warningFg", "status.warningSoft", "status.warningBorder", "待审核、将过期"],
                ["danger", "status.dangerFg", "status.dangerSoft", "status.dangerBorder", "失败、阻塞、破坏性"],
                ["info", "status.infoFg", "status.infoSoft", "status.infoBorder", "提示、说明、链接态"],
              ].map(([tone, fg, bg, border, usage]) => (
                <tr key={tone}>
                  <td>{tone}</td>
                  <td className="docs-table__type">{fg}</td>
                  <td className="docs-table__type">{bg}</td>
                  <td className="docs-table__type">{border}</td>
                  <td className="docs-table__plain">{usage}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="docs-caption">
          尺寸：sm 高 20px / 字号 12px；md 高 24px / 字号 13px。圆角使用 radius.full。
        </p>
      </Section>

      <Section title="Props">
        <PropsTable
          caption="Badge props"
          rows={[
            {
              name: "tone",
              type: '"neutral" | "accent" | "success" | "warning" | "danger" | "info"',
              default: '"neutral"',
              description: "语义色调，映射到对应的前景 / 浅底 / 边框令牌。",
            },
            {
              name: "size",
              type: '"sm" | "md"',
              default: '"sm"',
              description: "高度 20 / 24px。",
            },
            {
              name: "dot",
              type: "boolean",
              default: "false",
              description: "前置状态圆点，使用 currentColor 并标记 aria-hidden。",
            },
            {
              name: "icon",
              type: "ReactNode",
              default: "—",
              description: "前置装饰图标（建议 12px），包裹在 aria-hidden 容器中。",
            },
            {
              name: "…rest",
              type: "HTMLAttributes<HTMLSpanElement>",
              description: "其余 span 属性透传。",
            },
          ]}
        />
      </Section>

      <Section title="无障碍">
        <A11y
          items={[
            "Badge 是纯展示的 <span>，不可聚焦也不响应点击；需要操作时请使用 Button 或链接。",
            "六种色调的文字在各自浅底上对比度全部 ≥ 4.5:1，并同时被对比度门禁覆盖。",
            "状态圆点与图标为装饰元素，标记 aria-hidden=\"true\"，不重复朗读。",
            "颜色不是唯一的信息载体：保留明确的文字标签（如「已发布」而非只有绿点）。",
            "尺寸小、字重中等，适合与标题或表格单元格并排；不要单独承担操作入口。",
          ]}
        />
      </Section>

      <Section title="Do / Don't">
        <DoDont
          dos={[
            "用文字直接表达状态（已发布 / 待审核 / 已阻塞），再配色调强化。",
            "同一列表里同一含义只使用一种色调，保持语义一致。",
            "在标题旁或元数据行使用 sm 尺寸，md 留给需要更醒目的摘要区域。",
          ]}
          donts={[
            "不要用 Badge 充当按钮或链接——它没有焦点态与键盘交互。",
            "不要用颜色暗示不存在的严重性，例如把普通分类标成 danger。",
            "不要在一行里堆叠三种以上色调的 Badge，视觉噪音会盖过内容。",
          ]}
        />
      </Section>
    </>
  );
}
