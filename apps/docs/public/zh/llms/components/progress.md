# Progress

用于确定进度（0–max）或不确定忙碌态的进度条，可选标签、数值读数与语义色调。

PLATE 22ProgressWEB · REACT 19

确定态强调色、完成的成功色与不确定态进度条。#progress

## 实时示例

推进任务，观察进度条、百分比与完成色调的变化。

## 状态

- **进行中**
- **完成**
- **不确定**
- **警告**

## Props

| Prop | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| value | number \| null | — | 当前值；null 表示不确定态。 |
| min / max | number | 0 / 100 | 数值范围与 aria 属性。 |
| label | ReactNode | — | 可见标签，同时为进度条命名。 |
| showValue | boolean | true | 确定态是否显示百分比读数。 |
| tone | "accent" \| "success" \| "warning" \| "danger" | "accent" | 语义条形颜色。 |
| getAriaValueText / formatValue | function | — | 读屏用 aria-valuetext / 显示格式。 |
| aria-label | string | — | 无可见标签时的无障碍名称。 |

## 无障碍与键盘

### 无障碍

- role=progressbar，确定态提供 aria-valuemin/max/now，可选 aria-valuetext。
- 不确定态省略 aria-valuenow；减弱动效下显示静态条段而不是动画。
- 可见标签为进度条命名；百分比读数标记 aria-hidden，避免重复朗读。

## Do / Don't

### 推荐

- 用于可度量、需要等待的任务（已知或未知时长）。
- 标签使用动作表述（正在上传、正在导入）。
- 任务完成后使用 success 色调。

### 避免

- 不要把纯装饰性加载动画当作进度条使用。
- 没有错误信息时不要用色调暗示失败。
- 不要省略 label 或 aria-label。

---

[返回文档索引](/zh/llms.txt)
