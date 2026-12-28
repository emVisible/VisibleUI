# 图标

Visible Icons 是一套完全自有的线性图标：72 个图标画在 24 网格上，使用 1.5px 描边、方端帽与 0 圆角，另有 VisibleMark 品牌标记。

## 几何规范

全部图标共用 24×24 画布与 20×20 live area（2px 安全边距）；横竖线外边缘落在 24px 的整数像素上，圆与斜线做 0.25–0.5px 光学补偿。

网格24 × 2420 × 20 live area · 2px 安全边距

描边1.5 px居中 · butt 端帽 · miter 连接

圆角0直角 · 45° 斜线优先

图标库72 + 1线性图标 + VisibleMark · MIT

## 用法

从 @visible-ui/icons 按名导入。图标继承 currentColor，默认 24px；通过 size 使用 16、20、24 或 32。装饰性图标保持 aria-hidden，传入 aria-label 或 aria-labelledby 时自动暴露为 role="img"。

**Actions.tsx**

```
import { Search, CircleCheck, Trash } from "@visible-ui/icons";

export function Actions() {
  return (
    <>
      <Search size={20} />
      <CircleCheck size={20} aria-label="已保存" />
      <Trash size={16} />
    </>
  );
}
```

### 无障碍

- 图标默认是装饰性的（aria-hidden）。当图标是唯一标签时传入 aria-label 或 aria-labelledby，它会渲染为 role="img"。
- 纯图标按钮使用 IconButton 或其它带可访问名称的控件，点击目标不小于 40px。
- 图标继承 currentColor；有意义的图标保持正文或更强对比度（建议 4.5:1；WCAG 1.4.11 下限为 3:1）。
- RTL：元数据把方向性图标（箭头、chevron、侧栏、撤销）标为 mirror；运行时镜像尚未启用。

## 图标浏览器

按名称、标签或用途搜索，按分类筛选，切换预览尺寸；点击图标查看说明、元数据，并复制 React 或 SVG 片段。

## 原始 SVG 与 manifest

每个图标同时提供原始 SVG 文件与 manifest.json 元数据，供非 React 消费者、工具与搜索使用。aliases 只用于改名兼容（Trash2 → Trash、MousePointer2 → MousePointer）。

**icons.ts**

```
import searchSvg from "@visible-ui/icons/svg/search.svg?raw";
import manifest from "@visible-ui/icons/manifest.json";

console.log(manifest.icons.length); // 72
console.log(manifest.icons[0].title["zh-CN"]);
```

## 使用规则

### 推荐

- 界面操作、状态与导航使用 Visible Icons；尺寸保持在 16 / 20 / 24 / 32。
- 纯图标按钮必须提供可访问名称，点击目标不小于 40px。
- 危险或含义不明的操作，图标要与文字标签搭配。

### 避免

- 不要在同一界面混用其他图标库；1.5px 的方形几何就是系统语言。
- 不要用低对比装饰色给图标上色，也不要加填充、阴影或改描边。
- 不要把品牌 logo 放进 24px 图标网格里拉伸或旋转。

---

[返回文档索引](/zh/llms.txt)
