# Slider

基于 Base UI Slider 的单值/范围滑块：方向键步进、拖动、可选数值读数与 Field 描述/错误。

PLATE 09SliderWEB · REACT 19

单值透明度滑块与双滑块预算范围，均显示当前读数。#slider

## 实时示例

拖动滑块，或聚焦后用方向键调整；Home/End 跳到最小/最大值。

## 状态

- **单值**
- **范围**
- **禁用**
- **错误**

## Props

| Prop | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| value / defaultValue | number \| readonly number[] | — | 单值或 [起始, 结束] 范围。 |
| min / max / step | number | 0 / 100 / 1 | 范围与键盘步长。 |
| range | boolean | false | 在尚无范围值时也渲染两个滑块。 |
| showValue | boolean | false | 在标签旁显示格式化后的当前值。 |
| label / description / error | ReactNode | — | Field 外壳文案与无障碍名称。 |
| orientation / disabled | "horizontal" \| "vertical" / boolean | — | 方向与禁用态。 |

## 无障碍与键盘

### 无障碍

- 每个滑块是 role=slider，带 aria-valuemin/max/now，名称取自标签。
- 方向键按 `step` 步进；PageUp/PageDown 大步跳转；Home/End 到最小/最大值。
- 双滑块范围会同时播报起始与结束值，并限制两者不交叉。
- 错误文案通过 aria-describedby 关联，字段带 data-invalid。

## Do / Don't

### 推荐

- 用于有界数值调节，位置本身就能表达大致大小。
- 需要精确读数时开启当前值显示。
- 需要精确键入时搭配 NumberField。

### 避免

- 选项标签较长时不要用它——改用 RadioGroup 或 Select。
- 精度敏感的数值不要隐藏当前读数。
- 紧凑横向工具栏中不要使用竖向滑块。

---

[返回文档索引](/zh/llms.txt)
