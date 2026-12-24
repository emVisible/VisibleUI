import { CodeBlock } from "@visible-ui/react";
import {
  A11y,
  Demo,
  DoDont,
  PageHeader,
  PropsTable,
  Section,
  StateGrid,
} from "../../components/PageBlocks";

const tsxSample = `import { Button } from "@visible-ui/react/button";
import { useState } from "react";

export function SaveAction() {
  const [saving, setSaving] = useState(false);
  return (
    <Button loading={saving} onClick={() => setSaving(true)}>
      保存更改
    </Button>
  );
}`;

const cssSample = `@layer vis-components {
  .vis-button {
    --vis-button-height: 36px;
    border-radius: var(--vis-radius-sm);
    background-color: var(--vis-color-accent-default);
  }
}`;

const bashSample = `pnpm add @visible-ui/tokens @visible-ui/react @visible-ui/icons
pnpm build`;

const jsonSample = `{
  "mode": "dark",
  "radius": 0
}`;

const demoUsage = `<CodeBlock
  code={source}
  filename="src/Settings.tsx"
  language="tsx"
  onCopy={(code) => track("code-copied", code.length)}
/>`;

export function CodeBlockPage() {
  return (
    <>
      <PageHeader
        eyebrow="COMPONENTS · DATA DISPLAY"
        title="CodeBlock"
        lead="带语法高亮、复制按钮与复制反馈的代码块。"
      />

      <Section
        title="实时示例"
        description="点击右上角复制按钮复制源码，标签与读屏状态会短暂切换为「已复制」；长行在容器内横向滚动。"
      >
        <Demo layout="column" code={demoUsage}>
          <CodeBlock code={tsxSample} filename="src/Settings.tsx" />
        </Demo>
      </Section>

      <Section title="状态">
        <StateGrid
          items={[
            {
              label: "TSX · 自动高亮",
              children: <CodeBlock code={tsxSample} filename="src/Settings.tsx" />,
            },
            {
              label: "CSS · 自定义属性",
              children: <CodeBlock code={cssSample} filename="visible-ui.css" language="css" />,
            },
            {
              label: "Shell · 命令示例",
              children: <CodeBlock code={bashSample} filename="终端" language="bash" />,
            },
            {
              label: "不显示复制按钮",
              children: (
                <CodeBlock code={jsonSample} filename="tokens.json" language="json" showCopy={false} />
              ),
            },
          ]}
        />
      </Section>

      <Section title="Props">
        <PropsTable
          caption="CodeBlock props"
          rows={[
            {
              name: "code",
              type: "string",
              description: "要显示的源码；复制按钮复制的也是这段原始文本。",
            },
            {
              name: "language",
              type: '"auto" | "tsx" | "ts" | "css" | "bash" | "json" | "html" | "text"',
              default: '"auto"',
              description: "语法高亮语言；auto 自动识别 TSX、CSS、bash、JSON 与 HTML。",
            },
            {
              name: "filename",
              type: "ReactNode",
              description: "头部标签（通常为文件名）；缺省时显示解析后的语言名。",
            },
            {
              name: "showCopy",
              type: "boolean",
              default: "true",
              description: "是否显示复制按钮与读屏状态。",
            },
            {
              name: "copyLabel / copiedLabel / copyFailedLabel",
              type: "string",
              description: "覆盖复制、已复制与失败文案；未传时读取 VisibleUIProvider 的 codeCopy / codeCopied / codeCopyFailed。",
            },
            {
              name: "copyResetDelay",
              type: "number",
              default: "1600",
              description: "复制反馈恢复到初始标签的毫秒数。",
            },
            {
              name: "onCopy",
              type: "(code: string) => void",
              description: "复制成功后回调。",
            },
            {
              name: "className / …rest",
              type: "HTMLAttributes<HTMLElement>",
              description: "根 figure 的样式类与其余属性透传，ref 指向 figure。",
            },
          ]}
        />
      </Section>

      <Section title="无障碍">
        <A11y
          items={[
            "复制按钮是原生 Button，带可见文字标签（默认 Copy / Copied / Copy failed，可由 VisibleUIProvider 覆写），Tab 聚焦后 Enter / Space 触发。",
            "复制结果同时写入 aria-live=\"polite\" 的 role=\"status\" 区域，读屏会播报「已复制 / 复制失败」。",
            "pre 设 tabIndex={0}，键盘用户聚焦后可用方向键横向滚动长行；focus-visible 轮廓使用 focus.ring 令牌内缩显示。",
            "高亮只改变颜色，不隐藏或改写文本内容；pre.textContent 与传入的 code 完全一致，便于读屏与复制。",
            "令牌色在 Light / Dark 下分别映射（关键字 accent、字符串 success、数字/属性 warning、标签 danger、注释 fg.tertiary）。",
          ]}
        />
      </Section>

      <Section title="Do / Don't">
        <DoDont
          dos={[
            "用 CodeBlock 展示示例源码、配置片段与终端命令；为可识别的文件填写 filename，便于读者定位。",
            "需要隐藏复制按钮时传 showCopy={false}；需要自定义反馈文案时使用 VisibleUIProvider。",
            "长代码保持原始缩进与换行；让 pre 自己处理横向滚动，不截断源码。",
          ]}
          donts={[
            "不要把可执行代码塞进普通段落或手写 pre；缺少高亮与复制入口会降低可用性。",
            "不要用高亮替代可读文本或替换原文内容——高亮只着色，不修改文本。",
            "不要在代码块里放敏感信息；复制按钮会把完整文本写入剪贴板。",
          ]}
        />
      </Section>
    </>
  );
}
