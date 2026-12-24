# Card

内容容器，把标题、说明、正文与操作区组合成一张可扫读的卡片。bg.surface 平面、1px border.subtle、0 圆角；标题默认衬线 500，头部与页脚以发丝线分隔。

## 实时示例

切换内边距档位；卡片标题为衬线 17px，操作区右对齐。

```
<Card>
  <CardHeader>
    <CardTitle as="h2">令牌管线</CardTitle>
    <CardDescription>一份 JSON，四种产物。</CardDescription>
  </CardHeader>
  <CardContent>
    修改 visible.tokens.json 后运行 pnpm build:tokens。
  </CardContent>
  <CardFooter>
    <Button variant="ghost">查看差异</Button>
    <Button variant="secondary" iconEnd={<ArrowRight size={14} />}>
      打开文档
    </Button>
  </CardFooter>
</Card>
```

## 状态与规格

- **md · 默认内边距**
- **sm · 紧凑**
- **仅内容**
- **内嵌字段与操作**

## Props

| Prop | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| Card · padding | "none" \| "sm" \| "md" \| "lg" | "md" | 内边距：0 / 12 / 20 / 32px。 |
| CardTitle · as | "h2" \| "h3" \| "h4" \| "div" | "h3" | 标题元素或组件，按页面大纲选择合适层级。 |
| CardHeader / CardContent / CardFooter | HTMLAttributes<HTMLDivElement> | — | 结构与间距容器；Header 纵向排列标题与说明，Footer 右对齐操作区。 |
| CardDescription | HTMLAttributes<HTMLParagraphElement> | — | 标题下的说明文字，使用 fg.secondary。 |
| …rest | HTMLAttributes<HTMLDivElement> | — | Card 根 div 的其余属性透传。 |

## 无障碍

### 无障碍

- 标题通过 CardTitle 的 as 属性输出真实标题元素，默认 h3；文档页应选择与大纲匹配的层级。
- 卡片本身不是可点击区域，不设置 tabIndex 与 role；交互只放在内部按钮或链接上，避免嵌套交互。
- 标题使用衬线栈 + 500 字重与收紧字距，与正文形成明确层级，同时保持文本对比度 ≥ 4.5:1。
- 边框 border.subtle 与表面 bg.surface 在画布上形成低噪音但可辨的边界。
- 卡片内代码使用等宽字体与 bg.subtle 底色，不依赖颜色传达信息。

## Do / Don't

### 推荐

- 用 CardTitle 概括卡片主题，说明文字回答「这是什么 / 为什么重要」。
- 操作区最多放两个动作，次要动作在左、主要动作在右。
- 同一页面里的卡片保持一致的 padding 档位。

### 避免

- 不要把整张卡片做成可点击区域并在里面再放按钮——会造成嵌套交互与焦点混乱。
- 不要在卡片里嵌套过深的卡片层级；需要分组时优先用分隔线或间距。
- 不要用卡片承载整页内容；页面结构用布局与 Section 表达。

---

[返回文档索引](/llms.txt)
