# TextField

单行输入框：令牌边框、聚焦色、标签 / 说明 / 错误外壳与可选前后缀；可独立使用或放进 Field。

Preview · React Native 范围：14 个组件 + 主题，不与 Web 对齐；Android 真机与读屏验证待补。

PLATE 12TextFieldREACT NATIVE · PREVIEW

带标签、输入值与辅助文本的单行输入框。#text-field

## 用法

**Workspace.tsx**

```
import { TextField } from "@visible-ui/native/text-field";

<TextField
  label="工作区"
  description="仅限小写字母"
  value={name}
  onChangeText={setName}
  required
  autoCapitalize="none"
/>;
```

## Props

| Prop | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| label / description / error | ReactNode | — | 外壳文案；嵌套在 Field 中时改用 Field 的值。 |
| size | "sm" \| "md" | "md" | sm 为平台触控目标，md 再加 4；字号来自令牌。 |
| leading / trailing | ReactNode | — | 输入框内部装饰性前后缀，读屏忽略。 |
| disabled | boolean | false | 设置 editable=false 与 accessibilityState.disabled，并淡化外壳。 |
| onChangeText / value / placeholder | TextInputProps | — | 其余原生 TextInput 属性原样透传（keyboardType、autoCapitalize、onSubmitEditing 等）。 |

## 触控与无障碍

- 可访问名称取自 label；错误或说明作为 accessibilityHint；无效状态设置 aria-invalid。
- 聚焦时发丝边框切换为 accent.default；错误使用 status.dangerFg。
- 高度基于平台触控目标，字号来自令牌排印体系。

## 验证状态

令牌、API、无障碍属性、触控目标与状态切换由单元测试和 apps/native-smoke 画廊覆盖。iOS 真机（iPhone 12，iOS 27.2.1）渲染、组件截图、录屏、App Launch 生命周期与 1s CPU/内存采样已采集于 apps/native-smoke/evidence 与 docs/internal/research/charts-perf/device-ios.md；Android 真机渲染、VoiceOver/TalkBack 读屏交互、原生逐帧性能剖析与读屏录屏仍标注为未验证。

## 移动端（React Native）

单行输入框：令牌边框、聚焦色、标签 / 说明 / 错误外壳与可选前后缀；可独立使用或放进 Field。

Preview · React Native 范围：14 个组件 + 主题，不与 Web 对齐；Android 真机与读屏验证待补。

PLATE 12TextFieldREACT NATIVE · PREVIEW

带标签、输入值与辅助文本的单行输入框。#text-field

## 用法

**Workspace.tsx**

```
import { TextField } from "@visible-ui/native/text-field";

<TextField
  label="工作区"
  description="仅限小写字母"
  value={name}
  onChangeText={setName}
  required
  autoCapitalize="none"
/>;
```

## Props

| Prop | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| label / description / error | ReactNode | — | 外壳文案；嵌套在 Field 中时改用 Field 的值。 |
| size | "sm" \| "md" | "md" | sm 为平台触控目标，md 再加 4；字号来自令牌。 |
| leading / trailing | ReactNode | — | 输入框内部装饰性前后缀，读屏忽略。 |
| disabled | boolean | false | 设置 editable=false 与 accessibilityState.disabled，并淡化外壳。 |
| onChangeText / value / placeholder | TextInputProps | — | 其余原生 TextInput 属性原样透传（keyboardType、autoCapitalize、onSubmitEditing 等）。 |

## 触控与无障碍

- 可访问名称取自 label；错误或说明作为 accessibilityHint；无效状态设置 aria-invalid。
- 聚焦时发丝边框切换为 accent.default；错误使用 status.dangerFg。
- 高度基于平台触控目标，字号来自令牌排印体系。

## 验证状态

令牌、API、无障碍属性、触控目标与状态切换由单元测试和 apps/native-smoke 画廊覆盖。iOS 真机（iPhone 12，iOS 27.2.1）渲染、组件截图、录屏、App Launch 生命周期与 1s CPU/内存采样已采集于 apps/native-smoke/evidence 与 docs/internal/research/charts-perf/device-ios.md；Android 真机渲染、VoiceOver/TalkBack 读屏交互、原生逐帧性能剖析与读屏录屏仍标注为未验证。
---

[返回文档索引](/zh/llms.txt)
