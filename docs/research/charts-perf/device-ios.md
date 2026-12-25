# Native device observations — iPhone 12

2026-12-25, physical **iPhone 12 (iPhone13,2)** on **iOS 27.2.1**, Xcode 27.2.
App under test: `apps/native-smoke` Release build (`xcodebuild -configuration
Release`, Hermes bundle 873 modules / 2.1 MB `.hbc`; Expo 58.1.5, RN 0.88.2,
React 19.3.0, react-native-skia 3.15.1). Device paired over USB with Developer
Mode enabled. Traces recorded with `xcrun xctrace`; touch interactions were
driven through the macOS Device Hub screen-mirror window while the trace ran.

These are single-device observations, not a general performance claim.

## 1. App Launch (`App Launch` template)

```bash
xcrun xctrace record --template 'App Launch' \
  --device 00008101-000879893441001E --time-limit 20s \
  --output /tmp/app-launch.trace --launch -- dev.visibleui.nativesmoke
xcrun xctrace export --input /tmp/app-launch.trace \
  --xpath '/trace-toc/run[@number="1"]/data/table[@schema="life-cycle-period"]'
```

Lifecycle phases (relative trace timestamps):

| Start (s) | Duration | Phase |
|---|---|---|
| 0.483217 | 34.42 ms | Initializing – System Interface Initialization |
| 0.517633 | 27.61 ms | Initializing – Static Runtime Initialization |
| 0.545951 | 36.94 ms | Launching – UIKit Initialization |
| 0.582886 | 4.79 ms | Launching – UIKit Scene Creation |
| 0.587672 | 8.67 µs | Launching – willFinishLaunchingWithOptions() |
| 0.587690 | 320.67 µs | Launching – didFinishLaunchingWithOptions() |
| 0.598129 | 25.34 ms | Launching – sceneWillConnectTo() |
| 0.624254 | 8.00 µs | Launching – sceneWillEnterForeground() |
| 0.625430 | 3.16 ms | Launching – Initial Frame Rendering |
| 0.630842 | 19.87 s | Foreground – Active (trace tail) |

- **Launch lifecycle span: 145.37 ms** (0.483217 s → end of `Initial Frame
  Rendering` at 0.628590 s). `Foreground – Active` starts at 0.630842 s.
- Caveat: these are native app lifecycle phases. `Initial Frame Rendering`
  (3.16 ms) is the native lifecycle phase, not a measurement of React content
  first paint / JS bundle evaluation completion. Single run; no repeat stats.

## 2. Activity Monitor (`Activity Monitor` template, 1 s samples)

```bash
xcrun xctrace record --template 'Activity Monitor' \
  --device 00008101-000879893441001E --time-limit 16s \
  --output /tmp/activity.trace --launch -- dev.visibleui.nativesmoke
xcrun xctrace export --input /tmp/activity.trace \
  --xpath '/trace-toc/run[@number="1"]/data/table[@schema="activity-monitor-process-live"]'
```

During the 16 s trace the release build launched fresh and three vertical scroll
drags were sent through Device Hub (at roughly t≈4.0 s, 5.8 s, 6.8 s).

| Start (s) | % CPU | CPU Time | Threads | Memory | Real Mem | Real Private Mem |
|---|---|---|---|---|---|---|
| 0.126 | 30.9% | 311.87 ms | 18 | 23.31 MiB | 88.62 MiB | 19.31 MiB |
| 1.140 | 6.6% | 379.14 ms | 18 | 72.88 MiB | 101.34 MiB | 21.97 MiB |
| 2.160 | 3.4% | 415.19 ms | 18 | 67.08 MiB | 101.48 MiB | 30.48 MiB |
| 3.227 | 12.5% | 543.57 ms | 18 | 67.08 MiB | 101.55 MiB | 11.45 MiB |
| 4.258 | 14.4% | 695.72 ms | 19 | 67.39 MiB | 103.31 MiB | 21.39 MiB |
| 5.317 | 12.8% | 828.56 ms | 18 | 67.38 MiB | 103.27 MiB | 21.47 MiB |
| 6.355 | 13.8% | 967.47 ms | 18 | 67.38 MiB | 103.28 MiB | 21.47 MiB |
| 7.358 | 13.6% | 1.11 s | 18 | 67.38 MiB | 103.28 MiB | 21.47 MiB |
| 8.421 | 11.7% | 1.23 s | 18 | 67.39 MiB | 103.30 MiB | 21.47 MiB |
| 9.451 | 0.3% | 1.24 s | 15 | 67.31 MiB | 103.16 MiB | 21.39 MiB |
| 10.521 – 14.695 | 0.0–0.1% | 1.24 s | 14–15 | ~67.3 MiB | ~103.1 MiB | ~21.4 MiB |

- **Launch**: first sample 30.9% CPU / 311.87 ms CPU time, 18 threads.
- **Post-layout**: around 1.1–2.2 s the app settles with `Memory` ≈ 67–73 MiB
  (peak 72.88 MiB at 1.14 s), `Real Mem` 101–103 MiB, `Real Private Mem`
  11–30 MiB (fluctuating column), 18 threads.
- **Scroll interaction** (samples 3.2–8.4 s, includes the three drags): CPU
  11.7–14.4% total across cores (6-core A14), 18–19 threads, `Memory`
  ≈ 67.4 MiB, `Real Mem` 101.6–103.3 MiB, private ≈ 21.4 MiB.
- **Idle** after ≈ 9.5 s: CPU 0.0–0.3%, 14–15 threads, memory stable.

Caveats: 1 s sampling granularity; values are the Activity Monitor table columns
and include screen-mirroring/encoding overhead from Device Hub; no per-frame
FPS, JS-vs-UI-thread frame timings or Animation Hitches were captured; Android
hardware was not measured.
