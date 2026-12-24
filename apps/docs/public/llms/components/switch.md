# Switch

即时生效的二元设置开关：36×20 的直角轨道配 14×14 方片滑块，选中时整块转为灰紫强调色。角色为 switch，带 aria-checked；点击标签同样切换。

## 实时示例

三行设置项由 Switch 驱动，轨道随状态切换为强调色，滑块位移 150ms。

```
<Switch
  label="自动保存"
  description="编辑令牌后立即写入本地草稿。"
  checked={autoSave}
  onCheckedChange={setAutoSave}
/>
```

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

---

[返回文档索引](/llms.txt)
