# Checkbox

方形复选框，支持未选、选中与不确定态；整行都是可点击区域。

Preview · React Native 范围：14 个组件 + 主题，不与 Web 对齐；Android 真机与读屏验证待补。

PLATE 03CheckboxREACT NATIVE · PREVIEW

选中、不确定与禁用复选框，均带标签。#checkbox

## 用法

**Digest.tsx**

```
import { Checkbox } from "@visible-ui/native/checkbox";

<Checkbox
  label="邮件摘要"
  description="每周一发送"
  defaultChecked
  onCheckedChange={setDigest}
/>;
```

## Props

| Prop | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| checked / defaultChecked / onCheckedChange | boolean / boolean / (checked: boolean) => void | — | 受控或非受控状态。 |
| indeterminate | boolean | false | 显示横杠并设置 accessibilityState.checked="mixed"；点击后选中。 |
| label / description | ReactNode | — | 文本行；label 作为可访问名称。 |
| disabled | boolean | false | 禁止切换并播报禁用状态。 |

## 触控与无障碍

- Pressable 角色为 checkbox，aria-checked 为 true / false / mixed，禁用时带 aria-disabled。
- 整行最小 44pt（iOS）/ 48dp（Android）；20px 方框仅作视觉，读屏忽略。

## 验证状态

令牌、API、无障碍属性、触控目标与状态切换由单元测试和 apps/native-smoke 画廊覆盖。iOS 真机（iPhone 12，iOS 27.2.1）渲染、组件截图、录屏、App Launch 生命周期与 1s CPU/内存采样已采集于 apps/native-smoke/evidence 与 docs/internal/research/charts-perf/device-ios.md；Android 真机渲染、VoiceOver/TalkBack 读屏交互、原生逐帧性能剖析与读屏录屏仍标注为未验证。

## 移动端（React Native）

方形复选框，支持未选、选中与不确定态；整行都是可点击区域。

Preview · React Native 范围：14 个组件 + 主题，不与 Web 对齐；Android 真机与读屏验证待补。

PLATE 03CheckboxREACT NATIVE · PREVIEW

选中、不确定与禁用复选框，均带标签。#checkbox

## 用法

**Digest.tsx**

```
import { Checkbox } from "@visible-ui/native/checkbox";

<Checkbox
  label="邮件摘要"
  description="每周一发送"
  defaultChecked
  onCheckedChange={setDigest}
/>;
```

## Props

| Prop | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| checked / defaultChecked / onCheckedChange | boolean / boolean / (checked: boolean) => void | — | 受控或非受控状态。 |
| indeterminate | boolean | false | 显示横杠并设置 accessibilityState.checked="mixed"；点击后选中。 |
| label / description | ReactNode | — | 文本行；label 作为可访问名称。 |
| disabled | boolean | false | 禁止切换并播报禁用状态。 |

## 触控与无障碍

- Pressable 角色为 checkbox，aria-checked 为 true / false / mixed，禁用时带 aria-disabled。
- 整行最小 44pt（iOS）/ 48dp（Android）；20px 方框仅作视觉，读屏忽略。

## 验证状态

令牌、API、无障碍属性、触控目标与状态切换由单元测试和 apps/native-smoke 画廊覆盖。iOS 真机（iPhone 12，iOS 27.2.1）渲染、组件截图、录屏、App Launch 生命周期与 1s CPU/内存采样已采集于 apps/native-smoke/evidence 与 docs/internal/research/charts-perf/device-ios.md；Android 真机渲染、VoiceOver/TalkBack 读屏交互、原生逐帧性能剖析与读屏录屏仍标注为未验证。
---

[返回文档索引](/zh/llms.txt)
