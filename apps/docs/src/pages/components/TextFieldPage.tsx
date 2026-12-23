import { useState } from "react";
import { Search } from "@visible-ui/icons";
import { Select, Switch, TextField } from "@visible-ui/react";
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

const code = `<TextField
  label="工作区名称"
  description="显示在侧边栏与邀请邮件中。"
  placeholder="例如：Ametrine"
  leading={<Search size={14} />}
/>`;

export function TextFieldPage() {
  const [value, setValue] = useState("");
  const [size, setSize] = useState<"sm" | "md">("md");
  const [showError, setShowError] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const [leading, setLeading] = useState(true);

  return (
    <>
      <PageHeader
        eyebrow="COMPONENTS · FORMS"
        title="TextField"
        lead="单行输入字段，把标签、说明、错误、必填标记与前后缀收在同一个字段外壳里。直角 1px 边框、浮起输入面；错误时替换说明并设置 aria-invalid 与 aria-describedby。"
      />

      <Section
        title="实时示例"
        description="输入内容，或切换字段尺寸、错误与禁用状态。"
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
              <Switch label="前置图标" checked={leading} onCheckedChange={setLeading} />
            </>
          }
        >
          <div className="docs-row docs-row--stretch">
            <TextField
              containerClassName="docs-field-demo"
              label="工作区名称"
              description="显示在侧边栏与邀请邮件中。"
              error={showError ? "名称不能为空，请输入 2–32 个字符。" : undefined}
              size={size}
              disabled={disabled}
              leading={leading ? <Search size={14} /> : undefined}
              placeholder="例如：Ametrine"
              value={value}
              onChange={(event) => setValue(event.target.value)}
            />
            <span className="docs-live" role="status" aria-live="polite">
              {value ? `当前输入：${value}` : "开始输入试试"}
            </span>
          </div>
        </Demo>
      </Section>

      <Section title="状态">
        <StateGrid
          items={[
            {
              label: "默认",
              children: <TextField aria-label="默认" placeholder="例如：Ametrine" />,
            },
            {
              label: "带说明",
              children: (
                <TextField
                  aria-label="带说明"
                  description="最多 32 个字符。"
                  placeholder="Ametrine"
                />
              ),
            },
            {
              label: "必填",
              children: <TextField aria-label="必填" label="名称" required placeholder="必填" />,
            },
            {
              label: "错误",
              children: (
                <TextField
                  aria-label="错误"
                  label="邮箱"
                  error="请输入有效的邮箱地址。"
                  defaultValue="ada@"
                />
              ),
            },
            {
              label: "禁用",
              children: (
                <TextField aria-label="禁用" label="工作区 ID" disabled defaultValue="ws_ametrine" />
              ),
            },
            {
              label: "sm · 32px",
              children: <TextField aria-label="sm" size="sm" placeholder="紧凑尺寸" />,
            },
            {
              label: "前置图标",
              children: (
                <TextField
                  aria-label="前置图标"
                  leading={<Search size={14} />}
                  placeholder="搜索…"
                />
              ),
            },
            {
              label: "前后缀",
              children: (
                <TextField aria-label="前后缀" leading={<span>$</span>} trailing={<span>USD</span>} placeholder="0.00" />
              ),
            },
          ]}
        />
      </Section>

      <Section title="Props">
        <PropsTable
          caption="TextField props"
          rows={[
            { name: "label", type: "ReactNode", description: "字段标签，通过 htmlFor 与输入框关联。" },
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
            {
              name: "size",
              type: '"sm" | "md"',
              default: '"md"',
              description: "控件高度 32 / 36px。",
            },
            {
              name: "leading / trailing",
              type: "ReactNode",
              description: "控件内部的前后缀；leading 包裹在 aria-hidden 中。",
            },
            {
              name: "containerClassName",
              type: "string",
              description: "外层字段容器的 className；className 作用于 input 本体。",
            },
            {
              name: "id",
              type: "string",
              description: "自定义输入框 id；默认由 useId 生成，不会冲突。",
            },
            {
              name: "…rest",
              type: "InputHTMLAttributes",
              description: "其余原生 input 属性（placeholder、value、onChange、name 等）原样透传。",
            },
          ]}
        />
      </Section>

      <Section title="无障碍与键盘">
        <A11y
          items={[
            "label 通过 htmlFor 关联自动生成的 id；没有可见标签时必须传 aria-label。",
            "description 与 error 共用 aria-describedby；错误出现时说明文字暂时隐藏，避免重复朗读。",
            "error 存在时设置 aria-invalid=\"true\"，边框切换为 danger 令牌并同步焦点环颜色。",
            "required 同时设置原生 required 与 aria-hidden 的视觉星号。",
            "焦点环绘制在整个控件外壳（:focus-within）上，而不是细窄的原生 outline。",
          ]}
          keys={[
            { keys: ["Tab"], action: "进入 / 离开字段" },
            { keys: ["Shift", "Tab"], action: "返回上一个字段" },
            { keys: ["⌘", "A"], action: "选择全部文本" },
          ]}
        />
      </Section>

      <Section title="Do / Don't">
        <DoDont
          dos={[
            "始终提供可见 label；description 用来说明格式或影响，而不是重复 label。",
            "错误消息说明原因与修复方式，例如「请输入有效的邮箱地址」。",
            "前缀图标只作装饰（如搜索放大镜）；有语义的单位放在 trailing。",
          ]}
          donts={[
            "不要只用 placeholder 代替 label——输入后提示就消失了。",
            "不要只靠红色边框表达错误；必须同时提供错误文字与 aria-invalid。",
            "不要在字段旁并列多个互相矛盾的错误提示；一次只显示最需要修复的问题。",
          ]}
        />
      </Section>
    </>
  );
}
