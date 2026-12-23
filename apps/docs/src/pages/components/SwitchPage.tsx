import { useState } from "react";
import { Switch } from "@visible-ui/react";
import {
  A11y,
  Demo,
  DoDont,
  PageHeader,
  PropsTable,
  Section,
  StateGrid,
} from "../../components/PageBlocks";

const code = `<Switch
  label="自动保存"
  description="编辑令牌后立即写入本地草稿。"
  checked={autoSave}
  onCheckedChange={setAutoSave}
/>`;

export function SwitchPage() {
  const [autoSave, setAutoSave] = useState(true);
  const [digest, setDigest] = useState(false);
  const [updates, setUpdates] = useState(false);
  const enabledCount = [autoSave, digest, updates].filter(Boolean).length;

  return (
    <>
      <PageHeader
        eyebrow="COMPONENTS · FORMS"
        title="Switch"
        lead="即时生效的二元设置开关：36×20 的直角轨道配 14×14 方片滑块，选中时整块转为灰紫强调色。角色为 switch，带 aria-checked；点击标签同样切换。"
      />

      <Section
        title="实时示例"
        description="三行设置项由 Switch 驱动，轨道随状态切换为强调色，滑块位移 150ms。"
      >
        <Demo layout="column" code={code} label="设置示例">
          <div className="docs-setting-list">
            <Switch
              label="自动保存"
              description="编辑令牌后立即写入本地草稿。"
              checked={autoSave}
              onCheckedChange={setAutoSave}
            />
            <Switch
              label="每周摘要"
              description="每周一发送变更与待办汇总。"
              checked={digest}
              onCheckedChange={setDigest}
            />
            <Switch
              label="产品更新"
              description="新版本发布时通知我。"
              checked={updates}
              onCheckedChange={setUpdates}
            />
          </div>
          <span className="docs-live" role="status" aria-live="polite">
            已启用 {enabledCount} / 3 项
          </span>
        </Demo>
      </Section>

      <Section title="状态">
        <StateGrid
          items={[
            { label: "关闭", children: <Switch label="自动保存" /> },
            { label: "开启", children: <Switch label="自动保存" defaultChecked /> },
            {
              label: "带说明",
              children: <Switch label="每周摘要" description="每周一发送。" defaultChecked />,
            },
            { label: "禁用 · 关", children: <Switch label="自动保存" disabled /> },
            {
              label: "禁用 · 开",
              children: <Switch label="自动保存" disabled defaultChecked />,
            },
          ]}
        />
      </Section>

      <Section title="Props">
        <PropsTable
          caption="Switch props"
          rows={[
            { name: "label", type: "ReactNode", description: "可见标签，同时通过 aria-labelledby 提供可访问名称。" },
            {
              name: "description",
              type: "ReactNode",
              description: "辅助说明，通过 aria-describedby 关联。",
            },
            {
              name: "checked / defaultChecked",
              type: "boolean",
              description: "受控或非受控的开启状态。",
            },
            {
              name: "onCheckedChange",
              type: "(checked: boolean, details) => void",
              description: "状态变化时回调（Base UI 签名）。",
            },
            {
              name: "disabled",
              type: "boolean",
              default: "false",
              description: "禁用交互，设置 aria-disabled。",
            },
            {
              name: "readOnly / required",
              type: "boolean",
              default: "false",
              description: "只读或必填状态（表单语义）。",
            },
            {
              name: "name / value",
              type: "string",
              description: "表单提交字段名与值。",
            },
            {
              name: "id / className",
              type: "string",
              description: "id 传给根元素；className 作用于最外层包装。",
            },
          ]}
        />
      </Section>

      <Section title="无障碍与键盘">
        <A11y
          items={[
            "渲染 role=\"switch\" 与 aria-checked，名称由 aria-labelledby 指向可见标签。",
            "点击标签文字与点击轨道都会切换状态；description 经 aria-describedby 关联。",
            "轨道边框使用 border.control（未选）与 accent.default（选中），对画布与浮起层均满足 ≥ 3:1。",
            "滑块在选中态使用 accent.on，未选态使用 fg.secondary，两种模式下与轨道的对比度均 ≥ 5.5:1。",
            "禁用态设置 aria-disabled=\"true\"，标签变灰且不再切换。",
          ]}
          keys={[
            { keys: ["Tab"], action: "移动到下一个控件" },
            { keys: ["Space"], action: "切换开启 / 关闭" },
          ]}
        />
      </Section>

      <Section title="Do / Don't">
        <DoDont
          dos={[
            "用于立即生效的设置项，并在标签里写清开启后的状态。",
            "按设置分组纵向排列，每项保留一句 description 解释影响。",
            "默认值选择对大多数用户更安全或更常用的一侧。",
          ]}
          donts={[
            "不要在表单里用 Switch 代替 Checkbox 收集多项选择。",
            "不要用 Switch 触发不可撤销的危险动作（如删除数据）。",
            "不要在没有即时反馈的情况下声称已保存；切换后应立刻生效或显示加载反馈。",
          ]}
        />
      </Section>
    </>
  );
}
