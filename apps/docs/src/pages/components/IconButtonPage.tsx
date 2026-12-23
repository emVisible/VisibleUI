import { useState } from "react";
import { Copy, Pencil, Plus, Search, Trash2 } from "@visible-ui/icons";
import { IconButton, Select, Switch, Tooltip } from "@visible-ui/react";
import type { ButtonSize, ButtonVariant } from "@visible-ui/react";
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

const code = `<IconButton
  icon={<Copy size={16} />}
  label="复制链接"
  variant="ghost"
/>

<Tooltip content="复制链接">
  <IconButton icon={<Copy size={16} />} label="复制链接" />
</Tooltip>`;

export function IconButtonPage() {
  const [variant, setVariant] = useState<ButtonVariant>("ghost");
  const [size, setSize] = useState<ButtonSize>("md");
  const [loading, setLoading] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const [copied, setCopied] = useState(false);

  return (
    <>
      <PageHeader
        eyebrow="COMPONENTS · ACTIONS"
        title="IconButton"
        lead="只有图标的方形操作按钮，用于工具条、卡片角标与紧凑列表。直角无圆角；必须提供 label（成为 aria-label），尺寸与 Button 完全一致。"
      />

      <Section
        title="实时示例"
        description="方形 32 / 36 / 40px，沿用 Button 的四种变体与全部状态。"
      >
        <Demo
          layout="column"
          code={code}
          controls={
            <>
              <Control label="variant">
                <Select
                  aria-label="variant"
                  size="sm"
                  options={[
                    { value: "ghost", label: "ghost" },
                    { value: "secondary", label: "secondary" },
                    { value: "primary", label: "primary" },
                    { value: "danger", label: "danger" },
                  ]}
                  value={variant}
                  onValueChange={(value) => setVariant((value ?? "ghost") as ButtonVariant)}
                />
              </Control>
              <Control label="size">
                <Select
                  aria-label="size"
                  size="sm"
                  options={[
                    { value: "sm", label: "sm · 32px" },
                    { value: "md", label: "md · 36px" },
                    { value: "lg", label: "lg · 40px" },
                  ]}
                  value={size}
                  onValueChange={(value) => setSize((value ?? "md") as ButtonSize)}
                />
              </Control>
              <Switch label="loading" checked={loading} onCheckedChange={setLoading} />
              <Switch label="disabled" checked={disabled} onCheckedChange={setDisabled} />
            </>
          }
        >
          <div className="docs-row">
            <Tooltip content="复制链接" delay={0}>
              <IconButton
                icon={<Copy size={size === "sm" ? 14 : 16} />}
                label="复制链接"
                variant={variant}
                size={size}
                loading={loading}
                disabled={disabled}
                onClick={() => setCopied(true)}
              />
            </Tooltip>
            <IconButton
              icon={<Pencil size={size === "sm" ? 14 : 16} />}
              label="编辑"
              variant="secondary"
              size={size}
              disabled={disabled}
            />
            <IconButton
              icon={<Trash2 size={size === "sm" ? 14 : 16} />}
              label="删除"
              variant="danger"
              size={size}
              disabled={disabled}
            />
            <span className="docs-live" role="status" aria-live="polite">
              {copied ? "已复制（示例反馈）" : "悬停或聚焦复制按钮查看 Tooltip"}
            </span>
          </div>
        </Demo>
      </Section>

      <Section title="状态">
        <StateGrid
          items={[
            {
              label: "ghost · 默认",
              children: <IconButton icon={<Search size={16} />} label="搜索" />,
            },
            {
              label: "secondary · 默认",
              children: <IconButton icon={<Search size={16} />} label="搜索" variant="secondary" />,
            },
            {
              label: "primary · 默认",
              children: <IconButton icon={<Plus size={16} />} label="新建" variant="primary" />,
            },
            {
              label: "danger · 默认",
              children: <IconButton icon={<Trash2 size={16} />} label="删除" variant="danger" />,
            },
            {
              label: "ghost · 加载中",
              children: <IconButton icon={<Copy size={16} />} label="复制" loading />,
            },
            {
              label: "secondary · 禁用",
              children: (
                <IconButton icon={<Copy size={16} />} label="复制" variant="secondary" disabled />
              ),
            },
            {
              label: "sm · 32px",
              children: <IconButton icon={<Search size={14} />} label="搜索" size="sm" />,
            },
            {
              label: "md · 36px",
              children: <IconButton icon={<Search size={16} />} label="搜索" size="md" />,
            },
            {
              label: "lg · 40px",
              children: <IconButton icon={<Search size={18} />} label="搜索" size="lg" />,
            },
            {
              label: "primary · 禁用",
              children: <IconButton icon={<Plus size={16} />} label="新建" variant="primary" disabled />,
            },
          ]}
        />
      </Section>

      <Section title="Props">
        <PropsTable
          caption="IconButton props"
          rows={[
            {
              name: "icon",
              type: "ReactNode",
              description: "按钮内的图标元素，建议 16px（sm 14px / lg 18px）。",
            },
            {
              name: "label",
              type: "string",
              description: "必填。成为 aria-label，也是唯一可访问名称来源。",
            },
            {
              name: "variant",
              type: '"primary" | "secondary" | "ghost" | "danger"',
              default: '"ghost"',
              description: "视觉层级，默认 ghost 适合工具条。",
            },
            {
              name: "size",
              type: '"sm" | "md" | "lg"',
              default: '"md"',
              description: "正方形边长 32 / 36 / 40px。",
            },
            {
              name: "loading",
              type: "boolean",
              default: "false",
              description: "显示旋转指示，自动禁用并设置 aria-busy。",
            },
            {
              name: "disabled",
              type: "boolean",
              default: "false",
              description: "禁用态：不可点击、不可聚焦。",
            },
            {
              name: "type",
              type: '"button" | "submit" | "reset"',
              default: '"button"',
              description: "默认不提交表单。",
            },
          ]}
        />
      </Section>

      <Section title="无障碍与键盘">
        <A11y
          items={[
            "label 为必填字符串，渲染为 aria-label，满足非文本控件的名称要求。",
            "图标位于按钮内部，按钮本身已是可访问名称来源，图标不再重复朗读。",
            "与 Tooltip 组合时，Tooltip 仅作补充说明，不能替代 label。",
            "loading 时设置 aria-busy，保留原 aria-label，方便读屏告知正在处理。",
            "焦点环、禁用态与对比度规则与 Button 共用同一套样式。",
          ]}
          keys={[
            { keys: ["Tab"], action: "移动到下一个可聚焦控件" },
            { keys: ["Enter"], action: "激活按钮" },
            { keys: ["Space"], action: "激活按钮" },
          ]}
        />
      </Section>

      <Section title="Do / Don't">
        <DoDont
          dos={[
            "始终提供描述动作的 label，例如「复制链接」「关闭对话框」。",
            "在工具条里使用 ghost 变体，减少视觉噪音。",
            "必要时配合 Tooltip 展示与 label 一致的说明文字。",
          ]}
          donts={[
            "不要用没有 label 的 IconButton，也不要把 label 写成「按钮」这类空泛词。",
            "不要把多个 IconButton 挤在没有间距的容器里——保持至少 4px 间隔以保证触达。",
            "不要让仅图标按钮承担页面唯一的主要提交动作；搭配文字更清晰。",
          ]}
        />
      </Section>
    </>
  );
}
