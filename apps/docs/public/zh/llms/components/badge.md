# Badge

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
