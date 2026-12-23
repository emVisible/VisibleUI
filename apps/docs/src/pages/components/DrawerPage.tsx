import { useState } from "react";
import {
  Button,
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
  Field,
  FieldControl,
  FieldError,
  FieldLabel,
  Select,
  useToast,
} from "@visible-ui/react";
import type { DrawerPlacement, DrawerSize } from "@visible-ui/react";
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

const code = `<Drawer open={open} onOpenChange={setOpen}>
  <DrawerTrigger render={<Button variant="secondary" />}>
    邀请成员
  </DrawerTrigger>
  <DrawerContent placement="right" size="md">
    <DrawerHeader>
      <DrawerTitle>邀请成员</DrawerTitle>
      <DrawerDescription>发送邀请链接，对方接受后占用一个席位。</DrawerDescription>
    </DrawerHeader>
    <DrawerBody>
      <Field name="email">
        <FieldLabel required>邮箱</FieldLabel>
        <FieldControl type="email" required />
      </Field>
    </DrawerBody>
    <DrawerFooter>
      <DrawerClose render={<Button variant="secondary" />}>取消</DrawerClose>
      <Button type="submit">发送邀请</Button>
    </DrawerFooter>
  </DrawerContent>
</Drawer>`;

function InviteDrawer({
  placement,
  size,
  triggerLabel = "邀请成员",
  open: controlledOpen,
  onOpenChange,
}: {
  placement: DrawerPlacement;
  size: DrawerSize;
  triggerLabel?: string;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}) {
  const toast = useToast();
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | undefined>(undefined);
  const [sent, setSent] = useState(0);

  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

  return (
    <Drawer open={controlledOpen} onOpenChange={onOpenChange}>
      <DrawerTrigger render={<Button variant="secondary" />}>{triggerLabel}</DrawerTrigger>
      <DrawerContent placement={placement} size={size}>
        <DrawerHeader>
          <DrawerTitle>
            {placement === "bottom" ? "邀请成员（Sheet）" : "邀请成员"}
          </DrawerTitle>
          <DrawerDescription>
            发送邀请链接，对方接受后占用一个席位；{placement === "bottom" ? "底部 Sheet" : "侧边 Drawer"}
            支持 Esc、遮罩与焦点归还。
          </DrawerDescription>
        </DrawerHeader>
        <DrawerBody>
          <form
            id="invite-form"
            className="docs-form-stack"
            noValidate
            onSubmit={(event) => {
              event.preventDefault();
              if (!valid) {
                setError("请输入有效的邮箱地址。");
                return;
              }
              setError(undefined);
              setSent((count) => count + 1);
              setEmail("");
              toast.add({
                title: "邀请已发送",
                description: `已邀请 ${email.trim()} 加入工作区。`,
                type: "success",
              });
              onOpenChange?.(false);
            }}
          >
            <Field name="email" invalid={Boolean(error)}>
              <FieldLabel required>邮箱</FieldLabel>
              <FieldControl
                type="email"
                value={email}
                placeholder="name@company.com"
                onChange={(event) => {
                  setEmail(event.target.value);
                  if (error) setError(undefined);
                }}
                required
              />
              <FieldError match={Boolean(error)}>{error}</FieldError>
            </Field>
            <Select
              label="角色"
              description="管理员可管理成员与计费。"
              options={[
                { value: "admin", label: "管理员" },
                { value: "editor", label: "编辑" },
                { value: "viewer", label: "只读" },
              ]}
              defaultValue="editor"
            />
            <p className="docs-live" role="status" aria-live="polite">
              本次会话已发送：{sent}
            </p>
          </form>
        </DrawerBody>
        <DrawerFooter>
          <DrawerClose render={<Button variant="secondary" />}>取消</DrawerClose>
          <Button type="submit" form="invite-form">
            发送邀请
          </Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}

export function DrawerPage() {
  const [placement, setPlacement] = useState<DrawerPlacement>("right");
  const [size, setSize] = useState<DrawerSize>("md");
  const [open, setOpen] = useState(false);

  return (
    <>
      <PageHeader
        eyebrow="COMPONENTS · OVERLAYS"
        title="Drawer"
        lead="边缘抽屉与底部 Sheet：基于 Base UI Drawer，支持四个方向（placement=bottom 即 Sheet）、焦点陷阱与归还、Esc/遮罩关闭、页面滚动锁与 Portal 模式继承；进出场只使用 CSS 过渡并尊重减少动效。"
      />

      <Section
        title="实时示例"
        description="切换位置与尺寸后打开面板；表单校验失败时保留在面板内并聚焦错误，成功后关闭面板并弹出 Toast。"
      >
        <Demo
          layout="column"
          code={code}
          controls={
            <>
              <Control label="位置">
                <Select
                  size="sm"
                  aria-label="抽屉位置"
                  options={[
                    { value: "right", label: "右侧（Drawer）" },
                    { value: "left", label: "左侧（Drawer）" },
                    { value: "top", label: "顶部（Sheet）" },
                    { value: "bottom", label: "底部（Sheet）" },
                  ]}
                  value={placement}
                  onValueChange={(value) => {
                    if (value) setPlacement(value as DrawerPlacement);
                  }}
                />
              </Control>
              <Control label="尺寸">
                <Select
                  size="sm"
                  aria-label="抽屉尺寸"
                  options={[
                    { value: "sm", label: "sm" },
                    { value: "md", label: "md" },
                    { value: "lg", label: "lg" },
                  ]}
                  value={size}
                  onValueChange={(value) => {
                    if (value) setSize(value as DrawerSize);
                  }}
                />
              </Control>
            </>
          }
        >
          <div className="docs-button-row">
            <InviteDrawer
              placement={placement}
              size={size}
              open={open}
              onOpenChange={setOpen}
            />
            <span className="docs-note-inline">
              当前：placement={placement} · size={size}
            </span>
          </div>
        </Demo>
      </Section>

      <Section
        title="状态与规格"
        description="四个方向共用一个 Drawer 组件：侧边最大宽度随尺寸变化，上下方向为 Sheet（顶部/底部）。"
      >
        <StateGrid
          items={[
            {
              label: "右侧 Drawer",
              children: (
                <InviteDrawer placement="right" size="sm" triggerLabel="打开右侧" />
              ),
            },
            {
              label: "左侧 Drawer",
              children: (
                <InviteDrawer placement="left" size="sm" triggerLabel="打开左侧" />
              ),
            },
            {
              label: "底部 Sheet",
              children: (
                <InviteDrawer placement="bottom" size="md" triggerLabel="打开底部 Sheet" />
              ),
            },
            {
              label: "顶部 Sheet",
              children: (
                <InviteDrawer placement="top" size="md" triggerLabel="打开顶部 Sheet" />
              ),
            },
          ]}
        />
      </Section>

      <Section title="Props">
        <PropsTable
          caption="Drawer props"
          rows={[
            {
              name: "Drawer · open / defaultOpen / onOpenChange",
              type: "boolean / boolean / (open) => void",
              description: "受控或非受控开关；也支持 Base UI 的 modal、swipeDirection、snapPoints、actionsRef 等根属性。",
            },
            {
              name: "DrawerTrigger",
              type: "button props + render",
              description: "默认按钮，可用 render 委托给 Button 等组件；触发按钮的 data-mode 会随 Portal 携带到遮罩与面板。",
            },
            {
              name: "DrawerContent · placement",
              type: '"right" | "left" | "top" | "bottom"',
              default: '"right"',
              description: "面板滑入方向；bottom 即移动端熟悉的 Sheet。",
            },
            {
              name: "DrawerContent · size",
              type: '"sm" | "md" | "lg"',
              default: '"md"',
              description: "侧边宽度 340 / 420 / 560px；上下 Sheet 高度 300 / 420 / 560px，且不超过 85dvh。",
            },
            {
              name: "DrawerContent · showClose / closeLabel",
              type: "boolean / string",
              default: "true / messages.dialogClose",
              description: "内置右上角关闭按钮；标签可局部覆写或由 VisibleUIProvider dialogClose 统一提供。",
            },
            {
              name: "DrawerHeader / DrawerTitle / DrawerDescription",
              type: "容器 / 标题 / 说明",
              description: "标题自动作为对话框可访问名称；描述进入 aria-describedby。",
            },
            {
              name: "DrawerBody / DrawerFooter",
              type: "布局槽位",
              description: "正文与底部操作区；Footer 在长内容中贴底，按钮右对齐。",
            },
            {
              name: "DrawerClose",
              type: "button props + render",
              description: "点击关闭面板并把焦点归还触发按钮；可 render 成 Button。",
            },
            {
              name: "className / ref / render",
              type: "string / Ref / Base UI render",
              description:
                "所有部件透明转发 className、style、ref 与原生属性；DrawerTrigger/Close/Title/Description 继承 Base UI render 委托，Panel 合并 .vis-drawer__panel 与消费者类名。",
            },
          ]}
        />
      </Section>

      <Section title="无障碍与键盘">
        <A11y
          items={[
            "面板为模态对话框：role=\"dialog\"、aria-modal=\"true\"，由 DrawerTitle 提供可访问名称；打开后焦点进入面板并限制在内部。",
            "Esc 或点击遮罩关闭；关闭后焦点归还到触发按钮。Base UI 负责 scroll lock 与嵌套浮层焦点管理。",
            "Portal 层继承触发按钮最近的 data-mode；暗色子树中打开的 Drawer 与遮罩仍使用暗色令牌。",
            "进出场只有 transform/opacity CSS 过渡，prefers-reduced-motion 下缩短为 0.01ms；触摸滑动关闭由 Base UI 提供。",
            "底部 Sheet 在窄屏占满宽度并限制高度，内部滚动，不遮挡关闭与底部操作按钮。",
          ]}
          keys={[
            { keys: ["Enter", "Space"], action: "在触发按钮上打开 Drawer" },
            { keys: ["Tab", "Shift+Tab"], action: "在面板内循环移动焦点" },
            { keys: ["Esc"], action: "关闭 Drawer 并归还焦点" },
            { keys: ["ArrowUp", "ArrowDown"], action: "在面板内滚动内容" },
          ]}
        />
      </Section>

      <Section title="Do / Don't">
        <DoDont
          dos={[
            "需要保留当前页面上下文时用 Drawer；底部 placement=bottom 作为移动端 Sheet。",
            "在 DrawerBody 中放一个完整表单或详情，把提交/取消放在 DrawerFooter，保持标题与描述清晰。",
            "关闭后如需持久反馈（保存成功、可撤销），配合 Toast；筛选用例关闭即生效，无需额外确认。",
          ]}
          donts={[
            "不要把 Drawer 当作第二个导航栏或无内容的大空白面板；每个抽屉应有明确任务。",
            "不要在抽屉内再打开同方向抽屉（嵌套需要单独设计 snap point 与返回路径）。",
            "不要依赖 autofocus 与滚动锁由自己处理——Base UI 已代为管理，自行加锁容易导致背景滚动或焦点丢失。",
          ]}
        />
      </Section>
    </>
  );
}
