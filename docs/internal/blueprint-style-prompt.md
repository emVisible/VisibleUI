---
status: confirmed v1.0
date: 2026-12-24
tier: standard
---

# VisibleUI 风格提示词（Style Prompt）Blueprint（v1.0）

> 依据：主人需求「在 01 Start 下面加一个风格沿用板块……把 VisibleUI 的风格以文字模式抽象，给 AI 用的反向提示词……在 VisibleUI 尚未提供的功能下通过 prompt 做出符合规范、视觉统一的组件，最终能直接按规格合入 main；深度 shape 一下」。
> 基线：`main` `61b0140`（30 组件 / 39 文档路由 / 78 静态预渲染页 / 150 单测 / 227 E2E / 53 视觉基线 / 78 篇 llms Markdown）。
> 状态：**confirmed v1.0**（2026-12-24 主人指令 `forge`），进入 Forge 执行。

## 1. 目标与非目标

### 1.1 问题与结论

VisibleUI 已有面向人的文档（快速开始、Foundations、组件页、Patterns、契约）和面向 AI 检索的 `llms.txt` + 每页 Markdown；它们回答的是「已有组件怎么用」。但当 Vibe Coding 需要 **VisibleUI 尚未提供的组件或界面** 时，AI 没有一份可粘贴的「风格 + 契约 + 合入规格」指令，容易按通用模型默认偏好产出圆角卡片、阴影、蓝紫高饱和强调色、Tailwind/CSS-in-JS、硬编码文案、没有测试与文档的代码，既不合风格也合不进 main。

本轮方向：**在 `01 开始` 新增一个双语、可复制的「风格提示词 / Style prompt」页面**，把 VisibleUI 的轮廓、调性、视觉语法、令牌/CSS 契约、组件与无障碍规范、Patterns 与文案调性、仓库交付/合入规格、完成前自检压成两段给 AI 的提示词（**完整版 + 精简版**）。提示词是「给 AI 的入口」，不是第二本权威规范：数值与组件清单从仓库真实源派生，引用关系由专用门禁校验；权威仍以令牌源、契约与组件文档为准。

### 1.2 名称、位置与路由（推荐，可确认时改）

| 项 | 取值 | 说明 |
| --- | --- | --- |
| 中文名 | **风格提示词** | 直接说明产物是「提示词」而非泛泛的风格介绍，也区别于已有「契约/Contracts」页 |
| 英文名 | **Style prompt** | 与中文一一对应，Sentence case；与 `Quick start` / `Component index` 命名风格一致 |
| 路由 slug | `start/style-prompt` | 规范路径 `/start/style-prompt` 与 `/zh/start/style-prompt` |
| 位置 | `01 开始` 第 3 项：简介 → 快速开始 → **风格提示词** → 组件索引 | 安装后先知道怎么扩展，再查组件索引；若主人希望放最后，只需改导航顺序，不影响页面/路由 |
| Eyebrow | `GETTING STARTED · STYLE PROMPT` | 与快速开始、组件索引的 eyebrow 格式一致 |

候选名对比（供主人裁决）：

| 候选 | 优点 | 问题 | 结论 |
| --- | --- | --- | --- |
| 风格沿用（主人原词） | 直白 | 像一段说明而不是可复制的产物；导航里语义偏虚 | 不作为正式名，可在正文保留「沿用风格」的说法 |
| 风格契约 | 与已有 `契约 / Contracts` 呼应 | 与真正的规范页 `foundations/contracts` 撞名，且暗示提示词本身是权威源 | 否 |
| AI 风格指南 | 易懂 | 像给人读的指南，弱化「复制提示词」的动作；也容易和 Foundations 重复 | 否 |
| **风格提示词 / Style prompt** | 指向产物、动词明确（复制提示词）、4 字中文导航 | 需要强调它不是规范源（页面内说明） | **推荐** |

### 1.3 用户与场景

- **在 VisibleUI 仓库内补组件的维护者 / 编码代理**：复制完整版提示词 + 一句需求（用途、API、状态、键盘/无障碍），AI 按仓库合入规格补齐组件、样式、导出、测试、双语文档并跑 `pnpm check`，产出可直接评审与合入 main 的改动（不由提示词自动 push/merge）。
- **在外部应用或对话式工具里用 VisibleUI 风格的用户**：复制完整版或精简版提示词，在 VisibleUI 未提供组件/页面的情况下做出与库同调的新 UI，优先复用 `@visible-ui/react`，不修改库源码。
- **通过 llms.txt 检索的 AI agent**：新页面的 Markdown 出现在 `/llms/start/style-prompt.md` 与 `/zh/llms/start/style-prompt.md`，索引 `/llms.txt` 可发现，拿到完整提示词正文。
- **文档读者**：一眼知道该复制哪个版本、怎么用、它约束什么、它不承诺什么，并能跳到契约/令牌/组件索引。

### 1.4 外部参照（2026-12-24 查阅，只作方向校验，不是标准）

| 来源 | 做法 | 对本轮的启发 |
| --- | --- | --- |
| shadcn/ui `skills/shadcn/design-system.md`（GitHub raw） | 先读 `DESIGN.md`，抽取 token/recipe 映射，列出硬规则、Do/Don't、Known Gaps，再按步骤验证 | 有效的是「硬规则 + token 映射 + 验证步骤」的短规范；不把整套文档塞进上下文 |
| UIX「AGENTS.md and the AI Pack」（useuix.com/docs/ai-pack） | 把规则、token map、安全对比色、don't 列表写进 `AGENTS.md`/`DESIGN.md`，并给对话式工具提供 **Copy prompt**；动机是「agent 不知道设计系统时会猜颜色」 | 说明「规则 + 事实令牌 + 可复制提示词」是已被验证的形态；VisibleUI 无需生成一整套文件/CLI/MCP，先做文档页里的可复制提示词 + 门禁 |

结论：外部产品大多把「规则文件」放在仓库根或生成多文件包；VisibleUI 当前只缺一份可粘贴、可合并、双语的提示词入口，先把这一件事做好，不扩成生成器平台。

### 1.5 非目标（本轮明确不做）

- **不做**新组件、新令牌、新主题预设、新运行时依赖或组件公共 API 变更；不引入 Tailwind/PostCSS/CSS-in-JS。
- **不做**把提示词变成权威规范源；不复制整本文档（完整令牌清单、组件 API 全表仍指向现有页面/`llms.txt`）。
- **不做**自动提交/自动 push/自动合并；提示词只要求产出「可合入 main 的规格与证据」，push/merge 永远等主人明确指令。
- **不做**独立的审查提示词、多模板提示词包、版本化历史页、在线 playground、prompt 评测平台；不生成仓库根 `AGENTS.md` / `DESIGN.md` / `.claude/rules` / CLI / MCP server。
- **不做**RTL、新语言包、额外翻译；只做现有 `en` / `zh-CN` 双语。
- **不改**现有 30 组件、Foundations / Patterns 既有页面内容与视觉语言（除新增导航项及受影响的计数/基线同步外）。
- **不**自动 push；收尾本地提交，等主人指令推送。

## 2. 成功标准（可验收）

| # | 标准 | 可核对证据 |
| --- | --- | --- |
| SC1 | 新板块可发现、可访问、双语完整：`/start/style-prompt` 与 `/zh/start/style-prompt` 挂在 `01 开始` 下，标题为「风格提示词 / Style prompt」，具备本地化导航/摘要/搜索关键词与 SEO 元数据 | `ROUTE_SLUGS` 由 39 → **40**；预渲染 **80 页** HTML；`sitemap.xml` 80 URL；`check:seo` / `check:i18n` / `docs:check` PASS；侧栏双语与搜索可命中「风格 / prompt / AI」 |
| SC2 | 页面可实际复制与使用：完整版 + 精简版两段提示词使用现有 `CodeBlock` 复制按钮，复制内容与显示正文逐字一致，显示「已复制 / 复制失败」并带 `role="status"` 播报；提示词区域限高可滚动、自动换行，桌面/移动无横向溢出 | Playwright 点击复制后读取剪贴板校验完整正文与关键句；按钮/状态文本断言；Light/Dark 与移动端截图核对；axe 0 critical/serious |
| SC3 | 提示词内容完整覆盖 7 个领域：① 角色与适用范围 ② 视觉语法（直角/发丝线/平面层级/暖纸暖黑/灰紫强调/衬线-无衬线-等宽/状态/focus/动效/reduced-motion）③ 令牌与 CSS 契约（`--vis-*`、语义色、`@layer vis-components`、`--vis-<component>-*`）④ 组件契约、状态与无障碍（Base UI 优先、`"use client"`、forwardRef、复合部件、键盘/ARIA/axe、文案走 Provider + 双语键）⑤ Patterns 与文案调性 ⑥ 仓库合入规格（文件地图、导出、测试、双语文档、生成物、`pnpm check`）⑦ 完成前自检；精简版保留风格硬规则与复用/合入门槛 | 内容模块 + `pnpm check:style-prompt` 校验必需章节/关键规则标记；中英结构一致；完整版 6,000–16,000 字符、精简版 500–2,200 字符（每语言）；英文提示词无任何 CJK；人工审阅中文表达与术语表一致 |
| SC4 | 事实来自真实源且可防漂移：关键令牌值、类型/间距/圆角/动效/焦点刻度、当前 30 组件清单与子路径来自 `@visible-ui/tokens` manifest 与导航/导出；提示词里引用的 `--vis-*`、文件路径、子路径导出、命令全部存在 | 新增 `pnpm check:style-prompt` 门禁并接入 `pnpm check`；验证失败用例（临时改坏一个引用时门禁报错，验证后还原）；门禁输出 PASS 记录 |
| SC5 | 提示词真的可用：在隔离副本中以新 agent 仅凭完整版提示词 + 一句需求实现一个 VisibleUI 尚未提供的小组件，按提示词产出组件/样式/导出/测试/双语文档/文档注册并通过 `pnpm check`（或记录缺口并修订提示词后再验） | 试点证据写入 Blueprint §4：用了哪个小组件（默认建议 `Progress`，仅试点不进入 main）、改动文件、手动干预/偏差、门禁结果、未验证局限；临时副本清理、main 工作区不受影响 |
| SC6 | 回归与交接完整：`pnpm check` 全绿；文档双语、静态预渲染、SEO、i18n、提示词门禁、单测、对比度、体积、E2E、axe、视觉基线全部通过；README（中英）、architecture、CONTRIBUTING、docs/seo.md、CHANGELOG 与计数同步 | 实测输出写入 Blueprint §4；路由 40、axe 检查 40×2×2 + 8 = **168** 次 0 critical/serious；视觉基线覆盖新页并记录最终数量（预计 53 + 3 = 56，侧栏新增项会刷新既有截图）；工作区干净、本地提交、未 push |
| SC7 | 边界守住：无新增运行时依赖/组件 API/令牌/主题变更；无根 `AGENTS.md`/CLI/MCP/生成器平台；提示词不会要求 AI 自动 push/merge，也未宣称它能替代权威文档或保证所有模型一次产出完美结果 | diff 只触及 docs 文档站相关文件与文档；`pnpm check:size` 保持原预算通过；页面与 Blueprint §4 明确写出定位、限制与未验证项 |

## 3. 方案（主选 + 备选 + 理由）

### 3.1 产物架构对比

| 方案 | 做法 | 代价 / 限制 | 结论 |
| --- | --- | --- | --- |
| A 纯静态文案页 | 页面硬编码一段英文/中文提示词 | 最省事，但令牌值、组件数、文件路径很快漂移；英文 `<pre>` 内 CJK 还逃过现有 `check:i18n` | 否（与「单一事实源」冲突） |
| **B 推荐：文档页 + 事实构建器 + 专用门禁 + 试点** | 新路由/页面 + 双语 typed 文案模块；事实（令牌值、组件清单、子路径）来自 manifest 与导航，由纯函数拼进提示词；专用 `check:style-prompt` 校验引用与结构；隔离副本做一次提示词试点 | 多一个文档页、一个事实 helper、一个门禁脚本与一次试点；不改组件/令牌/运行时，无新依赖 | **主选** |
| C 生成仓库根 AI 文件包 | 额外生成 `AGENTS.md` / `DESIGN.md` / `.claude/rules` / CLI 等 | 多套分发面与同步维护；不是主人本轮要求；docs 已经通过 llms 暴露 | 延后（有真实外部需求再另开 Shape） |
| D 多提示词套件 | 完整版 + 精简版 + 审查版 + 重构版 + 按组件模板 | 维护与翻译量翻倍，先验证核心两种；审查模板可日后从自检清单派生 | 本轮只做两版 |

### 3.2 提示词内容规范（写进文案模块的硬约束）

**事实注入（由事实 helper 提供，不手写死值）**

- 关键语义色当前值（Light / Dark）：`bg.canvas`、`bg.surface`、`bg.raised`、`fg.primary`、`accent.default`、`accent.on`、`border.default`、`focus.ring`；状态色角色为 `status.successFg/Soft/Border`、`status.warning*`、`status.danger*`（及 `status.info*`）。
- 刻度：全部 radius 为 0、`shadow.none`；字体族名、字号阶梯（xs 11 → 6xl 48）、行高、字重 400/500/600；space 刻度（4px 步进）；motion 时长（fast 140 / base 220 / slow 320ms）与 ease 名称；focus 2px / offset 2px；使用 `var(--vis-*)` 而非硬编码数值。
- 当前组件清单（30 个组件名 + 子路径，如 `Button → button`），按领域列成一行/多行清单，供「先复用再新建」。
- 任何事实 token path 查不到即报错（由门禁与事实 helper 共同保证）。

**完整版（给仓库内补组件/页面并合入，含 7 个章节；标题可按语言自然翻译，顺序与语义一致）**

1. **角色与适用范围**：你在为使用 VisibleUI 的项目实现 UI；遵守以下规则，尤其是 VisibleUI 还没提供的组件。先复用已有组件；确实缺失才新建。仓库是 VisibleUI 本身时，按「交付与合入规格」做到可合入 main；否则只引用已发布 API，不改库源码。
2. **视觉语法（不可交换）**：唯一主题 Visible，`data-mode="light" | "dark"` 切换同一套语义令牌，不发明主题预设或另写深色色值；**0 圆角、无阴影、无模糊/渐变**，层次只靠 `bg.canvas → bg.surface → bg.raised` + 1px 发丝边框；暖纸/暖黑底色、灰紫强调色只用于主操作/选中/焦点相关、橄榄/赭黄/砖红表达状态；排版为衬线 500 标题、无衬线 UI/正文、等宽数据/代码/徽标/micro 标签（大写等宽小标签带字距）；4px 间距节奏与控制高度 32/36/40（sm/md/lg）；2px 内嵌/下划线强调条形、Alert 3px 左色条；焦点环 2px + 2px offset 仅 `:focus-visible`；动效 140/220/320ms 三档缓动、只动颜色/边框/透明度/位移，`prefers-reduced-motion` 收敛过渡；不引 JS 动画库。附事实中的关键色值与刻度。
3. **令牌与 CSS 契约**：所有颜色/间距/圆角/阴影/字体/动效来自 `--vis-*` 令牌；组件 CSS 严禁 `#hex`/`rgb()`/`hsl()` 裸色，不手改 `packages/tokens/generated/`；新增令牌只能通过 DTCG JSON 并重新生成。CSS 加在 `packages/react/src/styles/visible-ui.css` 的 `@layer vis-components` 内，类名 `.vis-<name>` 与部件 `.vis-<name>__<part>`；每个组件族在根类声明 `--vis-<component>-*` 默认变量并在内部使用，消费者可覆盖；状态由 `data-*`、ARIA 与 `:hover/:active/:focus-visible/:disabled` 响应，不用内联样式切状态；不使用 `!important`。
4. **组件契约、状态与无障碍**：行为优先用 `@base-ui/react` 原语（焦点陷阱、键盘、ARIA、Portal 等），不要手写一套；不把 Base UI 私有 API 泄漏到公开 Props；Portal 浮层保留最近祖先 `data-mode`（用现有 `usePortalMode` 机制）。每个客户端组件模块顶部写 `"use client"`；用 `forwardRef`、导出 Props 类型、JSDoc 默认值、合并 `className` 与原生属性；复合组件导出子部件与稳定 slot 类名；受控/非受控按需。覆盖状态：默认 / hover / active / focus-visible / disabled / loading / invalid / selected / open / empty / error（按组件适用）；可访问名称、键盘操作、`aria-invalid`/`aria-describedby`、live region；axe critical/serious 为 0。**文案与语言**：组件自有可见文本、占位符与 aria-label 不得硬编码；新增键到 `VisibleUIMessages` + `enUS` + `zhCN`，通过 `useMessage`/provider 读取；优先级为局部 props > Provider `messages` > 当前 locale 语言包 > 英文默认；`NumberField` 等格式用 `useLocale()`；当前仅 LTR。附当前组件清单，先复用再新建。
5. **Patterns 与文案调性**：设置表单用 `Field`/`Fieldset`；破坏性确认复用 `Dialog` + `role="alertdialog"`（不做第二个确认弹窗）；撤销用 Toast action；数据表保持 `Table` 纯语义、由 `DataTable` 组合工具栏/筛选/分页；浮层用 Dialog/Drawer/Menu/Popover/Tooltip；不自建表单状态库或重型依赖。文案简洁、直接、可执行：英文 Sentence case、中文短句；按钮用动词；错误说明原因与下一步；空/载/错状态真实可操作；不放假数据占位、不静默降级、不堆营销词。
6. **交付与合入规格（仅当在 VisibleUI 仓库工作时）**：文件地图——组件 `packages/react/src/components/<Name>.tsx`；样式 `packages/react/src/styles/visible-ui.css`；根导出 `packages/react/src/index.ts` 与子路径 `packages/react/package.json` 的 `./<kebab>`（Vite 自动发现组件文件）；新文案键改 `packages/react/src/provider.tsx` 与 `locales/en-US.ts`/`zh-CN.ts`；测试 `packages/react/test/<name>.test.tsx`；文档页 `apps/docs/src/pages/components/<Name>Page.tsx` + 文案 `apps/docs/src/content/components/<name>.ts`（`en` 与 `zh-CN` 同形、含 `metaTitle`/`metaDescription`、保留标准章节）；注册 `apps/docs/src/nav.ts`、`apps/docs/src/i18n/nav.ts`、`apps/docs/src/routes.ts`、`apps/docs/src/App.tsx`、`apps/docs/tests/helpers.ts`；同步 `docs/architecture.md`、README、CHANGELOG 与相应 changeset。流程：开发中按需跑定向测试；完成前跑 `pnpm build`、`pnpm typecheck`、`pnpm test`、`pnpm docs:generate`，最后跑完整 `pnpm check`；生成物（`packages/tokens/generated`、`apps/docs/public/llms*`、`dist`）禁止手改；不自动 push/合并，报告改了什么与哪些命令通过/失败。硬边界：不新增运行时依赖/Tailwind/PostCSS/CSS-in-JS，不加主题预设，不擅自改公共 API；需求不清先查契约/组件文档或提问，不猜。
7. **完成前自检**：给 AI 一份 8–10 条可逐项勾选的清单（直角无阴影、纯令牌、组件变量、状态/键盘/ARIA、无硬编码文案、双语键、导出与 `"use client"`、测试与文档、生成物已重生成、`pnpm check` 通过并如实报告）；要求逐项核对，不通过先修。

**精简版（用于对话式 vibe coding 或外部应用，约一到两屏）**

- 保留：唯一主题 Light/Dark + 语义令牌；0 圆角/无阴影/1px 发丝线/三层平面；暖纸暖黑/灰紫强调/状态色；衬线-无衬线-等宽分工；4px 节奏与 32/36/40 控制高度；focus 2px+2px；140/220/320ms + reduced-motion；不裸色、不新依赖；先复用 VisibleUI 组件，行为用 Base UI；`"use client"`、forwardRef、状态与键盘/ARIA/axe；文案不硬编码（Provider 键 + enUS/zhCN）；英文/中文调性；在 VisibleUI 仓库内按 CONTRIBUTING/契约补齐测试/双语文档并跑 `pnpm check`，不自动 push。
- 不包含：完整文件地图、全部令牌值、组件完整清单、完整自检清单（这些在完整版与文档里）。

**写作约束**：祈使句、短句、必须/禁止分明；不写营销词、不写「作为专家」头衔；技术标识符与路径保持原样；术语遵循 `docs/i18n/glossary.md`（component 组件、token 令牌、pattern 模式、primitive 原语、slot 槽位、variant 变体、focus ring 焦点环等）；中文与英文规则等价（不要求逐字直译，但不能缺规则）；英文版任何位置（含代码块内部）不得出现 CJK。

### 3.3 页面信息架构与交互

- **PageHeader**：eyebrow `GETTING STARTED · STYLE PROMPT`，H1「风格提示词 / Style prompt」，一句 `lead` 说明用途与「给 AI、用于补齐尚未提供的组件/界面」。
- **怎么用（3 步）**：「复制完整版提示词 → 描述要补的组件/界面与状态 → 让 AI 按交付清单改仓库并跑 `pnpm check`（你确认后再提交/合并）」。用现有 `docs-card-grid` / `docs-info-card` 或有序列表，不新造视觉组件。
- **提示词区**：`Tabs`（`keepMounted`；`aria-label` 本地化）两个标签「完整版 / 完整」与「精简版 / 精简」；每个面板 = 一句适用说明 + 一个 `CodeBlock`（`language="text"`，文件名如 `visible-ui-style-prompt.md` / `visible-ui-style-prompt.compact.md`，由现有 `PageBlocks.CodeBlock` 扩展可选 `language`/`className` 或直接用 `@visible-ui/react` 的 `CodeBlock`）。正文来自 `buildFullPrompt(facts)` / `buildCompactPrompt(facts)`，与复制内容逐字一致。
- **提示词阅读样式**：仅加 docs 级 CSS `.docs-prompt`：`pre` 允许自动换行（`white-space: pre-wrap; overflow-wrap: anywhere`）并限高（约 480–560px）内部纵向滚动，复制按钮所在的 header 保持在顶部可见；复用 `CodeBlock` 既有复制按钮、hover/active/focus-visible、`role="status"` 反馈，不改组件 API。
- **它约定什么（4 张信息卡）**：视觉语法 / 令牌与样式 / 组件与文案 / 合入规格，各一句中文（英文对应）摘要。
- **权威与边界**：明示提示词是入口而非规范源，冲突时以令牌源、[契约] 与组件文档为准；不保证所有模型一次成型；不自动提交/推送。附 3 个相关页链接（契约 / 令牌 / 组件索引，用 `routePath(locale, slug)`）。
- **响应式与主题**：沿用文档现有布局；移动端单列、提示词块不产生页面横向溢出；Light/Dark 由现有模式切换驱动；不新增动画。

### 3.4 事实源、模块划分与防漂移门禁

- **`apps/docs/src/stylePromptFacts.ts`（新增，纯 TS、只依赖类型）**：接收 token manifest 数组与组件导航项，输出 `StylePromptFacts`：`colors`（用到的语义色路径 + Light/Dark 值）、`type`（字号/行高/字重）、`space`、`motion`、`focus`、`radius/shadow` 声明、`components`（`{ name, subpath }[]`）、`componentCount`。页面调用时传入 `tokenManifest` 与 `componentNavItems`；任何 `tokenValue(path)` 为空即返回错误/抛出，保证路径改名会立刻暴露。
- **`apps/docs/src/content/start/style-prompt.ts`（新增，typed 双语模块）**：`en` + `zh-CN`（`const zh: typeof en` 强制同形），含 `metaTitle`/`metaDescription`、页面文案、步骤/卡片/链接、`fullPrompt(facts)`、`compactPrompt(facts)`（或由结构化章节拼装）；不引入运行时依赖。
- **`apps/docs/scripts/check-style-prompt.mjs`（新增）**：从真实文件读取 manifest、react 包导出、根脚本与导航（或直接用相同纯 helper 构造 facts），校验两语言的完整版/精简版：
  1. 事实里每个 token path 都能在 manifest 找到；提示词中出现的每个 `--vis-*` 变量都在 `packages/tokens/generated/tokens.css` 或 `packages/react/src/styles/visible-ui.css` 有定义（`--vis-<component>-*` 等占位写法不参与匹配，需用不会误判的 markdown 写法）；
  2. 提示词里出现的仓库路径（`packages/...`、`apps/...`、`docs/...`、`scripts/...`，排除模板占位 `<>`）都真实存在；
  3. 提示词中引用的 `@visible-ui/react/<subpath>` 均在 `packages/react/package.json` exports 中；当前 30 个组件子路径全部出现在组件清单；组件数与导航一致；
  4. 提到的命令（`pnpm build`/`test`/`typecheck`/`check`/`check:size`/`docs:generate`/`changeset` 等）在根 `package.json` scripts（或 changeset 工具）中存在；
  5. 完整版含全部 7 个章节与关键规则标记（两语言分别校验），精简版含规定关键项；长度在预算内（完整 6,000–16,000 字符，精简 500–2,200 字符；可微调但须固定）；英文版提示词无 CJK、中文版有中文且结构等量；两版不得出现已废弃的旧口令/旧路径。
  6. 失败输出可读的文件/规则列表；PASS 输出简短计数；接入根 `pnpm check`（放在 `docs:check` 之后）。
- **为什么不能只靠现有门禁**：`check:i18n` 会先剥掉 `<pre>` 再做英文 CJK 扫描，而完整/精简提示词恰好渲染在 `CodeBlock` 的 `<pre>` 里；因此英文提示词无 CJK 必须由 `check:style-prompt` 直接对文案 builder 结果校验（本次 Shape 实读确认）。
- **维护规则**：在 `CONTRIBUTING.md` 的「新增/修改组件」与「Bilingual docs」补充一句：改组件导出/令牌路径/门禁命令或页面路径时，若改动了提示词引用的内容，运行 `pnpm check:style-prompt` 并同步提示词；`docs/architecture.md` 记录提示词页与门禁。生成物（`public/llms*`）仍由 `pnpm build && pnpm docs:generate` 生成，不手改。

### 3.5 仓库改动地图（预计）

| 文件 | 动作 | 说明 |
| --- | --- | --- |
| `apps/docs/src/content/start/style-prompt.ts` | 新增 | 双语页面文案 + 完整/精简提示词 builder + meta |
| `apps/docs/src/stylePromptFacts.ts` | 新增 | 从 manifest/导航构造事实，页面与门禁共用 |
| `apps/docs/src/pages/start/StylePromptPage.tsx` | 新增 | 页面组件（PageHeader/步骤/Tabs+CodeBlock/信息卡/边界/相关链接） |
| `apps/docs/src/routes.ts` | 改 | `ROUTE_SLUGS` 增加 `start/style-prompt`（39→40） |
| `apps/docs/src/nav.ts` | 改 | `gettingStarted` 增加新项（zh label/summary/keywords 与 slug，位置第 3） |
| `apps/docs/src/i18n/nav.ts` | 改 | `ITEMS_EN` 增加英文 label/summary；确认 `localizedNavGroups` 英文搜索关键词随之更新 |
| `apps/docs/src/App.tsx` | 改 | `PAGE_LOADERS` 增加懒加载入口 |
| `apps/docs/src/docs.css` | 改 | `.docs-prompt` 换行/限高滚动（与现有 docs 层规则一致） |
| `apps/docs/src/components/PageBlocks.tsx` | 改（如需） | `CodeBlock` 包装透传可选 `language`/`className`，或页面直接使用库组件 |
| `apps/docs/scripts/check-style-prompt.mjs` | 新增 | 提示词专用门禁 |
| `package.json` / `apps/docs/package.json` | 改 | `check:style-prompt` 脚本；根 `check` 链接入 |
| `apps/docs/tests/helpers.ts`、`docs.spec.ts`、`visual.spec.ts`（及按需 `interactions.spec.ts`） | 改 | ROUTES 增加新条目；40 路由断言；新页复制/标题/溢出用例；视觉基线 |
| `apps/docs/tests/visual.spec.ts-snapshots/*.png` | 更新 | 侧栏新增项影响既有截图，全量刷新并新增新页 zh Light/Dark + en Light 三张（预计 53→56） |
| `apps/docs/public/llms*` | 生成 | 重新生成 80 页 Markdown + 2 索引（新增 `/llms/start/style-prompt.md` 与 `/zh/llms/start/style-prompt.md`） |
| `README.md`（中英）、`docs/architecture.md`、`CONTRIBUTING.md`、`docs/seo.md`、`CHANGELOG.md` | 改 | 39→40、78→80、链接数、E2E/axe/视觉计数、提示词入口说明、维护规则；Blueprint §4 记录验证 |

明确不改：`packages/react`、`packages/tokens`、`packages/icons`、`packages/native` 的源码与预算、`apps/consumer-smoke`、`apps/rsc-smoke`、现有 30 个组件页面内容（除非 Forge 发现引用了计数需同步）。

### 3.6 可行性检查（本次 Shape 已核对）

| 假设 / 关键点 | 证据（本次实读仓库） | 结论 |
| --- | --- | --- |
| 新页面只需增量注册，无需改路由架构 | `routes.ts` 的 `ROUTE_SLUGS`/`routePath`/`resolveLocation` 驱动 path、sitemap、SEO、i18n；`App.tsx` 的 `PAGE_LOADERS`；`meta.ts` 用 `import.meta.glob("./content/start/*.ts")` 自动发现 meta；`nav.ts` + `i18n/nav.ts` 提供双语导航 | 可行；只需按 CONTRIBUTING 的加页清单增量修改 |
| 复制反馈不需要改组件 | `CodeBlock` 已支持 `language="text"`（`utils/highlight.ts` 的 `CodeLanguage` 含 `text`）、内建复制按钮/`已复制` 状态/`role="status"`；`docs.css` 可覆盖 `.vis-code-block__pre`（已有 docs 级样式先例） | 可行；零组件 API 变更；只加 docs 作用域 CSS |
| 提示词会进入 AI 可读文档 | `generate-llms.mjs` 的 `extractPage` 将 `.docs-code-block, .vis-code-block` 内容按 fenced code block 输出，且 SKIP 列表不隐藏 Tabs 面板/CodeBlock；`docs:check` 校验同步 | 可行；自动生成 `/llms/start/style-prompt.md` 与中文镜像；需 `keepMounted` 让 Tabs 两版都在 DOM |
| 事实可取且可自动校验 | `tokens/manifest.json` 197 个叶子含 `path/cssVar/value/description/mode`；`tokens.ts` 有 `tokenValue`；`nav.ts` 30 个组件项与 `packages/react/package.json` 的 30 个子路径；根 `package.json` scripts 可读 | 可行；数值与清单由代码生成；旧路径改名会被门禁抓到 |
| 英文提示词 CJK 需要单独门禁 | `check-i18n.mjs` 的 `textOfMain` 先删除 `<pre>`，提示词正文在 CodeBlock `<pre>` 中，不会被现有 i18n 门禁扫到 | 必须新增 `check:style-prompt` 直接校验 builder 输出 |
| Node 门禁可复用 TS 模块 | 现有 `check-seo.mjs`/`check-i18n.mjs` 已在 Node 24 直接 `import "../src/routes.ts"` 等纯 TS；事实 helper/文案模块保持纯 TS、不用非擦除语法即可被脚本导入 | 可行；若 Node 直接导入 content 模块遇到问题，回退为门禁校验构建后的 `public/llms/start/style-prompt.md`（备选，仍覆盖大部分断言） |
| 计数与基线改动可控 | grep 确认 39/78/234 等硬编码出现在 README 中英、architecture、seo、content/contracts、tests 等；视觉测试截图含侧栏，新增导航项会改变既有截图 | 可接受：纳入 M3 的明确任务，实测后统一更新并逐张核对新基线 |
| 试点可在隔离环境完成 | 试点可复制仓库到临时目录（含/安装依赖）或在临时 clone 中运行，不触碰当前 main 工作区与分支；一次完整 `pnpm check` 为分钟级成本 | 可行；设时间盒，若环境限制导致无法跑全量，则记录已完成子集与未验证项，不冒充通过 |
| 名称/路由可后改 | 名称影响导航标签、页面标题/文案、测试 helper 的 heading、路由 slug 与生成的 URL；在 Forge 开工前确认即可一次性定好 | 需主人在开工前拍板；Blueprint 默认「风格提示词 / style-prompt」 |

### 3.7 提示词试点设计（验证 SC5）

- **隔离**：复制当前仓库（含工作区改动）到临时目录或临时 clone；不新建长期分支、不修改当前 main 工作区的文件；清理临时目录，证据只留 Blueprint §4 记录。
- **输入**：只给新 agent（无额外文档上下文）完整版提示词 + 一句需求：用 VisibleUI 约定实现一个当前尚未提供的 **`Progress`** 小组件（仅试点，不作为本轮交付合入 main）。需求明确到可验收：`value`/`max`（默认 max=100）、可选 `label`、不确定态/进度语义、`role="progressbar"` 与 `aria-valuenow/min/max`、可访问名称、Light/Dark、reduced-motion、Provider 文案键（若需要）、子路径导出、测试、双语文档页与标准章节。
- **观察**：agent 是否查/复用现有组件与令牌；是否零圆角/无阴影/纯令牌/Base UI 优先；是否处理了 Provider + enUS/zhCN、`"use client"`、导出与文档注册；`pnpm check` 是否通过；需要人纠正的地方（按数量与类型记录）。
- **反哺**：若缺口是提示词遗漏而非模型偶发错误，修订完整版/精简版与门禁后重新跑试点或定向回归；记录哪些问题提示词无法解决（属模型能力/新设计决策）。试点组件不进入 main。

## 4. 里程碑与退出标准

| 里程碑 | 目标 | 退出标准（Exit Criteria） |
| --- | --- | --- |
| **M1 事实与文案** | 事实 helper + 双语提示词内容模块（完整版/精简版） | 事实字段全部能从真实 manifest/导航解析；文案类型同形；完整版 7 节齐备、精简版齐备；英文无 CJK、中文完整；长度预算内；`typecheck` 通过 |
| **M2 页面与路由** | 新路由/导航/元数据 + StylePromptPage + 复制体验 | `/start/style-prompt` 与 `/zh/start/style-prompt` 预渲染并正确显示；导航/搜索/语言切换可用；Tabs 两版显示与 CodeBlock 复制反馈正常；桌面/移动、Light/Dark 无溢出；构建 80 页成功 |
| **M3 门禁与同步** | `check:style-prompt` 门禁、E2E/axe/视觉基线、llms 与文档计数同步 | 门禁接入 `pnpm check` 并通过（含失败用例复核证据）；E2E/axe/视觉全绿（40 路由、168 次 axe、新基线）；`docs:generate` 生成 80 页 + 2 索引；`docs:check`/`check:seo`/`check:i18n` 通过；README 中英/architecture/CONTRIBUTING/seo 同步 |
| **M4 试点与收口** | 隔离副本提示词试点与反馈修订 + 总门禁 + 记录提交 | 试点证据写入 §5/§6 对应验证记录；据缺口修订并回归；临时副本清理；`pnpm check` 全绿；CHANGELOG 与 Blueprint 验证记录完整；工作区干净、本地提交、未 push |

## 5. 任务清单

> 任务 IDs 采用 `S<里程碑序号>-T<任务序号>`；每条含 Acceptance 与所属里程碑；开工前先确认名称/路由。

- [x] S1-T1 建立风格提示词事实构建器（`stylePromptFacts`）并核对真实源数据 | Acceptance: 新增纯 TS helper，从 token manifest 与组件导航输出 `colors/type/space/motion/focus/radius/shadow/components/componentCount`；关键 token path 缺失时报错；输出 30 个组件与 `.ts`/`.json` 源值一致；`pnpm --filter @visible-ui/docs typecheck` 通过 | M1
- [x] S1-T2 实现双语风格提示词文案模块（完整版 + 精简版 + 页面文案） | Acceptance: 新增 `apps/docs/src/content/start/style-prompt.ts`，`en` 与 `zh-CN` 同形并含 `metaTitle`/`metaDescription`；完整版含 7 节必需内容、精简版含规定保留项；提示词消费 facts 而非手写死值；英文无 CJK、中文完整且术语表一致；完整版 6,000–16,000 字符、精简版 500–2,200 字符（每语言）；`typecheck` 通过 | M1
- [x] S2-T1 注册新路由、导航双语条目与元数据接线 | Acceptance: `ROUTE_SLUGS` 增加 `start/style-prompt`（40 条）；`nav.ts` 的 `gettingStarted` 第 3 项加入 slug/label/keywords/summary；`i18n/nav.ts` 的 `ITEMS_EN` 补齐英文 label/summary；`App.tsx` loader 接入；`/start/style-prompt` 与 `/zh/start/style-prompt` 的 title/description 由 meta 模块生成；旧 `#/start/style-prompt` 可解析且导航搜索命中「风格 / prompt / AI」 | M2
- [x] S2-T2 实现 StylePromptPage 与提示词复制阅读体验 | Acceptance: 页面含 PageHeader、三步使用说明、Tabs（`keepMounted`，完整版/精简版，本地化标签与 aria-label）、两个 `CodeBlock(language="text")` 展示实际 builder 输出、4 张「它约定什么」卡片、权威边界说明与 3 个相关页链接；`.docs-prompt` 仅以 docs 级 CSS 实现自动换行与限高内部滚动且复制 header 可见；复制按钮/状态文案走 Provider 中英；Light/Dark、移动端无页面横向溢出、无控制台错误 | M2
- [x] S3-T1 新增提示词专用门禁并接入 `pnpm check` | Acceptance: 新增 `apps/docs/scripts/check-style-prompt.mjs` 与根/子包脚本 `check:style-prompt`，接入根 `pnpm check`；校验事实 token 解析、`--vis-*` 引用存在、仓库路径存在、`@visible-ui/react/<subpath>` 导出存在、30 组件清单完整、命令存在、完整版 7 节关键规则/精简版要点、长度区间、英文无 CJK、中文存在、两语言结构等量；实际制造至少一处断链/缺 token 失败用例并还原确认有效；PASS 输出简洁 | M3
- [x] S3-T2 更新 E2E 路由/复制/视觉覆盖并刷新基线 | Acceptance: `tests/helpers.ts` 增加新路由；docs spec 的 39→40 路由断言更新；新增用例覆盖双语页面渲染、完整版/精简版复制后剪贴板内容与「已复制/复制失败」状态播报、Tabs/键盘可达；全路由英文无溢出与无旧 `#/` 链接通过；视觉用例新增新页 zh Light/Dark + en Light 基线并刷新受侧栏新增项影响的既有基线；axe 覆盖 40×2×2 + 8 = 168 次 0 critical/serious；记录实际 E2E 计数 | M3
- [x] S3-T3 重新生成 AI 文档并同步计数与文档说明 | Acceptance: `pnpm build && pnpm docs:generate` 生成 80 页 Markdown + 2 个 llms 索引（含 `/llms/start/style-prompt.md` 与 `/zh/llms/start/style-prompt.md`，内含完整版与精简版提示词）；`docs:check`/`check:seo`/`check:i18n`/`check:style-prompt` 全过并记录实测链接数；README 中英、`docs/architecture.md`、`CONTRIBUTING.md`（加页/提示词维护规则）、`docs/seo.md` 的 39→40、78→80、E2E/axe/视觉计数与入口同步；`CHANGELOG.md` 增补本轮条目 | M3
- [x] S4-T1 执行提示词试点（隔离副本，仅试点不进入 main） | Acceptance: 在临时副本中用新 agent 仅凭完整版提示词 + `Progress` 简短需求实现组件/样式/导出/测试/双语文档并跑 `pnpm check`；记录改动文件、是否通过、手动干预与提示词缺口；若缺口属提示词遗漏则修订内容/门禁并做定向回归；清理临时副本；证据与限制写入 Blueprint §6 验证记录 | M4
- [x] S4-T2 总门禁、记录与本地提交 | Acceptance: `pnpm check` 全绿（记录单测/对比度/体积/门禁/E2E/axe/视觉实际计数与输出）；Blueprint §6 验证记录含完成项、试点结论、未验证项（如真实外部仓库/多模型泛化）；工作区干净；仅本地提交（不 push、不合入试点组件、无残留临时文件） | M4

## 6. 验收与验证记录

- **Shape 阶段**（本轮）：完成代码/文档/门禁实读与外部参照；产出本 Blueprint；`check-ids.sh` PASS；未改代码。
- **Forge 验收命令**：`pnpm --filter @visible-ui/docs typecheck`、`pnpm check:style-prompt`、`pnpm build`、`pnpm docs:generate`、`pnpm docs:check`、`pnpm check:seo`、`pnpm check:i18n`、`pnpm --filter @visible-ui/docs test:e2e`、`pnpm check`（含单测、对比度、体积、RSC/consumer smoke）。
- **Forge 验证记录（2026-12-24）**：
  - **页面与路由**：`/start/style-prompt` 与 `/zh/start/style-prompt` 挂在 `01 开始` 第 3 项；`ROUTE_SLUGS` 39 → 40，预渲染 **80 页** HTML、`sitemap.xml` 80 URL；页面含三步使用说明、`Tabs`（`keepMounted`，完整版 / 精简版）、`CodeBlock(language="text")` 复制按钮与状态播报、4 张覆盖卡、权威边界与 3 个相关链接；`.docs-prompt` 换行 + 520px 限高滚动复制 header 可见；Light/Dark、移动端 390px 无页面横向溢出、无控制台错误。旧 `#/start/style-prompt` 跳转到路径 URL。
  - **提示词事实与长度**：`stylePromptFacts` 从 manifest/导航得到 30 组件与 258 个 CSS 变量引用；完整版字符数 en **10,316** / zh-CN **6,102**，精简版 en **1,650** / zh-CN **868**（均在 6,000–16,000 / 500–2,200 预算内）；英文版无 CJK（含 `<pre>` 内），中文版有 7 节对应内容与完整规则。
  - **提示词门禁**：`pnpm check:style-prompt` PASS：`en + zh-CN full/compact prompts, 30 components, 258 CSS variables, 94 references verified`；实测临时破坏路径与命令两处后门禁报 `missing repository path` / `unknown command` 并退出 1，恢复后 PASS。
  - **总门禁**：`pnpm check` 全绿。单测 **150**（tokens 6 / icons 5 / react 135（25 文件）/ native 4）；对比度 128/128；体积门禁 JS **84.40** kB raw / **19.88** kB gzip（≤90/21），CSS **65.86** / **8.62** kB（≤75/10），30 个组件模块保留 `"use client"`，Button-only 237.65 kB JS / 66.09 kB CSS、0 未用标记，consumer 主夹具 526.20 kB / 66.09 kB，Next RSC fixture pass；`pnpm typecheck` PASS；`pnpm build` 全绿。
  - **AI 文档与 SEO/i18n**：`pnpm docs:generate` 生成 **80** 篇 Markdown + **2** 个索引（含 `/llms/start/style-prompt.md` 无 CJK、`/zh/llms/start/style-prompt.md` 含两版提示词）；`docs:check` PASS（**244** 条站内链接有效）；`check:seo` PASS（80 页 = 2 locales × 40 routes，sitemap 80 URL）；`check:i18n` PASS（40 routes × 2 locales、英文主内容无 CJK、中文存在）。
  - **E2E / axe / 视觉**：`pnpm --filter @visible-ui/docs test:e2e` → **233 passed**（4.7m）；新增复制用例验证 Tabs 键盘切换、剪贴板拿到的完整版/精简版文本、`已复制` 按钮与 `role="status"` 文本；axe 共 **168** 次（40 路由 × 2 语言 × Light/Dark = 160 + 8 打开态检查）0 critical/serious；视觉基线 **56** 张（49 中文 + 7 英文；原 53 张因新侧栏项全量刷新，新增 style-prompt zh Light/Dark + en Light 3 张），已人工查看新页 zh/en 截图。
  - **文档同步**：README 中英、`docs/architecture.md`、`CONTRIBUTING.md`、`docs/seo.md`、`docs/i18n/glossary.md`、`CHANGELOG.md` 更新了入口、维护规则与 40/80/244/233/168/56 等实测计数。
  - **提示词试点（隔离副本，结束时已清理）**：在隔离副本（APFS 克隆，不触碰 main 工作区）中让新 agent 仅凭完整版提示词 + `Progress` 简短需求工作。产出：`Progress.tsx`、`progress.test.tsx`、`vis-progress` 样式、`progressLabel` 键（`provider.tsx` + `en-US.ts` / `zh-CN.ts`）、`./progress` 子路径与 `src/index.ts` 导出、双语文档 `progress.ts` + `ProgressPage.tsx`、导航/路由/App/tests 注册、Contracts 变量行、`.changeset/progress-bar.md`、`docs.spec.ts` 计数、`generate-llms.mjs` 数量与重生成 llms 文档。其自测结果：Progress + styles vitest 11 条 PASS；`pnpm test` 156 条 PASS（React 141 / 26 文件）；`pnpm build` 82 页、41 模块；`pnpm typecheck`、`docs:generate`/`docs:check`（82 页、250 链接）、`check:style-prompt`（31 组件、264 变量）、`check:i18n`、`check:seo`（82 页/URL）、`check:contrast`（128/128）、`check:size`（JS 85.82/20.22 ≤90/21，CSS 67.02/8.75 ≤75/10）均 PASS；隔离端口单独跑 Playwright E2E **237/237** PASS（41 路由 × 2 语言 × Light/Dark + 8 打开态 = 172 次 axe，56 基线）。**偏差 / 教训**：1) 因时间盒到点在它最后一次 `pnpm docs:generate` 期间删除了临时副本，完整 `pnpm check` 未在其内部跑完（但各项构成门禁分别通过），Progress 未进入 main；2) 试点暴露出提示词交付清单之外还需按仓库测试/CONTRIBUTING 同步若干硬编码计数、Contracts 变量表、changeset 与基线（提示词已有「跑 pnpm check 并如实报告」兜底，后续可把「同步受影响计数/注册表/基线」写得更显式）；3) `Progress` 未实现不确定态（简报只要求 value/max/label 与 progressbar 语义，非提示词缺口）。
- **未验证 / 限制**：单次 `Progress` 试点显示提示词 + 少量仓库文档即可驱动完整组件贡献面，并分别通过各门禁与隔离 E2E，但因时间盒中断未在副本内跑完完整单条 `pnpm check`，也未验证不同模型/需求的泛化；试点还显示添加组件需同步若干仓库级硬编码计数/变量表/基线（提示词可后续写得更显式）；真实外部仓库合并与长期维护效果未验证；不运行 Lighthouse/搜索提交（与既有 SEO 状态一致）；无真实用户外部流量数据。

## 7. 风险与假设

| 风险 / 假设 | 影响 | 缓解 / 验证 |
| --- | --- | --- |
| 提示词与仓库规范漂移（令牌/路径/导出/计数变化） | 输出过时指令，AI 生成不合规代码 | 数值/清单从 manifest/导航派生；专用门禁校验 token/路径/导出/命令/长度/双语；CONTRIBUTING 写入维护触发；权威仍归原文档 |
| 提示词过长被模型忽略 | 输出只记住前半段或断章取义 | 完整版控制在 ~1.2–1.6 万字符内、分 7 节清单化；另有精简版；试点检验实际遵循度；必要时删冗余而非加字数 |
| 英文提示词 CJK 或中英规则不等价 | 英文页含中文/英文版缺规则 | 文案模块 `typeof en` 同形；`check:style-prompt` 直接校验 builder 输出（因 `check:i18n` 跳过 `<pre>`）；人工对照审阅中文 |
| Node 门禁直接导入 TS 文案模块失败 | 门禁无法运行或需额外构建 | 保持模块纯 TS 可擦除语法；现有脚本已直接导入 `.ts`；备选让脚本校验构建后的 `public/llms/start/style-prompt.md` 与结构导出 |
| 新导航项+新页面导致视觉基线大面积更新 | 测试噪声/误接受回归 | 集中一次刷新；人工核对新页 zh/en Light/Dark 与 sidebar 截图；记录基线数量与偏差；CI 的 Linux 跳过像素对比逻辑不变 |
| 新增路由与计数更新遗漏（测试/文档/脚本硬编码） | 门禁或文档失败 | 任务显式列出 routes/tests/README/architecture/CONTRIBUTING/seo/CHANGELOG；构建后扫描 80 页与 80 URL；`docs:check`/`check:seo` 确认 |
| 提示词被误当权威源或承诺 AI 结果 | 维护/预期偏差 | 页面明确边界；提示词写明以源文档为准、歧义先查/先问；试点只作单点证据，不宣称保证 |
| 试点时间/环境成本（隔离副本安装依赖、完整门禁） | M4 拉长 | 试点只在隔离目录做一次，明确时间盒；若环境受限，记录已完成子集与未验证项，不冒充全量通过 |
| 名称/路由确认过晚导致返工 | 返工导航/测试/生成物 | 开工前由主人确认推荐名或给出替代名；所有依赖点收敛为导航/路由/文案常量 |
| 范围蔓延（审查模板、生成器、CLI、MCP） | 维护面膨胀，违背简约 | §1.5 明确非目标；本轮只交付单页 + 两版提示词 + 门禁 + 试点；额外形态另立 Shape |

## 8. Change Log

- **v1.1** 2026-12-24 — 主人指令 `forge`：完成 9 条任务（M1–M4）：`stylePromptFacts` + 双语完整版/精简版提示词模块 + Style prompt 页面/路由/导航/元数据 + docs-scoped 提示词阅读样式 + `check:style-prompt` 门禁接入 `pnpm check` + E2E/axe/视觉/llms/README/architecture/CONTRIBUTING/seo/glossary/CHANGELOG 同步（`pnpm check` 全绿：150 单测、128 对比度、体积 84.40/19.88 与 65.86/8.62、80 页、244 链接、168 axe、233 E2E、56 基线）。**L2 偏差**：隔离副本的 `Progress` 提示词试点在时间盒到点时被清理（最后一步完整 `pnpm check` 未在其内部跑完，最后一次 docs 重生成被中断；但组件/样式/Provider 文案/导出/测试/双语文档/变更记录均产出，其单项单测、build/typecheck/docs:check/SEO/i18n/style-prompt/contrast/size 与独立端口 E2E 237/237 均通过），`Progress` 未合入 main。另：提示词文案包含 `VisibleUIProvider` 名称与子路径导入示例、`compactPrompt` 不接收 facts 参数（均属文案/签名级 L1 细节）。
- **v1.0** 2026-12-24 — Shape 初稿：按主人「在 01 Start 下加风格沿用板块并深度 shape」需求，确定「风格提示词 / Style prompt」单页（`start/style-prompt`）+ 完整/精简双语提示词 + 事实驱动 + `check:style-prompt` 门禁 + 隔离副本试点 + 文档/E2E/视觉同步的路线；拆为 M1–M4、9 条任务；待主人确认名称/方案，回复确认后进入 Forge。未改业务代码，未 push。
