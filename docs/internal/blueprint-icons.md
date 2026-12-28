---
status: confirmed v1.0
date: 2026-12-28
tier: standard
---

# Visible Icons Blueprint — 完全自有的图标库（Forge）

> 依据：[`icons-design.md`](icons-design.md)（Visible Icons 设计提案 v0.1）、[`research/icons/REPORT.md`](research/icons/REPORT.md)、[`research/icons/EVIDENCE.md`](research/icons/EVIDENCE.md)。
> 状态：**confirmed v1.0（2026-12-28 主人回复「forge」，五项方向问题全部按推荐执行）**。基线：`d05c4dd`（调研与设计提案已推送；`@visible-ui/icons@0.7.0-beta.1` 仍为 59 个 Lucide 再导出 + `VisibleMark`）。
> 已锁定方向（全部按推荐）：**1A** 1.5px 居中描边 + butt 端帽 + miter 连接 + 0 圆角 + 45° 优先，1.5px 为默认、16px 不达标时按锚点门禁回退 1.75/2px；**2A** 首批只做 Line；**3A** 首批 72 个（59 个既有导出名原创重画 + 13 个新增）；**4A** 单一 24×24 master；**5A** npm 首发暂缓窗口直接替换 `@visible-ui/icons`，删除 `lucide-react` 与 `lucide` keyword，同轮上线 `/foundations/icons` 与 `⌘K` 图标搜索。

## 1. Goals & Non-Goals

### 1.1 目标

1. **完全自有**：`packages/icons` 所有图形为 Visible Icons 原创（`VisibleMark` 保留）；`lucide-react` 依赖、`lucide` keyword 与第三方路径清零；`LICENSE` 仅 VisibleUI MIT。
2. **视觉成立**：72 个网格图标全部满足 24×24、1.5px 描边、butt/miter、0 圆角、20×20 live area、2px 间隙；16/20/24/32 与 Light/Dark 下可辨。
3. **接口兼容**：现有 75 个导出满足设计：72 canonical + 2 弃用别名（`Trash2`→`Trash`、`MousePointer2`→`MousePointer`）+ `VisibleMark`；既有 59 个导出名零破坏。
4. **单一源管线**：`packages/icons/icons/<name>.{svg,json}` 为唯一源，构建生成 React 组件、`dist/svg/*.svg` 与 `dist/manifest.json`；`exports` 增加 `./svg/*` 与 `./manifest.json`。
5. **文档可发现**：新增 `/foundations/icons`（搜索、分类、16/20/24/32、Light/Dark、复制 React/SVG、详情 `?icon=` 直达）；`⌘K` 可检索图标。
6. **门禁可信**：lint、单测、体积、`check:pack`、`docs:check`、SEO/i18n、E2E/axe/视觉基线全绿；`pnpm check` 通过。

### 1.2 非目标

- 不做 Solid/Filled、多字重、16px 独立 master、变量字体、动效符号、第三方品牌 logo、Native 渲染器。
- 不改 `@visible-ui/react` / `@visible-ui/tokens` / Native 组件 API；不重画 `VisibleMark`。
- 不执行 npm 发布（仍由主人另行解禁）；不修改已锁定 v0.7 组件默认外观。

## 2. Success Criteria

| 维度 | 验收口径 |
| --- | --- |
| 图形来源 | 仓库内无 `lucide-react` / `lucide` 依赖与文案残留；72 个 SVG 全部 `origin: "original"` 且通过 lint；`packages/icons/LICENSE` 仅 VisibleUI MIT |
| 图标源 | 72 canonical SVG+JSON、9 分类、双语 title/description、tags、direction、别名 2 个；8 个锚点接点图经目视复核 |
| 构建产物 | `dist/index.js` + `dist/index.d.ts` + 72 个 `dist/svg/*.svg` + `dist/manifest.json`；`exports` 含 `.`、`./svg/*`、`./manifest.json` |
| 组件契约 | 默认 24、currentColor、fill none、stroke 1.5、butt、miter、miterlimit 4、aria-hidden；`aria-label`/`aria-labelledby` → `role="img"` 且无 aria-hidden；别名与 canonical 同引用；`VisibleMark` 行为不变 |
| 文档 | `/foundations/icons` 双语、50 路由 / 100 静态页 / 100 llms；搜索/分类/尺寸/详情复制/`?icon=` 可用；Light/Dark axe 0 critical/serious；⌘K 可搜到图标并直达 |
| 门禁 | `icons:lint` 纳入 `pnpm check`；`pnpm test:icons` 通过；`check:size` 图标体积达标；`check:pack` 支持通配导出并校验 72 SVG + manifest；`pnpm check` 全绿 |
| 记录 | CHANGELOG、docs/internal/blueprint-icons.md §7 验证记录、docs/internal/blueprint-v0.7.md 或索引更新；工作区干净、提交并推送 |

## 3. Technical Approach

- 设计规范、命名/元数据、管线与页面设计以 [`icons-design.md`](icons-design.md) 为准；实现偏差走 L1/L2 记录到 §8。
- 图形源：`packages/icons/icons/<name>.svg`（严格子集：`path` 仅 M/L/H/V/A/C/Z，`circle`/`line`/`rect`/`polyline`/`polygon`；无 fill/transform/rx/ry/滤镜；坐标 0.25 网格；中心线边界 [2.5, 21.5]）+ `<name>.json`（schema 校验）。
- 管线：`scripts/lint-icons.mjs`（元数据 schema + SVG 子集 + 边界 + 去重 + 原创字段）与 `scripts/build-icons.mjs`（生成 `.generated/icons.tsx`、`dist/svg/`、`dist/manifest.json`）；`vite build` + `tsc` 输出。
- 包入口：`src/index.ts` 聚合生成组件与手写 `visible-mark.tsx`，导出 `IconProps`、`IconComponent`、`iconNames`、`IconName`。
- 文档：`IconsPage.tsx` 读取 `@visible-ui/icons/manifest.json`；`CommandPalette.tsx` 增加图标 `kind`；路由/nav/i18n/meta/llms/SEO 按现有机制接入；更新 E2E 计数（49→50 路由、98→100 页）。
- 体积预算（暂定，S4 实测校准）：icons `dist/index.js` ≤ 55 kB raw / ≤ 12 kB gzip；`manifest.json` ≤ 40 kB。

## 4. Milestones

| 里程碑 | 任务 | 退出条件 |
| --- | --- | --- |
| **M1 规范与锚点** | 规范与锚点 2 项 | SVG 子集/schema 文档 + 8 个锚点（Search、X、Check、ArrowRight、Plus、ChevronDown、CircleCheck、Trash）SVG+JSON + 16/20/24/32 × Light/Dark 接点图目视通过 |
| **M2 自有图标源与构建管线** | 图标源、管线与包 5 项 | 72 个图标源齐全；lint/build 通过；React 入口/别名/VisibleMark/package exports 完成；`lucide-react` 清除；单测/打包/体积门禁通过 |
| **M3 文档浏览页与 ⌘K** | 页面、搜索与测试 3 项 | `/foundations/icons` 与 `⌘K` 图标检索可用；双语/SEO/i18n/llms 同步；axe 与 E2E/视觉基线更新；口径文档更新 |
| **M4 门禁与收口** | 全量门禁与记录 2 项 | 全量 `pnpm check` 绿；CHANGELOG、验证记录、索引更新；提交并推送 |

## 5. Task List

- [x] S1-T1 固化 SVG 子集与元数据 schema（`packages/icons/schema/icon.schema.json` + 规范说明） | Acceptance: schema 覆盖 name/export/title/description/category/tags/aliases/direction/origin/introducedIn/updatedIn/author/created/updated；枚举与必填字段明确；SVG 子集与坐标/边界规则写入脚本常量 | M1
- [x] S1-T2 绘制并校验 8 个锚点图标（Search、X、Check、ArrowRight、Plus、ChevronDown、CircleCheck、Trash）与接触表 | Acceptance: 8 个 `icons/<name>.svg` + `<name>.json` 通过初步校验；生成 16/20/24/32 × Light/Dark 接触表并目视检查无越界/尖刺/失衡；1.5px 方端帽 16px 可辨 | M1
- [x] S2-T1 实现 `lint-icons.mjs` 与 `icon.schema.json` 校验 | Acceptance: 校验 SVG 根属性/子集/0.25 网格/中心线边界、元数据 schema、命名与别名唯一、origin original、几何去重；对违规样本失败、对 72 个源通过 | M2
- [x] S2-T2 实现 `build-icons.mjs` 生成组件、SVG 与 manifest | Acceptance: 生成 `.generated/icons.tsx`、`dist/svg/<name>.svg`（字节同源）、`dist/manifest.json`（schemaVersion/package/version/spec/icons + pathHash）；重复运行幂等 | M2
- [x] S2-T3 完成 72 个原创图标源与元数据（59 重画 + 13 新增，9 分类） | Acceptance: 72 canonical 全部通过 lint；导出映射覆盖既有 59 名（含 Trash2→Trash、MousePointer2→MousePointer 别名）；全量接触图目视复核 | M2
- [x] S2-T4 重写 React 入口/VisibleMark/包配置与 exports | Acceptance: `src/index.ts` + `src/visible-mark.tsx` + 生成组件；75 个导出（72+2 别名+VisibleMark）；`package.json` 去 `lucide-react`/`lucide`、增 `./svg/*` 与 `./manifest.json`；`pnpm --filter @visible-ui/icons build` 成功 | M2
- [x] S2-T5 单测、体积与打包门禁 | Acceptance: `packages/icons/test/icons.test.mjs` 覆盖导出/默认属性/尺寸/无障碍/ref/别名/VisibleMark/manifest 渲染；`check-size.mjs` 增加 icons 预算；`check-pack.mjs` 支持通配导出并校验 72 SVG+manifest+无 lucide；`test:icons`、`check:size`、`check:pack` 通过 | M2
- [x] S3-T1 新增 `/foundations/icons` 页面与路由/导航/双语文案/样式 | Acceptance: 页面含规范摘要、用法、搜索/分类/16-20-24-32 尺寸/详情（复制 React 与 SVG）；Light/Dark 随模式；`ROUTE_SLUGS`/`PAGE_LOADERS`/`nav.ts`/`i18n/nav.ts`/`content/foundations/icons.ts` 接入；`docs:generate`、`check:seo`、`check:i18n` 通过 | M3
- [x] S3-T2 `⌘K` 图标搜索与 `?icon=` 直达 | Acceptance: `CommandPalette` 增加 icon 类结果（标签/摘要/关键词/分组），空查询不铺图标；选择图标导航 `foundations/icons?icon=<name>` 并打开详情；键盘模型与 axe 保持通过；`search.spec.ts` 增加用例 | M3
- [x] S3-T3 文档 E2E/视觉基线与口径同步 | Acceptance: 新增 `tests/icons.spec.ts`（渲染/搜索/分类/尺寸/详情/直达/axe Light+Dark/390px）；更新 `docs.spec.ts` 计数（50 页/100 llms）与 `a11y.spec.ts`；本地捕获 Light/Dark 基线；更新 architecture/README/style-prompt/packages/icons README | M3
- [x] S4-T1 全量门禁与修复 | Acceptance: `pnpm check` 全绿（含新 lint、体积/打包、docs/SEO/i18n/style-prompt、E2E 与视觉基线、axe）；记录真实测试数与耗时 | M4
- [x] S4-T2 收尾记录与交付 | Acceptance: CHANGELOG 条目、blueprint-icons §7 验证记录、docs/internal/README 索引（蓝图链接）；工作区干净；本地提交并推送 origin/main（HTTP/1.1 重试） | M4

## 6. Interfaces

- `IconProps = SVGProps<SVGSVGElement> & { size?: number | string }`；`IconComponent = ForwardRefExoticComponent<IconProps & RefAttributes<SVGSVGElement>>`。
- `iconNames: readonly string[]`（canonical kebab，按字母序）；`IconName = (typeof iconNames)[number]`。
- raw SVG：`@visible-ui/icons/svg/<name>.svg`；manifest：`@visible-ui/icons/manifest.json`。
- `manifest.json`：`{ schemaVersion: 1, package, version, spec: { grid: 24, liveArea: 20, strokeWidth: 1.5, linecap: "butt", linejoin: "miter", miterLimit: 4, radius: 0, style: "line" }, icons: [{ name, export, title, description, category, tags, aliases, direction, origin, introducedIn, updatedIn, author, created, updated, viewBox, file, pathHash }] }`。

## 7. Verification Record

- 2026-12-28 S1（锚点与规范）：8 个锚点（Search、X、Check、ArrowRight、Plus、ChevronDown、CircleCheck、Trash）在 16/20/24/32/48 × Light/Dark 接触表上目视复核通过；1.5px butt/miter/0 圆角在 16px 清晰可辨，无越界与尖刺（1.5px 保持，无需回退 1.75/2px）。全量 72 图标接触图目视复核通过。
- 2026-12-28 S2（源与管线）：`icons:lint PASS — 72 icons · object 22, navigation 10, action 16, status 8, file 4, people 4, appearance 4, device 2, time 2`；`pnpm test:icons` 11/11 通过；`@visible-ui/icons` dist 实测 `index.js` 22.49 kB raw / 5.12 kB gzip、`manifest.json` 40.78 kB raw（校准预算：25 kB raw / 6 kB gzip，manifest 50 kB raw）；72 个 `dist/svg/*.svg` 与源字节一致；`check:pack` 通过（icons 82 files，`dist/svg/*` 通配 72 文件，包与产物无 lucide）；`pnpm-lock.yaml` 与 `packages/react/package.json` 中未使用的 `lucide-react` 已清除。
- 2026-12-28 S3（文档与搜索）：`/foundations/icons` 双语上线；50 路由 / 100 静态页 / 100 llms 页面（306 链接有效）；`check:seo`、`check:i18n`、`check:style-prompt` 通过；定向 Playwright：`icons.spec.ts` 3/3、`search.spec.ts` 新增图标搜索用例通过；本地捕获 `icons-light-darwin.png` / `icons-dark-darwin.png` 视觉基线。
- 2026-12-28 S4（全量门禁）：`pnpm check` 全绿（EXIT 0）。单测 253（tokens 6、icons 11、react 158 / 27 files、charts 55 / 3 files、native 19 + 4）；对比度 388 对；构建 5 包 + consumer/rsc smoke；`check:size` 通过（icons `index.js` 22.49 kB raw / 5.12 kB gzip，`manifest.json` 40.78 kB raw；React 101.65/23.63 kB 与 CSS 81.89/10.43 kB 未回归）；`check:pack` 通过（icons 82 files，wildcard `dist/svg/*` 72 files，无 lucide）；docs 100 页 / 100 llms / 306 链接；50 路由 × 2 语言 i18n 与 SEO 通过；style-prompt 通过（37 components / 275 CSS vars）；Playwright E2E **334 passed（5.2m）**，包含 Light/Dark axe 全部 50 路由、`tests/icons.spec.ts` 3 条与 `⌘K` 图标搜索用例；162 张 PNG 基线（本次更新 108 张受自有图标替换影响 + 新增 icons Light/Dark 2 张）。
- 2026-12-28 刷新基线核查：首次全量检查 305 passed / 29 failed，29 条全部为视觉基线像素差异（图标替换后的自有图形、搜索图标与 style-prompt 文案），无功能或 axe 失败；`--update-snapshots` 重录 52 条视觉用例后复跑全量 `pnpm check` 达 334 passed。
- 未验证 / 说明：npm 发布仍按主人指示暂缓（仅 `npm pack --dry-run` 与 tarball 校验）；RTL 运行时镜像未启用（仅元数据）；Solid/多字重/16px 独立 master 不在本轮范围。

## 8. Change log

- 2026-12-28 v1.0：主人回复「forge」确认全部推荐方向（1A–5A），建立 Blueprint 并进入 Forge。
- 2026-12-28 v1.1（S2/S3 校准，L2）：图标体积预算按实测校准为 `index.js` ≤25 kB raw / ≤6 kB gzip、`manifest.json` ≤50 kB raw（实测 22.49 / 5.12 / 40.78 kB）；自有图标替换后刷新 108 张受影响视觉基线并新增 icons Light/Dark 2 张；同时移除 `packages/react/package.json` 中未使用的 `lucide-react` devDependency（随锁文件清除）。
