import { useState } from "react";
import { Switch, TextArea } from "@visible-ui/react";
import {
  A11y,
  Demo,
  DoDont,
  PageHeader,
  PropsTable,
  Section,
  StateGrid,
} from "../../components/PageBlocks";

const code = `<TextArea
  label="使用说明"
  description="支持 Markdown，最多 280 个字符。"
  rows={4}
  placeholder="写下这个工作区的用途…"
/>`;

export function TextAreaPage() {
  const [value, setValue] = useState("");
  const [showError, setShowError] = useState(false);
  const [disabled, setDisabled] = useState(false);

  return (
    <>
      <PageHeader
        eyebrow="COMPONENTS · FORMS"
        title="TextArea"
        lead="多行文本字段。沿用 TextField 的字段外壳、标签关联、说明与错误语义，支持垂直调整高度与多行输入。"
      />

      <Section title="实时示例" description="默认 4 行，可垂直拖拽调整；切换错误与禁用状态。">
        <Demo
          layout="column"
          code={code}
          controls={
            <>
              <Switch label="错误态" checked={showError} onCheckedChange={setShowError} />
              <Switch label="禁用" checked={disabled} onCheckedChange={setDisabled} />
            </>
          }
        >
          <div className="docs-row docs-row--stretch">
            <TextArea
              containerClassName="docs-field-demo"
              label="使用说明"
              description="支持 Markdown，最多 280 个字符。"
              error={showError ? "说明不能少于 10 个字符。" : undefined}
              rows={4}
              disabled={disabled}
              placeholder="写下这个工作区的用途…"
              value={value}
              onChange={(event) => setValue(event.target.value)}
            />
            <span className="docs-live" role="status" aria-live="polite">
              {value.length} 个字符
            </span>
          </div>
        </Demo>
      </Section>

      <Section title="状态">
        <StateGrid
          items={[
            {
              label: "默认",
              children: <TextArea aria-label="默认" placeholder="输入多行文本…" />,
            },
            {
              label: "带说明",
              children: (
                <TextArea aria-label="带说明" description="最多 280 个字符。" placeholder="写下说明…" />
              ),
            },
            {
              label: "错误",
              children: (
                <TextArea
                  aria-label="错误"
                  label="说明"
                  error="说明不能为空。"
                  defaultValue="太短"
                />
              ),
            },
            {
              label: "禁用",
              children: <TextArea aria-label="禁用" disabled defaultValue="不可编辑的内容" />,
            },
            {
              label: "已填充",
              children: (
                <TextArea
                  aria-label="已填充"
                  label="发布说明"
                  defaultValue={"令牌构建产物已更新。\nLight / Dark 保持同步。"}
                />
              ),
            },
            {
              label: "rows = 2",
              children: <TextArea aria-label="两行" rows={2} placeholder="紧凑多行输入" />,
            },
          ]}
        />
      </Section>

      <Section title="Props">
        <PropsTable
          caption="TextArea props"
          rows={[
            { name: "label", type: "ReactNode", description: "字段标签，通过 htmlFor 与文本域关联。" },
            {
              name: "description",
              type: "ReactNode",
              description: "辅助说明，通过 aria-describedby 关联；有 error 时隐藏。",
            },
            {
              name: "error",
              type: "ReactNode",
              description: "错误消息；存在时替换说明并设置 aria-invalid。",
            },
            { name: "rows", type: "number", default: "4", description: "初始可见行数。" },
            {
              name: "containerClassName",
              type: "string",
              description: "外层字段容器的 className；className 作用于 textarea 本体。",
            },
            {
              name: "id",
              type: "string",
              description: "自定义文本域 id；默认由 useId 生成。",
            },
            {
              name: "…rest",
              type: "TextareaHTMLAttributes",
              description: "其余原生 textarea 属性原样透传。",
            },
          ]}
        />
      </Section>

      <Section title="无障碍与键盘">
        <A11y
          items={[
            "与 TextField 共用字段结构：label 关联 id，说明与错误通过 aria-describedby 关联。",
            "错误存在时设置 aria-invalid=\"true\"，并替换 description 防止读屏重复。",
            "禁用态使用原生 disabled 属性，不参与 Tab 顺序与表单提交。",
            "垂直 resize 是浏览器原生行为，不阻止用户调整高度。",
            "焦点环作用于整个字段外壳，错误时切换为 danger 令牌。",
          ]}
          keys={[
            { keys: ["Tab"], action: "进入 / 离开文本域" },
            { keys: ["Enter"], action: "插入换行（不提交表单）" },
            { keys: ["⌘", "Enter"], action: "由宿主表单决定是否提交（组件不拦截）" },
          ]}
        />
      </Section>

      <Section title="Do / Don't">
        <DoDont
          dos={[
            "需要多行输入或较长文本（说明、备注、发布记录）时使用 TextArea。",
            "用 description 说明格式与限制，例如是否支持 Markdown。",
            "在表单布局中让 TextArea 与其他字段同宽，保持左边缘对齐。",
          ]}
          donts={[
            "不要用 TextArea 收集单行短文本（邮箱、名称）——使用 TextField。",
            "不要把 rows 设得过小导致内容被截断且没有滚动提示。",
            "不要在文本域里自动改写用户输入（如自动首字母大写）。",
          ]}
        />
      </Section>
    </>
  );
}
