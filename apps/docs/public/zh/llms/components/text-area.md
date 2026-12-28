# TextArea

多行输入，沿用 TextField 的标签 / 说明 / 错误外壳与校验语义。

Preview · React Native 范围：14 个组件 + 主题，不与 Web 对齐；Android 真机与读屏验证待补。

PLATE 11TextAreaREACT NATIVE · PREVIEW

带标签、描述与预填文本的多行输入框。#text-area

## 用法

**Notes.tsx**

```
import { TextArea } from "@visible-ui/native/text-area";

<TextArea
  label="备注"
  description="团队成员可见"
  value={notes}
  onChangeText={setNotes}
  numberOfLines={5}
/>;
```

## Props

| Prop | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| label / description / error | ReactNode | — | 独立使用时渲染外壳；位于 Field 中时继承 Field 的配置。 |
| numberOfLines | number | 4 | 初始可见行数；控件有基于令牌的 96px 最小高度。 |
| disabled | boolean | false | 禁用编辑并播报禁用状态。 |
| multiline props | TextInputProps | — | 其余多行 TextInput 属性透传。 |

## 触控与无障碍

- textAlignVertical="top" 让 Android 文本顶对齐；label / hint / invalid 接线与 TextField 一致。
- 错误以 role="alert" 渲染并礼貌播报。

## 验证状态

令牌、API、无障碍属性、触控目标与状态切换由单元测试和 apps/native-smoke 画廊覆盖。iOS 真机（iPhone 12，iOS 27.2.1）渲染、组件截图、录屏、App Launch 生命周期与 1s CPU/内存采样已采集于 apps/native-smoke/evidence 与 docs/internal/research/charts-perf/device-ios.md；Android 真机渲染、VoiceOver/TalkBack 读屏交互、原生逐帧性能剖析与读屏录屏仍标注为未验证。

## 移动端（React Native）

多行输入，沿用 TextField 的标签 / 说明 / 错误外壳与校验语义。

Preview · React Native 范围：14 个组件 + 主题，不与 Web 对齐；Android 真机与读屏验证待补。

PLATE 11TextAreaREACT NATIVE · PREVIEW

带标签、描述与预填文本的多行输入框。#text-area

## 用法

**Notes.tsx**

```
import { TextArea } from "@visible-ui/native/text-area";

<TextArea
  label="备注"
  description="团队成员可见"
  value={notes}
  onChangeText={setNotes}
  numberOfLines={5}
/>;
```

## Props

| Prop | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| label / description / error | ReactNode | — | 独立使用时渲染外壳；位于 Field 中时继承 Field 的配置。 |
| numberOfLines | number | 4 | 初始可见行数；控件有基于令牌的 96px 最小高度。 |
| disabled | boolean | false | 禁用编辑并播报禁用状态。 |
| multiline props | TextInputProps | — | 其余多行 TextInput 属性透传。 |

## 触控与无障碍

- textAlignVertical="top" 让 Android 文本顶对齐；label / hint / invalid 接线与 TextField 一致。
- 错误以 role="alert" 渲染并礼貌播报。

## 验证状态

令牌、API、无障碍属性、触控目标与状态切换由单元测试和 apps/native-smoke 画廊覆盖。iOS 真机（iPhone 12，iOS 27.2.1）渲染、组件截图、录屏、App Launch 生命周期与 1s CPU/内存采样已采集于 apps/native-smoke/evidence 与 docs/internal/research/charts-perf/device-ios.md；Android 真机渲染、VoiceOver/TalkBack 读屏交互、原生逐帧性能剖析与读屏录屏仍标注为未验证。
---

[返回文档索引](/zh/llms.txt)
