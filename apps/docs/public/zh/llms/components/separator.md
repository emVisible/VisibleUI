# Separator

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
