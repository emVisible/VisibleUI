# Visible Icons 设计提案 v0.1

> 状态：设计草案，待主人拍板（§10）· 日期：2026-12-28
> 前置调研：[`research/icons/REPORT.md`](research/icons/REPORT.md) · 证据账本：[`research/icons/EVIDENCE.md`](research/icons/EVIDENCE.md)
> 基线：`main` `8964cc5`；`@visible-ui/icons@0.7.0-beta.1`（59 个 Lucide 再导出 + `VisibleMark`，npm 首发暂缓）

## 0. 一页结论

**做一套完全自有的「编辑式发丝线」图标集：Visible Icons。**

- **视觉**：单一 24×24 master；1.5px 居中描边；`butt` 端帽 + `miter` 连接；0 圆角；20×20 live area（2px 安全区）；2px 最小净间隙；45° 斜线优先；圆/斜线允许 0.25–0.5px 光学外扩。只做 Line 一种风格。
- **范围**：首批 **72 个网格图标** = 现有 59 个导出名全部原创重画 + 13 个常用业务缺口（Bell、Calendar、Clock、Download、File、Filter、Folder、Lock、Mail、Star、Upload、User、Users）；`VisibleMark` 保留为唯一非网格品牌图形。
- **来源**：仓库 `packages/icons/icons/<name>.svg` + `<name>.json` 为唯一事实源；构建生成 React 组件、原始 SVG 与 `manifest.json`；删除 `lucide-react` 依赖、`lucide` keyword 及一切第三方路径；包许可回到干净的 MIT（VisibleUI）。
- **接口**：全部 59 个既有导出名继续可用（其中 `Trash2 → Trash`、`MousePointer2 → MousePointer` 保留为弃用别名），新增 13 个导出；默认 24px、`currentColor`、装饰性 `aria-hidden`，带 `aria-label`/`aria-labelledby` 时自动 `role="img"`。
- **文档**：新增 `/foundations/icons` 浏览页（搜索、分类、16/20/24/32、Light/Dark、复制 React/SVG），并把图标接进现有 `⌘K` 命令面板。
- **时机**：在 npm 首发暂缓窗口直接替换 `@visible-ui/icons` 旧内容，避免发布后的视觉破坏与额外大版本。
- **成本**：设计 3–4 周（含评审）+ 工程管线/测试/文档 3–5 天 + 收尾 1–2 天；先做 8 个锚点验证 1.5px 方端帽在 16px 下的表现，再铺全量。

**需要主人拍板 5 件事**（详见 §10）：视觉方向、是否只做 Line、首批是否 72 个、是否单一 24 master、是否抓住首发窗口直接替换。

---

## 1. 定位与设计原则

**品牌定位**：VisibleUI 的视觉语言是 0 圆角、发丝线、无阴影、衬线/等宽并置的编辑式系统；`VisibleMark` 是锐利的分层 V。Visible Icons 要把这套语言延伸到 24px 图形，而不是再包一层通用圆角线性图标。

**差异化**：主流开源线性集（Lucide、Tabler、Heroicons、Octicons、Phosphor）都以圆端帽/圆角为默认；Visible Icons 明确反过来做 **方端帽 + miter + 0 圆角 + 1.5px 发丝线**，在 UI 里呈现印刷标尺般的锐利感。

**四条原则**：

1. **几何优先**：用横、竖、45° 斜线、正圆和方框构成；每个图标能用一句话说清画的是什么。
2. **一像素的诚实**：坐标落在 0.25 网格；横竖线外边缘对齐 24px 的整数像素；不靠模糊阴影、渐变、填充补细节。
3. **少而准**：只画高频、语义稳定的概念；不做品牌 logo、不做装饰插画、不做 5,000 个图标的长尾。
4. **单一事实源**：SVG 源 + JSON 元数据同目录；组件、原始 SVG、manifest、文档页、`⌘K` 全部从它生成，不手写第二份清单。

**不做**（首批）：Solid/Filled、Duotone、多字重、16px 独立 master、可变字体/图标字体、动画符号、第三方品牌 logo、Native 渲染器（等真实需求）。

---

## 2. 视觉语法

### 2.1 网格与画布

| 项 | 规范 |
| --- | --- |
| 画布（viewBox） | `0 0 24 24`，所有图标统一 |
| 安全区 | 外边缘距画布四边 ≥ 2px（live area 为 `[2, 22]` 的 20×20 区域） |
| 描边 | 1.5px，居中描边；24px 显示 1.5px |
| 线帽 / 连接 | `stroke-linecap="butt"`、`stroke-linejoin="miter"`、`stroke-miterlimit="4"` |
| 圆角 | 0（`rect` 禁止 `rx`/`ry`） |
| 填充 | 无；仅 `stroke="currentColor"`，根 `fill="none"` |
| 端帽偏好 | 开口线用 `butt`；需要封闭/尖锐转角时用闭合路径 + `miter` |
| 负形间隙 | 两条平行描边的**边缘间距** ≥ 2px；小形状内部留白 ≥ 2px |
| 线条方向 | 优先横、竖、45°；避免 30°/60° 与自由曲线 |
| 光学外扩 | 圆与斜线可相对方形 keyline 外扩 0.25–0.5px（外边缘仍 ≥ 1.75px 距画布边） |

**中心线硬边界**：1.5px 描边的一半是 0.75px，因此 20×20 live area 对应中心线范围 `[2.75, 21.25]`；光学外扩例外放宽到 `[2.5, 21.5]`（外边缘 ≥ 1.75px）。

```
0        2                              22       24
┌────────┬──────────────────────────────┬────────┐
│ 2px    │                              │        │  ← 安全区
│  pad   │       live area 20×20        │  pad   │
│        │  centerline [2.75, 21.25]    │        │
│        │  outer [2, 22]               │        │
└────────┴──────────────────────────────┴────────┘
```

### 2.2 像素与坐标规则

- 所有坐标、半径落在 **0.25 网格**（最多两位小数）。
- 横/竖直线段的**外边缘**落在 24px 的整数像素上：中心线坐标取 `n ± 0.75`（即 `.25` / `.75`），配合 1.5px 描边，外边缘正好在整数像素。
- 在 16/24/32px 显示时描边分别为 1 / 1.5 / 2px（整数或整半像素），20px 为 1.25px；默认与主要验收尺寸为 24px，重点检查 16px。
- 不允许 `transform`、`opacity`、渐变、裁剪、滤镜、`<defs>`、`<use>`、`<text>`、`<image>`；子元素不带 `stroke-*`/`fill` 覆盖。
- 允许的元素：`path`、`circle`、`line`、`polyline`、`polygon`、`rect`（无 `rx`/`ry`）。图标保持平铺子元素，不用 `<g>`。
- 不画 `<title>`/`aria-hidden` 在源 SVG 里；无障碍由 React 包装器或消费者提供。

### 2.3 光学规范

- **方形 keyline**：外边缘 20×20；矩形按 20 宽/高对齐。
- **圆形 keyline**：圆外径允许比方形外轮廓大 0.25–0.5px（视觉上才与方形等重）。
- **尖角**：90° 与 45° miter 保持尖锐；小于 60° 的锐角会产生过长的 miter 尖刺，避免使用（miter limit 4 会把超限部分切平，不平滑）。
- **密度**：单个图标不超过约 6–8 个图元；16px 下仍能辨认主体轮廓。
- **开口方向**：端帽是平切口，开口处视觉略轻，必要时将端点延长 0.25px 或改为闭合形状补偿，不靠加粗。

### 2.4 颜色、尺寸与无障碍

- 只继承 `currentColor`；不内置状态色。
- 尺寸：24 默认；文档与组件演示覆盖 16 / 20 / 24 / 32。图标按钮的点击目标由 `IconButton` 保证（≥ 40/44px），不靠放大图标。
- 对比度：有意义图标随文本色，目标 ≥ 4.5:1（满足 WCAG 1.4.11 的 3:1 下限并留余量）；不用低对比待用色演示。
- 装饰性默认：`aria-hidden="true"`；传 `aria-label` 或 `aria-labelledby` 时渲染 `role="img"` 并去掉 `aria-hidden`。
- 方向：元数据记录 `direction: "neutral" | "mirror"`（箭头、chevron、undo、panel-left、external-link 等标 `mirror`）；运行时 RTL 镜像暂不做。

### 2.5 锚点样图（规范示例，非最终设计）

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24"
     fill="none" stroke="currentColor" stroke-width="1.5"
     stroke-linecap="butt" stroke-linejoin="miter" stroke-miterlimit="4">
  <circle cx="10.75" cy="10.75" r="6.25"/>
  <path d="M15.5 15.5L20.25 20.25"/>
</svg>
```

---

## 3. 命名、分类与元数据

### 3.1 命名规则

- 文件名 = canonical kebab-case（`search`、`arrow-right`、`circle-check`、`panel-left-open`）。
- React 导出 = PascalCase（`Search`、`ArrowRight`、`CircleCheck`、`PanelLeftOpen`）。
- 按「画了什么」命名，不按「用来做什么」命名（`download` 而非 `save-to-disk`）；美式英语；不滥用数字后缀。
- 同组用 `<group>-<variant>`：`chevron-*`、`circle-*`、`panel-left*`、`ellipsis*`。
- 别名仅用于兼容改名：`trash` 的 `aliases: ["Trash2"]`、`mouse-pointer` 的 `aliases: ["MousePointer2"]`。别名导出保留至少一个次版本，之后再评估移除；新代码只用 canonical 名。
- 不允许第三方品牌名/logo 语义（如 GitHub、Google、Slack 等）。

### 3.2 分类（9 类，单一主分类；tags 跨类）

`navigation` · `action` · `status` · `object` · `file` · `people` · `time` · `device` · `appearance`

### 3.3 元数据 JSON（每图标一份，与 SVG 同名）

```json
{
  "name": "search",
  "export": "Search",
  "title": { "en": "Search", "zh-CN": "搜索" },
  "description": {
    "en": "Magnifying glass for finding content.",
    "zh-CN": "用于查找内容的放大镜。"
  },
  "category": "action",
  "tags": ["find", "lookup", "query", "magnifier", "查找", "搜索", "查询"],
  "aliases": [],
  "direction": "neutral",
  "origin": "original",
  "introducedIn": "0.7.0-beta.1",
  "updatedIn": "0.7.0-beta.1",
  "author": "VisibleUI",
  "created": "2026-12-28",
  "updated": "2026-12-28"
}
```

字段约束：

| 字段 | 约束 |
| --- | --- |
| `name` / `export` | 小写 kebab / 与文件名和 PascalCase 一一对应 |
| `title` / `description` | `en` 与 `zh-CN` 必填，非空；英文内容不含 CJK |
| `category` | 上述 9 类枚举之一 |
| `tags` | ≥ 2 个，英/中同义词都可；用于 docs 搜索与 `⌘K` |
| `aliases` | 仅历史导出名（PascalCase），全局唯一；无别名写 `[]` |
| `direction` | `neutral`（默认）或 `mirror`（RTL 需镜像） |
| `origin` | 必须 `"original"`；非原创文件在 lint 阶段直接失败 |
| `introducedIn` / `updatedIn` | 与包版本一致的 semver |
| `author` / `created` / `updated` | 可追溯的原创信息；`YYYY-MM-DD` |

`packages/icons/schema/icon.schema.json` 固化上述约束；构建生成 `dist/manifest.json`（含 `schemaVersion: 1`、包名与版本、几何规范常量、每个图标的元数据 + `viewBox` + `file` + `pathHash`）。manifest 不进仓库提交，作为构建产物随包分发。

### 3.4 首批 72 个图标清单

`*` = 新增（13 个）；`†` = 改名并保留旧导出别名。其余 57 个为既有导出名的原创重画。

| 分类 | 图标（canonical 文件名） |
| --- | --- |
| navigation (10) | `arrow-right`、`chevron-down`、`chevron-left`、`chevron-right`、`chevron-up`、`external-link`、`menu`、`mouse-pointer`†、`panel-left`、`panel-left-open` |
| action (16) | `check`、`copy`、`download`\*、`filter`\*、`lock`\*、`minus`、`pencil`、`plus`、`rotate-ccw`、`search`、`settings`、`sliders-horizontal`、`star`\*、`trash`†、`upload`\*、`x` |
| status (8) | `circle-alert`、`circle-check`、`circle-dot`、`circle-help`、`circle-x`、`info`、`loader-circle`、`triangle-alert` |
| object (22) | `accessibility`、`box`、`braces`、`code`、`command`、`component`、`ellipsis`、`ellipsis-vertical`、`eye`、`eye-off`、`feather`、`focus`、`keyboard`、`layers`、`layout-grid`、`lightbulb`、`palette`、`ruler`、`sparkles`、`square`、`terminal`、`type` |
| file (4) | `book-open`、`file`\*、`file-text`、`folder`\* |
| people (4) | `bell`\*、`mail`\*、`user`\*、`users`\* |
| time (2) | `calendar`\*、`clock`\* |
| device (2) | `monitor`、`smartphone` |
| appearance (4) | `contrast`、`droplet`、`moon`、`sun` |

**导出总数**：72 canonical + 2 弃用别名（`Trash2`、`MousePointer2`）+ `VisibleMark` = **75 个导出**。现有 59 个导出名全部保留，现有引用无需改代码。

**弃用与迁移**：

| 旧导出 | 新 canonical | 处理 |
| --- | --- | --- |
| `Trash2` | `Trash`（文件 `trash`） | 同时导出；`Trash2` 标 `@deprecated`，指向 `Trash` |
| `MousePointer2` | `MousePointer`（文件 `mouse-pointer`） | 同上 |
| 其余 57 个 | 同名（文件名为 kebab-case） | 图形全部重画，导出名不变 |

`VisibleMark` 不在 24 网格体系内（`viewBox="0 0 48 24"`，填充路径），保留现有手写实现与测试，不纳入 `icons/` 源目录；文档中明确它是唯一品牌标记。

---

## 4. 源文件结构与构建管线

### 4.1 目录

```
packages/icons/
  icons/
    <name>.svg            # 唯一图形事实源（24×24，1.5px，butt/miter）
    <name>.json           # 唯一元数据事实源
  schema/
    icon.schema.json      # 元数据 JSON Schema
  scripts/
    lint-icons.mjs        # 规范/几何/元数据/原创性/重复校验
    build-icons.mjs       # 校验 → 生成 .generated/icons.tsx + dist/svg + dist/manifest.json
  src/
    index.ts              # 聚合导出（生成组件 + VisibleMark + 类型）
    visible-mark.tsx      # 手写品牌标记（既有实现迁入）
    generated/            # 构建时生成，gitignore，不手改
  test/
    icons.test.mjs        # 单元/属性/导出测试
  dist/                   # 构建产物：index.js、index.d.ts、svg/*.svg、manifest.json
```

- 仓库内 SVG/JSON 是唯一源；Figma 或其它工具只作评审镜像，不作为构建输入，也不提交导出副本。
- 不新增重量级 SVG 解析依赖：源文件限定在严格子集（§2.2），`build-icons.mjs` 用一个小型校验/提取器读取允许的元素与属性；任何子集外语法直接报错并打印规范提示。

### 4.2 构建流程

1. `lint-icons.mjs` 读取 `icons/*.{svg,json}`，校验几何、SVG 子集、元数据 schema、命名/别名唯一、`origin: "original"`、重复路径哈希（规范化后 SHA-256 相同的几何直接失败）。
2. 校验通过后生成 `.generated/icons.tsx`：每个 canonical 图标一个 `forwardRef` 组件，别名导出复用同一组件引用；**不**生成 `VisibleMark`（手写）。
3. `vite build` 把 `src/index.ts` 编为 `dist/index.js`（ESM，`sideEffects:false`，react 外部化，保持现有 `minify: false` 与 sourcemap 策略）。
4. `tsc --emitDeclarationOnly` 输出 `dist/index.d.ts`。
5. `build-icons.mjs` 同批产出：
   - `dist/svg/<name>.svg`：源 SVG 的字节级副本（可直接给非 React 消费者或 CDN）。
   - `dist/manifest.json`：文档、`⌘K`、外部工具读取的目录。
6. 包脚本：`build = node scripts/build-icons.mjs && vite build && tsc ...`；`lint = node scripts/lint-icons.mjs`；`test = pnpm lint && pnpm build && node --test test/*.test.mjs`。

根 `package.json` 增加 `icons:lint`（并纳入 `pnpm check`）；`test:icons` 自动先 lint。

### 4.3 生成的 React 组件契约

```tsx
// .generated/icons.tsx 的单个组件形态（示意）
export const Search = forwardRef<SVGSVGElement, IconProps>(function Search(
  { size = 24, width, height, ...props },
  ref
) {
  const accessible = Boolean(props["aria-label"] || props["aria-labelledby"]);
  return (
    <svg
      ref={ref}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={width ?? size}
      height={height ?? size}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="butt"
      strokeLinejoin="miter"
      strokeMiterlimit={4}
      role={accessible ? "img" : undefined}
      aria-hidden={accessible ? undefined : true}
      {...props}
    >
      <circle cx="10.75" cy="10.75" r="6.25" />
      <path d="M15.5 15.5L20.25 20.25" />
    </svg>
  );
});
```

`src/index.ts` 导出：

- 全部 canonical 组件（72）、别名（2）、`VisibleMark`；
- `IconProps`（`SVGProps<SVGSVGElement> & { size?: number | string }`）、`IconComponent`；
- `iconNames`（canonical kebab 名只读数组，来自 manifest）与 `type IconName`。

行为细节：

- `size` 设为 `width`/`height` 默认值；显式 `width`/`height` 优先（保留原生 SVG 行为）。
- 允许调用方覆盖 `strokeWidth`、`className`、`style` 等原生属性（属性展开在默认值之后）。
- 带可访问名时设 `role="img"`，去掉 `aria-hidden`；调用方显式传 `role` 可覆盖。
- 不带 `aria-hidden` 包装、不引入运行时依赖、每个组件独立可 tree-shake。
- `VisibleMark` 迁入独立文件，保持既有行为（2:1 宽高、`fill="currentColor"`），顺手补 `role="img"` 语义对齐。

### 4.4 包导出与配置

```json
{
  "exports": {
    ".": { "types": "./dist/index.d.ts", "import": "./dist/index.js" },
    "./svg/*": "./dist/svg/*",
    "./manifest.json": "./dist/manifest.json"
  },
  "files": ["dist"],
  "sideEffects": false,
  "keywords": ["icons", "svg-icons", "react", "design-system"]
}
```

- 删除 `devDependencies.lucide-react`、删除 `lucide` keyword、更新 `pnpm-lock.yaml`。
- `keywords` 不再出现任何第三方库名；README 改为 Visible Icons 说明（几何规范、装饰/语义用法、别名、raw SVG 与 manifest 入口）。
- `LICENSE` 保持 VisibleUI MIT 全文；换成自有图形后不再需要第三方声明。
- **`scripts/check-pack.mjs` 需同步增强**：当前 `collectExportFiles` 会把 `./dist/svg/*` 当普通文件检查存在性；应支持通配导出（确认 `dist/svg/` 有匹配文件、且 `dist/svg/` 目录进 tarball），并保留禁止 `src`/`test`/`tsconfig` 进包的规则；额外断言 `packages/icons` 包配置与 `dist` 中不含 `lucide` 字样、tarball 含 `manifest.json` 与全部 72 个 `svg/*.svg`。

---

## 5. 文档与发现

### 5.1 `/foundations/icons` 页面

新增路由 `foundations/icons`（EN `Icons` / 中文 `图标`），放入 `Foundations` 导航组，排在 Typography 之后、Motion 之前或按现有顺序追加（建议紧跟 `foundations/typography`）。

页面结构（沿用 `PageHeader` + `Section` 与 docs 现有 0 圆角、发丝线样式）：

1. **Header**：eyebrow `FOUNDATIONS · ICONS`；一句定位（72 个自有线性图标 + VisibleMark；24 网格、1.5px 描边、0 圆角、MIT）；三四个事实数字不带装饰。
2. **Usage**：React 导入片段、`size` 与颜色继承、装饰性/语义性无障碍示例、与 `IconButton` 搭配的 44px 触摸目标提示；raw SVG 与 manifest 的消费方式。
3. **规范摘要**：网格/live area/描边/端帽/圆角/间隔/光学补偿，配一张小几何示意（纯 CSS/SVG，不依赖外部图）。
4. **Icon browser**：
   - 搜索框（复用 `searchDocs`，匹配 name/title/tags/aliases）；
   - 9 个分类筛选（All + 各分类）；结果计数；
   - 尺寸切换 16 / 20 / 24 / 32；图标以 0 圆角网格排布，每格显示图标 + 名称；
   - 点击图标打开详情面板（不新开路由）：大图（Light/Dark 随主题）、PascalCase 导出名、canonical 名、分类、中英描述、tags、direction、引入版本；一键复制 React 导入/JSX、SVG 源、`manifest` 片段；
   - 空结果与清空搜索的状态；键盘可达（按钮/链接语义，可见 focus ring）；响应式到 390px。
5. **贡献与规则**：原创要求、命名与元数据、提交前跑 `pnpm icons:lint`；链接到内部规范文档或公开 AGENTS/README 摘要。

**文件落点**：

- `apps/docs/src/pages/IconsPage.tsx`（界面与交互，browser 使用构建期 manifest 静态数据）
- `apps/docs/src/content/foundations/icons.ts`（en / zh-CN 双语文案 + metaTitle/metaDescription）
- 路由接入：`apps/docs/src/routes.ts`（`ROUTE_SLUGS`）、`apps/docs/src/App.tsx`（`PAGE_LOADERS`）、`apps/docs/src/nav.ts`、`apps/docs/src/i18n/nav.ts`
- 样式：`apps/docs/src/docs.css` 增加 icons 浏览区类名（token-only，0 圆角）
- manifest 读取：通过 `@visible-ui/icons/manifest.json` 导出在构建期读取（Vite JSON import + Node 脚本读取 dist 文件），不复制清单。

### 5.2 `⌘K` 命令面板接入

- `CommandDoc` 增加 `IconDoc`：`kind: "icon"`，`label` = 导出名（如 `Search`），`summary` = `title.zh-CN · title.en`，`keywords` = tags + aliases + category + canonical 名，`group` = `Icons` / `图标`，点击导航到 `foundations/icons?icon=<name>`（`App` 已有 query 剥离逻辑；图标页读取 `icon` 参数并打开对应详情）。
- 空查询时保持现有行为（只列页面 + 动作），不把 72 个图标铺进默认列表；输入查询后把图标加入 `searchDocs` 合并排序，命中图标时按现有键盘模型处理。
- 图标详情页 `/foundations/icons?icon=search` 需可被 prerender/直接访问（query 在客户端生效，不新增静态路由数量）。

### 5.3 需同步的口径与检查

| 位置 | 变更 |
| --- | --- |
| `docs/architecture.md` | `@visible-ui/icons` 描述改为自有 Visible Icons + `VisibleMark`；更新导出/入口说明 |
| `packages/icons/README.md` | 重写为 Visible Icons 说明（规范、用法、别名、raw SVG、manifest） |
| `apps/docs/src/content/start/style-prompt.ts` | 「图标取自 `@visible-ui/icons`（Visible Icons）；不混用第三方图标集；装饰 vs 语义；不要用填充/emoji 替代」 |
| `README.md` 根 | 如提及 Lucide/图标，改为自有图标集 |
| `apps/docs/src/content/foundations/icons.ts` | 新页面双语文案（check-i18n 要求 EN 无 CJK、ZH 有中文） |
| `CHANGELOG.md` / `docs/internal/blueprint-v0.7.md` | 实现时追加条目与验证记录（当前提案阶段不写） |
| `apps/docs/tests/docs.spec.ts` | 页面/侧栏计数 49 → 50；llms 98 → 100；`check-seo.mjs` 的 sitemap 断言自动跟随 `ROUTE_SLUGS` |
| `apps/docs/tests/search.spec.ts` | 增加图标检索用例 |
| `apps/docs/tests/visual.spec.ts` + snapshots | 图标页 Light/Dark 基线（本地 macOS 生成） |

### 5.4 新测试（Playwright）

`apps/docs/tests/icons.spec.ts`：72 个 canonical 图标全部渲染；搜索 `search`/`搜索`/中文别名命中；分类筛选与计数；尺寸切换改变 SVG width/height；点击打开详情并可复制；`?icon=trash` 直达；Light/Dark 各跑 axe（critical/serious = 0）；390px 布局无横向溢出；Light/Dark 页面截图基线。

---

## 6. 原创性与贡献治理

- **来源声明**：每个 `.json` 的 `origin` 必须为 `"original"`；`author`、`created`、`updated` 必填；缺项 lint 失败。
- **干净流程**：允许查看公开规范、分类命名与「表达什么概念」；禁止复制、描摹、自动 trace（potrace/vectorizer 等）第三方路径；禁止把第三方 SVG 放进仓库再改；参考图不进仓库。
- **反重复门禁**：`lint:icons` 对规范化后的几何做 SHA-256，与图标库内已有项或重复项相同即失败；评审时再人工对比常见同义图标的整体造型是否实质上雷同（路径哈希只能拦截完全一致）。
- **品牌与商标**：不收录第三方 logo、产品标志或可识别品牌剪影；`VisibleMark` 仅作品牌标记，不进入 24 网格图标集。
- **贡献清单（PR / 提交）**：新增或修改图标必须同时改 SVG + JSON，说明概念来源（仅文字），通过 lint、单测、docs 检查与视觉接点图评审（Light/Dark、16/20/24/32）。
- **弃用策略**：重命名通过 `aliases` 保留旧导出；弃用导出加 `@deprecated` 注释；移除别名须在 CHANGELOG 说明并按 semver 处理。
- **许可**：图形与代码均 MIT © VisibleUI contributors；移除 Lucide 后 `packages/icons` 不再携带第三方图形许可。调研证据保留在 `docs/internal/research/icons/`，不随 npm 包分发。

---

## 7. 测试与门禁

| 层 | 内容 | 入口 |
| --- | --- | --- |
| 源 lint | SVG 子集、viewBox、1.5px 等根属性、无 fill/transform/rx、元素白名单、坐标 0.25 网格与边界、坐标范围（中心线 `[2.5, 21.5]`）、元数据 schema、双语、分类枚举、别名唯一、`origin`、重复几何哈希、文件名/导出名一致性 | `pnpm icons:lint`（根脚本，纳入 `pnpm check`） |
| 单测 | 75 个导出存在；默认属性（viewBox、fill none、stroke currentColor、stroke-width 1.5、linecap butt、linejoin miter、miterlimit 4、aria-hidden）；`size`/`width`/`height`；`aria-label`/`aria-labelledby` → `role="img"` 且无 `aria-hidden`；ref 转发；属性覆盖；别名与 canonical 是同一组件引用；`VisibleMark` 行为不变；每个 manifest 条目都能渲染 | `pnpm test:icons` |
| 体积 | `dist/index.js` 全量预算（暂定 ≤ 55 kB raw / ≤ 12 kB gzip，以 Phase 0 实测校准后写死）；`dist/manifest.json` ≤ 40 kB；新增单图标 tree-shake 检查（consumer-smoke 或独立入口只导入 `Search`，确认未带入其余图标） | `scripts/check-size.mjs` + consumer smoke |
| 打包 | `check:pack` 验证 `svg/*` 通配导出、manifest、README、LICENSE 进 tarball；`src`/`icons`/`test`/`scripts` 不进包；包配置与产物无 `lucide` 残留；`LICENSE` 仅 VisibleUI MIT | `pnpm check:pack`（增强通配与来源断言） |
| 视觉 | Phase 0：8 个锚点接点图（16/20/24/32 × Light/Dark × 1x/2x）人工评审；Phase 2：`/foundations/icons` Light/Dark 截图基线 + 图标页 axe（本地 macOS/Chrome 比对，CI 按现有约定跳过像素比对但跑功能与 axe） | Playwright `icons.spec.ts` / `visual.spec.ts` |
| 文档 | `docs:generate` / `docs:check`（100 页、llms 链接有效）、`check:seo`（50 路由 × 2 语言）、`check:i18n`、`check:style-prompt` | 现有根脚本 |
| 全量 | 合并前跑完整 `pnpm check`（含 247+ 单测与 E2E 325+，约 5–6 分钟） | 根脚本 |

**未验证项如实标记**：本提案只是设计文档，未运行任何整包检查、未绘制锚点、未生成新图标。所有体积预算为暂定值，Phase 0/1 实测后校准。

---

## 8. 分阶段路线图与成本

### Phase 0 — 规范冻结与 8 个锚点（1–2 天）

- 在 `packages/icons/icons/` 建立 8 个锚点：`search`、`x`、`check`、`arrow-right`、`plus`、`chevron-down`、`circle-check`、`trash`（含 JSON 元数据与 schema/lint 初版；`Trash2` 别名此时即生效）。
- 产出接点图：16/20/24/32 × Light/Dark × 1x/2x，与现有 Lucide 版本并排；检查 1.5px 方端帽在 22px 以外的观感、miter 尖角、圆/方等重、与 14px 正文并排的视觉重量、对比度。
- **阶段门（需主人看样确认）**：16px 可辨且不显轻；无尖刺/断线；整体比 Lucide 更锐利但不扎眼。若不通过，按顺序尝试 `1.75px`（16px 显示 1.17px）或 `2px` 方案，仅重测锚点后再冻结（**不**进入全量绘制）。
- 通过后冻结 §2 常量与元数据 schema。

### Phase 1 — 管线与全量 72 个图标（设计 3–4 周，工程 2–3 天并行）

1. 工程（2–3 天，可在设计评审间隙完成）：`lint-icons.mjs`、`build-icons.mjs`、生成组件、`src/index.ts`、`visible-mark.tsx` 拆分、`package.json`/exports/别名、`check-pack`/`check-size` 更新、单测重写、删除 `lucide-react` 与 keyword。
2. 设计分批（每批出接点图评审，通过再进下一批）：
   - Batch A（navigation 10 + action 16 = 26）
   - Batch B（status 8 + appearance 4 = 12）
   - Batch C（object 22）
   - Batch D（file 4 + people 4 + time 2 + device 2 = 12）
3. 每批完成后替换生成源（不再保留任何 Lucide 导入），因为导出的 59 个旧名全部有自有图形，仓库现有 30 个使用点在构建上自动切换；之后运行单测与 TypeScript 构建确认无缺导出。

### Phase 2 — 文档页与 `⌘K` 接入（2–3 天）

- `/foundations/icons` 页面、双语文案、路由/导航/i18n 接入、`⌘K` 图标分组、搜狗输入与 `?icon=` 直达、`icons.spec.ts`、`docs.spec.ts`/`search.spec.ts` 计数更新、axe、Light/Dark 截图基线。
- 更新 `docs/architecture.md`、根 README、`style-prompt`、图标包 README；跑 `docs:generate`、`check:seo`、`check:i18n`、`check:style-prompt`。

### Phase 3 — 收尾与发布准备（1–2 天）

- 校准体积预算、跑完整 `pnpm check`、生成并检查 5 包 tarball（含 icons 的 72 SVG + manifest + 75 导出）、更新 CHANGELOG 与 blueprint 记录；确认包内无 Lucide 残留。npm 首发仍需主人另行解禁，本线只做到「可发布」。

**总成本**：3–5 周（设计是主路径；工程/文档与设计评审并行，串行约 4–6 周）。**最大风险是 16px 下的观感与设计周期，不是编码量**。

### 风险与应对

| 风险 | 应对 |
| --- | --- |
| 1.5px 方端帽在 16px/1x 下过细或发虚 | Phase 0 用锚点接点图实拍；预留 1.75/2px 回退门，不先铺量 |
| miter 锐角产生长尖刺 | lint 限制允许角度与边界 + miter limit 4 + 接点图目检 |
| 72 个图标的原创设计周期超预估 | 分批交付、每批门禁；必要时先发布 59 个重画 + 随后补 13 个（需主人确认） |
| 现有视觉基线、E2E 计数因替换/新页失败 | 统一在 Phase 2 刷新并记录数量；先跑定向测试再跑全量 |
| `check-pack` 不支持通配导出 | 在 Phase 1 与 exports 同批改 `check-pack` 并加断言 |
| 名称兼容被破坏 | 59 个旧导出全保留；`Trash2`/`MousePointer2` 别名至少保留一个次版本 |
| 范围膨胀（Solid、16 master、动效、Figma 导出） | 写入「不做」清单；等真实需求再立项 |
| 疑似复制争议 | `origin: "original"` + 路径哈希查重 + 评审清单 + 概念来源记录 |

---

## 9. 与现有约定的衔接

- 0 圆角、发丝线、无阴影、编辑式排版与 VisibleUI 现有主题一致（`data-shape="soft"` 是组件可选形态，图标始终 0 圆角）。
- `packages/react` 与 `apps/docs` 对 `@visible-ui/icons` 的导入完全不变；`IconButton`、`NavList`、`Button` 等 30 处使用点零改动。
- 图标是孤立命名空间：不改动 `@visible-ui/react` 组件 API 与 tokens；只改 icons 包内部实现、包元数据与文档站。
- `VisibleMark` 继续由 `@visible-ui/icons` 导出，品牌资产不重画。

---

## 10. 待主人拍板（5 问）

> 每问给推荐项；若全部接受推荐，即按 §8 Phase 0 开始做 8 个锚点样张。

1. **视觉方向**：是否确认 **1.5px 居中描边 + butt 端帽 + miter 连接 + 0 圆角 + 45° 优先** 的「编辑式发丝线」？
   - 推荐：**确认**，并以 Phase 0 锚点接点图作为最终观感门（若 16px 过细，再在 1.75/2px 之间选）。
   - 备选：2px 方端帽（更接近现有重量但会削弱“发丝线”差异）；或 1.5px 圆端帽（更温和但失去锐利辨识度）。
2. **风格数量**：首批只做 **Line** 一种风格，还是同时做 Solid/Filled？
   - 推荐：**只做 Line**；Solid 等有真实使用场景再立项（Phosphor/SF 的多字重路线成本 ×4–12，不适合当前阶段）。
3. **首批范围**：**72 个**（59 个既有导出名全部原创重画 + 13 个常用业务缺口：Bell/Calendar/Clock/Download/File/Filter/Folder/Lock/Mail/Star/Upload/User/Users）？
   - 推荐：**72 个**，直接覆盖后台/编辑/账户/文件等常见界面；若想更快见样，可先 59 个、13 个随后同批补齐（需确认）。
   - 备选：先只重画 59 个（约少 1 周）；或把范围扩到 100+（不建议，先验证规范）。
4. **尺寸策略**：**单一 24×24 master**（16/20/32 由几何缩放，重点验证 16px），还是 16 + 24 双 master（Octicons 式，成本约翻倍）？
   - 推荐：**单一 24 master**；16px 质量由 Phase 0 门禁保证，若之后确有大面积 16px 需求再评估补绘。
5. **发布窗口与替换方式**：是否在 npm 首发暂缓窗口，**直接替换现有 `@visible-ui/icons`**（删 `lucide-react`、删 `lucide` keyword、图形全部换自有，版本保持 `0.7.0-beta.1`）并在同一轮加入 `/foundations/icons` 与 `⌘K` 图标搜索？
   - 推荐：**是**。首发前替换没有向后兼容包袱；若先保留旧包另起 `@visible-ui/icons-next`，会增加并行维护与文档分叉。
   - 备选：如果希望 npm 上先有稳定包再换图形，则按 semver 将图形替换视为视觉破坏（首发后至少 minor/patch 说明 + CHANGELOG 显著标注）。

---

## 附：本提案引用的关键事实（来自调研证据）

- 现状 59 个导出来自 `lucide-react@1.95.0`，仅 `VisibleMark` 自有；实际渲染 2px、round cap/join，与 README 宣称不一致（EVIDENCE L1/L3）。
- 现有 `packages/icons/LICENSE` 缺少 Lucide ISC 与 Feather 派生 MIT 声明（EVIDENCE L6；外部规范 E2）。
- 行业规范：24 网格、1.5–2px 描边、像素/外边缘对齐、2px 级间隙、元数据与多格式产物（EVIDENCE E1/E3/E5/E9/E10）。
- 无障碍：装饰性图片默认隐藏、有意义图形 3:1 非文本对比且细线抗锯齿会降低表观对比，因此图标随文本色并瞄准 4.5:1（EVIDENCE E14/E15）。
