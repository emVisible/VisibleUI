# Link

行内文本链接。始终保留下划线（1px + 3px 偏移，悬停加深），不靠颜色单独区分；外链可自动附带图标、target/rel 与读屏提示。

## 实时示例

切换色调与外链模式，观察下划线、图标与可访问名称的变化。

```
<Link href="#/components/button">Button 组件文档</Link>

<Link
  href="https://github.com/emVisible/VisibleUI"
  external
  externalHint="（在新标签页打开）"
>
  GitHub 仓库
</Link>
```

## 状态

- **default**
- **subtle**
- **external**
- **正文内嵌**
- **较长文案换行**
- **微弱提示（subtle + 正文）**

## Props

| Prop | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| external | boolean | false | 附加外链图标、默认 target="_blank" / rel="noopener noreferrer" 与读屏提示。 |
| externalHint | string | "(opens in a new tab)" | 外链的读屏提示；纯文本子节点时会并入 aria-label。 |
| tone | "default" \| "subtle" | "default" | default 使用 accent.fg；subtle 使用 fg.secondary，适合次要内嵌链接。 |
| href | string | — | 原生锚点目标地址。 |
| target / rel | string | — | 非外链时原样透传；external 时提供安全默认值。 |
| aria-label | string | — | 覆盖可访问名称；不传时由文案与外链提示合成。 |
| …rest | AnchorHTMLAttributes<HTMLAnchorElement> | — | 其余原生 a 属性透传。 |

## 无障碍与键盘

### 无障碍

- 渲染原生 <a>；只用于导航，打开弹窗、提交或删除等动作应使用 Button。
- 下划线始终存在（1px 线条、3px 偏移）并随悬停加深，不依赖颜色单独传达链接语义。
- external 时附加装饰图标（aria-hidden）与读屏提示；纯文本子节点会自动生成「文案 (opens in a new tab)」的 aria-label。
- 可访问名称与可见文案一致（WCAG 2.5.3）；使用自定义 externalHint 时保持同样含义。
- 焦点环 2px + 2px 偏移；accent.fg 在画布、表面与浮起层上对比度 ≥ 4.5:1（已纳入对比度门禁）。

### 键盘

- **`Tab`**: 聚焦链接
- **`Enter`**: 打开链接

## Do / Don't

### 推荐

- 链接文案写清目的地，例如「查看令牌参考」或「GitHub 仓库」。
- 外链使用 external，自动获得新标签页行为、图标与读屏提示。
- 正文内链接保持默认下划线与周围文本形成清晰区分。

### 避免

- 不要用 Link 触发动作（打开对话框、提交表单）——使用 Button。
- 不要移除下划线、只靠灰紫颜色区分链接。
- 不要写「点击这里」「了解更多」这类脱离上下文的文案。

---

[返回文档索引](/llms.txt)
