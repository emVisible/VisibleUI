const en = {
  metaTitle: "CodeBlock",
  metaDescription: "Code block with syntax highlighting, a copy button and copy feedback.",
  eyebrow: "COMPONENTS · DATA DISPLAY",
  title: "CodeBlock",
  lead: "Code block with syntax highlighting, a copy button and copy feedback.",
  demoTitle: "Playground",
  demoDescription:
    "Click the copy button in the top-right corner to copy the source; the label and screen-reader status briefly switch to \"Copied\", and long lines scroll horizontally inside the container.",
  code: `<CodeBlock
  code={source}
  filename="src/Settings.tsx"
  language="tsx"
  onCopy={(code) => track("code-copied", code.length)}
/>`,
  tsxSample: `import { Button } from "@visible-ui/react/button";
import { useState } from "react";

export function SaveAction() {
  const [saving, setSaving] = useState(false);
  return (
    <Button loading={saving} onClick={() => setSaving(true)}>
      Save changes
    </Button>
  );
}`,
  cssSample: `@layer vis-components {
  .vis-button {
    --vis-button-height: 36px;
    border-radius: var(--vis-radius-sm);
    background-color: var(--vis-color-accent-default);
  }
}`,
  bashSample: `pnpm add @visible-ui/tokens @visible-ui/react @visible-ui/icons
pnpm build`,
  jsonSample: `{
  "mode": "dark",
  "radius": 0
}`,
  statesTitle: "States",
  stateTsxLabel: "TSX · Auto highlighted",
  stateCssLabel: "CSS · Custom properties",
  stateShellLabel: "Shell · Command example",
  stateShellFilename: "Terminal",
  stateNoCopyLabel: "Copy button hidden",
  propsTitle: "Props",
  propsCaption: "CodeBlock props",
  propsCodeDesc: "Source to display; the copy button copies this exact raw text.",
  propsLanguageDesc: "Syntax highlighting language; auto detects TSX, CSS, bash, JSON and HTML.",
  propsFilenameDesc: "Header label (usually a filename); defaults to the resolved language name.",
  propsShowCopyDesc: "Whether to show the copy button and screen-reader status.",
  propsCopyLabelsDesc:
    "Overrides the copy, copied and failed labels; when omitted, reads codeCopy / codeCopied / codeCopyFailed from VisibleUIProvider.",
  propsCopyResetDelayDesc: "Milliseconds before the copy feedback resets to the initial label.",
  propsOnCopyDesc: "Called after a successful copy.",
  propsRestDesc: "Style class and remaining attributes are forwarded to the root figure; ref points to the figure.",
  a11yTitle: "Accessibility",
  a11yItems: [
    "The copy button is a native Button with a visible text label (Copy / Copied / Copy failed by default, overridable via VisibleUIProvider), triggered with Enter / Space after focusing with Tab.",
    "The copy result is also written to a role=\"status\" region with aria-live=\"polite\", so screen readers announce \"Copied / Copy failed\".",
    "pre has tabIndex={0}, letting keyboard users focus it and scroll long lines horizontally with arrow keys; the focus-visible outline is inset using the focus.ring token.",
    "Highlighting only changes colors and never hides or rewrites text; pre.textContent matches the provided code exactly for screen readers and copying.",
    "Token colors map separately in Light / Dark (keywords accent, strings success, numbers/properties warning, tags danger, comments fg.tertiary).",
  ],
  dos: [
    "Use CodeBlock for example source, config snippets and terminal commands; provide filename for recognizable files so readers can locate them.",
    "Pass showCopy={false} to hide the copy button; use VisibleUIProvider to customize feedback copy.",
    "Preserve original indentation and line breaks in long code; let pre handle horizontal scrolling instead of truncating the source.",
  ],
  donts: [
    "Don't stuff code into ordinary paragraphs or hand-written pre blocks; missing highlighting and copy affordances hurt usability.",
    "Don't use highlighting to replace readable text or alter the source — it only colors, never modifies text.",
    "Don't put sensitive information in code blocks; the copy button writes the full text to the clipboard.",
  ],
};

const zh: typeof en = {
  metaTitle: "CodeBlock",
  metaDescription: "带语法高亮、复制按钮与复制反馈的代码块。",
  eyebrow: "COMPONENTS · DATA DISPLAY",
  title: "CodeBlock",
  lead: "带语法高亮、复制按钮与复制反馈的代码块。",
  demoTitle: "实时示例",
  demoDescription:
    "点击右上角复制按钮复制源码，标签与读屏状态会短暂切换为「已复制」；长行在容器内横向滚动。",
  code: `<CodeBlock
  code={source}
  filename="src/Settings.tsx"
  language="tsx"
  onCopy={(code) => track("code-copied", code.length)}
/>`,
  tsxSample: `import { Button } from "@visible-ui/react/button";
import { useState } from "react";

export function SaveAction() {
  const [saving, setSaving] = useState(false);
  return (
    <Button loading={saving} onClick={() => setSaving(true)}>
      保存更改
    </Button>
  );
}`,
  cssSample: `@layer vis-components {
  .vis-button {
    --vis-button-height: 36px;
    border-radius: var(--vis-radius-sm);
    background-color: var(--vis-color-accent-default);
  }
}`,
  bashSample: `pnpm add @visible-ui/tokens @visible-ui/react @visible-ui/icons
pnpm build`,
  jsonSample: `{
  "mode": "dark",
  "radius": 0
}`,
  statesTitle: "状态",
  stateTsxLabel: "TSX · 自动高亮",
  stateCssLabel: "CSS · 自定义属性",
  stateShellLabel: "Shell · 命令示例",
  stateShellFilename: "终端",
  stateNoCopyLabel: "不显示复制按钮",
  propsTitle: "Props",
  propsCaption: "CodeBlock props",
  propsCodeDesc: "要显示的源码；复制按钮复制的也是这段原始文本。",
  propsLanguageDesc: "语法高亮语言；auto 自动识别 TSX、CSS、bash、JSON 与 HTML。",
  propsFilenameDesc: "头部标签（通常为文件名）；缺省时显示解析后的语言名。",
  propsShowCopyDesc: "是否显示复制按钮与读屏状态。",
  propsCopyLabelsDesc:
    "覆盖复制、已复制与失败文案；未传时读取 VisibleUIProvider 的 codeCopy / codeCopied / codeCopyFailed。",
  propsCopyResetDelayDesc: "复制反馈恢复到初始标签的毫秒数。",
  propsOnCopyDesc: "复制成功后回调。",
  propsRestDesc: "根 figure 的样式类与其余属性透传，ref 指向 figure。",
  a11yTitle: "无障碍",
  a11yItems: [
    "复制按钮是原生 Button，带可见文字标签（默认 Copy / Copied / Copy failed，可由 VisibleUIProvider 覆写），Tab 聚焦后 Enter / Space 触发。",
    "复制结果同时写入 aria-live=\"polite\" 的 role=\"status\" 区域，读屏会播报「已复制 / 复制失败」。",
    "pre 设 tabIndex={0}，键盘用户聚焦后可用方向键横向滚动长行；focus-visible 轮廓使用 focus.ring 令牌内缩显示。",
    "高亮只改变颜色，不隐藏或改写文本内容；pre.textContent 与传入的 code 完全一致，便于读屏与复制。",
    "令牌色在 Light / Dark 下分别映射（关键字 accent、字符串 success、数字/属性 warning、标签 danger、注释 fg.tertiary）。",
  ],
  dos: [
    "用 CodeBlock 展示示例源码、配置片段与终端命令；为可识别的文件填写 filename，便于读者定位。",
    "需要隐藏复制按钮时传 showCopy={false}；需要自定义反馈文案时使用 VisibleUIProvider。",
    "长代码保持原始缩进与换行；让 pre 自己处理横向滚动，不截断源码。",
  ],
  donts: [
    "不要把可执行代码塞进普通段落或手写 pre；缺少高亮与复制入口会降低可用性。",
    "不要用高亮替代可读文本或替换原文内容——高亮只着色，不修改文本。",
    "不要在代码块里放敏感信息；复制按钮会把完整文本写入剪贴板。",
  ],
};

export const codeBlockCopy = { en, "zh-CN": zh };
