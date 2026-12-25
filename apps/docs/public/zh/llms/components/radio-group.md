# RadioGroup

基于 Base UI RadioGroup 的互斥选项组，接入 Field 标签/描述/错误，并提供可选的 RadioCard 卡片形态。

PLATE 07RadioGroupWEB · REACT 19

同一画板展示横向选项与 RadioCard 计费方式。#radio-group

## 实时示例

选择方案；方向键在选项间移动，点击标签也可切换。

## 状态

- **默认**
- **RadioCard**
- **禁用**
- **错误**

## Props

| Prop | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| label / description / error | ReactNode | — | Field 外壳文案；error 会替换 description 并设置 aria-invalid。 |
| orientation | "vertical" \| "horizontal" | "vertical" | 组的排列方向。 |
| value / defaultValue / onValueChange | string / string / function | — | 受控或非受控选择值。 |
| disabled / required | boolean | false | 禁用全部选项或标记必填。 |
| RadioGroupItem · label / description | ReactNode | — | 可见标签与说明；标签即无障碍名称。 |
| RadioCard · label / description / children | ReactNode | — | 卡片形态，复用同一 Radio 原语与选中态样式。 |

## 无障碍与键盘

### 无障碍

- role=radiogroup，标签与可选描述/错误通过 aria-labelledby / aria-describedby 关联。
- 方向键移动并选中相邻选项，行为与原生单选组一致。
- 点击可见标签可切换选择；禁用选项不进入 Tab 顺序。
- 选中状态由实心方块与内部标记表达，不只依赖颜色。

## Do / Don't

### 推荐

- 两到五个互斥选择时使用 RadioGroup。
- 标签保持简短，解释放到 description。
- 每个选项需要一句收益说明时使用 RadioCard。

### 避免

- 开/关型设置不要用它——改用 Switch。
- 相互独立的多选不要用它——改用 Checkbox。
- 不要省掉可见标签只留占位文案。

---

[返回文档索引](/zh/llms.txt)
