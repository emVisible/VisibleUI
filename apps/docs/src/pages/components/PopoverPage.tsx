import { useState } from "react";
import { SlidersHorizontal } from "@visible-ui/icons";
import {
  Button,
  Checkbox,
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "@visible-ui/react";
import {
  A11y,
  Demo,
  DoDont,
  PageHeader,
  PropsTable,
  Section,
  StateGrid,
} from "../../components/PageBlocks";

const FILTERS = ["表单", "浮层", "数据"];

const code = `<Popover>
  <PopoverTrigger render={<Button variant="secondary" />}>
    筛选
  </PopoverTrigger>
  <PopoverContent>
    <PopoverTitle>筛选组件</PopoverTitle>
    <PopoverDescription>按分类过滤组件索引。</PopoverDescription>
    <Checkbox label="表单" />
    <PopoverClose render={<Button size="sm" />}>应用</PopoverClose>
  </PopoverContent>
</Popover>`;

export function PopoverPage() {
  const [selected, setSelected] = useState<string[]>(["表单"]);
  const [applied, setApplied] = useState<string[]>(["表单"]);

  return (
    <>
      <PageHeader
        eyebrow="COMPONENTS · OVERLAY"
        title="Popover"
        lead="带交互内容的非模态浮层，基于 Base UI Popover。视觉是 bg.raised 直角面板、1px 边框、无阴影；标题与描述自动关联 aria-labelledby / aria-describedby，Portal 自动携带最近祖先的 data-mode。"
      />

      <Section title="实时示例" description="打开筛选面板勾选分类并应用；取消会还原选择，Esc 与外点也会关闭并归还焦点。">
        <Demo layout="column" code={code}>
          <div className="docs-row">
            <Popover>
              <PopoverTrigger
                render={
                  <Button variant="secondary" iconStart={<SlidersHorizontal size={14} />} />
                }
              >
                筛选
              </PopoverTrigger>
              <PopoverContent>
                <PopoverTitle>筛选组件</PopoverTitle>
                <PopoverDescription>按分类过滤组件索引。</PopoverDescription>
                <div className="docs-popover-form">
                  {FILTERS.map((filter) => (
                    <Checkbox
                      key={filter}
                      label={filter}
                      checked={selected.includes(filter)}
                      onCheckedChange={(checked) =>
                        setSelected((previous) =>
                          checked ? [...previous, filter] : previous.filter((x) => x !== filter)
                        )
                      }
                    />
                  ))}
                </div>
                <div className="docs-popover-actions">
                  <PopoverClose
                    render={<Button variant="ghost" size="sm" />}
                    onClick={() => setSelected(applied)}
                  >
                    取消
                  </PopoverClose>
                  <PopoverClose
                    render={<Button size="sm" />}
                    onClick={() => setApplied(selected)}
                  >
                    应用
                  </PopoverClose>
                </div>
              </PopoverContent>
            </Popover>
            <span className="docs-live" role="status" aria-live="polite">
              已应用：{applied.length > 0 ? applied.join("、") : "无"}
            </span>
          </div>
        </Demo>
      </Section>

      <Section title="状态">
        <StateGrid
          items={[
            {
              label: "关闭（默认）",
              children: (
                <span className="docs-state__text">
                  仅渲染触发器，Portal 不挂载；触发器带 aria-haspopup 与 aria-expanded="false"。
                </span>
              ),
            },
            {
              label: "打开",
              children: (
                <span className="docs-state__text">
                  面板挂到 Portal：bg.raised、1px 边框、0 圆角、无阴影；role="dialog" 自动关联标题与描述。
                </span>
              ),
            },
            {
              label: "关闭方式",
              children: (
                <span className="docs-state__text">
                  Esc、点击面板外或 PopoverClose 关闭；焦点回到触发它的按钮。
                </span>
              ),
            },
            {
              label: "Portal 主题",
              children: (
                <span className="docs-state__text">
                  面板携带触发器最近祖先的 data-mode，子树的 Light / Dark 在浮层中同样生效。
                </span>
              ),
            },
          ]}
        />
      </Section>

      <Section title="Props">
        <PropsTable
          caption="Popover props"
          rows={[
            {
              name: "Popover · open / defaultOpen / onOpenChange",
              type: "boolean / (open, details) => void",
              description: "受控或非受控的打开状态（Base UI Root 原语）。",
            },
            {
              name: "PopoverTrigger · render",
              type: "ReactElement",
              description: "把触发行为合并到 VisibleUI Button 等元素上。",
            },
            {
              name: "PopoverContent · side",
              type: '"top" | "bottom" | "left" | "right"',
              default: '"bottom"',
              description: "优先出现的一侧，空间不足时自动翻转。",
            },
            {
              name: "PopoverContent · align",
              type: '"start" | "center" | "end"',
              default: '"center"',
              description: "相对触发器的对齐方式。",
            },
            {
              name: "PopoverContent · sideOffset / alignOffset",
              type: "number",
              default: "6 / 0",
              description: "面板与触发器的像素间距。",
            },
            {
              name: "PopoverTitle / PopoverDescription",
              type: "Base UI 原语",
              description: "自动为面板提供 aria-labelledby / aria-describedby。",
            },
            {
              name: "PopoverClose",
              type: "Base UI 原语",
              description: "用 render={<Button />} 合并到可见按钮；点击后面板关闭并把焦点还给触发器。",
            },
            {
              name: "PopoverContent · className / …rest",
              type: "HTMLAttributes<HTMLDivElement>",
              description: "面板样式与其余 Popup 属性透传；默认宽 280px。",
            },
          ]}
        />
      </Section>

      <Section title="无障碍与键盘">
        <A11y
          items={[
            "面板渲染 role=\"dialog\"，PopoverTitle / PopoverDescription 自动关联 aria-labelledby / aria-describedby，读屏进入时先读标题与说明。",
            "触发器保留 aria-haspopup=\"dialog\" 与 aria-expanded；打开后焦点移入面板，Tab 在面板内控件间移动。",
            "Esc 或点击面板外关闭；关闭后焦点回到触发器。",
            "Popover 是非模态的：不锁定页面滚动、不遮挡背景交互；需要聚焦确认或阻断背景时使用 Dialog。",
            "面板由 Portal 渲染但携带触发器最近祖先的 data-mode，子树主题同样生效。",
          ]}
          keys={[
            { keys: ["Enter", "Space"], action: "在触发器上打开 / 关闭面板" },
            { keys: ["Tab"], action: "在面板与页面可聚焦控件间移动" },
            { keys: ["Esc"], action: "关闭面板并归还焦点" },
          ]}
        />
      </Section>

      <Section title="Do / Don't">
        <DoDont
          dos={[
            "用于筛选器、分享面板、快捷设置等带少量交互的次级浮层。",
            "提供 PopoverTitle，必要时加 PopoverDescription 说明用途。",
            "提供明确的关闭或应用动作（PopoverClose 或外点 / Esc 自动关闭）。",
          ]}
          donts={[
            "不要用 Popover 做破坏性确认或需要阻断背景的任务——使用 Dialog。",
            "不要在面板里塞长表单或整页内容；保持 1–3 个字段或控件组。",
            "不要没有反馈地吞掉选择：确认后更新可见状态或关闭并保留结果。",
          ]}
        />
      </Section>
    </>
  );
}
