# IconButton

用于工具条与标题栏的方形图标按钮，必须提供可访问名称。

Preview · React Native 范围：14 个组件 + 主题，不与 Web 对齐；Android 真机与读屏验证待补。

PLATE 02IconButtonREACT NATIVE · PREVIEW

主操作、次要与幽灵三种方形图标按钮。#icon-button

## 用法

**Header.tsx**

```
import { IconButton } from "@visible-ui/native/icon-button";

<IconButton label="关闭面板" icon={<CloseGlyph />} onPress={close} variant="ghost" />;
```

## Props

| Prop | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| label | string | — | 必填的可访问名称；纯图标按钮没有可见文字。 |
| icon | ReactNode | — | 图标节点，读屏会忽略。 |
| variant | "primary" \| "secondary" \| "ghost" \| "danger" | "secondary" | 与 Button 相同的色板映射。 |
| size | "sm" \| "md" \| "lg" | "md" | sm / md 为平台触控目标；lg 再加 8。 |
| loading / disabled | boolean | false | 显示加载指示或禁用 Pressable。 |

## 触控与无障碍

- 始终通过 accessibilityLabel 播报名称；图标子树会从无障碍树移除。
- 视觉方块与命中区都不小于 44×44pt / 48×48dp。

## 验证状态

令牌、API、无障碍属性、触控目标与状态切换由单元测试和 apps/native-smoke 画廊覆盖。iOS 真机（iPhone 12，iOS 27.2.1）渲染、组件截图、录屏、App Launch 生命周期与 1s CPU/内存采样已采集于 apps/native-smoke/evidence 与 docs/internal/research/charts-perf/device-ios.md；Android 真机渲染、VoiceOver/TalkBack 读屏交互、原生逐帧性能剖析与读屏录屏仍标注为未验证。

## 移动端（React Native）

用于工具条与标题栏的方形图标按钮，必须提供可访问名称。

Preview · React Native 范围：14 个组件 + 主题，不与 Web 对齐；Android 真机与读屏验证待补。

PLATE 02IconButtonREACT NATIVE · PREVIEW

主操作、次要与幽灵三种方形图标按钮。#icon-button

## 用法

**Header.tsx**

```
import { IconButton } from "@visible-ui/native/icon-button";

<IconButton label="关闭面板" icon={<CloseGlyph />} onPress={close} variant="ghost" />;
```

## Props

| Prop | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| label | string | — | 必填的可访问名称；纯图标按钮没有可见文字。 |
| icon | ReactNode | — | 图标节点，读屏会忽略。 |
| variant | "primary" \| "secondary" \| "ghost" \| "danger" | "secondary" | 与 Button 相同的色板映射。 |
| size | "sm" \| "md" \| "lg" | "md" | sm / md 为平台触控目标；lg 再加 8。 |
| loading / disabled | boolean | false | 显示加载指示或禁用 Pressable。 |

## 触控与无障碍

- 始终通过 accessibilityLabel 播报名称；图标子树会从无障碍树移除。
- 视觉方块与命中区都不小于 44×44pt / 48×48dp。

## 验证状态

令牌、API、无障碍属性、触控目标与状态切换由单元测试和 apps/native-smoke 画廊覆盖。iOS 真机（iPhone 12，iOS 27.2.1）渲染、组件截图、录屏、App Launch 生命周期与 1s CPU/内存采样已采集于 apps/native-smoke/evidence 与 docs/internal/research/charts-perf/device-ios.md；Android 真机渲染、VoiceOver/TalkBack 读屏交互、原生逐帧性能剖析与读屏录屏仍标注为未验证。
---

[返回文档索引](/zh/llms.txt)
