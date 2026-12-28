# Card

带发丝边框的平面容器，0 圆角；可组合标题、说明、正文与页脚。

Preview · React Native 范围：14 个组件 + 主题，不与 Web 对齐；Android 真机与读屏验证待补。

PLATE 23CardREACT NATIVE · PREVIEW

标题、正文与页脚组合在同一个边框面板中。#card

## 用法

**Brief.tsx**

```
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@visible-ui/native/card";
import { Button } from "@visible-ui/native/button";

<Card padding="md">
  <CardHeader>
    <CardTitle>项目概要</CardTitle>
    <CardDescription>默认编辑式风格</CardDescription>
  </CardHeader>
  <CardContent>正文内容</CardContent>
  <CardFooter>
    <Button>打开</Button>
  </CardFooter>
</Card>
```

## Props

| Prop | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| padding | "none" \| "sm" \| "md" \| "lg" | "md" | 对应间距令牌 0 / 12 / 16 / 24。 |
| CardTitle heading / level | boolean / 2 \| 3 \| 4 | true / 3 | 默认设置 accessibilityRole="header"。 |

## 触控与无障碍

- Card 本身不是交互控件；需要点击时请在内放置 ≥44pt 的 Button 或 Link，不要给整张卡片加 onPress。
- 层级只用表面色阶 + 发丝边框表达，无阴影、无圆角。

## 验证状态

令牌、API、无障碍属性、触控目标与状态切换由单元测试和 apps/native-smoke 画廊覆盖。iOS 真机（iPhone 12，iOS 27.2.1）渲染、组件截图、录屏、App Launch 生命周期与 1s CPU/内存采样已采集于 apps/native-smoke/evidence 与 docs/internal/research/charts-perf/device-ios.md；Android 真机渲染、VoiceOver/TalkBack 读屏交互、原生逐帧性能剖析与读屏录屏仍标注为未验证。

## 移动端（React Native）

带发丝边框的平面容器，0 圆角；可组合标题、说明、正文与页脚。

Preview · React Native 范围：14 个组件 + 主题，不与 Web 对齐；Android 真机与读屏验证待补。

PLATE 23CardREACT NATIVE · PREVIEW

标题、正文与页脚组合在同一个边框面板中。#card

## 用法

**Brief.tsx**

```
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@visible-ui/native/card";
import { Button } from "@visible-ui/native/button";

<Card padding="md">
  <CardHeader>
    <CardTitle>项目概要</CardTitle>
    <CardDescription>默认编辑式风格</CardDescription>
  </CardHeader>
  <CardContent>正文内容</CardContent>
  <CardFooter>
    <Button>打开</Button>
  </CardFooter>
</Card>
```

## Props

| Prop | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| padding | "none" \| "sm" \| "md" \| "lg" | "md" | 对应间距令牌 0 / 12 / 16 / 24。 |
| CardTitle heading / level | boolean / 2 \| 3 \| 4 | true / 3 | 默认设置 accessibilityRole="header"。 |

## 触控与无障碍

- Card 本身不是交互控件；需要点击时请在内放置 ≥44pt 的 Button 或 Link，不要给整张卡片加 onPress。
- 层级只用表面色阶 + 发丝边框表达，无阴影、无圆角。

## 验证状态

令牌、API、无障碍属性、触控目标与状态切换由单元测试和 apps/native-smoke 画廊覆盖。iOS 真机（iPhone 12，iOS 27.2.1）渲染、组件截图、录屏、App Launch 生命周期与 1s CPU/内存采样已采集于 apps/native-smoke/evidence 与 docs/internal/research/charts-perf/device-ios.md；Android 真机渲染、VoiceOver/TalkBack 读屏交互、原生逐帧性能剖析与读屏录屏仍标注为未验证。
---

[返回文档索引](/zh/llms.txt)
