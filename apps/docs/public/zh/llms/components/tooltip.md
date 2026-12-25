# Tooltip

悬浮或聚焦时的简短说明。

## 实时示例

悬停或按 Tab 聚焦触发任意示例；气泡 300ms 后打开，按 Esc 关闭。

```
<Tooltip content="复制链接">
  <IconButton icon={<Copy size={16} />} label="复制链接" />
</Tooltip>

<Tooltip content="切换为 Dark 模式" side="bottom" delay={300}>
  <Button variant="secondary" iconStart={<Moon size={14} />}>
    切换模式
  </Button>
</Tooltip>
```

## 状态

- **关闭（默认）**: 气泡不在 DOM 中；触发器保持既有名称与描述。
- **悬停打开**: 指针停留 delay 毫秒后打开；移出或点击后关闭。
- **键盘聚焦**: Tab 聚焦触发器时立即打开，并设置 aria-describedby。
- **Esc 关闭**: 按 Esc 关闭气泡；焦点仍停留在触发器上。

## Props

| Prop | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| Tooltip · portalContainer | PortalContainer | document.body | 可选的 Portal 挂载目标（HTMLElement、ShadowRoot、ref 或 null），默认挂载到 document.body。 |
| content | ReactNode | — | 气泡内容，建议一两个短句；可包含简单文本与行内代码。 |
| children | ReactElement | — | 唯一触发器元素；Tooltip 的触发属性会合并到它上面（不需要额外包裹 div）。 |
| side | "top" \| "bottom" \| "left" \| "right" | "top" | 优先出现的一侧，空间不足时自动翻转。 |
| align | "start" \| "center" \| "end" | "center" | 相对于触发器的对齐方式。 |
| sideOffset | number | 6 | 气泡与触发器之间的像素间距。 |
| delay | number | 300 | 悬停后延迟打开毫秒数；键盘聚焦立即打开。 |
| disabled | boolean | false | 禁用时不打开气泡，也不拦截触发器的其他行为。 |
| open / defaultOpen / onOpenChange | 受控或非受控 | — | 需要程序化控制时使用；TooltipProvider 可为多个气泡提供共享延迟。 |

## 无障碍与键盘

### 无障碍

- 气泡渲染 role="tooltip"；打开时触发器通过 aria-describedby 指向气泡 id，关闭时移除该关联。
- 悬停与键盘聚焦都可触发；按 Esc 关闭；disabled 时不渲染气泡。
- 触发器本身必须有可访问名称（如 IconButton 的 label）；Tooltip 只是补充说明，不替代名称。
- 气泡内容只放简短文字，不放链接、按钮或表单控件——交互元素请放入 Popover 或 Dialog。
- 气泡使用反色墨块（fg.primary 底、fg.inverse 文字），两种模式对比度 ≥ 12:1；等宽 11px 小字。

### 键盘

- **`Tab`**: 聚焦触发器立即显示气泡
- **`Esc`**: 关闭气泡，焦点留在触发器
- **`Tab`**: 离开触发器后气泡自动关闭

## Do / Don't

### 推荐

- 为图标按钮、截断的文本或陌生图标补充简短解释。
- 气泡文案与触发器的可访问名称保持一致或互补，不写矛盾信息。
- 需要展示较长说明或富内容时，改用 Popover、Dialog 或页内说明文字。

### 避免

- 不要把关键信息只放在 Tooltip 里——触屏与键盘用户可能看不到。
- 不要在气泡里放按钮、链接或输入框，也不要在其中嵌套另一个 Tooltip。
- 不要给每个元素都加 Tooltip；可见文字已经清楚时它是多余的。

---

[返回文档索引](/zh/llms.txt)
