import { useState } from "react";
import type { KeyboardEvent } from "react";
import { Kbd, Select } from "@visible-ui/react";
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

const code = `<Kbd>⌘</Kbd> <Kbd>K</Kbd> 打开命令面板
<Kbd>Esc</Kbd> 关闭

<Kbd size="sm">Tab</Kbd>`;

function normalizeKey(key: string): string {
  const map: Record<string, string> = {
    " ": "Space",
    Escape: "Esc",
    ArrowUp: "↑",
    ArrowDown: "↓",
    ArrowLeft: "←",
    ArrowRight: "→",
    Meta: "⌘",
    Control: "Ctrl",
    Enter: "Enter",
    Backspace: "⌫",
    Delete: "Del",
    Shift: "Shift",
    Alt: "Alt",
  };
  if (map[key]) return map[key];
  return key.length === 1 ? key.toUpperCase() : key;
}

export function KbdPage() {
  const [size, setSize] = useState<"sm" | "md">("md");
  const [lastKey, setLastKey] = useState<string | null>(null);

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "Tab") return;
    event.preventDefault();
    setLastKey(normalizeKey(event.key));
  };

  return (
    <>
      <PageHeader
        eyebrow="COMPONENTS · DATA DISPLAY"
        title="Kbd"
        lead="键帽样式，用于快捷键与按键序列。渲染原生 <kbd>：直角、1px 边框 + 2px 底边、等宽小字，在纸面与暖黑上同样清晰。"
      />

      <Section title="实时示例" description="切换尺寸，或聚焦下方的按键捕获区域按下任意键。">
        <Demo
          layout="column"
          code={code}
          controls={
            <Control label="size">
              <Select
                aria-label="size"
                size="sm"
                options={[
                  { value: "md", label: "md · 22px" },
                  { value: "sm", label: "sm · 20px" },
                ]}
                value={size}
                onValueChange={(value) => setSize((value ?? "md") as "sm" | "md")}
              />
            </Control>
          }
        >
          <div className="docs-setting-list">
            <div className="docs-row">
              <span className="docs-caption">打开命令面板</span>
              <Kbd size={size}>⌘</Kbd>
              <Kbd size={size}>K</Kbd>
            </div>
            <div className="docs-row">
              <span className="docs-caption">切换 Light / Dark</span>
              <Kbd size={size}>⌘</Kbd>
              <Kbd size={size}>⇧</Kbd>
              <Kbd size={size}>L</Kbd>
            </div>
            <div className="docs-row">
              <span className="docs-caption">在对话框中移动或关闭</span>
              <Kbd size={size}>Tab</Kbd>
              <Kbd size={size}>Esc</Kbd>
            </div>
          </div>
          <button
            type="button"
            className="docs-key-capture"
            onKeyDown={handleKeyDown}
          >
            {lastKey ? (
              <>
                上次按键 <Kbd size={size}>{lastKey}</Kbd>
              </>
            ) : (
              <>
                聚焦后按任意键 <Kbd size={size}>?</Kbd>
              </>
            )}
          </button>
        </Demo>
      </Section>

      <Section title="状态">
        <StateGrid
          items={[
            { label: "md · 22px", children: <Kbd>Esc</Kbd> },
            { label: "sm · 20px", children: <Kbd size="sm">Tab</Kbd> },
            {
              label: "组合键",
              children: (
                <span className="docs-row">
                  <Kbd>⌘</Kbd>
                  <Kbd>⇧</Kbd>
                  <Kbd>K</Kbd>
                </span>
              ),
            },
            {
              label: "方向键",
              children: (
                <span className="docs-row">
                  <Kbd>↑</Kbd>
                  <Kbd>↓</Kbd>
                  <Kbd>←</Kbd>
                  <Kbd>→</Kbd>
                </span>
              ),
            },
            {
              label: "内嵌正文",
              children: (
                <span className="docs-caption">
                  按 <Kbd size="sm">Esc</Kbd> 关闭气泡
                </span>
              ),
            },
            {
              label: "与 + 连接",
              children: (
                <span className="docs-caption">
                  <Kbd size="sm">Ctrl</Kbd> + <Kbd size="sm">Enter</Kbd>
                </span>
              ),
            },
          ]}
        />
      </Section>

      <Section title="Props">
        <PropsTable
          caption="Kbd props"
          rows={[
            {
              name: "size",
              type: '"sm" | "md"',
              default: '"md"',
              description: "键帽高度 20 / 22px；sm 同时收窄内边距与字号。",
            },
            {
              name: "children",
              type: "ReactNode",
              description: "按键文字或符号（如 Esc、⌘、K）。",
            },
            {
              name: "…rest",
              type: "HTMLAttributes<HTMLElement>",
              description: "其余原生 kbd 属性透传。",
            },
          ]}
        />
      </Section>

      <Section title="无障碍与键盘">
        <A11y
          items={[
            "渲染原生 <kbd>，读屏按普通文本朗读键名；不添加多余 role。",
            "只用于键盘输入或快捷键提示，不用于装饰普通文字，也不充当按钮——Kbd 本身不可聚焦、不响应点击。",
            "组合键拆成多个 <Kbd>，用可见的 + 或空格分隔；符号键（⌘、↑）旁应提供动作说明文字。",
            "键帽文字使用 fg.primary 配 bg.raised 与 border.strong，两种模式下均满足非文本与文本对比度。",
            "按键捕获示例直接用可见文案作为按钮的可访问名称，不写与可见文字不一致的 aria-label；Tab 键保留默认焦点行为。",
          ]}
        />
      </Section>

      <Section title="Do / Don't">
        <DoDont
          dos={[
            "在菜单项、命令面板说明与快捷键列表中展示 Kbd，帮助用户发现键盘操作。",
            "按实际平台展示修饰键（macOS 用 ⌘，Windows / Linux 用 Ctrl）。",
            "一个组合键拆成多个键帽，按键顺序从左到右与操作顺序一致。",
          ]}
          donts={[
            "不要把 Kbd 做成可点击按钮；需要触发动作请使用 Button。",
            "不要在正文里大量堆叠键帽，打断阅读节奏。",
            "不要用 emoji 或图标替代文字来说明快捷键的作用。",
          ]}
        />
      </Section>
    </>
  );
}
