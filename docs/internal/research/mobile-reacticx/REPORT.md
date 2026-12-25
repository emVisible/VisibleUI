# VisibleUI 移动端升级调研：以 Reacticx 为参考基调（REPORT）

> 日期：2026-12-24 · 类型：recon（vertical + horizontal）· 决策产出
> 外部证据账本：[`EVIDENCE.md`](EVIDENCE.md) · 相关内部依据：[`docs/adr-v0.5-gate.md`](../../../adr-v0.5-gate.md)、[`docs/roadmap.md`](../../../roadmap.md)、`packages/native/src/index.ts`
>
> **2026-12-24 后续拍板修订（优先于下文早期建议）**：移动端按 Package-first 扩展 `@visible-ui/native`（静态原语零动画依赖，本轮用 RN 内置 Modal / Animated / PanResponder 实现浮层）；`react-native-skia@^3` 已按需加入，作为 `@visible-ui/charts/native` 与图形组件的可选 peer（不是旧版 `@shopify/react-native-skia` v2），Expo Go 不包含 v3、需 Development Build；**Blur / 玻璃仍不做**。图表独立为 `@visible-ui/charts`（`/core` `/web` `/native`，两档 API），Web 用 SVG + Canvas 2D、不用 Skia。文档**不新增 Mobile 侧栏分组**，改为同一页面右侧正文 `Web / 移动端` 切换；桌面端由 WebView 壳（Electron 先行）复用 Web 渲染器。正式任务、验收与验证记录见 [`docs/internal/blueprint-platforms.md`](../../blueprint-platforms.md)。

## 0. 决策问题卡

- **问题**：VisibleUI 未来的移动端（React Native / Expo）应如何借用 Reacticx 的「动效/手势优先、源码可读、组件即体验」基调，同时**守住 VisibleUI 的编辑式锐利视觉与单一令牌/契约门禁**，而不是变成 Reacticx 视觉克隆或 150+ 组件仓库？
- **要做的决定**：
  1. 从 Reacticx **借什么**（机制/功能组织/文档/动效原则），**不借什么**（玻璃拟态、Skia 光效、gooey/liquid、全量组件目录、Copy-in CLI 是否采纳）。
  2. VisibleUI Mobile 的视觉/触控/排版/动效转译规范。
  3. `@visible-ui/native` 未来包形态、依赖边界、组件切片优先级、测试与可访问性门禁。
  4. 进入下一阶段 Forge 前需要主人拍板的决策与试点应用。
- **范围**：Reacticx 公开站点（首页、Getting Started、Installation、Usage、CLI Reference、Accessibility、About、Components Preview、GitHub README）、VisibleUI 现有 Web 设计系统与 RN 主题/ADR/路线、候选真实 Expo 应用（Ametrine `apps/amy-mobile` 的依赖清单）。**不**逐行审计 150+ 个 Reacticx 组件源码，**不**在本轮编写任何 RN 组件或改动业务代码。
- **时间盒/来源**：2026-12-24；Reacticx 官方页面 + GitHub 仓库（一手），VisibleUI 本地仓库文件（一手），候选应用 `package.json`（本地一手）。Reacticx 页面间组件计数互相不一致，已在证据中标注。
- **产出**：本报告（结论 + 拆解 + 对比 + 升级设计 + 阶段路线 + 风险与开放决策）；供后续 Shape/Blueprint 直接转入 Forge。

## 1. 结论先行

1. **Reacticx 值得作为「移动端体验基调」参考，但不适合照搬为 VisibleUI 的骨架**：它最强的是「**动效/手势是核心，不是装饰**」、复合组件 API、可读的白盒源码、真机录制文档与真实触控反馈；但它的视觉语言（shader、玻璃、liquid metal、gooey、3D carousel、squircle 等）与 VisibleUI 的 0 圆角/发丝线/暖纸暖黑/无阴影编辑风**直接冲突**。
2. **VisibleUI Mobile 的定位应是「Sharp Editorial Native」**：手机上的 VisibleUI 仍然像 VisibleUI——直角、发丝线、平面层级、衬线标题 + 无衬线正文 + 等宽数据；动效遵守功能主义（反馈、连续性、可中断），不追求炫技和常驻循环。
3. **形态上推荐「Package-first + 白盒契约」而不是 Reacticx 的 Copy-in Registry**：Reacticx 自己也承认 copy-in 的代价——「没有免费升级，复制后你拥有它」；这会与 VisibleUI 现有单一 DTCG 源、128 组对比度门禁、组件契约与无障碍测试的承诺冲突。保留 `@visible-ui/native` 作为唯一事实源（未来扩展为 RN 组件子路径），仅在真实出现「跨仓深度定制/eject」需求时再评估总裁决 D2 的 CLI/registry。
4. **动效依赖分层**（已由后续拍板补充）：静态视觉原语（Button/Badge/Field 等）用 React Native 原生 `Pressable`/`StyleSheet`/tokens 即可，不强制引入动画库；本轮 Sheet / Dialog / Toast 用 RN 内置 `Modal`、`Animated`、`PanResponder` 实现，不强制 Reanimated/GH。**后续拍板：`react-native-skia@^3` 作为 `@visible-ui/charts/native` 与图形组件的可选 peer 加入（静态原语仍不依赖它）；Blur / 玻璃 / 3D 装饰仍不做**；Haptics 只作为可选增强并遵循系统开关。
5. **先补地基再铺组件**：在 RN 组件开工前，先定 RN 的触控尺寸/发丝线/Dynamic Type/减弱动效/对比度与测试夹具；Phase 1 只做 8–10 个核心原语 + 2 个任务 Pattern 的真实设备验收，再决定是否放量。ADRe v0.5 的 RN 触发条件仍适用；候选应用是 `Ametrine/apps/amy-mobile`（已有 Expo/RN 0.88/Reanimated 4.7.1/RN SVG，但尚无 Skia/Gesture Handler，也未接 VisibleUI）。

## 2. Reacticx 拆解（2026-12-24 读取）

### 2.1 它是什么

- 定位：**React Native / Expo 的动画与手势驱动组件库**；官网称 **156 个组件**，构建在 Reanimated、Skia、Gesture Handler 上；`/components-preview` 当前列出 **132 个**（Shaders 15 / Texts 13 / Micro Interactions 16 / Components 88），GitHub README 则写 **163 个 components**（计数口径随时间/页面不同，见证据）。
- 视觉调性：首页展示 Border Beam、Gooey Search Tabs、Dia Text、Fan Menu、Tray、Bouncy Accordion、Nebula Orb、Liquid Metal；还有大量 3D/圆形/发光/液体/玻璃动效组件，以及 Welcome / Profile Settings / Airbnb / Checkout 等整屏 Blocks。
- 作者自述：Reacticx 起源是「RN 应用总是露出自己是网页」——布局/颜色对了，但动画、手势不对；重点放在 **motion、gesture、restraint**，每个组件的动画跑在 UI thread。

### 2.2 工程与分发机制

- **不是 npm 运行时包，而是源码复制**：`npx reacticx init` 写 `component.config.json`；`reacticx add <component>` 从 `reacticx-codebase` R2 桶拉取文件、校验 sha256、按你的 tsconfig alias 重写 import，自动带上依赖组件/共享 hooks/helpers/类型/示例；`--overwrite` 才会覆盖，`diff` 对比本地修改，`list/info/remove/config/create` 组成完整生命周期；支持自有 registry mirror。
- **没有 ThemeProvider 要接管**：作者明确说「No theme provider to adopt, no context to wire」；源码中的 `presets.ts` 就是主题表，直接改文件；返回的代码即文档。
- **依赖集合**：`react-native-reanimated`（必需）、`react-native-worklets`（Reanimated 4 拆分，40 个组件需要）、`react-native-gesture-handler`、`react-native-svg`、Skia（研究抓取时是旧名 `@shopify/react-native-skia` v2；**VisibleUI 后续拍板使用 v3 包名 `react-native-skia@^3`**）、`expo-haptics`、`expo-blur`、`expo-symbols`、`@expo/vector-icons`；需要 Babel 插件 + `GestureHandlerRootView`；Skia 等原生模块需 Development Build，Expo Go 不覆盖全部组件。
- **面向 Agent**：`@reacticx/mcp` 暴露 registry，配套 `using-reacticx` skill；官网每个组件可 `npx reacticx add <name>` 或复制源码。
- **自承代价**：没有自动升级、你拥有副本；组件无障碍只提供「明确意图下的合理 role/label」，文案、对比度、VoiceOver/TalkBack 验证由应用负责；文档给出 reduced-motion（Reanimated `useReducedMotion` / `AccessibilityInfo`）、44×44pt / 48×48dp 触控、hitSlop、对比度和 color-not-only-signal 指南。

### 2.3 可以借的机制 vs 不照搬的表象

| Reacticx 元素 | 机制价值 | VisibleUI 的取舍 |
| --- | --- | --- |
| **动效跑在 UI thread**（Reanimated/Worklets + Gesture Handler） | 触控/拖拽 60fps、录制在真机非网页重建；手势优先 | **采用组件级按需**：手势/弹簧/共享值组件用 Reanimated + Gesture Handler；静态原语不为此加依赖 |
| **复合组件 API**（Root + Item/Trigger/Content） | 白盒组合、可读源码、可编辑 | **采用**：延续 VisibleUI 现有 `Card`/`Dialog`/`Tabs`/`Field` 的 compound 契约 |
| **Source copy-in CLI / registry / diff / MCP** | 用户拥有源码、无运行时包、无需改主题系统 | **暂不采用**：与单一令牌源、版本化包、契约门禁冲突；仅记录为未来「真实跨仓复制/eject 需求」的备选（ADRe D2 触发） |
| **主题表直接在源码里改（presets.ts）** | 无 provider 负担 | **部分采用**：移动端默认导出 light/dark theme，hook/Provider 可选；不强制包裹，但不复制两套色彩表（继续由 DTCG 生成） |
| **动效类型学**（press/ springs/ swipe/ 过渡编排） | 让产品「像原生 app 而不是网页」 | **采用方法论、拒绝视觉风格**：只保留功能反馈和连续性，拒绝 gooey/液体/发光/常驻 loop |
| **Shader/Skia/Blur/Glass 组件** | 高视觉冲击、可做高端装饰 | **后续拍板**：`react-native-skia@^3` 按需用于图表/图形件（可选 peer，需 Development Build）；Blur/Glass/Shader 装饰仍拒绝进核心，与 0 圆角/发丝线/无阴影冲突 |
| **156+ 组件大目录**（3D carousel、粉丝菜单、squircle…） | 覆盖面广、展示力强 | **拒绝**：延续 VisibleUI「任务驱动、少而准、白盒、每个模式有验收」的路线，不为了数量铺组件 |
| **真机录制文档 + 逐组件安装** | 用户看到真实手感；文档即陈列室 | **采用形式**：移动端文档以真机/模拟器录屏和真实组件状态为主，而非 Web storybook |
| **Haptics（expo-haptics）** | 轻微触觉强化确认/错误 | **可选、稀疏、可关闭**：不进入基础依赖；只在确认/错误/撤销等明确时刻 |
| **Accessibility 指南** | reduced-motion、触控目标、角色/状态、对比度、色盲不是唯一信号 | **采纳并强化**：把触控尺寸、对比度、减动效、VoiceOver/TalkBack 清单做成可检查门禁，而不是仅写文档 |

## 3. VisibleUI 当前基线与真实缺口

- **已有**：DTCG 单一令牌源（`packages/tokens/tokens/visible.tokens.json` → tokens.css / tokens.ts / native.ts / manifest）；Web `@visible-ui/react` 30 个组件、白盒 slot/data-* 契约、RSC/SSR、128 对对比度、无障碍/E2E/视觉门禁；`@visible-ui/native` 目前**只有由同源生成的 RN 主题**（`getNativeTheme`/`themes`/`nativeTheme`），无 RN 组件。
- **前次 ADR 的边界**：v0.5 ADR D1 记录 RN 组件切片按触发条件 defer（当时只有一个真实 Expo/RN 应用 `Ametrine/apps/amy-mobile` 且未接 VisibleUI；至少两个真实移动端应用/页面需要 VisibleUI 5+ 组件才触发重评）。本轮调研**不是**宣布触发已完成，而是为触发后的设计做准备。
- **候选应用依赖现状**（本地 `Ametrine/apps/amy-mobile/package.json`，不修改）：Expo `~58.1.4`、React Native `0.88.2`、React `19.3.0`、`react-native-reanimated` `4.7.1`、`react-native-worklets` `0.13.3`、`react-native-svg` `15.16.0`、`@testing-library/react-native`、Jest；**未发现** `react-native-gesture-handler`、`@shopify/react-native-skia`、`expo-haptics`、`expo-blur`。说明：Reanimated 4 已在候选应用中存在；Gesture Handler / Skia 若采用才是新增。
- **核心缺口**：没有 RN 组件实现、没有 RN 调度/等待/无障碍测试夹具、没有移动端专属的触摸尺寸/发丝线/Dynamic Type/手势/性能规范；docs 已有 Web 响应式与字体/令牌页，但不是 RN 组件文档。

## 4. 方案分叉与推荐

| 方案 | 做法 | 优点 | 代价/风险 | 结论 |
| --- | --- | --- | --- | --- |
| A. **Package-first RN adapter（推荐）** | `@visible-ui/native` 从主题扩展为 RN 组件库，子路径导出 `@visible-ui/native/button` 等；DTCG 生成 RN tokens；可选 peer deps Reanimated/Gesture Handler；测试/文档/llms 与 Web 同源门禁 | 单一事实源、版本可升级、对比度/无障碍/契约可审计；不强迫用户复制；与现有四包 Changesets 结构一致 | 需要自建 RN 构建/测试/发布/文档管线；不能像 copy-in 那样随意魔改 | **主选** |
| B. Reacticx 式 Copy-in Registry/CLI | `visible-ui-mobile` CLI 把 RN 组件源码写入用户仓，alias 重写、diff/overwrite/list、MCP | 用户可随便改；无需版本兼容；快速满足定制 | 无免费升级、a11y/对比度/令牌一致性靠用户；与单一事实源和门禁冲突；维护 registry 与 CLI 成本 | **延后**（仅在 ADR D2 多仓复制/定制触发后重评；可参考 Reacticx 的 sha256+alias 重写+diff 机制） |
| C. Universal runtime / NativeWind / Tamagui 类 | 单代码跨 Web+RN | 共享比例更高 | 依赖/编译器/性能/版本矩阵重；已有 roadmap 证据不支持无实测切换 | **不用** |
| D. 只做主题+文档也不做组件（现状保持） | 保持 `@visible-ui/native` 仅主题 | 零成本 | 移动端应用仍各自造轮子，「跨端同源」只停留在颜色表 | **保持到真实触发前**；触发后转 A |

**推荐路线 = A 为主选 + B 作为未来可选分发层（不是现在）；不做 C/D 的默认替代。**

## 5. 升级设计：VisibleUI Mobile v0.6（Sharp Editorial Native）

### 5.1 视觉转译：在手机上依然是 VisibleUI

| 维度 | Web 现行 | Mobile 规则（建议） |
| --- | --- | --- |
| 形状 | radius 全 0，1px 发丝线，无阴影，三层表面 canvas → surface → raised | 保持 **0 圆角**（仅系统原生控件/系统弹窗不受控）；发丝线用 1dp 逻辑像素或 `StyleSheet.hairlineWidth` 映射后的稳定 token；**无 elevation 阴影**，层级用三层表面 + 边框 |
| 色彩 | 暖纸 / 暖黑，灰紫强调，橄榄/赭黄/砖红状态色；由 DTCG 生成 Web/RN | 直接复用生成的 `getNativeTheme("light" / "dark")`；不新增第二份色表；状态栏/系统导航条（expo-status-bar）跟随模式，不使用模糊/玻璃/渐变覆盖层 |
| 字体 | 衬线 500 展示、无衬线 UI/正文、等宽数据/微标签 | 同一角色分工；提供原生 fallback 栈 + 可选 expo-font 打包字体；支持 Dynamic Type/`fontScale`（允许放大、避免固定高度裁切）；微标签继续等宽大写 |
| 尺寸与密度 | 控件高 32/36/40px（Web 指针密度） | **触控密度另立标尺**：最小可点区域 iOS 44×44pt / Android 48×48dp；视觉控件可用 40–44dp 高但用 `hitSlop` 补足；页面边距 20dp、底部安全区、键盘避让；保持 4dp 节奏 |
| 布局 | 桌面多列、侧栏、表格 | 单列为主；平板限宽居中；表格变列表行 + 发丝分隔；筛选/操作放底部 Sheet 或工具栏；不把 Web 密集表格直接塞进手机 |
| 文案与层级 | 一句话 lead、micro eyebrow、等宽数据 | 保持「短句、动词按钮、可执行错误」；不使用营销口号；页面标题可居中或左对齐但保持衬线 500；操作区放拇指可达下沿 |
| 状态 | data-* 驱动、focus-visible、disabled/loading/error | 保持语义状态 API（建议统一 `accessibilityState` + RN 组件状态 props）；不依赖颜色单一信号；原生 press 反馈用表面/边框/透明度，不用 glow/ripple 视觉 |

### 5.2 动效与手势语法：「像原生 app，而不是动画库演示」

Reacticx 的核心启发是 **motion 是组件的一部分**；VisibleUI 的转译是 **motion 是反馈与连续性的一部分，不是表演**。

- **时间/缓动**：继续用 token 的 fast 140ms / base 220ms / slow 320ms 与 ease-out/standard/inOut；验证后在 DTCG 增加少量 `motion.spring` 值（仅在原型实测后入 token，先不临时硬编码）。
- **动作词表**：
  - **Press**：背景/边框/文字状态在 140ms 内切换；仅在 `motion !== reduce` 时可叠加 ≤2% 的轻微 scale；禁用时只切换表面/透明度，不弹跳。
  - **Reveal / 内容进场**：opacity + ≤8dp 位移，220ms ease-out；列表不做长时间 stagger，不自动循环。
  - **Sheet / Dialog**：手势拖拽关闭（阈值 + 速度判定）、spring 回弹只在手势中断时使用；焦点/读屏由底层原语负责，保证可中断、可取消。
  - **Swipe / 拖拽排序**：Gesture Handler + Reanimated worklet 在 UI thread；必须有阈值/取消/回弹，不拦截垂直滚动除非明确方向锁定。
  - **Toast / 撤销**：不自动消失的破坏性确认或可撤销操作要可暂停/停留（无障碍与容错）；动画短促，内容可读优先。
  - **Haptics（可选）**：仅确认成功/错误/撤销等少数时刻，通过 `expo-haptics` 可选安装；不默认加依赖；尊重系统设置。
- **明确拒绝**：常驻 shader/粒子/aurora 背景、blur/glass 表面、gooey/liquid metal、squircle、3D/circular carousel、无限 marquee、为装饰的文字波纹、为动效牺牲可读性或电池。
- **减弱动效（硬合同）**：读取 `AccessibilityInfo.isReduceMotionEnabled` 或 Reanimated `useReducedMotion`；减少/关闭位移、缩放、弹簧与自动序列，保留**不依赖运动的状态反馈**（边框/底色/文字/立即切换）；不是简单把 duration 调快。动画期间禁用态/中断/组件卸载清理必须覆盖。

### 5.3 架构与依赖边界

- **令牌**：一份 `visible.tokens.json` 继续生成 Web CSS/TS、RN theme；新增移动端需要的语义 token（如 `touch.min`, `control.height.mobile`, `border.hairline` 等）走 DTCG 单一源，不手写第二份 native 色表。
- **包形态（早期）**：`@visible-ui/native` 当前只有 theme；未来在同一包扩展 RN 组件子路径（`@visible-ui/native/button`、`/field`...）或独立 `@visible-ui/native-ui`？报告建议 **保留 `@visible-ui/native` 包名并新增子路径**，主题入口保持零组件依赖；组件代码不进入 `@visible-ui/react`，避免 Web 包被 RN 依赖污染。
- **Peer dependency 分层**（建议）：
  - 基础层：`react`、`react-native`、`@visible-ui/tokens`（及共享 icons/messages 的 RN 版本策略）。
  - 静态/表单原语：优先 RN `Pressable` + `StyleSheet` + tokens，**不需要 Reanimated**。
  - 手势/动画组件层：`react-native-reanimated`（+ Worklets）、`react-native-gesture-handler` 作为可选 peer；具体组件文档明确依赖；未安装时只影响对应组件（或静态降级）。
  - 后续拍板：`react-native-skia@^3` 作为 `@visible-ui/charts/native` 与图形组件的可选 peer（不进入静态原语、Web 端不用 Skia/CanvasKit）；仍不进入核心：expo-blur、expo-symbols/vector-icons 强制绑定、Three/3D、Tailwind/NativeWind、universal runtime。字体（expo-font）和触觉（expo-haptics）为可选 peer。另有独立 `@visible-ui/charts`（`/core` `/web` `/native`）承载 Web SVG/Canvas 与移动 Skia v3 图表。
- **文案/i18n**：沿用 Provider `locale/messages` 契约的移动版本；优先把 en-US/zh-CN 文案字典抽到共享包（或生成），避免 Web/RN 两套键分叉；RN 组件无内置字符串 fallback 遗漏。
- **文档/AI（后续拍板修订）**：**不新增 Mobile 侧栏分组**；在同一 slug 的右侧正文顶部提供 `Web / 移动端` 切换（`?platform=mobile`，可深链），移动档展示安装、Props、触控/读屏/减动效/性能与验证状态；仅在 `05 数据展示` 增加 `Chart` 条目、在 `01 开始` 增加桌面端指南与平台矩阵；同步进 llms 索引；版本/迁移记录随包发布。

### 5.4 组件切片与优先级（触发后建议）

| 阶段 | 内容 | 验收重点 |
| --- | --- | --- |
| **P0 地基（先行）** | 进入门确认；RN 测试夹具（Jest/RNTL）、构建示例；移动 tokens（触控/发丝线/尺寸）；字体与 Dynamic Type；对比度复用；reduced-motion hook；文档真机录制流程 | 类型/单测/构建可跑；Token/contrast 同源门禁绿；真实设备或模拟器可运行骨架 |
| **P1 核心原语（8–10 个）** | Theme hook/provider（可选）、Text、Surface/Card、Separator、Button/IconButton（variant/size/loading/disabled）、Badge/Alert、Field/Input/TextArea、Checkbox/Switch、Skeleton | 触控 ≥44/48、可访问名称/role/state、按压/禁用/错误状态、Dynamic Type、Light/Dark、减动效；无 Reanimated 硬依赖 |
| **P2 手势/浮层/反馈** | Sheet/BottomSheet（四向/拖拽关闭）、Dialog、Toast/Snackbar（可撤销/停留）、Tabs/Segmented、Accordion、Menu/ActionSheet、Select（移动弹层） | UI thread 手势与可中断性；焦点/读屏；scroll lock；reduced-motion 降级；真实设备 FPS/卡顿记录 |
| **P3 数据与任务 Pattern** | 设置页、表单错误/提交、确认/撤销、搜索/筛选/列表（移动版 DataTable 替代）、NumberField/OTP（按需） | 真实任务闭环；空/载/错/成功状态；读屏/键盘（外接键盘）/手势；真实应用试点证据 |
| **P4 可选分发/生态（仅触发）** | eject/registry CLI（可参考 Reacticx 的 alias 重写、sha256 校验、diff/overwrite 机制）、MCP/Skills | 只有在 ADR D2 的门槛被真实需求触发后另立 Shape |

> 组件数量目标不是「156」，而是**少数关键原语 + 每个任务 Pattern 的真实验收**；Reacticx 的 156/163 是覆盖广度，VisibleUI 的差异是契约/质量/单一品牌。 

### 5.5 测试、性能与无障碍门禁（建议）

- **自动**：RNTL 单测（行为、role/state/labels、disabled/loading/error、触控目标、Dynamic Type 不裁切）、TypeScript、token/contrast 复用、lint/format（未来补）、构建（Expo dev build 而非仅 Expo Go）、Metro bundle 体积预算、无新增核心依赖断言。
- **手势/性能**：真机或模拟器实测（iOS/Android 分开记录）：启动、长列表滚动、Sheet 拖拽、JS/UI thread 卡顿、内存/电量、动画中断/快速切换；`devicePixelRatio`/图片/字体加载成本。
- **可访问性人工清单**：VoiceOver + TalkBack 走查每个组件/模式；外接键盘；`reduceMotion` 开/关；最大字体缩放；对比度（浅色/深色/状态色）；`accessibilityLabel/Role/State`；触控目标 ±hitSlop；toast/确认的可暂停/停留。
- **文档门禁**：移动端每页有真实设备录制（不是 Web 重建）、依赖/peer 说明、版本/迁移；llms 同步；未验证项明示（例如未在真实 Android 设备测试前不得宣称）。
- **性能/包体基线**：未来在 prototype 阶段记录 bundle 与 FPS 后再给预算；不引用 Reacticx 的「UI thread」宣传作为自身性能证明。

## 6. 分阶段路线与进入门

1. **现在（本报告）**：只做调研与设计，不改代码；不宣称 ADR D1 触发。主人确认方向与开放决策后，才进入下一步 Shape/Blueprint。
2. **触发判定更新**：若选 `Ametrine/apps/amy-mobile` 或另一个真实应用作为训练场，并确认使用 **≥5 个 VisibleUI RN 组件**或两个应用页面，记录 ADR D1 触发与新事实；先搭 P0 夹具与 1 个任务页试点。
3. **P1/P2 逐批 Shape → Forge**：每批先 Shape 验收（触控/读写/减动效/真实设备证据），再实现；通过后扩展下一批；每批保留迁移/回退说明。
4. **分发选择**：P1 先走 package 子路径；如出现真实多仓 copy-in 需求，再按 ADR D2 评估 registry/CLI，借鉴 Reacticx 的 `init/add/diff` 机制但不提前造平台。
5. **停止条件/不承诺**：不把 Reacticx 的 156+ 组件、Skia 视觉或「像 SwiftUI」评价当作 VisibleUI 目标；不承诺 60fps/性能数字直到真机实测；不复制 Reacticx 的视觉资产/商标/代码（参考机制与体验，研究其 MIT 仓库不直接搬运）。

## 7. 风险与未验证

- **Reacticx 资料局限**：官网组件计数 156/132/163 不一致；只读官方页面/README/About/Accessibility/部分文档，未逐源代码审计，也未在 iOS/Android 实机运行其 demo；「motion runs on UI thread」来自其文档陈述，非本仓库实测。
- **RN 适配风险**：Reanimated 4 + Worklets + New Architecture 兼容矩阵；Gesture Handler 在 Expo Go / dev build 的差异；Android 返回手势/滚动嵌套冲突；字体打包与动态字体；真机无障碍（VoiceOver/TalkBack）不可由 Web axe 替代。
- **设计风险**：0 圆角 + 发丝线在小屏可点击区域/密集表单上的可用性需真实原型验证；触控最小 44/48 会改变 Web 的紧凑密度，不能直接照搬 32/36/40 控件高度。
- **架构风险**：package-first 需要承担 RN 构建/测试/发布管线成本；若不慎引入 Reacticx 式全量组件/Skia 样式，会偏离 VisibleUI 的「少而准」；shared messages/icons 的跨端包边界需在 Shape 时定清。
- **未验证**：候选应用 `amy-mobile` 未实际接入或运行 VisibleUI；本报告未修改任何代码；任何移动端性能、包体、触控、读屏、跨平台差异与无障碍合规都待原型/真机验证。

## 8. 早期开放决策（2026-12-24 后续拍板已覆盖）

1. **目标形态**：以 RN/Expo 组件库（`@visible-ui/native` 扩展）为主，还是主要指文档站的移动 Web 体验？（本报告按 RN/Expo 设计；文档站移动 Web 已有响应式布局，可另做一次触控小屏审计。）
2. **首选试点应用**：是否选 `Ametrine/apps/amy-mobile` 作为第一个真实移动端试点？（需要主人确认是否允许在该应用接入/实验；触发 ADR 复核）
3. **分发模型**：接受 **Package-first**（推荐），还是有意愿采用 Reacticx 式 Copy-in CLI/Registry（需单独权衡/Shape）？
4. **依赖边界**：接受「静态原语零动画依赖 + 手势/浮层按需 peer Reanimated/Gesture Handler，不进 Skia/Blur」吗？
5. **视觉坚持**：移动端继续严格 0 圆角、无阴影、发丝线、衬线标题/等宽数据吗？（建议先做一个 2 屏原型真机验证可读性与触控，再锁定。）

> 以上问题已在 2026-12-24 后续讨论中拍板并由 [`docs/internal/blueprint-platforms.md`](../../blueprint-platforms.md) 约束：RN/Expo 组件库 + 图表独立包 + Package-first + Skia v3 可选 peer + Blur 不做 + 不做业务试点应用 + docs 侧栏不动（仅右侧平台切换）+ 桌面 WebView 壳。

## 9. 参考与证据

见 [`EVIDENCE.md`](EVIDENCE.md)（含 Reacticx 官网/文档/GitHub 链接、抓取日期、原文要点与本仓库内部依据）。本报告只提供方向与设计约束；任何实现需另立 Shape/Blueprint 经主人确认后进入 Forge。
