# Switch

即时生效的二元开关，点击标签同样切换。

PLATE 10SwitchWEB · REACT 19

开启、关闭与禁用的二元设置开关。#switch

## 实时示例

三行设置项由 Switch 驱动，轨道随状态切换为强调色，滑块位移 150ms。

## 状态

- **关闭**
- **开启**
- **带说明**
- **禁用 · 关**
- **禁用 · 开**

## Props

| Prop | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| label | ReactNode | — | 可见标签，同时通过 aria-labelledby 提供可访问名称。 |
| description | ReactNode | — | 辅助说明，通过 aria-describedby 关联。 |
| checked / defaultChecked | boolean | — | 受控或非受控的开启状态。 |
| onCheckedChange | (checked: boolean, details) => void | — | 状态变化时回调（Base UI 签名）。 |
| disabled | boolean | false | 禁用交互，设置 aria-disabled。 |
| readOnly / required | boolean | false | 只读或必填状态（表单语义）。 |
| name / value | string | — | 表单提交字段名与值。 |
| id / className | string | — | id 传给根元素；className 作用于最外层包装。 |

## 无障碍与键盘

### 无障碍

- 渲染 role="switch" 与 aria-checked，名称由 aria-labelledby 指向可见标签。
- 点击标签文字与点击轨道都会切换状态；description 经 aria-describedby 关联。
- 轨道边框使用 border.control（未选）与 accent.default（选中），对画布与浮起层均满足 ≥ 3:1。
- 滑块在选中态使用 accent.on，未选态使用 fg.secondary，两种模式下与轨道的对比度均 ≥ 5.5:1。
- 禁用态设置 aria-disabled="true"，标签变灰且不再切换。

### 键盘

- **`Tab`**: 移动到下一个控件
- **`Space`**: 切换开启 / 关闭

## Do / Don't

### 推荐

- 用于立即生效的设置项，并在标签里写清开启后的状态。
- 按设置分组纵向排列，每项保留一句 description 解释影响。
- 默认值选择对大多数用户更安全或更常用的一侧。

### 避免

- 不要在表单里用 Switch 代替 Checkbox 收集多项选择。
- 不要用 Switch 触发不可撤销的危险动作（如删除数据）。
- 不要在没有即时反馈的情况下声称已保存；切换后应立刻生效或显示加载反馈。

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
