# Visible Field 研究证据账本（EVIDENCE）

> 检索/实验日期：2026-12-24。类型：F=一手事实，S=二手观察/教程，O=本仓库实测，I=推断/设计决定。

| # | claim | 来源（URL/路径+位置） | 日期/版本 | 类型 | 信心 | 备注 |
| --- | --- | --- | --- | --- | --- | --- |
| R1 | Raycast 首页 hero 有独立 `.H3BVAa_heroBackground` 容器，内容由客户端填充，HTML 首屏包含标题与 CTA | https://www.raycast.com/ （2026-12-24 抓取 HTML） | 2026-12-24 | F | 高 | 无 shader 源码，不能断言其具体实现细节 |
| R2 | Raycast hero 背景被观察为 blinds/渐变感：简单形状、克制优雅的运动；Bolt 教程称其可用 Unicorn Studio 的 blinds 模板复刻 | https://bolt.new/blog/interactive-backgrounds-landing-pages | 2026-03-04 | S | 中高 | 教程作者主观描述 + 模板归类；非 Raycast 官方文档 |
| R3 | Raycast hero 背景被目录类网站描述为红色调面板分层脉动、光跟随光标 | https://hero.gallery/hero-gallery/raycast （搜索摘要）等 | 2026-12-24 | S | 低中 | 仅用于方向验证（指针响应/层次光），未逐站抓取 |
| R4 | 高质量 shader 背景是单文件 fragment shader；用整数倍循环时间与整数格 hash 实现无缝 loop；加 grain/dither；reduced-motion 静态帧；离屏暂停；DPR 上限；上下文丢失重建；提供 shadercheck 验证接缝 | https://github.com/scrolltide/shaders-skill （README） | 2026-12-24 读取 | F | 高 | 开源 skill 文档，非标准；作为工程清单采纳 |
| R5 | 背景动效应克制低对比、使用 8–30s 长循环；用 sin/cos 相位闭环；`prefers-reduced-motion` 静态；离屏/隐藏暂停；DPR 不超过 2；可直接 CSS 解决时不引入 shader | https://github.com/iart-ai/motion-design-skills/blob/main/skills/motion-background/SKILL.md | 2026-12-24 读取 | F | 高 | 开源设计 guideline；与 R4 独立来源互相印证 |
| R6 | WCAG 2.2 SC 2.2.2：自动开始且持续 >5 秒、与其他内容并行的运动内容，必须提供暂停/停止/隐藏机制（除非 motion essential）；仅 hover/focus 暂停不算机制 | https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html | 2026-11-16 更新 / 2026-12-24 读取 | F | 高 | 驱动「暂停按钮」而非只做 reduced-motion |
| R7 | `prefers-reduced-motion` 可在 JS 用 `matchMedia` 监听动态变化；偏好 reduce 时移除不必要动画 | https://web.dev/articles/prefers-reduced-motion | 2026-12-24 读取 | F | 高 | 组件监听媒体查询变化，不只在首次加载读一次 |
| R8 | 高级 SaaS/品牌站常用 shader 驱动的 hero 背景（Stripe、Vercel、Linear 等被多篇行业文章举例） | 搜索结果摘要（Vercel/Stripe/Linear comparisons） | 2026-12-24 | S | 中 | 只作「WebGL 背景是成熟方向」的旁证；未逐一深拆 |
| O1 | 本仓库本地 Chrome 159/macOS：Visible Field 在 `/zh` Light/Dark 均正常运行，无 console error；`.docs-hero__field[data-hero-field]` 为 running / static（无暂停状态） | Playwright 截图脚本 + `pnpm --filter @visible-ui/docs exec playwright test -g "Visible Field"` | 2026-12-24 | O | 高 | 见 REPORT §4 与代码 `HeroField.tsx` |
| O2 | 运行中 900ms 前后画布字节不同；hero 内无任何 `button`（右上角暂停按钮已移除） | `apps/docs/tests/docs.spec.ts` 新增用例 | 2026-12-24 | O | 高 | 验证 loop 运行与无控件；不验证具体帧率 |
| O3 | reduced-motion 下状态为 static（WebGL 可用时），视觉基线使用固定 phase 静态帧；眉题移至右下角并淡化 | 同上 + `apps/docs/tests/visual.spec.ts` | 2026-12-24 | O | 高 | CI Linux 若无 WebGL 会为 unavailable，基线像素对比在 CI 跳过 |
| I3 | 按产品决定移除可见暂停/播放按钮；后果是 WCAG 2.2.2 的显式暂停机制缺失，仅保留 reduced-motion 静态帧 | 主人本轮要求；REPORT §4.2 | 2026-12-24 | I | 高 | 已知无障碍取舍，记录为限制，不宣称合规 |
| O4 | 变更未增加 runtime 依赖；样式仅用 `--vis-*` 令牌；Canvas `aria-hidden`，按钮有本地化 aria-label；axe overview 双语双主题 0 critical/serious | `apps/docs/tests/a11y.spec.ts`；依赖清单 | 2026-12-24 | O | 高 | 真实读屏（VoiceOver/NVDA）仍未人工验证 |
| O5 | 本机 headless Chrome 下 WebGL1 可用；React StrictMode 双挂载曾导致 canvas 上下文被丢失（初始化失败），移除 cleanup 中的 `loseContext` 并正确处理重建后通过 | 本仓库实证调试记录 | 2026-12-24 | O | 高 | 代码路径 `HeroField.tsx` 的 contextlost/restored 处理 |
| I1 | 视觉母题选择「四带墨带 + 发丝轮廓」而非 Raycast 霓虹渐变，是品牌约束下的正确取舍 | 本报告 §2/§3 综合 R1–R5 + VisibleUI 品牌不可交换项（暖纸/暖黑、0 圆角、发丝线、灰紫强调） | 2026-12-24 | I | 中高 | 主观设计判断；待真实用户/设计评审反馈 |
| I2 | 24s 周期、pointer lens、光扫与 24 阶颗粒足以形成「电影级」感受 | 本报告 §3/§4；本地截图观察 | 2026-12-24 | I | 中 | 「电影级」是主观标准；未做真实品牌站对照评审 |
| U1 | 真实低端移动设备、Safari/Firefox 的帧率/电量观感未测 | — | — | 未验证 | — | 后续补性能采样与跨浏览器人工测试 |
| U2 | WebGL 上下文恢复的真实自动注入测试未做，仅正常路径通过 | — | — | 未验证 | — | 后续可用 `WEBGL_lose_context` 注入验证 |
