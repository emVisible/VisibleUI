# Separator

1px 发丝分隔线，用于划分内容或工具栏分组。

PLATE 25SeparatorWEB · REACT 19

两块内容之间的发丝分隔线。#separator

## 实时示例

切换方向，观察水平内容分隔与垂直工具栏分组。

## 状态

- **horizontal · 语义分隔符**
- **vertical · 工具栏**
- **decorative · 仅装饰**
- **卡片内分隔**

## Props

| Prop | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| orientation | "horizontal" \| "vertical" | "horizontal" | 水平为 1px 高、撑满容器；垂直为 1px 宽、随父容器高度拉伸。 |
| decorative | boolean | false | 为 true 时设置 role="none" 与 aria-hidden="true"，读屏忽略。 |
| className / …rest | HTMLAttributes<HTMLDivElement> | — | 根 div 的样式类与其余属性透传。 |

## 无障碍

### 无障碍

- 默认渲染 role="separator" 与 aria-orientation，读屏会在内容之间播报分隔。
- 纯视觉用途（如卡片内的留白装饰）传 decorative：role="none" + aria-hidden="true"。
- 分隔符不可聚焦、不响应点击；不要把需要操作的功能做成分隔线。
- 颜色使用 border.default（比 border.subtle 更清晰），在画布、表面与浮起层上均可辨认。
- 垂直分隔符不设置固定高度，由 align-self: stretch 跟随父容器行高；父容器需有明确高度（如 32px 工具栏）。

## Do / Don't

### 推荐

- 用 Separator 划分同一区域内的内容层级，或工具栏里的分组。
- 结构上有意义时保留默认语义分隔符；只是装饰时传 decorative。
- 垂直分隔符放在有明确高度的横向容器里（工具栏、按钮组）。

### 避免

- 不要用分隔线堆叠出表格或卡片栅格——那是边框的职责。
- 不要在已经用标题与留白清晰分组的区域再加多余分隔线。
- 不要依赖分隔线表达唯一的关键信息；它只辅助结构。

## 移动端（React Native）

物理设备发丝线，用于分隔内容或工具组，支持水平与垂直方向。

Preview · React Native 范围：14 个组件 + 主题，不与 Web 对齐；Android 真机与读屏验证待补。

PLATE 25SeparatorREACT NATIVE · PREVIEW

两块内容之间的发丝分隔线。#separator

## 用法

**Divider.tsx**

```
import { Separator } from "@visible-ui/native/separator";

<Separator />
<Separator orientation="vertical" />
```

## Props

| Prop | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| orientation | "horizontal" \| "vertical" | "horizontal" | 横向撑满或沿纵向拉伸。 |
| decorative | boolean | false | 从无障碍树移除这条线。 |

## 触控与无障碍

- 使用 StyleSheet.hairlineWidth（一个物理像素）与 borderSubtle，对应 Web 的 1px 规则。
- 装饰性分隔线对读屏隐藏；结构性分隔提供 separator 标签。

## 验证状态

令牌、API、无障碍属性、触控目标与状态切换由单元测试和 apps/native-smoke 画廊覆盖。iOS 真机（iPhone 12，iOS 27.2.1）渲染、组件截图、录屏、App Launch 生命周期与 1s CPU/内存采样已采集于 apps/native-smoke/evidence 与 docs/internal/research/charts-perf/device-ios.md；Android 真机渲染、VoiceOver/TalkBack 读屏交互、原生逐帧性能剖析与读屏录屏仍标注为未验证。
---

[返回文档索引](/zh/llms.txt)
