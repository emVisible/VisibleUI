# Drawer

边缘抽屉与底部 Sheet：基于 Base UI Drawer，支持四个方向（placement=bottom 即 Sheet）、焦点陷阱与归还、Esc/遮罩关闭、页面滚动锁与 Portal 模式继承；进出场只使用 CSS 过渡并尊重减少动效。

## 实时示例

切换位置与尺寸后打开面板；表单校验失败时保留在面板内并聚焦错误，成功后关闭面板并弹出 Toast。

```
<Drawer open={open} onOpenChange={setOpen}>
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
</Drawer>
```

## 状态与规格

四个方向共用一个 Drawer 组件：侧边最大宽度随尺寸变化，上下方向为 Sheet（顶部/底部）。

- **右侧 Drawer**
- **左侧 Drawer**
- **底部 Sheet**
- **顶部 Sheet**

## Props

| Prop | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| Drawer · open / defaultOpen / onOpenChange | boolean / boolean / (open) => void | — | 受控或非受控开关；也支持 Base UI 的 modal、swipeDirection、snapPoints、actionsRef 等根属性。 |
| DrawerTrigger | button props + render | — | 默认按钮，可用 render 委托给 Button 等组件；触发按钮的 data-mode 会随 Portal 携带到遮罩与面板。 |
| DrawerContent · placement | "right" \| "left" \| "top" \| "bottom" | "right" | 面板滑入方向；bottom 即移动端熟悉的 Sheet。 |
| DrawerContent · size | "sm" \| "md" \| "lg" | "md" | 侧边宽度 340 / 420 / 560px；上下 Sheet 高度 300 / 420 / 560px，且不超过 85dvh。 |
| DrawerContent · showClose / closeLabel | boolean / string | true / messages.dialogClose | 内置右上角关闭按钮；标签可局部覆写或由 VisibleUIProvider dialogClose 统一提供。 |
| DrawerHeader / DrawerTitle / DrawerDescription | 容器 / 标题 / 说明 | — | 标题自动作为对话框可访问名称；描述进入 aria-describedby。 |
| DrawerBody / DrawerFooter | 布局槽位 | — | 正文与底部操作区；Footer 在长内容中贴底，按钮右对齐。 |
| DrawerClose | button props + render | — | 点击关闭面板并把焦点归还触发按钮；可 render 成 Button。 |
| className / ref / render | string / Ref / Base UI render | — | 所有部件透明转发 className、style、ref 与原生属性；DrawerTrigger/Close/Title/Description 继承 Base UI render 委托，Panel 合并.vis-drawer__panel 与消费者类名。 |

## 无障碍与键盘

### 无障碍

- 面板为模态对话框：role="dialog"、aria-modal="true"，由 DrawerTitle 提供可访问名称；打开后焦点进入面板并限制在内部。
- Esc 或点击遮罩关闭；关闭后焦点归还到触发按钮。Base UI 负责 scroll lock 与嵌套浮层焦点管理。
- Portal 层继承触发按钮最近的 data-mode；暗色子树中打开的 Drawer 与遮罩仍使用暗色令牌。
- 进出场只有 transform/opacity CSS 过渡，prefers-reduced-motion 下缩短为 0.01ms；触摸滑动关闭由 Base UI 提供。
- 底部 Sheet 在窄屏占满宽度并限制高度，内部滚动，不遮挡关闭与底部操作按钮。

### 键盘

- **`Enter` + `Space`**: 在触发按钮上打开 Drawer
- **`Tab` + `Shift+Tab`**: 在面板内循环移动焦点
- **`Esc`**: 关闭 Drawer 并归还焦点
- **`ArrowUp` + `ArrowDown`**: 在面板内滚动内容

## Do / Don't

### 推荐

- 需要保留当前页面上下文时用 Drawer；底部 placement=bottom 作为移动端 Sheet。
- 在 DrawerBody 中放一个完整表单或详情，把提交/取消放在 DrawerFooter，保持标题与描述清晰。
- 关闭后如需持久反馈（保存成功、可撤销），配合 Toast；筛选用例关闭即生效，无需额外确认。

### 避免

- 不要把 Drawer 当作第二个导航栏或无内容的大空白面板；每个抽屉应有明确任务。
- 不要在抽屉内再打开同方向抽屉（嵌套需要单独设计 snap point 与返回路径）。
- 不要依赖 autofocus 与滚动锁由自己处理——Base UI 已代为管理，自行加锁容易导致背景滚动或焦点丢失。

---

[返回文档索引](/llms.txt)
