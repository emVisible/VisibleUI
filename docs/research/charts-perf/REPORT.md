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
