# Field

表单字段外壳：渲染标签、控件、说明或错误，并把状态传给嵌套的 TextField / TextArea。

Preview · React Native 范围：14 个组件 + 主题，不与 Web 对齐；Android 真机与读屏验证待补。

PLATE 05FieldREACT NATIVE · PREVIEW

Field 复合结构：标签、必填输入与辅助说明。#field

## 用法

**EmailField.tsx**

```
import { Field } from "@visible-ui/native/field";
import { TextField } from "@visible-ui/native/text-field";

<Field label="邮箱" description="工作邮箱" error={error} required>
  <TextField value={email} onChangeText={setEmail} keyboardType="email-address" />
</Field>
```

## Props

| Prop | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| label | ReactNode | — | 可见标签，同时作为嵌套控件的可访问名称。 |
| description | ReactNode | — | 没有错误时显示的辅助说明。 |
| error / invalid | ReactNode / boolean | — | 错误会替换说明、标记控件无效，并以 role="alert" 渲染。 |
| required / disabled | boolean | false | 显示必填星号，并让嵌套控件变暗、禁用。 |

## 触控与无障碍

- FieldContext 会把标签、提示、禁用与无效状态传给 TextField / TextArea，输入框通过 accessibilityHint 与 aria-invalid 播报错误。
- 错误文字使用 accessibilityRole="alert" 与 accessibilityLiveRegion="polite"。

## 验证状态

令牌、API、无障碍属性、触控目标与状态切换由单元测试和 apps/native-smoke 画廊覆盖。iOS 真机（iPhone 12，iOS 27.2.1）渲染、组件截图、录屏、App Launch 生命周期与 1s CPU/内存采样已采集于 apps/native-smoke/evidence 与 docs/internal/research/charts-perf/device-ios.md；Android 真机渲染、VoiceOver/TalkBack 读屏交互、原生逐帧性能剖析与读屏录屏仍标注为未验证。

## 移动端（React Native）

表单字段外壳：渲染标签、控件、说明或错误，并把状态传给嵌套的 TextField / TextArea。

Preview · React Native 范围：14 个组件 + 主题，不与 Web 对齐；Android 真机与读屏验证待补。

PLATE 05FieldREACT NATIVE · PREVIEW

Field 复合结构：标签、必填输入与辅助说明。#field

## 用法

**EmailField.tsx**

```
import { Field } from "@visible-ui/native/field";
import { TextField } from "@visible-ui/native/text-field";

<Field label="邮箱" description="工作邮箱" error={error} required>
  <TextField value={email} onChangeText={setEmail} keyboardType="email-address" />
</Field>
```

## Props

| Prop | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| label | ReactNode | — | 可见标签，同时作为嵌套控件的可访问名称。 |
| description | ReactNode | — | 没有错误时显示的辅助说明。 |
| error / invalid | ReactNode / boolean | — | 错误会替换说明、标记控件无效，并以 role="alert" 渲染。 |
| required / disabled | boolean | false | 显示必填星号，并让嵌套控件变暗、禁用。 |

## 触控与无障碍

- FieldContext 会把标签、提示、禁用与无效状态传给 TextField / TextArea，输入框通过 accessibilityHint 与 aria-invalid 播报错误。
- 错误文字使用 accessibilityRole="alert" 与 accessibilityLiveRegion="polite"。

## 验证状态

令牌、API、无障碍属性、触控目标与状态切换由单元测试和 apps/native-smoke 画廊覆盖。iOS 真机（iPhone 12，iOS 27.2.1）渲染、组件截图、录屏、App Launch 生命周期与 1s CPU/内存采样已采集于 apps/native-smoke/evidence 与 docs/internal/research/charts-perf/device-ios.md；Android 真机渲染、VoiceOver/TalkBack 读屏交互、原生逐帧性能剖析与读屏录屏仍标注为未验证。
---

[返回文档索引](/zh/llms.txt)
