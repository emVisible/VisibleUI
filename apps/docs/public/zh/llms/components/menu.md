# Menu

键盘优先的动作菜单，支持危险项、禁用项与快捷键提示。

## 实时示例

点击「操作」或用键盘打开菜单；选择一项后读取下方状态。

```
<Menu>
  <MenuTrigger render={<Button variant="secondary" />}>操作</MenuTrigger>
  <MenuContent>
    <MenuItem hint="⌘R" onClick={rename}>重命名</MenuItem>
    <MenuItem hint="⌘C" onClick={copy}>复制链接</MenuItem>
    <MenuSeparator />
    <MenuItem disabled>移动到归档</MenuItem>
    <MenuItem tone="danger" hint="⌘⌫" onClick={remove}>删除</MenuItem>
  </MenuContent>
</Menu>
```

## 状态

- **关闭（默认）**: 仅渲染触发器：aria-haspopup="menu"、aria-expanded="false"。
- **打开**: 列表 role="menu"、项 role="menuitem"；首项高亮，焦点进入菜单。
- **高亮与选择**: 方向键移动高亮（bg.hover），Enter / Space 或点击触发 onClick 并关闭。
- **禁用与危险项**: 禁用项 aria-disabled（非原生 disabled）、不触发并可跳过；危险项砖红文字，高亮转浅底。
- **分隔线与提示**: MenuSeparator 渲染 role="separator"；hint 右对齐等宽小字展示快捷键。
- **Portal 主题**: 列表携带触发器最近祖先的 data-mode，子树主题在菜单中同样生效。

## Props

| Prop | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| MenuContent · portalContainer | PortalContainer | document.body | 可选的 Portal 挂载目标（HTMLElement、ShadowRoot、ref 或 null），默认挂载到 document.body。 |
| Menu · open / defaultOpen / onOpenChange | boolean / (open, details) => void | — | 受控或非受控的打开状态（Base UI Root 原语）。 |
| MenuTrigger · render | ReactElement | — | 把触发行为合并到 Button 等元素上。 |
| MenuContent · side / align | "top" \| "bottom" \| "left" \| "right" / "start" \| "center" \| "end" | "bottom" / "start" | 优先出现方向与对齐方式，空间不足自动翻转。 |
| MenuContent · sideOffset / alignOffset | number | 4 / 0 | 列表与触发器的像素间距。 |
| MenuItem · tone | "default" \| "danger" | "default" | danger 用砖红文字与浅底高亮标示破坏性动作。 |
| MenuItem · hint | ReactNode | — | 右侧等宽提示，展示快捷键（如 ⌘R）。 |
| MenuItem · disabled / onClick / closeOnClick / label | Base UI Item 属性 | — | 禁用、选择回调、选择后是否关闭（默认关闭）与类型查找用的文本。 |
| MenuSeparator | Base UI Separator | — | 1px 分隔线，渲染 role="separator"。 |

## 无障碍与键盘

### 无障碍

- 触发器带 aria-haspopup="menu" 与 aria-expanded；列表 role="menu"，每一项 role="menuitem"。
- 打开后焦点进入菜单并被限制在菜单内；方向键移动高亮，Home / End 跳到首尾，字母键按文本类型查找。
- Enter / Space 或点击选择当前项并关闭；Esc 关闭并把焦点归还触发器。
- 危险项同时有明确文案（如「删除」）与砖红着色，颜色不是唯一信号；禁用项由 Base UI 渲染为 div[role='menuitem'] 并设置 aria-disabled（不是原生 disabled）。
- hint 是可见文本的一部分（会并入可访问名称），读屏可获知快捷键；MenuSeparator 由读屏按分隔符播报。

### 键盘

- **`Enter` + `Space` + `↓`**: 在触发器上打开菜单
- **`↑` + `↓`**: 在菜单项之间移动高亮
- **`Home` + `End`**: 跳到第一项 / 最后一项
- **`a–z`**: 按文本类型查找菜单项
- **`Enter` + `Space`**: 选择高亮项并关闭菜单
- **`Esc`**: 关闭菜单，焦点回到触发器

## Do / Don't

### 推荐

- 用于紧凑的动作集合：重命名、复制、归档、删除。
- 把破坏性动作放在分隔线之后、列表末尾，并使用 tone="danger"。
- 为常用动作提供 hint 快捷键提示，并让文案以动词开头。

### 避免

- 不要用 Menu 做页面导航（用 Link 或侧栏），也不要在菜单里放长表单。
- 不要把唯一入口藏进菜单而不在界面上留下可见入口或替代方式。
- 不要在菜单里放超过约 10 项；更多内容分组或改用其他选择器。

---

[返回文档索引](/zh/llms.txt)
