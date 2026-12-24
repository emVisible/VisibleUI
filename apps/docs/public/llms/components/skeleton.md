# Skeleton

安静的加载占位：直角平面块 + 1.6s 透明度脉冲，没有渐变扫光。支持单块与多行文本；本身装饰性（aria-hidden），加载状态由容器上的 aria-busy 与视觉隐藏文案承担。

## 实时示例

切换「加载中」，观察骨架与真实内容之间的切换、aria-busy 与读屏状态。

```
<div role="status" aria-busy={loading} aria-live="polite">
  {loading ? (
    <>
      <span className="vis-visually-hidden">正在加载令牌管线说明</span>
      <Skeleton width={40} height={40} />
      <Skeleton lines={3} />
    </>
  ) : (
    <RealContent />
  )}
</div>
```

## 状态

- **单行 · 60%**
- **媒体块 · 160 × 96**
- **方片 · 40 × 40**
- **文本 · 3 行**
- **文本 · 2 行（末行 40%）**
- **文本 · 自定义行高 16px**

## Props

| Prop | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| width | number \| string | "100%" | CSS 宽度；数字按 px 处理。lines 模式下每行默认 100%。 |
| height | number \| string | block 16px · line 12px | CSS 高度；数字按 px 处理。设置后覆盖 lines 的默认行高。 |
| lines | number | 0 | 大于 0 时渲染堆叠的文本行，而不是单个方块。 |
| lastLineWidth | number \| string | "62%" | lines > 1 时最后一行的宽度，模拟段落自然收尾。 |
| className / style / …rest | HTMLAttributes<HTMLSpanElement> | — | 根 span 的样式与其余属性透传；组件固定输出 aria-hidden="true"。 |

## 无障碍

### 无障碍

- Skeleton 固定输出 aria-hidden="true"，读屏跳过纯装饰的占位块。
- 加载区域使用 role="status" + aria-busy="true" + aria-live="polite"，并在骨架内提供视觉隐藏文案（如「正在加载令牌管线说明」）。
- 载入完成后移除 aria-busy 与骨架，替换为真实内容；失败的请求应显示错误与重试，而不是无限骨架。
- 脉冲动画使用 opacity 关键帧（1.6s），不依赖渐变；prefers-reduced-motion 下停用动画，静态色块仍清晰可辨。
- 骨架尺寸尽量贴近真实内容布局，减少载入完成时的跳动；不要用假文字或过期数据填充。

## Do / Don't

### 推荐

- 用与最终内容相近的块尺寸和行数占位（方片 40×40、2–3 行文本、末行缩短）。
- 在容器上声明 role="status"、aria-busy 与视觉隐藏的加载文案。
- 加载超过数秒时补充进度说明或取消入口，避免无限等待。

### 避免

- 不要用渐变扫光、弹跳或高对比闪烁；脉冲要安静克制。
- 不要在骨架里放真实或编造的数据——载入后直接替换为真实内容。
- 不要在按钮或输入框内部使用大块骨架；按钮已有 loading 态。

---

[返回文档索引](/llms.txt)
