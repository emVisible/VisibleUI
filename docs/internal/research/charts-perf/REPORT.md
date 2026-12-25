# VisibleUI Charts 性能基准报告

> 日期：2026-12-24 · 类型：Forge 验证记录（MP-T11 / MP-T17 / MP-T16）
> 数据：[`results.json`](results.json)（由 `pnpm --filter @visible-ui/charts bench` 生成；基线 `packages/charts/bench/baseline.json`）
> 环境：v24.22.0 · darwin arm64 · Apple M4 · 10 核 · 单线程同步基准（`performance.now()`，先预热再取平均）
> 说明：只记录本机实测；未测项目单列，不外推到低端设备、真机或浏览器帧率。

## 1. 测得的基线

| 用例 | 平均耗时 | 迭代 | 备注 |
| --- | ---: | ---: | --- |
| line-100-points-downsampled | 0.1755 ms | 400 | sceneNodes=58 · scenePoints=100 |
| line-1000-points-downsampled | 1.207 ms | 80 | sceneNodes=64 · scenePoints=1000 |
| line-10000-points-downsampled | 13.7254 ms | 18 | sceneNodes=49 · scenePoints=1160 |
| line-10000-points-raw | 16.9506 ms | 6 | sceneNodes=49 · scenePoints=10000 |
| downsampling-vs-raw-core-time-ratio-10000 | 1.23 ms | 1 | rawPoints=10000 · sampledPoints=1160 · pointsReduction=88% |
| bar-20-categories-two-series | 0.0677 ms | 600 |  |
| bar-100-categories-two-series | 0.1403 ms | 160 |  |
| donut-3-slices | 0.0077 ms | 1000 |  |

## 2. 渲染器阈值证据（`SVG_PRIMITIVE_BUDGET = 600`）

| 数据 | Scene 节点 | 图元点 | 总数 | `chooseRenderer` |
| --- | ---: | ---: | ---: | --- |
| line-100 | 58 | 100 | 158 | svg |
| line-1000 | 64 | 1000 | 1064 | canvas |
| line-10000 | 49 | 1160 | 1209 | canvas |
| line-10000-raw-total | 49 | 10000 | 10049 | canvas |

- 100 点折线（含网格 / 坐标轴 / 数据线 / 总结）落在 SVG 预算内；1,000 点与 10,000 点（即使 LTTB 降到约 1,160 点）超过 600 图元预算，自动使用 Canvas 2D。
- 该预算来自 Scene 规模实测而不是猜测：`line-100` / `line-1000` / `line-10000` 的实测 Scene 图元数直接支撑 600 的切分点；调整预算必须同步更新基线并说明依据。

## 3. 发现（如实记录）

1. **降采样的收益在输出规模而不是 Core 构建时间**：10,000 点原始构建平均约 16.95 ms（6 次迭代，噪声较大），启用 LTTB（降到约 1,160 点）约 13.73 ms，比值约 1.23×——降采样同时减少了交给渲染器的点数 **88%**，但单次 raw 样本少，不能把 1.23× 当成稳定加速承诺；可以确认的收益是渲染输出规模显著下降（Canvas/SVG 绘制与内存）。是否进一步优化 LTTB 由后续真实渲染瓶颈决定。
2. **短序列成本很低**：100 点折线构建 + 网格 + 坐标轴 + 汇总约 0.15 ms（400 次平均）；20 柱约 0.04 ms、100 柱约 0.15 ms；三扇区 Donut 约 0.01 ms。常规报表走 SVG 没有压力。
3. **Web 端高频交互与 Canvas 重绘成本尚未在本基准中直接计时**：`SceneSurface` 把覆盖层（十字线 / 当前点）单独绘制在第二张 Canvas 或同一 SVG 的独立图层上，基础 Scene 只在数据 / 尺寸 / 主题变化时重建；docs E2E 验证交互行为正确，但帧耗时需在真实低速设备 / 浏览器 trace 中测，列为未验证。
4. **原生端（Skia v3）**：核心构建耗时与 Web 相同（共用 Core），原生首绘 / 交互帧 / 内存需要在 iOS / Android Development Build 上实测；当前环境未采集，`native.status` 为 `not-measured`，不是“已达 60fps”。

## 4. 趋势门禁

`packages/charts/bench/baseline.json` 记录首轮基线；之后运行 `pnpm --filter @visible-ui/charts bench` 会对同名用例做 2.5× 容忍度的趋势对比（`UPDATE_BENCH_BASELINE=1` 才重写基线）。该命令属于开发/性能检查，不接入主 `pnpm check`，避免把机器噪声变成阻断门禁；结论以记录的数字为准。

## 5. 浏览器交互更新耗时（Web UI，2026-12-25 补充）

数据：[`ui-results.json`](ui-results.json)；脚本：`apps/docs/scripts/bench-charts-ui.mjs`（`pnpm --filter @visible-ui/docs bench:charts-ui`，需 docs 服务运行）。环境：Chrome 159.0.8154.113 / 1280×900 / headless Playwright；每用例 60 次，从 `keydown`（Home/End 交替切换首尾数据点）→ tooltip 与 live region 文本更新 → 一个 `requestAnimationFrame` 完成。

| 用例 | 渲染器 | 中位数 | p95 | min–max |
| --- | --- | ---: | ---: | --- |
| 6 点双序列折线 | SVG | 33.4 ms | 36.1 ms | 29.6–36.7 |
| 6 类双序列堆叠柱 | SVG | 33.3 ms | 35.0 ms | 17.5–36.5 |
| 1,200 点折线（自动 Canvas） | Canvas 2D | 33.4 ms | 36.5 ms | 24.1–66.3 |

- 结果说明：中位数约 33 ms 与浏览器 ~30fps/两帧等待量级一致，三者差异小于 1 ms；这验证了交互层（覆盖层 / tooltip）不会因数据从 6 点增至 1,200 点而明显变慢，SVG 与 Canvas 路径在该页面都稳定完成任务。
- 局限：包含等待下一帧的时间，不是纯 JS 耗时或 GPU 帧剖析；只测 Chrome 桌面 headless、单机 M4；未测低端设备、真实 GPU 帧时间、长任务与内存。不能把它当成「所有设备 30ms 达标」的承诺。

## 6. Native 真机观测（iPhone 12，2026-12-25）

数据：[`device-ios.md`](device-ios.md)（`xcrun xctrace` App Launch + Activity Monitor，iPhone 12 / iOS 27.2.1，`apps/native-smoke` Release 构建）。摘要：

- App Launch 生命周期：System Interface Initialization → `Initial Frame Rendering` 合计 **145.37 ms**（其中 `Initial Frame Rendering` 3.16 ms，`Foreground – Active` 从 0.630842 s 开始）；这是原生生命周期阶段，不等于 React 内容首绘耗时；单次采样。
- Activity Monitor（1 s 采样；期间经 Device Hub 发送 3 次滚动拖拽）：首秒 30.9% CPU / 311.87 ms CPU time；稳定后 `Memory` ≈ 67.4 MiB（峰值 72.88 MiB）、`Real Mem` 峰值 103.31 MiB、`Real Private Mem` 约 11–30 MiB 波动、18–19 线程；滚动交互样本 CPU 11.7–14.4%（6 核 A14 总量），空闲后 0.0–0.3%；镜像/编码开销包含在 Activity Monitor 样本中。
- 仍未测：逐帧 FPS、JS 线程与 UI 线程帧耗时、Animation Hitches、多轮冷启动统计、低端设备与 Android 真机。
