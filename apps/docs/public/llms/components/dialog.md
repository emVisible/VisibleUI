# Dialog

模态对话框，用于需要聚焦完成的任务与确认。基于 Base UI Dialog：焦点陷阱、Esc 关闭、遮罩点击关闭、滚动锁定与关闭后的焦点归还全部内置；视觉层是 bg.raised 直角面板、1px 边框，不投阴影。

## 实时示例

打开对话框后：焦点进入并限制在内部；按 Esc、点击遮罩或关闭按钮都会关闭并把焦点还给触发器。

```
<Dialog>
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
</Dialog>
```

## 尺寸

三档最大宽度：sm 400px、md 480px（默认）、lg 640px。内容超出视口高度时在对话框内滚动；表面始终直角、无阴影。

```
<DialogContent size="sm">…</DialogContent>
<DialogContent size="md">…</DialogContent>
<DialogContent size="lg">…</DialogContent>
```

## 状态

- **关闭**: Portal 不渲染；焦点停留在触发器上，背景可正常操作。
- **打开**: 渲染遮罩与对话框；aria-modal 焦点被限制在弹层内部。
- **进入 / 退出**: 遮罩与表面 220ms 淡入，表面从下方 4px 上移；退出反向，不做缩放。
- **关闭后**: 弹层卸载，滚动锁定解除，焦点自动回到触发它的按钮。

## Props

| Prop | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| Dialog · open / defaultOpen | boolean | — | 受控或非受控打开状态。 |
| Dialog · onOpenChange | (open, details) => void | — | 打开状态变化时回调（Esc、遮罩、关闭按钮都会触发）。 |
| Dialog · modal | boolean \| 'trap-focus' | true | 是否模态：限制外部交互、锁定滚动、焦点陷阱。 |
| DialogContent · size | "sm" \| "md" \| "lg" | "md" | 表面最大宽度 400 / 480 / 640px。 |
| DialogContent · showClose | boolean | true | 是否渲染右上角内置关闭按钮。 |
| DialogContent · closeLabel | string | "Close" | 内置关闭按钮的 aria-label。 |
| DialogContent · aria-modal | "true" \| "false" \| boolean | "true" | 模态弹窗的语义标记；配合 Root 的 modal={false} 使用非模态时请显式设为 false。 |
| DialogTrigger / DialogClose | Base UI 原语 | — | 用 render={<Button />} 把行为合并进 VisibleUI 按钮。 |
| DialogTitle / DialogDescription | Base UI 原语 | — | 自动为弹层提供 aria-labelledby / aria-describedby。 |
| DialogHeader / DialogBody / DialogFooter | HTMLAttributes<HTMLDivElement> | — | 标题组、正文区与右对齐页脚的结构容器。 |

## 无障碍与键盘

### 无障碍

- 弹层具有 role="dialog" 与 aria-modal="true"；DialogTitle / DialogDescription 自动关联 aria-labelledby / aria-describedby。
- 打开后焦点进入对话框并被限制在内部，Tab 不会跑到背景页面。
- Esc 关闭；点击遮罩关闭；右上角关闭按钮带可配置的 closeLabel。
- 关闭后焦点归还触发元素；背景滚动被锁定，关闭时恢复。
- DialogClose 通过 render 合并到 Button，保留 VisibleUI 的焦点环、加载与禁用态。

### 键盘

- **`Enter` + `Space`**: 在触发器上打开对话框
- **`Tab`**: 在对话框内可聚焦元素间前进
- **`Shift` + `Tab`**: 在对话框内反向移动（不逃逸）
- **`Esc`**: 关闭对话框并归还焦点

## Do / Don't

### 推荐

- 标题直接说明任务（「重命名工作区」），描述说明后果。
- 提供明确的取消与确认动作；破坏性确认把危险按钮放在右侧并写清动作。
- 对话框内只保留完成任务必需的字段与说明，长内容拆成步骤或独立页面。

### 避免

- 不要在页面加载时自动弹出对话框，或用它承载营销通知。
- 不要在 Dialog 里再打开另一个 Dialog；需要多层流程时用路由或步骤。
- 不要移除标题或描述；没有可访问名称的 dialog 会被读屏拒读。

---

[返回文档索引](/llms.txt)
