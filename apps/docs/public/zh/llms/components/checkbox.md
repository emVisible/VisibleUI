# Checkbox

复选与不确定态控件，点击标签即可切换。

PLATE 03CheckboxWEB · REACT 19

选中、不确定与禁用复选框，均带标签。#checkbox

## 实时示例

父级「全部通知」演示不确定态（indeterminate）：部分选中时 aria-checked="mixed"，点击后全选或清空。

## 状态

- **未选中**
- **已选中**
- **不确定**
- **带说明**
- **禁用 · 未选**
- **禁用 · 已选**

## Props

| Prop | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| label | ReactNode | — | 可见标签，同时作为 aria-labelledby 的可访问名称。 |
| description | ReactNode | — | 辅助说明，通过 aria-describedby 关联。 |
| checked / defaultChecked | boolean | — | 受控或非受控的选中状态。 |
| onCheckedChange | (checked: boolean, details) => void | — | 选中状态变化时回调（Base UI 签名）。 |
| indeterminate | boolean | false | 不确定态：aria-checked="mixed"，显示短横线图标。 |
| disabled | boolean | false | 禁用交互与切换，设置 aria-disabled。 |
| readOnly / required | boolean | false | 只读或必填状态（表单语义）。 |
| name / value | string | — | 表单提交字段名与值（Base UI 渲染隐藏 input）。 |
| id / className | string | — | id 传给根元素；className 作用于最外层包装。 |

## 无障碍与键盘

### 无障碍

- 渲染 role="checkbox" 的元素与隐藏 input，aria-checked 取 true / false / mixed。
- label 文本通过 aria-labelledby 关联；点击标签文字会切换选中状态。
- description 通过 aria-describedby 关联，读屏会跟随状态一起朗读。
- indeterminate 为 true 时 aria-checked="mixed"，与视觉短横线一致。
- 禁用态设置 aria-disabled="true"，点击根元素或标签都不会切换。

### 键盘

- **`Tab`**: 移动到下一个控件
- **`Space`**: 切换选中 / 未选中

## Do / Don't

### 推荐

- 用一句话写清选中后会发生什么，例如「每周发送摘要」。
- 多个选项属于同一组时，可加一个「全选」父级并正确使用 indeterminate。
- 默认值应符合多数用户的预期，减少不必要的操作。

### 避免

- 不要把需要即时生效的设置做成 Checkbox——用 Switch 并配合保存或即时反馈。
- 不要用 indeterminate 表示「禁用」或「加载中」。
- 不要让标签依赖描述文字才能理解；label 本身必须能独立表意。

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
