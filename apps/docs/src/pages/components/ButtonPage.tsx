import { useState } from "react";
import { Check, Plus } from "@visible-ui/icons";
import { Button, Select, Switch } from "@visible-ui/react";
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

const code = `<Button variant="primary" size="md" onClick={() => save()}>
  保存更改
</Button>

<Button variant="secondary" iconStart={<Check size={14} />}>
  取消
</Button>`;

export function ButtonPage() {
  const [variant, setVariant] = useState<ButtonVariant>("primary");
  const [size, setSize] = useState<ButtonSize>("md");
  const [loading, setLoading] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const [clicks, setClicks] = useState(0);

  return (
    <>
      <PageHeader
        eyebrow="COMPONENTS · ACTIONS"
        title="Button"
        lead="触发操作的主要入口。四种变体、三档高度（32 / 36 / 40px）、加载与禁用态；直角、1px 边框与 2px 焦点环，对齐 Axis × Stoa 的锐利工具感。"
      />

      <Section
        title="实时示例"
        description="切换变体、尺寸与状态，按钮即时更新。代码区为最小用法。"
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
                    { value: "primary", label: "primary" },
                    { value: "secondary", label: "secondary" },
                    { value: "ghost", label: "ghost" },
                    { value: "danger", label: "danger" },
                  ]}
                  value={variant}
                  onValueChange={(value) => setVariant((value ?? "primary") as ButtonVariant)}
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
            <Button
              variant={variant}
              size={size}
              loading={loading}
              disabled={disabled}
              iconStart={<Check size={size === "sm" ? 13 : 14} />}
              onClick={() => setClicks((count) => count + 1)}
            >
              保存更改
            </Button>
            <Button variant="secondary" size={size} disabled={disabled}>
              取消
            </Button>
            <span className="docs-live" role="status" aria-live="polite">
              {clicks > 0 ? `已点击 ${clicks} 次` : "点击按钮试试"}
            </span>
          </div>
        </Demo>
      </Section>

      <Section
        title="状态"
        description="变体 × 状态矩阵，外加三档尺寸。悬停与按下由 CSS 伪类驱动，可用上方示例实时感受。"
      >
        <StateGrid
          items={[
            { label: "primary · 默认", children: <Button>保存更改</Button> },
            { label: "primary · 加载中", children: <Button loading>保存更改</Button> },
            { label: "primary · 禁用", children: <Button disabled>保存更改</Button> },
            { label: "secondary · 默认", children: <Button variant="secondary">取消</Button> },
            { label: "secondary · 加载中", children: <Button variant="secondary" loading>加载</Button> },
            { label: "secondary · 禁用", children: <Button variant="secondary" disabled>取消</Button> },
            { label: "ghost · 默认", children: <Button variant="ghost">了解更多</Button> },
            { label: "ghost · 禁用", children: <Button variant="ghost" disabled>了解更多</Button> },
            { label: "danger · 默认", children: <Button variant="danger">删除</Button> },
            { label: "danger · 加载中", children: <Button variant="danger" loading>删除</Button> },
            { label: "danger · 禁用", children: <Button variant="danger" disabled>删除</Button> },
            {
              label: "fullWidth · sm",
              children: <Button size="sm" fullWidth>全宽按钮</Button>,
            },
            {
              label: "sm · 32px",
              children: (
                <Button size="sm" iconStart={<Plus size={13} />}>
                  新建
                </Button>
              ),
            },
            {
              label: "md · 36px",
              children: (
                <Button size="md" iconStart={<Plus size={14} />}>
                  新建
                </Button>
              ),
            },
            {
              label: "lg · 40px",
              children: (
                <Button size="lg" iconStart={<Plus size={16} />}>
                  新建
                </Button>
              ),
            },
          ]}
        />
      </Section>

      <Section title="Props">
        <PropsTable
          caption="Button props"
          rows={[
            {
              name: "variant",
              type: '"primary" | "secondary" | "ghost" | "danger"',
              default: '"primary"',
              description: "视觉层级。primary 为灰紫实底；secondary 为 1px 描边；ghost 无边框；danger 为砖红描边。",
            },
            {
              name: "size",
              type: '"sm" | "md" | "lg"',
              default: '"md"',
              description: "高度 32 / 36 / 40px，sm 同时收窄内边距与字号。",
            },
            {
              name: "loading",
              type: "boolean",
              default: "false",
              description: "显示旋转指示，自动禁用并设置 aria-busy。",
            },
            {
              name: "iconStart",
              type: "ReactNode",
              default: "—",
              description: "文字前的装饰图标，包裹在 aria-hidden 容器中。",
            },
            {
              name: "iconEnd",
              type: "ReactNode",
              default: "—",
              description: "文字后的装饰图标（如箭头）。",
            },
            {
              name: "fullWidth",
              type: "boolean",
              default: "false",
              description: "撑满容器宽度。",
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
              description: "默认不提交表单，提交按钮请显式指定 submit。",
            },
          ]}
        />
      </Section>

      <Section title="无障碍与键盘">
        <A11y
          items={[
            "渲染原生 <button>，默认 type=\"button\"，避免在表单里误触发提交。",
            "loading 时同时设置 disabled 与 aria-busy=\"true\"，防止重复提交。",
            "装饰图标位于 aria-hidden 容器内，按钮名称只来自可见文字。",
            "焦点环使用 :focus-visible 与 --vis-color-focus-ring，2px 宽、外偏移 2px。",
            "禁用态改用 fg.disabled / bg.subtle 令牌，而非整体透明度。",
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
            "一屏只放一个 primary 主操作，其余使用 secondary 或 ghost。",
            "异步提交使用 loading，并保持文案不变（如「保存更改」），避免布局跳动。",
            "破坏性操作使用 danger 变体（砖红描边，悬停转为浅底），并配合确认对话框或清晰的后果说明。",
          ]}
          donts={[
            "不要用 ghost 承载危险操作，也不要用 primary 堆满整个工具条。",
            "不要用 disabled 代替校验提示；告诉用户为什么不能继续、需要改什么。",
            "不要在按钮里放无意义的图标；图标应与动作含义一致。",
          ]}
        />
      </Section>
    </>
  );
}
