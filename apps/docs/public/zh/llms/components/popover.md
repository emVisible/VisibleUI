# Popover

带交互内容的非模态浮层。

## 实时示例

打开筛选面板勾选分类并应用；取消会还原选择，Esc 与外点也会关闭并归还焦点。

```
<Popover>
  <PopoverTrigger render={<Button variant="secondary" />}>
    筛选
  </PopoverTrigger>
  <PopoverContent>
    <PopoverTitle>筛选组件</PopoverTitle>
    <PopoverDescription>按分类过滤组件索引。</PopoverDescription>
    <Checkbox label="表单" />
    <PopoverClose render={<Button size="sm" />}>应用</PopoverClose>
  </PopoverContent>
</Popover>
```

## 状态

- **关闭（默认）**: 仅渲染触发器，Portal 不挂载；触发器带 aria-haspopup 与 aria-expanded="false"。
- **打开**: 面板挂到 Portal：bg.raised、1px 边框、0 圆角、无阴影；role="dialog" 自动关联标题与描述。
- **关闭方式**: Esc、点击面板外或 PopoverClose 关闭；焦点回到触发它的按钮。
- **Portal 主题**: 面板携带触发器最近祖先的 data-mode，子树的 Light / Dark 在浮层中同样生效。

## Props

| Prop | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| PopoverContent · portalContainer | PortalContainer | document.body | 可选的 Portal 挂载目标（HTMLElement、ShadowRoot、ref 或 null），默认挂载到 document.body。 |
| Popover · open / defaultOpen / onOpenChange | boolean / (open, details) => void | — | 受控或非受控的打开状态（Base UI Root 原语）。 |
| PopoverTrigger · render | ReactElement | — | 把触发行为合并到 VisibleUI Button 等元素上。 |
| PopoverContent · side | "top" \| "bottom" \| "left" \| "right" | "bottom" | 优先出现的一侧，空间不足时自动翻转。 |
| PopoverContent · align | "start" \| "center" \| "end" | "center" | 相对触发器的对齐方式。 |
| PopoverContent · sideOffset / alignOffset | number | 6 / 0 | 面板与触发器的像素间距。 |
| PopoverTitle / PopoverDescription | Base UI 原语 | — | 自动为面板提供 aria-labelledby / aria-describedby。 |
| PopoverClose | Base UI 原语 | — | 用 render={<Button />} 合并到可见按钮；点击后面板关闭并把焦点还给触发器。 |
| PopoverContent · className / …rest | HTMLAttributes<HTMLDivElement> | — | 面板样式与其余 Popup 属性透传；默认宽 280px。 |

## 无障碍与键盘

### 无障碍

- 面板渲染 role="dialog"，PopoverTitle / PopoverDescription 自动关联 aria-labelledby / aria-describedby，读屏进入时先读标题与说明。
- 触发器保留 aria-haspopup="dialog" 与 aria-expanded；打开后焦点移入面板，Tab 在面板内控件间移动。
- Esc 或点击面板外关闭；关闭后焦点回到触发器。
- Popover 是非模态的：不锁定页面滚动、不遮挡背景交互；需要聚焦确认或阻断背景时使用 Dialog。
- 面板由 Portal 渲染但携带触发器最近祖先的 data-mode，子树主题同样生效。

### 键盘

- **`Enter` + `Space`**: 在触发器上打开 / 关闭面板
- **`Tab`**: 在面板与页面可聚焦控件间移动
- **`Esc`**: 关闭面板并归还焦点

## Do / Don't

### 推荐

- 用于筛选器、分享面板、快捷设置等带少量交互的次级浮层。
- 提供 PopoverTitle，必要时加 PopoverDescription 说明用途。
- 提供明确的关闭或应用动作（PopoverClose 或外点 / Esc 自动关闭）。

### 避免

- 不要用 Popover 做破坏性确认或需要阻断背景的任务——使用 Dialog。
- 不要在面板里塞长表单或整页内容；保持 1–3 个字段或控件组。
- 不要没有反馈地吞掉选择：确认后更新可见状态或关闭并保留结果。

---

[返回文档索引](/zh/llms.txt)
