# Reacticx 移动端调研证据账本（EVIDENCE）

> 检索/读取日期：2026-12-24。类型：F=一手公开文档/仓库，L=本仓库本地一手文件，S=二手/未验证，I=设计推断。

| # | 主张/事实 | 来源（URL/路径） | 日期/版本 | 类型 | 信心 | 备注 |
| --- | --- | --- | --- | --- | --- | --- |
| R1 | Reacticx 是 React Native / Expo 的动画与手势驱动组件库；官网首页称 156 个组件，构建于 Reanimated、Skia、Gesture Handler，强调动画在 UI thread；首页点名 Border Beam / Gooey Search Tabs / Dia Text / Fan Menu / Tray / Bouncy Accordion / Nebula Orb / Liquid Metal | https://www.reacticx.com/ （2026-12-24 抓取） | 2026-12-24 | F | 高 | 首页自述；视觉调性可直接观察 |
| R2 | `/components-preview` 当前列 132 个组件：Shaders 15、Texts 13、Micro Interactions 16、Components 88；含大量 3D/玻璃/liquid/carousel/tabbar 等 | https://reacticx.com/components-preview | 2026-12-24 | F | 高 | 与 R1 的 156、R3 的 163 计数不一致；只按“观察值”引用 |
| R3 | GitHub README 称“163 components”，MIT；CLI `npx reacticx@latest init` / `add tray`；源码复制进 repo；含 `@reacticx/mcp` 配置示例 | https://github.com/rit3zh/reacticx | 2026-12-24 | F | 高 | 仓库页/README；未下载仓库源码逐行审计 |
| R4 | CLI/分发：没有运行时 npm 包可 add；`init/add/list/info/diff/remove/config/create`；从 R2 桶 `reacticx-codebase` 读取源文件，sha256 校验；自动重写 import 到用户 alias、带依赖组件/共享 hooks/helpers/types/examples；`--overwrite` 才覆盖；可配自有 mirror、MCP/Agent Skill | https://reacticx.com/docs （Getting Started）<br>https://reacticx.com/docs/cli | 2026-12-24（页面标注 Last updated 5/9/2026） | F | 高 | 机制细节直接来自官方文档 |
| R5 | Reacticx 设计自述：目标为“motion、gesture、restraint”；不是运行时包、没有 wrapper；没有主题 provider 要接管；可读源码；代价是复制后没有免费升级，用户自负改动 | https://reacticx.com/docs/about | 2026-12-24（Last updated 5/9/2026） | F | 高 | 直接引用作者自述，用于对照 VisibleUI package/contract 策略 |
| R6 | 安装与依赖：需要 Reanimated（必需）、`react-native-worklets`（40 组件需要）、Gesture Handler、`react-native-svg`、`@shopify/react-native-skia`、`expo-haptics`、`expo-blur`、`expo-symbols`、`@expo/vector-icons`；Babel Reanimated 插件、`GestureHandlerRootView`；Skia 等原生模块需 Development Build，Expo Go 不覆盖全部组件 | https://reacticx.com/docs/installation | 2026-12-24 | F | 高 | 官方安装文档；具体组件按需 |
| R7 | 使用方式：compound 组件（Accordion / Accordion.Item / Trigger / Content）；源码修改主题 preset；`diff` 检查本地修改；`add --overwrite` 重置；`remove` 删除组件目录但保留共享 helper | https://reacticx.com/docs/usage | 2026-12-24 | F | 高 | 官方使用文档 |
| R8 | 无障碍：Reacticx 认为复制源码后 a11y 是共同责任；文档要求尊重 reduce motion（`AccessibilityInfo`/Reanimated `useReducedMotion`，优先 opacity）、role/label/state、iOS 44×44pt / Android 48×48dp + hitSlop、对比度 4.5:1/3:1、颜色不能是唯一信号、VoiceOver/TalkBack 人工验证 | https://reacticx.com/docs/accessibility | 2026-12-24 | F | 高 | 官方指南；不是 Reacticx 已自动满足的证明 |
| R9 | Reacticx 首页作者 2026-08-13 自述：“Reacticx started because React Native apps kept giving themselves away… a website wearing a phone… emphasis went into motion, gesture, restraint” | https://www.reacticx.com/ | 2026-12-24 | F | 高 | 产品理念的一手原话 |
| L1 | VisibleUI 现有 `@visible-ui/native` 仅导出 `themes`/`nativeTheme`/`getNativeTheme`，由 `@visible-ui/tokens/native` 生成；无 RN 组件 | repo `packages/native/src/index.ts`；`packages/native/package.json` | 本地 main（commit 065b410 附近） | L | 高 | 本轮检查 |
| L2 | VisibleUI v0.5 ADR D1：RN 组件切片 defer；记录 1 个真实 Expo/RN 应用（Ametrine `apps/amy-mobile`）未引用 VisibleUI；重评触发：≥2 真实移动端应用/页面需要 VisibleUI 5+ 组件，按独立 RN adapter 首选 | repo `docs/adr-v0.5-gate.md` | 2026-12-23 | L | 高 | 内部 ADR；本轮不代替触发判定 |
| L3 | VisibleUI 路线与 Web 基线：30 个 React 组件、DTCG 令牌、128 对比度门禁、RSC/SSR、双语/llms；v0.5 时 RN 只有主题、universal runtime 不选；个人多仓长期复用、少而准、任务闭环 | repo `docs/roadmap.md`、`docs/architecture.md`、`README.md` | 本地 main | L | 高 | 内部约束 |
| L4 | 候选试点应用 `Ametrine/apps/amy-mobile/package.json`：Expo `~58.1.4`、React Native `0.88.2`、React `19.3.0`、`react-native-reanimated` `4.7.1`、`react-native-worklets` `0.13.3`、`react-native-svg` `15.16.0`、`@testing-library/react-native`、Jest；未见 `react-native-gesture-handler` / Skia / expo-haptics / expo-blur 依赖 | 本地 `~/Self/Ametrine/apps/amy-mobile/package.json` | 2026-12-24 | L | 高 | 只读 package.json，未运行该 app；未改该仓 |
| I1 | 应以 Reacticx 为体验/动效机制参考，而不是视觉克隆；VisibleUI Mobile 应保持 0 圆角、发丝线、平面层级、暖纸暖黑、衬线 500 + 等宽数据与功能主义动效 | 综合 R1–R9 + L3 + VisibleUI 品牌规则（README/architecture） | 2026-12-24 | I | 高（方向判断） | 待设计评审/真机原型 |
| I2 | 分发建议 Package-first（扩展 `@visible-ui/native` 子路径），而不是立刻照搬 Copy-in CLI/Registry；复制模式与单一事实源/契约门禁冲突，Reacticx 自己文档亦承认无免费升级 | 对比 R4/R5/R7 与 L1–L3 | 2026-12-24 | I | 高 | 若未来跨仓复制需求触发 ADR D2 再重评 |
| I3 | 依赖分层建议：静态原语不强制 Reanimated；手势/浮层/共享值组件按需 peer Reanimated + Gesture Handler；Skia/Blur 不进核心 | 对比 R6/R8 与 L1/L3/L4 | 2026-12-24 | I | 中高 | 需原型验证兼容/性能/包体 |
| U1 | Reacticx 156/132/163 的差异原因、组件源码质量与真实设备性能未验证 | — | 2026-12-24 | 未验证 | — | 不把营销数字当质量证明 |
| U2 | VisibleUI Mobile 任何性能/触控/无障碍/字号缩放/多平台交互结论尚未实测 | — | 2026-12-24 | 未验证 | — | 需另立 Shape/Forge 与真机/模拟器证据 |
| U3 | 未实际安装 Reacticx 示例或运行 `amy-mobile`；`package.json` 仅代表候选应用依赖现状，不代表其已采用 VisibleUI 或准备接入 | — | 2026-12-24 | 未验证 | — | 所有权与接入需主人确认 |
