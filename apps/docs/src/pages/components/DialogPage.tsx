import { useState } from "react";
import {
  Badge,
  Button,
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  TextField,
} from "@visible-ui/react";
import {
  A11y,
  Demo,
  DoDont,
  PageHeader,
  PropsTable,
  Section,
  StateGrid,
} from "../../components/PageBlocks";

const code = `<Dialog>
  <DialogTrigger render={<Button />}>重命名工作区</DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>重命名工作区</DialogTitle>
      <DialogDescription>所有成员都会看到新名称。</DialogDescription>
    </DialogHeader>
    <DialogBody>
      <TextField label="工作区名称" defaultValue="Ametrine" />
    </DialogBody>
    <DialogFooter>
      <DialogClose render={<Button variant="ghost" />}>取消</DialogClose>
      <DialogClose render={<Button />}>保存</DialogClose>
    </DialogFooter>
  </DialogContent>
</Dialog>`;

const sizeCode = `<DialogContent size="sm">…</DialogContent>
<DialogContent size="md">…</DialogContent>
<DialogContent size="lg">…</DialogContent>`;

function RenameDialog() {
  const [name, setName] = useState("Ametrine Docs");
  const [saved, setSaved] = useState<string | null>(null);

  return (
    <>
      <Dialog>
        <DialogTrigger render={<Button variant="primary" />}>重命名工作区</DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>重命名工作区</DialogTitle>
            <DialogDescription>
              所有成员都会看到新名称，历史链接不会失效。
            </DialogDescription>
          </DialogHeader>
          <DialogBody>
            <TextField
              label="工作区名称"
              description="2–32 个字符。"
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
          </DialogBody>
          <DialogFooter>
            <DialogClose render={<Button variant="ghost" />}>取消</DialogClose>
            <DialogClose render={<Button />} onClick={() => setSaved(name)}>
              保存更改
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <span className="docs-live" role="status" aria-live="polite">
        {saved ? `已保存：${saved}` : "点击按钮打开对话框"}
      </span>
    </>
  );
}

function SizeDialog({ size, label }: { size: "sm" | "md" | "lg"; label: string }) {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="secondary" size="sm" />}>{label}</DialogTrigger>
      <DialogContent size={size}>
        <DialogHeader>
          <DialogTitle>尺寸 {size}</DialogTitle>
          <DialogDescription>
            最大宽度 {size === "sm" ? "400px" : size === "md" ? "480px" : "640px"}，高度超出视口时可滚动。
          </DialogDescription>
        </DialogHeader>
        <DialogBody>
          <p>对话框表面使用 bg.raised、0 圆角与 1px 边框，不投阴影；遮罩使用 bg.overlay。</p>
        </DialogBody>
        <DialogFooter>
          <DialogClose render={<Button variant="secondary" />}>关闭</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export function DialogPage() {
  return (
    <>
      <PageHeader
        eyebrow="COMPONENTS · OVERLAY"
        title="Dialog"
        lead="模态对话框，用于需要聚焦完成的任务与确认。基于 Base UI Dialog：焦点陷阱、Esc 关闭、遮罩点击关闭、滚动锁定与关闭后的焦点归还全部内置；视觉层是 bg.raised 直角面板、1px 边框，不投阴影。"
      />

      <Section
        title="实时示例"
        description="打开对话框后：焦点进入并限制在内部；按 Esc、点击遮罩或关闭按钮都会关闭并把焦点还给触发器。"
      >
        <Demo layout="column" code={code} label="Dialog 示例">
          <RenameDialog />
        </Demo>
      </Section>

      <Section
        title="尺寸"
        description="三档最大宽度：sm 400px、md 480px（默认）、lg 640px。内容超出视口高度时在对话框内滚动；表面始终直角、无阴影。"
      >
        <Demo layout="column" code={sizeCode} label="Dialog 尺寸示例">
          <div className="docs-row">
            <SizeDialog size="sm" label="size sm" />
            <SizeDialog size="md" label="size md" />
            <SizeDialog size="lg" label="size lg" />
          </div>
        </Demo>
      </Section>

      <Section title="状态">
        <StateGrid
          items={[
            {
              label: "关闭",
              children: (
                <span className="docs-state__text">
                  Portal 不渲染；焦点停留在触发器上，背景可正常操作。
                </span>
              ),
            },
            {
              label: "打开",
              children: (
                <span className="docs-state__text">
                  渲染遮罩与对话框；<Badge tone="accent" size="sm">aria-modal</Badge>{" "}
                  焦点被限制在弹层内部。
                </span>
              ),
            },
            {
              label: "进入 / 退出",
              children: (
                <span className="docs-state__text">
                  遮罩与表面 220ms 淡入，表面从下方 4px 上移；退出反向，不做缩放。
                </span>
              ),
            },
            {
              label: "关闭后",
              children: (
                <span className="docs-state__text">
                  弹层卸载，滚动锁定解除，焦点自动回到触发它的按钮。
                </span>
              ),
            },
          ]}
        />
      </Section>

      <Section title="Props">
        <PropsTable
          caption="Dialog props"
          rows={[
            {
              name: "Dialog · open / defaultOpen",
              type: "boolean",
              description: "受控或非受控打开状态。",
            },
            {
              name: "Dialog · onOpenChange",
              type: "(open, details) => void",
              description: "打开状态变化时回调（Esc、遮罩、关闭按钮都会触发）。",
            },
            {
              name: "Dialog · modal",
              type: "boolean | 'trap-focus'",
              default: "true",
              description: "是否模态：限制外部交互、锁定滚动、焦点陷阱。",
            },
            {
              name: "DialogContent · size",
              type: '"sm" | "md" | "lg"',
              default: '"md"',
              description: "表面最大宽度 400 / 480 / 640px。",
            },
            {
              name: "DialogContent · showClose",
              type: "boolean",
              default: "true",
              description: "是否渲染右上角内置关闭按钮。",
            },
            {
              name: "DialogContent · closeLabel",
              type: "string",
              default: '"Close"',
              description: "内置关闭按钮的 aria-label。",
            },
            {
              name: "DialogContent · aria-modal",
              type: '"true" | "false" | boolean',
              default: '"true"',
              description: "模态弹窗的语义标记；配合 Root 的 modal={false} 使用非模态时请显式设为 false。",
            },
            {
              name: "DialogTrigger / DialogClose",
              type: "Base UI 原语",
              description: "用 render={<Button />} 把行为合并进 VisibleUI 按钮。",
            },
            {
              name: "DialogTitle / DialogDescription",
              type: "Base UI 原语",
              description: "自动为弹层提供 aria-labelledby / aria-describedby。",
            },
            {
              name: "DialogHeader / DialogBody / DialogFooter",
              type: "HTMLAttributes<HTMLDivElement>",
              description: "标题组、正文区与右对齐页脚的结构容器。",
            },
          ]}
        />
      </Section>

      <Section title="无障碍与键盘">
        <A11y
          items={[
            "弹层具有 role=\"dialog\" 与 aria-modal=\"true\"；DialogTitle / DialogDescription 自动关联 aria-labelledby / aria-describedby。",
            "打开后焦点进入对话框并被限制在内部，Tab 不会跑到背景页面。",
            "Esc 关闭；点击遮罩关闭；右上角关闭按钮带可配置的 closeLabel。",
            "关闭后焦点归还触发元素；背景滚动被锁定，关闭时恢复。",
            "DialogClose 通过 render 合并到 Button，保留 VisibleUI 的焦点环、加载与禁用态。",
          ]}
          keys={[
            { keys: ["Enter", "Space"], action: "在触发器上打开对话框" },
            { keys: ["Tab"], action: "在对话框内可聚焦元素间前进" },
            { keys: ["Shift", "Tab"], action: "在对话框内反向移动（不逃逸）" },
            { keys: ["Esc"], action: "关闭对话框并归还焦点" },
          ]}
        />
      </Section>

      <Section title="Do / Don't">
        <DoDont
          dos={[
            "标题直接说明任务（「重命名工作区」），描述说明后果。",
            "提供明确的取消与确认动作；破坏性确认把危险按钮放在右侧并写清动作。",
            "对话框内只保留完成任务必需的字段与说明，长内容拆成步骤或独立页面。",
          ]}
          donts={[
            "不要在页面加载时自动弹出对话框，或用它承载营销通知。",
            "不要在 Dialog 里再打开另一个 Dialog；需要多层流程时用路由或步骤。",
            "不要移除标题或描述；没有可访问名称的 dialog 会被读屏拒读。",
          ]}
        />
      </Section>
    </>
  );
}
