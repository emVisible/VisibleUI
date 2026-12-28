# Switch

二元设置开关；整行都是 switch，因此小尺寸原生开关也能满足触控目标。

Preview · React Native 范围：14 个组件 + 主题，不与 Web 对齐；Android 真机与读屏验证待补。

PLATE 10SwitchREACT NATIVE · PREVIEW

开启、关闭与禁用的二元设置开关。#switch

## 用法

**AutoSave.tsx**

```
import { Switch } from "@visible-ui/native/switch";

<Switch
  label="自动保存"
  description="编辑令牌后立即写入本地草稿。"
  checked={autoSave}
  onCheckedChange={setAutoSave}
/>;
```

## Props

| Prop | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| checked / defaultChecked / onCheckedChange | boolean / boolean / (checked: boolean) => void | — | 受控或非受控状态。 |
| label / description | ReactNode | — | label 是可访问名称；description 作为 accessibilityHint。 |
| disabled | boolean | false | 禁止切换并淡化整行。 |

## 触控与无障碍

- 整行是 role="switch" 的 Pressable；原生 Switch 仅作视觉（accessible=false），避免重复播报。
- 轨道颜色：border.control / accent.default；滑块：bg.raised / accent.on。

## 验证状态

令牌、API、无障碍属性、触控目标与状态切换由单元测试和 apps/native-smoke 画廊覆盖。iOS 真机（iPhone 12，iOS 27.2.1）渲染、组件截图、录屏、App Launch 生命周期与 1s CPU/内存采样已采集于 apps/native-smoke/evidence 与 docs/internal/research/charts-perf/device-ios.md；Android 真机渲染、VoiceOver/TalkBack 读屏交互、原生逐帧性能剖析与读屏录屏仍标注为未验证。

## 移动端（React Native）

二元设置开关；整行都是 switch，因此小尺寸原生开关也能满足触控目标。

Preview · React Native 范围：14 个组件 + 主题，不与 Web 对齐；Android 真机与读屏验证待补。

PLATE 10SwitchREACT NATIVE · PREVIEW

开启、关闭与禁用的二元设置开关。#switch

## 用法

**AutoSave.tsx**

```
import { Switch } from "@visible-ui/native/switch";

<Switch
  label="自动保存"
  description="编辑令牌后立即写入本地草稿。"
  checked={autoSave}
  onCheckedChange={setAutoSave}
/>;
```

## Props

| Prop | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| checked / defaultChecked / onCheckedChange | boolean / boolean / (checked: boolean) => void | — | 受控或非受控状态。 |
| label / description | ReactNode | — | label 是可访问名称；description 作为 accessibilityHint。 |
| disabled | boolean | false | 禁止切换并淡化整行。 |

## 触控与无障碍

- 整行是 role="switch" 的 Pressable；原生 Switch 仅作视觉（accessible=false），避免重复播报。
- 轨道颜色：border.control / accent.default；滑块：bg.raised / accent.on。

## 验证状态

令牌、API、无障碍属性、触控目标与状态切换由单元测试和 apps/native-smoke 画廊覆盖。iOS 真机（iPhone 12，iOS 27.2.1）渲染、组件截图、录屏、App Launch 生命周期与 1s CPU/内存采样已采集于 apps/native-smoke/evidence 与 docs/internal/research/charts-perf/device-ios.md；Android 真机渲染、VoiceOver/TalkBack 读屏交互、原生逐帧性能剖析与读屏录屏仍标注为未验证。
---

[返回文档索引](/zh/llms.txt)
