import { useState } from "react";
import { Select, Switch } from "@visible-ui/react";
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

const options = [
  { value: "sans", label: "无衬线 · Sans" },
  { value: "serif", label: "衬线 · Serif" },
  { value: "mono", label: "等宽 · Mono" },
  { value: "script", label: "手写体（尚未提供）", disabled: true },
];

const code = `<Select
  label="字体栈"
  description="用于正文与界面文字。"
  placeholder="选择字体栈"
  options={options}
  value={value}
  onValueChange={setValue}
/>`;

export function SelectPage() {
  const [value, setValue] = useState<string | null>(null);
  const [size, setSize] = useState<"sm" | "md">("md");
  const [showError, setShowError] = useState(false);
  const [disabled, setDisabled] = useState(false);

  return (
    <>
      <PageHeader
        eyebrow="COMPONENTS · FORMS"
        title="Select"
        lead="下拉单选，基于 Base UI Select。触发器是标准 combobox 按钮；弹出列表是 bg.raised 的直角面板，选中项带 2px 强调色左线与 bg.selected，Portal 自动携带最近祖先的 data-mode。"
      />

      <Section
        title="实时示例"
        description="点击或用键盘打开列表；试试方向键高亮、Enter 选择、Esc 关闭与字母键查找。"
      >
        <Demo
          layout="column"
          code={code}
          controls={
            <>
              <Control label="size">
                <Select
                  aria-label="size"
                  size="sm"
                  options={[
                    { value: "sm", label: "sm · 32px" },
                    { value: "md", label: "md · 36px" },
                  ]}
                  value={size}
                  onValueChange={(next) => setSize((next ?? "md") as "sm" | "md")}
                />
              </Control>
              <Switch label="错误态" checked={showError} onCheckedChange={setShowError} />
              <Switch label="禁用" checked={disabled} onCheckedChange={setDisabled} />
            </>
          }
        >
          <div className="docs-row docs-row--stretch">
            <Select
              className="docs-field-demo"
              label="字体栈"
              description="用于正文与界面文字。"
              error={showError ? "请选择一个可用的字体栈。" : undefined}
              placeholder="选择字体栈"
              options={options}
              value={value}
              onValueChange={setValue}
              size={size}
              disabled={disabled}
              required
            />
            <span className="docs-live" role="status" aria-live="polite">
              value: {value === null ? "null" : value}
            </span>
          </div>
        </Demo>
      </Section>

      <Section title="状态">
        <StateGrid
          items={[
            {
              label: "默认 · 占位",
              children: <Select aria-label="默认" options={options} placeholder="选择字体栈" />,
            },
            {
              label: "已选值",
              children: (
                <Select aria-label="已选值" options={options} defaultValue="serif" />
              ),
            },
            {
              label: "sm · 32px",
              children: (
                <Select aria-label="sm" size="sm" options={options} defaultValue="mono" />
              ),
            },
            {
              label: "带说明",
              children: (
                <Select
                  aria-label="带说明"
                  options={options}
                  description="可随时在设置中修改。"
                  placeholder="请选择"
                />
              ),
            },
            {
              label: "错误",
              children: (
                <Select
                  aria-label="错误"
                  options={options}
                  error="请选择一个选项。"
                  placeholder="请选择"
                />
              ),
            },
            {
              label: "禁用",
              children: (
                <Select aria-label="禁用" options={options} defaultValue="sans" disabled />
              ),
            },
          ]}
        />
      </Section>

      <Section title="Props">
        <PropsTable
          caption="Select props"
          rows={[
            {
              name: "options",
              type: "{ value: string; label: ReactNode; disabled?: boolean }[]",
              description: "选项列表；空数组时显示 emptyMessage。",
            },
            {
              name: "value / defaultValue",
              type: "string | null",
              description: "受控 / 非受控值；null 显示 placeholder。",
            },
            {
              name: "onValueChange",
              type: "(value: string | null) => void",
              description: "选中项变化时回调，参数为选项 value。",
            },
            { name: "placeholder", type: "ReactNode", description: "未选择时触发器内的提示文字。" },
            { name: "label", type: "ReactNode", description: "字段标签，通过 htmlFor 关联触发器。" },
            {
              name: "description / error",
              type: "ReactNode",
              description: "说明或错误，经 aria-describedby 关联；错误时设置 aria-invalid。",
            },
            {
              name: "size",
              type: '"sm" | "md"',
              default: '"md"',
              description: "触发器高度 32 / 36px。",
            },
            { name: "disabled / required", type: "boolean", description: "禁用或必填状态。" },
            {
              name: "name",
              type: "string",
              description: "表单字段名（Base UI 会渲染隐藏 input 参与提交）。",
            },
            {
              name: "aria-label / aria-labelledby",
              type: "string",
              description: "没有可见 label 时提供可访问名称。",
            },
            {
              name: "className / triggerClassName",
              type: "string",
              description: "分别作用于外层字段容器与触发器按钮。",
            },
            {
              name: "side",
              type: '"top" | "bottom"',
              default: '"bottom"',
              description: "弹出列表优先出现的方向。",
            },
            {
              name: "alignItemWithTrigger",
              type: "boolean",
              default: "false",
              description: "让选中项与触发器文字对齐（Base UI 原生能力）。",
            },
            {
              name: "emptyMessage",
              type: "ReactNode",
              default: '"No options"',
              description: "options 为空时的空状态文案。",
            },
          ]}
        />
      </Section>

      <Section title="无障碍与键盘">
        <A11y
          items={[
            "触发器是 role=\"combobox\" 的按钮，带 aria-haspopup=\"listbox\" 与 aria-expanded。",
            "label 通过 htmlFor 关联触发器 id；说明与错误通过 aria-describedby 关联。",
            "弹出列表使用 role=\"listbox\" 与 role=\"option\"，选中项带 aria-selected，禁用项跳过选择。",
            "弹出层通过 Portal 挂载到 body，但仍在根 data-mode 的 CSS 变量作用域内。",
            "禁用态使用原生 disabled / aria-disabled，触发器不可打开列表。",
          ]}
          keys={[
            { keys: ["Enter", "Space", "↓"], action: "打开列表并高亮当前项" },
            { keys: ["↑", "↓"], action: "在选项之间移动高亮" },
            { keys: ["Home", "End"], action: "跳到首项 / 末项" },
            { keys: ["a–z"], action: "按文本类型查找选项（Base UI 内置）" },
            { keys: ["Enter"], action: "选择高亮项并关闭列表" },
            { keys: ["Esc"], action: "关闭列表，焦点回到触发器" },
          ]}
        />
      </Section>

      <Section title="Do / Don't">
        <DoDont
          dos={[
            "选项不超过 10–15 个时使用 Select；更长的列表考虑可搜索的选择器或筛选。",
            "给出明确的空白占位文案，例如「选择字体栈」，而不是「请选择」。",
            "禁用选项保留在列表里，帮助用户理解为什么不可用。",
          ]}
          donts={[
            "不要用 Select 承担二元开关——使用 Switch。",
            "不要省略 label；没有可见空间时至少提供 aria-label。",
            "不要依赖 placeholder 传达字段用途，它会在选择后消失。",
          ]}
        />
      </Section>
    </>
  );
}
