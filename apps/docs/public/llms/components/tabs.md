# Tabs

在同一区域切换同级内容。视觉是一条发丝下划线配 2px 强调色激活线，不用胶囊背景；行为基于 Base UI Tabs：方向键移动焦点并自动激活（activateOnFocus 默认开启），Home / End 跳转首尾。

## 实时示例

点击标签，或聚焦标签后用 ← → 切换。激活态是 2px 灰紫下划线；试试第四个被禁用的标签。

```
<Tabs defaultValue="overview">
  <TabsList aria-label="令牌范围">
    <TabsTrigger value="overview">概览</TabsTrigger>
    <TabsTrigger value="tokens">令牌</TabsTrigger>
    <TabsTrigger value="a11y">无障碍</TabsTrigger>
  </TabsList>
  <TabsContent value="overview">…</TabsContent>
  <TabsContent value="tokens">…</TabsContent>
  <TabsContent value="a11y">…</TabsContent>
</Tabs>
```

## 状态

- **默认 · 激活 / 未激活 / 禁用**
- **自定义激活（activateOnFocus=false）**

## Props

| Prop | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| Tabs · defaultValue / value | string \| number \| null | — | 默认或受控的激活标签值。 |
| Tabs · onValueChange | (value, details) => void | — | 激活标签变化时回调（Base UI 签名）。 |
| Tabs · orientation | "horizontal" \| "vertical" | "horizontal" | 方向；影响方向键与 aria-orientation。 |
| TabsList · activateOnFocus | boolean | true | 方向键移动焦点时是否立即激活标签（本库默认开启）。 |
| TabsList · loopFocus | boolean | true | 到达首尾时是否循环。 |
| TabsTrigger · value | string \| number | — | 必填。标签对应的值，与面板 value 匹配。 |
| TabsTrigger · disabled | boolean | false | 禁用标签：aria-disabled，可获得焦点但不激活。 |
| TabsContent · value | string \| number | — | 必填。与标签值匹配的面板。 |
| TabsContent · keepMounted | boolean | false | 非激活时是否保留面板 DOM（用于保留内部状态）。 |

## 无障碍与键盘

### 无障碍

- 根元素为 role="tablist" 的标签列表与 role="tabpanel" 的面板，均带 aria-orientation。
- 标签使用 aria-selected、aria-controls；面板使用 aria-labelledby、tabIndex=0 便于 Tab 进入内容。
- roving tabindex：只有当前标签 tabIndex=0，其余为 -1。
- 方向键在标签间移动焦点并自动激活；Home / End 跳到首尾；loopFocus 默认循环。
- 禁用标签保留在 DOM 中可被发现，但不能被选中；非激活面板卸载或 hidden 并从可访问树隐藏。

### 键盘

- **`←` + `→`**: 切换到相邻标签（自动激活）
- **`Home` + `End`**: 跳到第一个 / 最后一个标签
- **`Tab`**: 从标签列表进入当前面板内容
- **`Enter` + `Space`**: 在 activateOnFocus=false 时激活聚焦的标签

## Do / Don't

### 推荐

- 用于同级、互斥内容的切换：概览 / 令牌 / 无障碍。
- 标签名称保持 2–6 个字的短词，按内容分组顺序排列。
- 面板内容较多时，确保面板内首个可聚焦元素紧跟在标签之后。

### 避免

- 不要把 Tabs 当作页面级导航使用——导航用链接（hash 路由或路由库）。
- 不要同时放超过 7 个标签；更多分组请拆成侧栏或 Select。
- 不要隐藏当前激活状态；背景与文字的对比变化必须清晰可见。

---

[返回文档索引](/llms.txt)
