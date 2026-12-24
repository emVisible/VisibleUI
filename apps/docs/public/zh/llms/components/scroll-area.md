# ScrollArea

令牌化滚动区域：内部保留原生滚动，由组件绘制直角发丝滑块。

## 实时示例

切换滚动轴：纵向列表、横向面板与双向矩阵共用同一容器与滑块样式。滑块在短暂静止后淡出，再次滚动时立即出现。

```
<ScrollArea className="panel" axis="vertical" tabIndex={0} aria-label="最近更新">
  <ol>…</ol>
</ScrollArea>

/* 组件变量可局部覆盖 */
.my-rail .vis-scroll-area {
  --vis-scroll-area-thumb: var(--vis-color-accent-default);
}
```

## 状态

- **默认 · 纵向**
- **强调色滑块 · 变量覆写**
- **未溢出 · 不出现滑块**
- **容器内滚动 · 内容保持 DOM 顺序**

## Props

| Prop | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| axis | "vertical" \| "horizontal" \| "both" | "vertical" | 滚动方向；同时决定显示纵向、横向或两条滚动轨道。 |
| scrollbar | "visible" \| "hidden" | "visible" | 是否绘制滚动条轨道；hidden 隐藏滑块但保留原生滚动与键盘可达性。 |
| autoHide | boolean | true | 静止一段时间后淡出滑块；滚动、拖动或内容变化时重新显示。默认开启。 |
| autoHideDelay | number | 1200 | 启用 autoHide 时，滑块淡出前的静止时长（毫秒）。默认 1200。 |
| viewportClassName | string | — | 可选，附加到内部滚动 viewport 的类名。 |
| tabIndex / role / aria-* / onScroll | HTMLAttributes<HTMLDivElement> | — | 转发到内部滚动 viewport；传入 aria-label 或 aria-labelledby 时 role 默认为 region，onScroll 在原生滚动后触发。 |
| className / style / …rest | HTMLAttributes<HTMLDivElement> | — | 根容器样式类、尺寸与数据属性透传；ref 指向根容器。 |

## 无障碍

### 无障碍

- 内部 viewport 保留原生 overflow 滚动：滚轮、触控板、触摸与键盘滚动行为不变；原生滚动条被隐藏，视觉滑块由组件绘制并标记 aria-hidden。
- 默认在 1.2 秒没有滚动后透明淡出滑块，下一次滚动、拖动或点击轨道立即出现；可用 autoHide={false} 保持常显，或用 autoHideDelay 调整静止时长。
- 独立滚动区传入 tabIndex={0} 与 aria-label（或 aria-labelledby）时，viewport 自动成为带名称的 region 地标，键盘可聚焦后用方向键、PageUp/PageDown、Home/End 滚动。
- 默认滑块使用 border.strong，悬停/拖动为 accent.default 与 accent.active，槽位固定 8px、滑块 4px 直角；位于 bg.canvas、bg.surface 与 bg.raised 上均可辨认。
- 滑块支持指针拖动与点击轨道定位，使用 setPointerCapture 保持拖动；ResizeObserver 与 MutationObserver 在内容变化后重新计算长度。
- --vis-scroll-area-* 变量可局部覆写滑块与槽位；不要移除 viewport 的 focus-visible 轮廓。

## Do / Don't

### 推荐

- 用 ScrollArea 约束侧栏、代码区、列表或面板的高度，让滚动发生在局部。
- 为键盘可达的独立滚动区补 tabIndex={0} 与可访问名称，让它成为有名称的滚动 region。
- 需要语义强调时只覆写 --vis-scroll-area-* 变量，不复制组件内部的 rail / thumb 结构。

### 避免

- 不要在页面主滚动上再包一层固定高度容器，形成双重纵向滚动。
- 不要用圆角、阴影或渐变滑块；滚动条遵循直角发丝语言。
- 不要用 overflow: hidden 裁掉内容来替代滚动——用户需要可见的滚动位置提示。

---

[返回文档索引](/zh/llms.txt)
