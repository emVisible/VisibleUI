import { Copy, Info, Moon, Settings, Sun, Trash2 } from "@visible-ui/icons";
import { Badge, Button, IconButton, Tooltip } from "@visible-ui/react";
import {
  A11y,
  Demo,
  DoDont,
  PageHeader,
  PropsTable,
  Section,
  StateGrid,
} from "../../components/PageBlocks";

const code = `<Tooltip content="复制链接">
  <IconButton icon={<Copy size={16} />} label="复制链接" />
</Tooltip>

<Tooltip content="切换为 Dark 模式" side="bottom" delay={300}>
  <Button variant="secondary" iconStart={<Moon size={14} />}>
    切换模式
  </Button>
</Tooltip>`;

export function TooltipPage() {
  return (
    <>
      <PageHeader
        eyebrow="COMPONENTS · OVERLAY"
        title="Tooltip"
        lead="悬浮或键盘聚焦时的简短说明，基于 Base UI Tooltip。视觉是直角反色墨块配 11px 等宽小字；打开时触发器通过 aria-describedby 指向气泡，Escape 可关闭；只承载一两个短句，不替代可访问名称。"
      />

      <Section
        title="实时示例"
        description="悬停或按 Tab 聚焦触发任意示例；气泡 300ms 后打开，按 Esc 关闭。"
      >
        <Demo layout="column" code={code} label="Tooltip 示例">
          <div className="docs-tooltip-grid">
            <Tooltip content="上方：复制链接" side="top" delay={0}>
              <IconButton icon={<Copy size={16} />} label="复制（上方提示）" variant="secondary" />
            </Tooltip>
            <Tooltip content="右侧：切换模式" side="right" delay={0}>
              <IconButton icon={<Sun size={16} />} label="切换模式（右侧提示）" variant="secondary" />
            </Tooltip>
            <Tooltip content="下方：打开设置" side="bottom" delay={0}>
              <IconButton icon={<Settings size={16} />} label="设置（下方提示）" variant="secondary" />
            </Tooltip>
            <Tooltip content="左侧：删除草稿" side="left" delay={0}>
              <IconButton icon={<Trash2 size={16} />} label="删除（左侧提示）" variant="danger" />
            </Tooltip>
            <Tooltip content="按钮同样可以作为触发器" side="top" delay={0}>
              <Button variant="ghost" size="sm" iconStart={<Info size={14} />}>
                说明
              </Button>
            </Tooltip>
          </div>
        </Demo>
      </Section>

      <Section title="状态">
        <StateGrid
          items={[
            {
              label: "关闭（默认）",
              children: (
                <span className="docs-state__text">气泡不在 DOM 中；触发器保持既有名称与描述。</span>
              ),
            },
            {
              label: "悬停打开",
              children: (
                <span className="docs-state__text">
                  指针停留 <Badge tone="neutral" size="sm">delay</Badge> 毫秒后打开；移出或点击后关闭。
                </span>
              ),
            },
            {
              label: "键盘聚焦",
              children: (
                <span className="docs-state__text">
                  Tab 聚焦触发器时立即打开，并设置 <code>aria-describedby</code>。
                </span>
              ),
            },
            {
              label: "Esc 关闭",
              children: (
                <span className="docs-state__text">按 Esc 关闭气泡；焦点仍停留在触发器上。</span>
              ),
            },
          ]}
        />
      </Section>

      <Section title="Props">
        <PropsTable
          caption="Tooltip props"
          rows={[
            {
              name: "content",
              type: "ReactNode",
              description: "气泡内容，建议一两个短句；可包含简单文本与行内代码。",
            },
            {
              name: "children",
              type: "ReactElement",
              description: "唯一触发器元素；Tooltip 的触发属性会合并到它上面（不需要额外包裹 div）。",
            },
            {
              name: "side",
              type: '"top" | "bottom" | "left" | "right"',
              default: '"top"',
              description: "优先出现的一侧，空间不足时自动翻转。",
            },
            {
              name: "align",
              type: '"start" | "center" | "end"',
              default: '"center"',
              description: "相对于触发器的对齐方式。",
            },
            {
              name: "sideOffset",
              type: "number",
              default: "6",
              description: "气泡与触发器之间的像素间距。",
            },
            {
              name: "delay",
              type: "number",
              default: "300",
              description: "悬停后延迟打开毫秒数；键盘聚焦立即打开。",
            },
            {
              name: "disabled",
              type: "boolean",
              default: "false",
              description: "禁用时不打开气泡，也不拦截触发器的其他行为。",
            },
            {
              name: "open / defaultOpen / onOpenChange",
              type: "受控或非受控",
              description: "需要程序化控制时使用；TooltipProvider 可为多个气泡提供共享延迟。",
            },
          ]}
        />
      </Section>

      <Section title="无障碍与键盘">
        <A11y
          items={[
            "气泡渲染 role=\"tooltip\"；打开时触发器通过 aria-describedby 指向气泡 id，关闭时移除该关联。",
            "悬停与键盘聚焦都可触发；按 Esc 关闭；disabled 时不渲染气泡。",
            "触发器本身必须有可访问名称（如 IconButton 的 label）；Tooltip 只是补充说明，不替代名称。",
            "气泡内容只放简短文字，不放链接、按钮或表单控件——交互元素请放入 Popover 或 Dialog。",
            "气泡使用反色墨块（fg.primary 底、fg.inverse 文字），两种模式对比度 ≥ 12:1；等宽 11px 小字。",
          ]}
          keys={[
            { keys: ["Tab"], action: "聚焦触发器立即显示气泡" },
            { keys: ["Esc"], action: "关闭气泡，焦点留在触发器" },
            { keys: ["Tab"], action: "离开触发器后气泡自动关闭" },
          ]}
        />
      </Section>

      <Section title="Do / Don't">
        <DoDont
          dos={[
            "为图标按钮、截断的文本或陌生图标补充简短解释。",
            "气泡文案与触发器的可访问名称保持一致或互补，不写矛盾信息。",
            "需要展示较长说明或富内容时，改用 Popover、Dialog 或页内说明文字。",
          ]}
          donts={[
            "不要把关键信息只放在 Tooltip 里——触屏与键盘用户可能看不到。",
            "不要在气泡里放按钮、链接或输入框，也不要在其中嵌套另一个 Tooltip。",
            "不要给每个元素都加 Tooltip；可见文字已经清楚时它是多余的。",
          ]}
        />
      </Section>
    </>
  );
}
