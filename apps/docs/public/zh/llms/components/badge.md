# Badge

等宽标签，用于元数据、计数与状态标记。

PLATE 13BadgeWEB · REACT 19

六种色调的 sm / md 形态，同时展示图标、状态方点与组合样式。#badge

## 实时示例

切换右上角模式，观察浅色底与文字在两种模式下的映射。

## 状态与规格

| 色调 | 前景 | 边框 | 典型用途 |
| --- | --- | --- | --- |
| neutral | fg.secondary | border.default | 草稿、标签、分类 |
| accent | accent.fg | accent.border（+ accent.soft 底） | 新功能、选中、强调 |
| success | status.successFg | status.successBorder | 已发布、通过、完成 |
| warning | status.warningFg | status.warningBorder | 待审核、将过期 |
| danger | status.dangerFg | status.dangerBorder | 失败、阻塞、破坏性 |
| info | status.infoFg | status.infoBorder | 提示、说明、链接态 |

尺寸：sm 高 20px / 字号 10.5px；md 高 24px / 字号 11px。等宽字体、大写、字距 0.06em，圆角为 0。

## Props

| Prop | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| tone | "neutral" \| "accent" \| "success" \| "warning" \| "danger" \| "info" | "neutral" | 语义色调，映射到对应的前景 / 浅底 / 边框令牌。 |
| size | "sm" \| "md" | "sm" | 高度 20 / 24px。 |
| dot | boolean | false | 前置状态圆点，使用 currentColor 并标记 aria-hidden。 |
| icon | ReactNode | — | 前置装饰图标（建议 12px），包裹在 aria-hidden 容器中。 |
| …rest | HTMLAttributes<HTMLSpanElement> | — | 其余 span 属性透传。 |

## 无障碍

### 无障碍

- Badge 是纯展示的 <span>，不可聚焦也不响应点击；需要操作时请使用 Button 或链接。
- 六种色调的文字在画布、表面与浮起层上的对比度全部 ≥ 4.5:1，并同时被对比度门禁覆盖。
- 状态方点（5px，0 圆角）与图标为装饰元素，标记 aria-hidden="true"，不重复朗读。
- 颜色不是唯一的信息载体：保留明确的文字标签（如「已发布」而非只有绿点）。
- 尺寸小、字重中等，适合与标题或表格单元格并排；不要单独承担操作入口。

## Do / Don't

### 推荐

- 用文字直接表达状态（已发布 / 待审核 / 已阻塞），再配色调强化。
- 同一列表里同一含义只使用一种色调，保持语义一致。
- 在标题旁或元数据行使用 sm 尺寸，md 留给需要更醒目的摘要区域。

### 避免

- 不要用 Badge 充当按钮或链接——它没有焦点态与键盘交互。
- 不要用颜色暗示不存在的严重性，例如把普通分类标成 danger。
- 不要在一行里堆叠三种以上色调的 Badge，视觉噪音会盖过内容。

## 移动端（React Native）

等宽方形元信息标签：六种语义色调、可选方点与图标位。

Preview · React Native 范围：14 个组件 + 主题，不与 Web 对齐；Android 真机与读屏验证待补。

PLATE 13BadgeREACT NATIVE · PREVIEW

多种状态色调、圆点与尺寸的紧凑标签。#badge

## 用法

**Status.tsx**

```
import { Badge } from "@visible-ui/native/badge";

<Badge tone="success" dot>启用</Badge>
<Badge tone="warning" size="md">已逾期</Badge>
```

## Props

| Prop | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| tone | "neutral" \| "accent" \| "success" \| "warning" \| "danger" \| "info" | "neutral" | 与 Web Badge 一一对应，使用软背景 / 边框 / 文字令牌。 |
| size | "sm" \| "md" | "sm" | 最小高度 20 / 24，内边距与等宽字号来自令牌。 |
| dot | boolean | false | 当前文字颜色的 6px 方点；读屏忽略。 |
| icon | ReactNode | — | 装饰性前置节点。 |

## 触控与无障碍

- Badge 不是交互控件；可访问名称默认取文本子节点。
- 状态永远同时有文字与色调，颜色不是唯一信号。

## 验证状态

令牌、API、无障碍属性、触控目标与状态切换由单元测试和 apps/native-smoke 画廊覆盖。iOS 真机（iPhone 12，iOS 27.2.1）渲染、组件截图、录屏、App Launch 生命周期与 1s CPU/内存采样已采集于 apps/native-smoke/evidence 与 docs/internal/research/charts-perf/device-ios.md；Android 真机渲染、VoiceOver/TalkBack 读屏交互、原生逐帧性能剖析与读屏录屏仍标注为未验证。
---

[返回文档索引](/zh/llms.txt)
