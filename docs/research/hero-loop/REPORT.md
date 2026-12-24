# Visible Field：首页电影级循环动效研究（REPORT）

> 日期：2026-12-24 · 类型：设计/技术调研（recon · vertical + quick）· 交付：VisibleUI 文档站首页 hero 背景循环
> 证据账本：[`EVIDENCE.md`](EVIDENCE.md)

## 0. 决策问题卡

- **问题**：如何为 VisibleUI 首页做一个「电影级、持续循环、品牌专属」的 hero 动效，而不是把 Raycast 的霓虹渐变/光栅模板直接套在暖纸与直角发丝线的编辑式系统上？
- **要做的决定**：采用哪种视觉母题（generic mesh / 粒子 / CSS 渐变 / 自研 WebGL 光场）、如何实现无缝循环、如何做到「像 VisibleUI」而不是像另一个品牌，以及性能与无障碍的硬合同。
- **范围**：包含 hero 背景视觉语言、循环机制、指针交互、主题/无障碍/性能合同；不含引入 Three.js/Unicorn Studio/视频资源，不含重做整站动效。
- **维度**：品牌母题与辨识度 / 视觉质感 / 循环无缝性 / 交互性 / 性能与电量 / 无障碍与合规 / 可维护性。
- **证据门槛**：Raycast hero 至少两个独立间接描述（实际 WebGL 源码不可得，标注为二手观察）；循环/动效最佳实践取一手开源 skill 文档与 W3C/web.dev 规范；性能/无障碍以本仓库实测为据。
- **让结论改变的条件**：发布后真实低端设备帧率明显不达标，或 WebGL 在实际受众中大面积不可用，或视觉评审认为背景抢过标题可读性。

## 1. 结论先行

**做「Visible Field / 显影力场」，不照搬 Raycast。**

- **答案不是渐变，而是「四条正在显影的墨带」**：VisibleMark 是四条由宽到窄、中心下凹的四带翼形；hero 背景用同一几何生成四条缓慢流动的丝带，配 1px 发丝轮廓线（印刷/测量感）与柔和墨色体积光。指针像柔焦光圈：靠近时丝带被轻轻拉向指针、轮廓变清、灰紫强调色泛起；另有一道 24 秒一次的光扫慢慢越过丝带。
- **Raycast 值得学的是「克制 + 层次 + 响应」而不是它的霓虹**：Raycast hero 背景被描述为 blinds/百叶窗式渐变、简单形状、克制运动、光标响应；其站点的 `.heroBackground` 是客户端渲染。VisibleUI 的品牌是不可交换的：暖纸/暖黑、0 圆角、发丝线、灰紫强调、编辑排印。因此保留「ambient loop + pointer response + 层次光」的机制，把材质换成 VisibleUI 自己的墨/纸/丝带/发丝线，避免宽色域霓虹、玻璃、圆角发光卡片。
- **无缝循环是数学约束，不是目测**：所有时间函数只使用相位 `uPhase = 2π · (t mod 24s) / 24s` 的正整数倍（sin/cos 的 1/2/3 次谐波）；颗粒/抖动以 24 阶离散相位重排，`phase` 回卷时逐像素闭环。
- **「毕业设计」级工程合同**：单文件零依赖 WebGL1 fragment shader；颜色只从 CSS 语义令牌（`--vis-color-bg-canvas` / `--vis-color-fg-primary` / `--vis-color-accent-default`）读取并随 Light/Dark 切换；DPR 上限 2；离屏/隐藏标签页/Rect 离屏时停帧；`prefers-reduced-motion` 渲染一张确定性静态帧；WebGL 不可用/上下文丢失有静默降级与恢复；保持 `canvas` `aria-hidden`，不进入无障碍树。**产品决定**：不设可见的暂停/播放控件（右上角按钮已按主人要求移除）；因此 WCAG 2.2.2 的显式暂停机制不再提供，仅保留 reduced-motion 静态帧——这是本版已知的无障碍取舍，若未来需要严格合规可重新引入一个不明显干扰的暂停机制。
- **验证**：Chrome 159/macOS 实测 WebGL 运行、双主题颜色切换、循环帧变化、reduced-motion 静态帧、axe 0 critical/serious；`prefers-reduced-motion` 下视觉基线用固定 phase 保持确定性。**未验证**：真实低端移动设备/无 GPU 环境的帧率与电量，Safari/Firefox 人工观感，WebGL 上下文恢复的真实触发（代码路径已实现但只测了正常路径），以及跨模型/跨屏的「电影级」主观评价。

## 2. 外部参照拆解（2026-12-24）

| 来源 | 类型 | 关键事实/观点 | 可迁移 / 不可照搬 |
| --- | --- | --- | --- |
| Raycast 首页 HTML（`raycast.com`，2026-12-24 抓取） | 一手页面（客户端渲染，未含 shader 源码） | hero 中存在空 `.H3BVAa_heroBackground` 容器；品牌导航/hero 文本/键盘图均在 HTML 中；背景由客户端脚本填充 | 只把它作为「hero 背景是独立层，不阻塞文案语义」的结构证据；不把它的视觉当成标准 |
| Bolt 博客（2026-03-04） | 二手教程/观察 | Raycast hero 背景「blinds/gradient feel: simple shapes, elegant motion, strong sense of restraint」；使用 Unicorn Studio 模板（gradient maps/noise/shape/blinds）；强调 ambient + cursor response、低干扰 | 学「克制、简洁形状、环境运动 + 指针响应」；不引入 Unicorn Studio/运行时依赖 |
| Hero Gallery / Ripplix 等目录描述（搜索结果摘要） | 二手观察（低置信） | Raycast hero 用红调面板分层脉动、光跟随指针，形成强对比 | 仅作「指针响应和非对称光带是 Raycast 记忆点」的方向验证，不引用为精确实现事实 |
| Scrolltide Shaders Skill（GitHub README） | 一手开源 skill 文档 | 单文件 fragment shader；「a picture, not an effect」；seamless loop 用整数倍时间推进 + 整数格 hash；grain + dither；reduced-motion 静态帧；离屏暂停；DPR 上限；上下文丢失重建；`shadercheck` 用暂停时钟验证 loop 接缝 | 采用其循环/停帧/静态帧/DPR/降级合同；不照搬其「silk/aurora 五色阶」家庭样式 |
| iart motion-background SKILL（GitHub） | 一手开放规范 | 慢运动（8–30s 长循环）、低对比、内容可读优先；sin/cos 相位闭环；`prefers-reduced-motion`、离屏/隐藏暂停；DPR 上限 2；CSS 能解决时不强行上 shader | 直接作为设计/工程清单；背景必须低于内容层级 |
| W3C WCAG 2.2 Understanding SC 2.2.2 | 一手标准解释 | 自动开始、持续 >5s 且与其他内容并行的运动内容，必须提供暂停/停止/隐藏机制（除非必要）；「仅 hover/focus 时暂停」不算 | 必须提供显式暂停控制，不能只依赖 reduced-motion 或鼠标悬停 |
| web.dev: prefers-reduced-motion | 一手规范说明 | 通过 `matchMedia` 在 JS 中监听偏好并停止动画；动态偏好可改变 | 监听媒体查询变化，渲染静态帧而非删掉画面 |

### 横向模式矩阵

| 方案 | 品牌契合 | 质感上限 | 循环/性能 | 维护成本 | 结论 |
| --- | --- | --- | --- | --- | --- |
| 通用 mesh gradient / aurora（Raycast 同款色系） | 低：霓虹/玻璃与纸墨编辑风冲突 | 高但同质化 | GPU 可控 | 低（模板） | 否：像别家产品 |
| CSS 多层渐变/位移动画 | 中：可做单色但难有体量感 | 中：平面、无墨色深度，视觉易「网页模板」 | 最轻 | 低 | 否：达不到「电影级」与实时响应 |
| Canvas 2D 粒子/星座 | 低：科技粒子非编辑语言 | 中 | CPU 成本随粒子增长 | 中 | 否：与四带标志无关 |
| **自研 WebGL「Visible Field」** | **高：四带母题 + 墨/发丝线 + 令牌色** | **高：体积墨带、轮廓线、光扫、指针光圈、颗粒** | **单全屏 quad；相位闭环；停帧/上限/降级** | 中（单文件 shader + 组件） | **主选** |
| 预渲染视频/WebM 循环 | 中：可控但不可交互 | 高 | 首屏资源大、不可随主题/指针响应、暂停成本高 | 中 | 否：违背轻文档站与实时主题 |

## 3. 视觉概念：Visible Field（显影力场）

**一句话**：四带标志不是被贴在 hero 上的 logo，而是变成了正在缓慢显影的墨带；标题、按钮与统计仍然是最清晰的一层。

1. **四带几何（VisibleMark）**：四条水平丝带，顶部最宽、向下递减、中心轻微下凹；`y_i = base_i - dip·e^{-x²/0.55} + 谐波波列`。四条带以 1/2/3 次整数相位谐波缓慢波动，像纸面下有四层墨在呼吸。
2. **墨与发丝线**：每条带由柔和的高斯墨晕 + 一条像素级锐利轮廓线 + 一条更淡的内轮廓构成；不出现渐变按钮/圆角卡片，只有「墨的体积」与「测量的线」。
3. **指针光圈（Aperture）**：指针位置产生局部柔和吸引，丝带在水平邻近处向指针靠拢、轻微变厚，轮廓线与灰紫强调色在光圈内变亮；空闲时指针位置也做 24 秒周期的微小漂移，不依赖鼠标也活着。
4. **光扫（Sweep）**：一道横向柔光每 24 秒扫过丝带一次，赋予「显影/校准」的时间叙事。
5. **颜色来自令牌**：`--vis-color-bg-canvas`、`--vis-color-fg-primary`、`--vis-color-accent-default` 在运行时由浏览器解析后传入 shader；Light 是暖纸上的淡墨与灰紫glint，Dark 是暖黑上的柔和亮带与紫光。`data-mode` 切换即时重读令牌，无硬编码色值。
6. **画框**：hero 变成一张带 1px 发丝线的「封面版」，负边距出血但内容保持与正文列对齐；移动端全宽出血、去除左右框线。背景场有上下/左右 soft fade，标题在左上保留低干扰区。
7. **颗粒与防色带**：每像素 hash 颗粒叠加 24 阶循环重排，既是印刷质感也是 8-bit 通道的 dither；幅度约 1/255–1.4/255，保证浅色区域不出现色带。

## 4. 无缝循环与工程合同

### 4.1 循环数学

- 周期 `T = 24s`，`uPhase = 2π · ((phase + dt/T·2π) mod 2π) / 2π`。
- 所有时间项均为 `sin(k·uPhase + spatial)` / `cos(k·uPhase + spatial)`，`k ∈ {-2,-1,1,2,3}`；无裸 `uTime`、无随机时间累积。
- 点光源/指针漂移：`ptr = pointer + (0.09 sin(uPhase), 0.045 cos(uPhase))`，周期闭环。
- 粒子/颗粒：`stepIndex = floor(uPhase/2π · 24)`，每阶确定 hash，`stepIndex` 在 24→0 时与空间重新播种，循环闭合。

### 4.2 交互与无障碍

- **无可见控件**：按产品要求，hero 右上角不放暂停按钮；`HeroField` 只渲染 `aria-hidden` 的 canvas。
- **WCAG 2.2.2 取舍（已知）**：原实现曾提供键盘可达的暂停/播放按钮以满足「自动运动超 5 秒须可暂停」；按主人要求移除后，显式暂停机制不再存在，仅以 `prefers-reduced-motion` 静态帧作为无障碍降级。此项记录为已知缺口，不宣称 WCAG 2.2.2 合规。
- **减少动效**：`prefers-reduced-motion: reduce` 时只画 `STATIC_PHASE=1.15` 的一张静态帧，不启动 rAF；监听偏好动态变化。
- **离屏/隐藏**：`IntersectionObserver`（rootMargin 80px）与 `visibilitychange` 停止 rAF；回到视口/标签可见时恢复。
- **指针**：只监听被动 `pointermove`/`pointerleave`，忽略触摸指针；不阻止滚动。
- **Canvas 语义**：canvas `aria-hidden="true"`；文案/标题仍是真实 DOM；轴测/对比度仍由 DOM 文本保证。WebGL 失败时 `data-hero-field="unavailable"`，页面回到纯纸面。
- **主题**：通过 `getComputedStyle(canvas)` 读 token，不写裸色；主题切换在下一帧重读并 redraw。
- **眉题位置**：`REACT COMPONENT LIBRARY · V0.5` 从标题上方移至 hero 右下角并淡化（tertiary 色 + 0.7 透明度）。

### 4.3 性能与降级

- 单全屏三角形（两个三角形 6 顶点）绘制一次 fragment shader；无额外依赖、无纹理、无后处理 FBO；每帧只写少量 uniform。
- `devicePixelRatio` 上限 2；本页桌面 hero 实测 CSS 尺寸约 990×271，DPR 2 时约 1.07M 像素。
- 避免布局抖动：ResizeObserver 只改 canvas 尺寸，不读写 DOM 其他属性；GPU 不可用/编译失败/上下文丢失静默降级；恢复时重建 program/buffer/vertex attrib。
- 测试确定性：visual 测试将 overview 相关用例切到 reduced motion（静态帧），保证截图可重复；普通 E2E 在 WebGL 可用时验证帧变化与无可见控件，WebGL 不可用时允许回退为 unavailable 而不误报。

## 5. 落地清单

- `apps/docs/src/components/HeroField.tsx`：WebGL 生命周期、shader、reduced/offscreen/visibility/context-loss、token 读取、Canvas DOM（无可见控件）。
- `apps/docs/src/pages/start/IntroductionPage.tsx`：hero 内挂载 `<HeroField>`；标题保留四带显影入场；眉题移至右下角。
- `apps/docs/src/docs.css`：hero 画框出血布局、canvas 渐显、右下角淡化的眉题、移动端出血；`prefers-reduced-motion` 已有标题规则。
- tests：`docs.spec.ts` 新增 Visible Field 循环帧变化 / 无可见控件 / reduced-motion 静态帧用例；`visual.spec.ts` 的 overview/English/mobile 截图使用 reduced-motion 静态帧并更新基线。

## 6. 未解问题与后续验证

1. 真实低端设备（集显/省电模式/移动 Safari）帧率与电池：补一次 `requestAnimationFrame` 帧时间采样与动态降频（如连续帧超 20ms 自动降 DPR/帧率）；本轮未测。
2. WebGL 上下文恢复只走代码路径；可用 `WEBGL_lose_context` 扩展做一次自动化注入测试。
3. 偏好的「电影感」仍是主观评审项：可对其他品牌（Stripe/Linear/Vercel）的 shader 做更细的纵向拆解，或做 2–3 个 shader 参数变体 A/B；本轮先交付可循环、可降级、可 reduced-motion 的完整版本。WCAG 2.2.2 显式暂停缺口见 §4.2。
4. 产品需求若扩展到「所有 hero 通用背景」，再把 Visible Field 抽成组件/资产；当前仅在 docs 内部，避免影响 package 体积门禁。
