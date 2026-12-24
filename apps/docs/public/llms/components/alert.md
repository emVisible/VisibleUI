# Alert

页内反馈条，用于说明结果、风险与需要用户注意的状态。直角浅底、1px 边框配 3px 左侧色条，四种语义色调（橄榄 / 赭石 / 砖红 / 灰紫）；警告与危险默认使用 role="alert"。

## 实时示例

四种色调各带一个关闭按钮；关闭后可通过「恢复全部」重置。

```
<Alert
  tone="warning"
  title="令牌版本即将过期"
  onDismiss={() => dismiss("tokens")}
>
  当前令牌与已构建产物不一致，请重新运行 pnpm build:tokens。
</Alert>
```

## 状态

- **无标题 · 仅正文**
- **仅图标 · 无标题**
- **隐藏图标**
- **带动作**

## Props

| Prop | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| tone | "info" \| "success" \| "warning" \| "danger" | "info" | 语义色调，决定浅底、边框、图标与文字颜色。 |
| title | ReactNode | — | 加粗标题，帮助你一眼看清结论。 |
| icon | ReactNode \| null | 按 tone 选择 | 覆盖默认图标；传 null 可隐藏图标。 |
| action | ReactNode | — | 右侧动作区，例如「重试」或「查看日志」按钮。 |
| onDismiss | () => void | — | 提供后显示关闭按钮；点击时调用。 |
| dismissLabel | string | "Dismiss" | 关闭按钮的 aria-label，建议描述具体提示。 |
| role | string | warning/danger → "alert"，其余 → "status" | 可按需覆盖 live region 角色。 |
| …rest | HTMLAttributes<HTMLDivElement> | — | 其余 div 属性透传。 |

## 无障碍与键盘

### 无障碍

- 警告与危险默认 role="alert"（ assertive ），信息与成功默认 role="status"（ polite ），可按需覆盖。
- 图标容器带 aria-hidden，正文保留完整语义；关闭按钮的可访问名称来自 dismissLabel。
- 正文使用 fg.primary，标题使用对应状态色，在 soft 浅底上对比度均 ≥ 4.5:1（已纳入门禁）。
- action 区可放链接或按钮，保持至少 8px 间距；关闭按钮 24px 命中区域。
- 若提示是异步出现的，live region 会在插入 DOM 时自动播报；静态提示不会打断读屏。

### 键盘

- **`Tab`**: 在动作区按钮与关闭按钮之间移动
- **`Enter` + `Space`**: 触发动作或关闭提示

## Do / Don't

### 推荐

- 标题写结论（「构建失败」），正文写原因与下一步。
- 可恢复的问题提供动作（重试 / 查看日志），关闭按钮只隐藏不解决。
- 同一时刻同一类提示只出现一条，避免多条横幅叠在一起。

### 避免

- 不要用 Alert 承载需要用户输入的表单；用 Dialog 或页内表单。
- 不要用 danger 色调表达普通提示，这会稀释真正危险的信号。
- 不要自动消失关键错误；让用户自己关闭或解决问题后再消失。

---

[返回文档索引](/llms.txt)
