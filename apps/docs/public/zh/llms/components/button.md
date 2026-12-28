# Button

原生操作按钮：四种变体、平台触控目标、加载态与发丝边框。

Preview · React Native 范围：14 个组件 + 主题，不与 Web 对齐；Android 真机与读屏验证待补。

PLATE 01ButtonREACT NATIVE · PREVIEW

四种变体，含加载、禁用与图标插槽。#button

## 用法

**SaveBar.tsx**

```
import { Button } from "@visible-ui/native/button";

<Button variant="primary" onPress={save} loading={saving}>
  保存更改
</Button>
```

## Props

| Prop | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| variant | "primary" \| "secondary" \| "ghost" \| "danger" | "primary" | 取自共享令牌色板的视觉权重。 |
| size | "sm" \| "md" \| "lg" | "md" | sm / md 使用平台触控目标（iOS 44pt / Android 48dp）；lg 再加 8。 |
| loading | boolean | false | 显示 ActivityIndicator、禁用点击并设置 accessibilityState.busy。 |
| iconStart / iconEnd | ReactNode | — | 装饰节点，读屏会忽略；加载时 iconEnd 隐藏。 |
| fullWidth | boolean | false | 撑满容器宽度。 |
| disabled | boolean | false | 禁用交互并设置 accessibilityState.disabled。 |

## 触控与无障碍

- 渲染为 role="button" 的 Pressable；标签默认取文本子节点，内容较复杂时传 accessibilityLabel。
- 最小命中区 iOS 44×44pt / Android 48×48dp；0 圆角；边框使用主题发丝线。
- 加载态同时暴露 busy 与 disabled；按压使用 Pressable 的 pressed 状态取令牌颜色。

## 验证状态

令牌、API、无障碍属性、触控目标与状态切换由单元测试和 apps/native-smoke 画廊覆盖。iOS 真机（iPhone 12，iOS 27.2.1）渲染、组件截图、录屏、App Launch 生命周期与 1s CPU/内存采样已采集于 apps/native-smoke/evidence 与 docs/internal/research/charts-perf/device-ios.md；Android 真机渲染、VoiceOver/TalkBack 读屏交互、原生逐帧性能剖析与读屏录屏仍标注为未验证。

## 移动端（React Native）

原生操作按钮：四种变体、平台触控目标、加载态与发丝边框。

Preview · React Native 范围：14 个组件 + 主题，不与 Web 对齐；Android 真机与读屏验证待补。

PLATE 01ButtonREACT NATIVE · PREVIEW

四种变体，含加载、禁用与图标插槽。#button

## 用法

**SaveBar.tsx**

```
import { Button } from "@visible-ui/native/button";

<Button variant="primary" onPress={save} loading={saving}>
  保存更改
</Button>
```

## Props

| Prop | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| variant | "primary" \| "secondary" \| "ghost" \| "danger" | "primary" | 取自共享令牌色板的视觉权重。 |
| size | "sm" \| "md" \| "lg" | "md" | sm / md 使用平台触控目标（iOS 44pt / Android 48dp）；lg 再加 8。 |
| loading | boolean | false | 显示 ActivityIndicator、禁用点击并设置 accessibilityState.busy。 |
| iconStart / iconEnd | ReactNode | — | 装饰节点，读屏会忽略；加载时 iconEnd 隐藏。 |
| fullWidth | boolean | false | 撑满容器宽度。 |
| disabled | boolean | false | 禁用交互并设置 accessibilityState.disabled。 |

## 触控与无障碍

- 渲染为 role="button" 的 Pressable；标签默认取文本子节点，内容较复杂时传 accessibilityLabel。
- 最小命中区 iOS 44×44pt / Android 48×48dp；0 圆角；边框使用主题发丝线。
- 加载态同时暴露 busy 与 disabled；按压使用 Pressable 的 pressed 状态取令牌颜色。

## 验证状态

令牌、API、无障碍属性、触控目标与状态切换由单元测试和 apps/native-smoke 画廊覆盖。iOS 真机（iPhone 12，iOS 27.2.1）渲染、组件截图、录屏、App Launch 生命周期与 1s CPU/内存采样已采集于 apps/native-smoke/evidence 与 docs/internal/research/charts-perf/device-ios.md；Android 真机渲染、VoiceOver/TalkBack 读屏交互、原生逐帧性能剖析与读屏录屏仍标注为未验证。
---

[返回文档索引](/zh/llms.txt)
