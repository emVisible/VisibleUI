import { useState } from "react";
import { Checkbox } from "@visible-ui/react";
import {
  A11y,
  Demo,
  DoDont,
  PageHeader,
  PropsTable,
  Section,
  StateGrid,
} from "../../components/PageBlocks";

const items = ["邮件通知", "每周摘要", "产品更新"];

const code = `<Checkbox
  label="全部通知"
  description="同时控制以下三项。"
  checked={all}
  indeterminate={some}
  onCheckedChange={...}
/>

<Checkbox label="每周摘要" checked={...} onCheckedChange={...} />`;

export function CheckboxPage() {
  const [selected, setSelected] = useState<string[]>(["邮件通知"]);
  const all = selected.length === items.length;
  const some = selected.length > 0 && !all;

  return (
    <>
      <PageHeader
        eyebrow="COMPONENTS · FORMS"
        title="Checkbox"
        lead="多选与不确定态。16px 直角方框，选中时整块转为灰紫并显示对勾；基于 Base UI Checkbox：角色为 checkbox，支持 Space 切换、点击标签切换、受控与非受控。"
      />

      <Section
        title="实时示例"
        description='父级「全部通知」演示不确定态（indeterminate）：部分选中时 aria-checked="mixed"，点击后全选或清空。'
      >
        <Demo layout="column" code={code} label="通知偏好示例">
          <div className="docs-choice-stack">
            <Checkbox
              label="全部通知"
              description="同时控制以下三项。"
              checked={all}
              indeterminate={some}
              onCheckedChange={(checked) => setSelected(checked ? [...items] : [])}
            />
            <div className="docs-choice-group">
              {items.map((item) => (
                <Checkbox
                  key={item}
                  label={item}
                  checked={selected.includes(item)}
                  onCheckedChange={(checked) =>
                    setSelected((previous) =>
                      checked ? [...previous, item] : previous.filter((value) => value !== item)
                    )
                  }
                />
              ))}
            </div>
          </div>
          <span className="docs-live" role="status" aria-live="polite">
            已选 {selected.length} / {items.length} 项
          </span>
        </Demo>
      </Section>

      <Section title="状态">
        <StateGrid
          items={[
            { label: "未选中", children: <Checkbox label="邮件通知" /> },
            { label: "已选中", children: <Checkbox label="邮件通知" defaultChecked /> },
            { label: "不确定", children: <Checkbox label="全部通知" indeterminate /> },
            {
              label: "带说明",
              children: (
                <Checkbox label="每周摘要" description="每周一上午发送。" defaultChecked />
              ),
            },
            { label: "禁用 · 未选", children: <Checkbox label="邮件通知" disabled /> },
            {
              label: "禁用 · 已选",
              children: <Checkbox label="邮件通知" disabled defaultChecked />,
            },
          ]}
        />
      </Section>

      <Section title="Props">
        <PropsTable
          caption="Checkbox props"
          rows={[
            { name: "label", type: "ReactNode", description: "可见标签，同时作为 aria-labelledby 的可访问名称。" },
            {
              name: "description",
              type: "ReactNode",
              description: "辅助说明，通过 aria-describedby 关联。",
            },
            {
              name: "checked / defaultChecked",
              type: "boolean",
              description: "受控或非受控的选中状态。",
            },
            {
              name: "onCheckedChange",
              type: "(checked: boolean, details) => void",
              description: "选中状态变化时回调（Base UI 签名）。",
            },
            {
              name: "indeterminate",
              type: "boolean",
              default: "false",
              description: "不确定态：aria-checked=\"mixed\"，显示短横线图标。",
            },
            {
              name: "disabled",
              type: "boolean",
              default: "false",
              description: "禁用交互与切换，设置 aria-disabled。",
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
              description: "表单提交字段名与值（Base UI 渲染隐藏 input）。",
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
            "渲染 role=\"checkbox\" 的元素与隐藏 input，aria-checked 取 true / false / mixed。",
            "label 文本通过 aria-labelledby 关联；点击标签文字会切换选中状态。",
            "description 通过 aria-describedby 关联，读屏会跟随状态一起朗读。",
            "indeterminate 为 true 时 aria-checked=\"mixed\"，与视觉短横线一致。",
            "禁用态设置 aria-disabled=\"true\"，点击根元素或标签都不会切换。",
          ]}
          keys={[
            { keys: ["Tab"], action: "移动到下一个控件" },
            { keys: ["Space"], action: "切换选中 / 未选中" },
          ]}
        />
      </Section>

      <Section title="Do / Don't">
        <DoDont
          dos={[
            "用一句话写清选中后会发生什么，例如「每周发送摘要」。",
            "多个选项属于同一组时，可加一个「全选」父级并正确使用 indeterminate。",
            "默认值应符合多数用户的预期，减少不必要的操作。",
          ]}
          donts={[
            "不要把需要即时生效的设置做成 Checkbox——用 Switch 并配合保存或即时反馈。",
            "不要用 indeterminate 表示「禁用」或「加载中」。",
            "不要让标签依赖描述文字才能理解；label 本身必须能独立表意。",
          ]}
        />
      </Section>
    </>
  );
}
