# VisibleUI 后续路线调研 · 证据账本（EVIDENCE）

检索日期：2026-12-23
规则：代码/构建/文档事实以本地仓库与官方文档为准；厂商 benchmark 与自述只作信号；
推断在 REPORT 中标注「推断」；历史经验与现代实证分开记录。

本地快照：`VisibleUI` main @ `73c4c37`（v0.2 + Vercel docs build 修复后）。

---

## L · 本地一手事实（VisibleUI 当前状态）

| # | 主张 | 来源 | 日期/版本 | 类型 | 信心 | 备注 |
|---|---|---|---|---|---|---|
| L1 | VisibleUI 已交付 v0.2：21 个 React 组件（Accordion/Alert/Badge/Button/Card/Checkbox/Dialog/IconButton/Kbd/Link/Menu/Popover/Select/Separator/Skeleton/Switch/Table/Tabs/TextArea/TextField/Tooltip）；98 条单测、128 组对比度、96 条 E2E（26 路由、axe 0 critical/serious、28 张视觉基线） | `docs/internal/blueprint-v0.2.md` §4.1–4.5；`packages/react/src/components/` | 2026-12-22 | 事实/实测 | 高 | 仅 Chrome 159 / macOS；Playwright 截图基线 28 张 |
| L2 | v0.2 构建产物：`@visible-ui/react` JS 36.54 kB（gzip 6.85 kB）、CSS 40.49 kB（gzip 5.43 kB）；icons 42.69 kB（gzip 9.29 kB）；native 5.84 kB（gzip 1.69 kB） | `docs/internal/blueprint-v0.2.md` §4.2；本地 `ls -lh packages/react/dist` 与 gzip 实测约 37K/40K、7.2K/5.5K | 2026-12-22/23 | 事实/实测 | 高 | 个位到几十 kB 量级，适合继续做体积预算 |
| L3 | `@visible-ui/react` 只有一个公开 JS 入口和整包 CSS：`exports` 仅 `"."` 与 `"./styles.css"`，`sideEffects: ["**/*.css"]`；Vite 构建单入口 `src/entry.ts` → 单个 `dist/index.js`；`entry.ts` 在 re-export 前 import 整份 `visible-ui.css` | `packages/react/package.json`、`packages/react/vite.config.ts`、`packages/react/src/entry.ts` | 73c4c37 | 事实 | 高 | 无 per-component subpath；单文件产物使按组件保留 `"use client"` 边界困难 |
| L4 | `packages/react/src` 中没有任何 `"use client"` 指令；Dialog/Popover/Menu 使用 createContext/useContext，Tooltip/Dialog 用 useEffect/useId，Tabs/Select/Checkbox/Switch/TextField 用 hooks/Base UI；仓库无 Next.js/RSC 测试夹具 | `grep` 源码；`apps/docs` 只含 Vite Playwright 测试；`CONTRIBUTING.md` §质量门禁 | 73c4c37 | 事实 | 高 | 从 Server Component 直接 import 存在需要消费者自行加边界的风险 |
| L5 | 组件样式是单个手写 CSS 文件（0 处 `@layer`），按 `.vis-*` 类组织，已使用 `--vis-*` 令牌与少量组件级局部变量（如 `--vis-button-height`）；样式表测试禁止裸色并白名单 Base UI 运行时变量 | `packages/react/src/styles/visible-ui.css:1-30`；`packages/react/test/styles.test.ts` | 73c4c37 | 事实 | 高 | 无级联层契约；组件级变量尚未形成公开覆盖约定 |
| L6 | 默认文案为硬编码英文：`Alert` 的 `dismissLabel = "Dismiss"`、`Dialog` 的 `closeLabel = "Close"`、`Link` 的 `externalHint = "(opens in a new tab)"`，均支持单次 props 覆盖，但无全局 locale/messages 入口 | `packages/react/src/components/{Alert,Dialog,Link}.tsx` | 73c4c37 | 事实 | 高 | 组件覆盖面扩大后会出现重复文案与 RTL/i18n 债 |
| L7 | 表单当前是独立控件（TextField/TextArea/Select/Checkbox/Switch），没有 `Field`/`Fieldset`/通用错误描述语义层；也没有 Toast、Drawer/Sheet、Combobox/Autocomplete、DataTable、Calendar/DatePicker、虚拟滚动 | `packages/react/src/index.ts`；v0.2 明确不做范围 | 73c4c37 | 事实 | 高 | 表单编排与数据交互存在空白，但不应一次补齐全部 |
| L8 | 文档站已有 26 路由、固定章节、Playwright axe/视觉基线、Vite 构建与 Vercel 修复；无 `llms.txt`、无 API 结构化 JSON 导出、无 MCP/agent skills 入口；`packages/tokens/generated/manifest.json` 提供令牌清单 | `apps/docs/src/nav.ts`、`apps/docs/tests/`、`packages/tokens/generated/manifest.json`；未发现 llms/MCP 文件 | 73c4c37 | 事实 | 高 | 已有单一源可生成 AI 友好文档的基础 |

---

## I · 国际组件库与架构参考

| # | 主张 | 来源 | 日期/版本 | 类型 | 信心 | 备注 |
|---|---|---|---|---|---|---|
| I1 | gluestack-ui v5 的组件页说明：30+ 组件，每个组件是「复制到你项目里的一个文件」，因此你拥有代码并可修改；组件页对部分组件标 `rsc`（Heading/Text/Box/HStack/VStack/Grid/Card/Icon/Skeleton），部分标 alpha 或仅 RN | https://gluestack.io/ui/docs/components/all-components | 2026 检索（v5） | 官方文档 | 高 | 「copy-to-own + universal」主路线 |
| I2 | gluestack-ui v5 升级指南：v5 转向 Tailwind CSS v4（CSS-first），可选 NativeWind v5（标注 Expo & React Native CLI）或 UniWind（仅 Expo）；v5 主题主要在 `global.css` 的 CSS 变量里 | https://gluestack.io/ui/docs/guides/more/upgrade-to-v5 | 2026 检索（v5） | 官方文档 | 高 | NativeWind v5 页面仍出现 preview/RC 生态信号；升级命令不支持 Next.js 项目（文档原话） |
| I3 | gluestack-ui benchmark 页：RN 上 1000 个组件测试中 v2 比 v1 快但慢于裸 RN（simple 99ms vs 68ms 等）；Web 专用 benchmark 标注“We are working on dedicated benchmarks for the web” | https://gluestack.io/ui/docs/home/performance/benchmarks | 2026 检索 | 厂商基准/说明 | 中 | 只有 RN 有数据，Web 性能不可从该页下结论 |
| I4 | gluestack roadmap：Shipped 含 NativeWind v5/UniWind、BottomSheet/DatePicker/Image-Viewer/LiquidGlass；Upcoming 含 Next.js support（Pending NativeWind v5 web support）、Performance Benchmarking、Interactive Playgrounds | https://gluestack.io/ui/docs/guides/more/roadmap | 2026 检索 | 官方路线 | 中-高 | 说明 v5 的 Web/Next.js 侧仍在完善，不宜作为唯一地基 |
| I5 | shadcn/ui 首页/文档自我定义：“This is not a component library. It is how you build your component library.” 五原则：Open Code、Composition、Distribution（flat-file schema + CLI）、Beautiful Defaults、AI-Ready；组件目录已覆盖 70+ 含 AI Elements、Charts、Data Table、Sidebar 等；另有 Registry、Skills、llms.txt、MCP server | https://ui.shadcn.com/docs ；https://ui.shadcn.com/docs/registry ；https://ui.shadcn.com/docs/cli | 2026 检索 | 官方文档 | 高 | 白盒复制 + registry + AI 工具链的标杆 |
| I6 | shadcn/ui 表单指南以 React Hook Form + Zod + `<Controller>` + `<Field>` 组合实现客户端校验、字段级错误（`data-invalid`/`aria-invalid`/`FieldError`）、数组字段与重置；例子文件顶部署名 `"use client"` | https://ui.shadcn.com/docs/forms/react-hook-form | 2026 检索 | 官方文档 | 高 | 组件库不自建表单状态，做字段语义与集成路径 |
| I7 | Base UI（@base-ui/react 1.10.0）是 unstyled、可无障碍、可组合的 React 原语；支持 React 17+，现代浏览器；组件树可 tree-shake；所有部件可换元素/组合（`render` prop 合并 className/style/handlers/refs）；提供 data attributes、CSS variables、style prop 等样式钩子 | https://base-ui.com/react/overview/about ；https://base-ui.com/react/overview/quick-start ；https://base-ui.com/react/handbook/styling ；https://base-ui.com/react/handbook/composition | 2026 检索（1.10.0） | 官方文档 | 高 | VisibleUI 已用它做行为层；其 `render`/state 属性可直接成为白盒契约基础 |
| I8 | Base UI 表单指南：支持原生约束验证（required/minLength/pattern/step）、`Field`/`Fieldset`/`Field.Error`/`Field.Description`、服务端错误 `errors`、React Hook Form 与 TanStack Form 集成；Field.Root 的 `name` 纳入原生表单提交 | https://base-ui.com/react/handbook/forms | 2026 检索 | 官方文档 | 高 | 表单底座可先做语义层，不重造状态库 |
| I9 | React Aria 的质量原则是 Accessibility、Internationalization、Interactions；内置 WAI-ARIA/APG 行为，跨设备/浏览器/读屏测试（VoiceOver macOS/iOS、JAWS、NVDA、TalkBack）；支持 30+ 语言、RTL、日历/数字格式；组件 style-free，用 data attributes/render props 暴露状态 | https://react-aria.adobe.com/quality ；https://react-aria.adobe.com/getting-started | 2026 检索 | 官方文档 | 高 | 代表「a11y/i18n 最强但更重」的行为层；例子同样用 `"use client"` |
| I10 | HeroUI v3（2026-03 发布）是一次重写：75+ Web 组件、37 Native 组件；React Web 用 React Aria Components，主题用 Tailwind CSS v4 + CSS 变量；按 compound components、styles 按 BEM 独立成包、移除样式即成 headless、全部动画从 Framer Motion 改为原生 CSS transitions/keyframes 并支持 reduce-motion；支持 per-component subpath imports、MCP/Agent Skills/llms.txt | https://heroui.com/en/docs/react/releases/v3-0-0 | 2026-03 | 官方发布说明 | 高 | 与 VisibleUI 的 zero-runtime/CSS 动画方向一致；证明「组件 API 复合化 + 样式分离」是当前高级库主流 |
| I11 | Mantine 7.0（2023-09-18）移除 Emotion 运行时，改为原生 CSS 文件（`@mantine/core/styles.css`）、CSS Modules、组件 CSS 变量、`data-variant`/`data-size`、可 headless（不 import 样式）；Mantine 9.0（2026-03-31）要求 React 19.2+，继续扩展 React 生态；Mantine 提供 llms.txt、MCP server、skills | https://mantine.dev/changelog/7-0-0/ ；https://mantine.dev/changelog/9-0-0/ ；https://mantine.dev/guides/llms/ | 2023/2026 | 官方发布/文档 | 高 | 「移出 CSS-in-JS + 保留 headless 能力 + AI 文档」的完整实例 |
| I12 | Chakra UI 当前安装文档（3.38.0）明说：Today, Chakra UI uses Emotion at runtime；长期方向是 zero-runtime styling model，受 Panda CSS 启发，分阶段推进；Next.js App 指南需要 EmotionRegistry + `useServerInsertedHTML` 处理流式 SSR，并需 `optimizePackageImports` | https://chakra-ui.com/docs/get-started/installation ；https://chakra-ui.com/docs/get-started/frameworks/next-app | 2026 检索（3.38.0） | 官方文档 | 高 | 说明运行时 CSS-in-JS 在 Next/RSC 流式渲染下的额外接线成本 |
| I13 | Ant Design v6 文档（6.7.4）：主题采用 Seed Token → Map Token → Alias Token 三层派生，支持动态换主题/嵌套主题/组件 Token；6.0 起提供 `zeroRuntime` 模式，不再在运行时生成组件样式，需要手动引入静态样式/使用 `@ant-design/static-style-extract` | https://ant.design/docs/react/customize-theme/ | 2026 检索（v6） | 官方文档 | 高 | 企业级 token 分层成熟；zeroRuntime 是可选优化，不是默认架构 |
| I14 | Radix Primitives 以 unstyled accessible 原语与 asChild/组合模式著称；已有初研证据 F9；Base UI 文档说明其由 Radix、Material UI、Floating UI 的创作者参与创建，立意是 accessible/unstyled/composable | https://www.radix-ui.com/primitives/docs/overview/accessibility ；https://base-ui.com/react/overview/about ；初研 `../EVIDENCE.md` F9-F10 | 2026 检索 | 官方文档 | 高 | VisibleUI 选 Base UI 与生态主线一致 |
| I15 | Tamagui 自称 optimizing compiler + web/native 统一样式；v3 benchmark 页显示：Web 场景 Tailwind CSS 在 15 格中 10 格均值最低，Native 15 格 Uniwind 全部最低、Tamagui Tailwind 第二；页面明确未测 SSR、hydration、交互延迟、网络成本，Native 仅一个模拟器/计时到 useLayoutEffect | https://tamagui.dev/docs/intro/benchmarks | 2026 检索（v3 RC/preview 版本） | 厂商基准 | 中-高 | 反面提醒：universal/compiler 有真实性能工程与复杂度，且 benchmark 有边界 |
| I16 | MUI Pigment CSS 官方文档仍标注 experimental/alpha；其 GitHub 状态为 on hold；它是编译期零运行时 CSS-in-JS 并兼容 RSC 的方向，但当前不作为稳定推荐 | https://mui.com/material-ui/experimental-api/pigment-css/ ；https://github.com/mui/pigment-css ；https://mui.com/blog/introducing-pigment-css/ | 2026 检索 | 官方文档/仓库 | 高 | 编译期 CSS-in-JS 路线仍有成熟度风险 |
| I17 | Ark UI 是基于 Zag.js 状态机的 headless 组件，支持 React/Solid/Vue/Svelte；Zag.js 提供可预测的状态转换；初研 F12 | https://ark-ui.com/docs/overview/about ；https://zagjs.com/overview/introduction ；初研 `../EVIDENCE.md` F12 | 2026 检索 | 官方文档 | 高 | 若未来做多框架，状态机是比框架绑定更稳的复用层 |

---

## C · 国内组件库与设计系统

| # | 主张 | 来源 | 日期/版本 | 类型 | 信心 | 备注 |
|---|---|---|---|---|---|---|
| C1 | Arco Design React：60+ 组件，基于 Arco Design 体系；主题通过 Less 变量与 Design Lab 定制；提供 Figma 组件库、Material Market、IconBox、Arco Pro；MIT | https://github.com/arco-design/arco-design/blob/main/README.md | 2026 检索 | 官方仓库 | 高 | 设计到物料平台完整；主题仍依赖 Less 预编译链 |
| C2 | Semi Design（字节）：80+ 组件，2019 年起稳定更新；3000+ Design Tokens、Semi DSM、D2C/C2D；宣称完整 a11y（键盘/焦点/ARIA）、数十种语言 i18n/时区/RTL、SSR 兼容、TypeScript、Foundation/Adapter 架构；MIT | https://github.com/DouyinFE/semi-design/blob/main/README.md | 2026 检索 | 官方仓库 | 高 | 企业级 token+设计运营+多语言最完整；组件与平台较重 |
| C3 | TDesign React（腾讯）：React 16.x 桌面组件库；与 Vue/小程序等 TDesign 组件库保持一致的 API 与 UI；支持暗色模式、自定义主题、tree-shaking；MIT | https://github.com/Tencent/tdesign-react/blob/develop/README.md | 2026 检索 | 官方仓库 | 高 | 多框架一致性是强项；React 版本基线偏旧（README 标 React 16.x） |
| C4 | NutUI（京东）：Vue2/Vue3 移动端 70+ 组件，一套代码 H5 + 小程序；支持按需引用、TypeScript、700+ 组件级变量、i18n（当前 README 列英文/印尼语/繁体中文）、SSR 标注测试阶段；提供多套京东业务主题 | https://github.com/jdf2e/nutui/blob/next/README.md | 2026 检索 | 官方仓库 | 高 | 移动端/小程序与主题变量经验；国际化语言数量少，SSR 仍在测试 |
| C5 | Vant（有赞）：Vue 移动端 80+ 组件，组件平均 1KB（min+gzip）、零第三方依赖、TypeScript、tree-shaking、自定义主题、暗色模式、SSR、i18n 30+ 语言、a11y 标注 still improving；MIT | https://github.com/youzan/vant/blob/main/README.md | 2026 检索 | 官方仓库 | 高 | 小体积/按需/i18n 的移动端标杆；通用 Web 组件与 RSC 未覆盖 |
| C6 | 国内平台的共性（初研 F19 + 上述 README）：设计规范、token/DSM、多框架组件、国际化、物料/主题平台齐全；代价是体系庞大、视觉方言强、对个人多仓的升级/定制摩擦高 | 初研 `../EVIDENCE.md` F19；C1–C5 | 2026 | 综合 | 中-高 | 适合借鉴 token 分层/i18n/多框架治理，不宜整体照搬 |

---

## S · 标准、性能与工程实践

| # | 主张 | 来源 | 日期/版本 | 类型 | 信心 | 备注 |
|---|---|---|---|---|---|---|
| S1 | React Server Components（RSC）在 React 19 稳定；它们在与客户端应用/SSR 服务器分离的环境中运行，可在构建时或每次请求时执行；不能使用交互/大多数 hooks/浏览器 API；可在 Server Component 中渲染来自 Client 模块的 context provider | https://react.dev/reference/rsc/server-components | React 19 文档（2026 检索） | 官方文档 | 高 | RSC 与 SSR 不是同一概念；库需显式客户端边界 |
| S2 | `'use client'` 必须位于模块顶部 import 之前；它把模块及其传递依赖标记为客户端代码；仅用于 Server→Client 边界；Client 组件 props 需可序列化；使用 createContext/hooks/forwardRef/memo/客户端 API 的第三方库必须带 `'use client'` 才能在 Server Component 中直接用 | https://react.dev/reference/rsc/use-client | React 19 文档（2026 检索） | 官方文档 | 高 | 直接解释 VisibleUI 当前无边界 + 单文件打包的风险 |
| S3 | Next.js App Router `use client` 文档：Client Component 用于状态、事件处理、浏览器 API；`use client` 定义 server/client boundary，模块导出的组件作为客户端入口；不必给每个客户端文件重复加 | https://nextjs.org/docs/app/api-reference/directives/use-client | 2026-10-05 更新 | 官方文档 | 高 | 可作为 VisibleUI Next 夹具的验收依据 |
| S4 | Core Web Vitals 当前稳定指标与阈值：LCP ≤ 2.5s、INP ≤ 200ms、CLS ≤ 0.1；按 75 分位评估；LCP 测加载、INP 测交互、CLS 测视觉稳定。Lighthouse 等 lab 工具不能测真实 INP，可用 TBT 作代理；lab 不替代 field | https://web.dev/articles/vitals | 2020-05-04 发布，2024-10-31 更新 | 标准解释/行业标准 | 高 | VisibleUI 文档与消费示例应同时看 lab 与真实 field；库大小只是其中一因 |
| S5 | Node.js 包 `exports` 字段定义公开入口、支持 subpath 與 conditional exports，并能封装未导出的子路径（未定义子路径报 `ERR_PACKAGE_PATH_NOT_EXPORTED`）；新包推荐显式 exports | https://nodejs.org/api/packages.html#package-entry-points | Node v26.15.1 文档（2026 检索） | 官方文档 | 高 | 支撑 per-component subpath 与公共 API 边界 |
| S6 | webpack tree shaking：ES2015 静态模块结构 + `sideEffects`；CSS 文件必须列入 `sideEffects` 否则生产构建可能被剪掉；建议用最小消费者应用只 import 一个组件并检查 production bundle 验证配置 | https://webpack.js.org/guides/tree-shaking/ | 2026 检索 | 官方文档 | 高 | VisibleUI 已将 CSS 列入 sideEffects；还缺最小消费者验证与体积预算 |
| S7 | CSS `@layer` 可声明级联层顺序，同一层规则一起参与级联；层顺序决定优先级，层内选择器复杂度不再与层间竞争；未分层样式优先级低于命名/匿名层（normal declarations）；`!important` 反转层序 | https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@layer | 最后修改 2026-04-20 | 标准/文档 | 高 | 可作为 VisibleUI `tokens → base → components → utilities` 覆盖契约参考（需评估兼容与迁移） |
| S8 | `content-visibility: auto` 可跳过视口外内容渲染，保留 DOM 与无障碍树；`hidden` 会从无障碍树/查找/tab 顺序移除；常配 `contain-intrinsic-size` 避免滚动条跳动；`content-visibility: auto` 仍可被查找/tab/选择 | https://developer.mozilla.org/en-US/docs/Web/CSS/content-visibility | 最后修改 2026-11-10 | 标准/文档 | 高 | 只适合长文档/大型列表等场景，需实测与不滥用 |
| S9 | WCAG 2.2（2024-12-12 Recommendation）：文本对比 ≥4.5:1、非文本/焦点 ≥3:1；2.5.8 Target Size (Minimum) AA 为 24×24 CSS px（有间距/等效/行内等例外）；2.5.5 Enhanced 为 44×44；2.4.11 Focus Not Obscured AA；3.1.1 Language of Page A 要求声明页面语言 | https://www.w3.org/TR/WCAG22/ ；https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html | WCAG 2.2 | 标准 | 高 | VisibleUI 已有对比度/焦点/axe 基础；24px 目标与语言声明需补检查 |
| S10 | WAI-ARIA Authoring Practices Guide 提供各 widget 的 role/state/property 与键盘交互模式，是自造交互组件的对照清单 | https://www.w3.org/WAI/ARIA/apg/ | 持续更新（2026 检索） | 标准/指南 | 高 | Base UI/React Aria 继承大部分，但组件库仍需在真实审查中验证 |
| S11 | `:focus-visible` 让作者能按输入方式控制焦点指示（键盘/程序聚焦显示，鼠标点击通常不显示），用于替代盲目移除 outline | https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:focus-visible | 最后修改 2026-10-16 | 标准/文档 | 高 | 已有实现保留，继续作为门禁与文档内容 |
| S12 | W3C clreq（中文排版需求）：汉字/标点原则上 1:1 方形；地区差异大于繁简差异；标点位置/行首行尾禁则/中西文混排有区域规则；正文不应硬套英文断行规则 | https://www.w3.org/TR/clreq/ | 2026-11-04 Group Note Draft | 标准文档 | 高 | 初研 C4 的更新版；VisibleUI 的中文排版需真实样本验证 |
| S13 | llms.txt v2.1（Jeremy Howard，2024-09-03）：为 AI agent 提供站点/子路径的 Markdown 概览与链接清单，包含 H1/blockquote/sections/file lists；可在路径根放置，推荐相邻 `.md` 页面与 `Link rel="describedby"`；已被 Mintlify 等平台与多家 AI 厂商采用 | https://llmstxt.org/ | v2.1（2026 检索） | 行业提案/标准 | 中-高 | 不是 W3C/IANA 标准；低门槛可做，但需配合 `.md` 质量 |
| S14 | USWDS 官方可访问性页：以四原则（Perceivable/Operable/Understandable/Robust）为基，组合自动工具、键盘、读屏（VoiceOver/JAWS）、缩放、触屏、跨浏览器与人工测试；明确“组件可访问不等于你的服务可访问”，项目团队仍需自己的测试；已有组件 ACR/VPAT | https://designsystem.digital.gov/documentation/accessibility/ | 2025-06-02 更新 ACR；2026 检索 | 政府官方实践 | 高 | 支撑 VisibleUI 的“门禁 + 人工清单”双层验收 |
| S15 | USWDS 设有 Performance guidelines（3 个月研究团队性能指南，含 What/Why/How 与 performance research）；GOV.UK Design System 分 Styles/Components/Patterns/Community，全部组件/pattern 经用户研究（含残障与低数字素养用户），components/patterns 需符合贡献标准（Useful/Unique/Usable/Consistent/Versatile 等） | https://designsystem.digital.gov/performance/ ；https://design-system.service.gov.uk/ ；https://design-system.service.gov.uk/community/contribution-criteria/ ；https://gds.blog.gov.uk/2018/06/22/introducing-the-gov-uk-design-system/ | 2026 检索 | 政府官方实践 | 高 | 支撑「模式库 + 贡献门槛 + 性能指南」路线 |

---

## H · 历史、传统与治理经验

> 初研已有完整证据（`../EVIDENCE.md` A–H），此处只记本轮直接引用的条目与新增补充；历史经验多为规范/经验性，不作现代实证数据使用。

| # | 主张 | 来源 | 日期/版本 | 类型 | 信心 | 备注 |
|---|---|---|---|---|---|---|
| H1 | Dieter Rams 十原则：好设计是有用、美、可理解、克制、诚实、耐久、细致、尽可能少等；Rams 自称不是不可争议教条 | Vitsoe / Rams Foundation；初研 `../EVIDENCE.md` E1 | 1970s/2002 | 经典设计原则 | 高 | 「少而精」支持 VisibleUI 不追求 80+ 组件 |
| H2 | Müller-Brockmann / Swiss/International Typographic Style 以数学网格、非对称、客观清晰组织信息；Vignelli 视网格为内容组织的一致结构 | 初研 `../EVIDENCE.md` E2-E3 | 1950s–2010 | 设计史/经典 | 高 | 对文档/组件布局的秩序原则；不是科学定律 |
| H3 | 北宋《营造法式》以「材」为祖、八等材、分°为最小模数推导构件；但研究指出材分主要控制构件截面等微观尺度，不等于现代整体模数制；清《工程做法则例》改用斗口模数 | 初研 `../EVIDENCE.md` E4（故宫/建筑史研究） | 1103/2018/2025 | 史料/研究 | 高 | 可迁移「基准单位→等级→组合」；不可浪漫化为现代设计系统 |
| H4 | Alexander《A Pattern Language》(1977) 253 个模式，每个是「问题-语境-核心解法」；Kholmatova《Design Systems》区分 functional/perceptual patterns 并强调设计系统 ≠ 组件库；Frost 把 tokens/icons/components/reference website 作为多资产 | 初研 `../EVIDENCE.md` E5-E7 | 1977/2013/2017 | 经典理论/专著 | 高 | 支撑「Pattern 文档」与「共享实践语言」 |
| H5 | Apple 1986/1987 年 Human Interface Guidelines 以桌面界面基本设计原则与「来自现实世界的隐喻」组织平台一致性；Computer History Museum 保存早期 HIG 起源访谈/文档 | 历史 HIG 最终草案 PDF：https://aresluna.org/ui-style-guides/Apple%20historic/Human%20Interface%20Guidelines%20(Final%20Draft,%201986-12).pdf ；Computer History Museum 档案：https://archive.computerhistory.org/resources/access/text/2014/10/102739956-05-01-acc.pdf ；2026 检索 | 1986/1987 | 历史一手文档/档案 | 高 | 平台指南从「人机一致」开始；现代对应为 tokens/API/a11y 契约 |
| H6 | IBM SAA Common User Access（CUA，1987）试图为应用提供一致的用户界面与交互标准（菜单/快捷键/面板等）；后续有多篇 IBM Systems Journal/指南文献 | IBM Systems Journal 文献（bitsavers 档案副本）：ftp://bitsavers.informatik.uni-stuttgart.de/pdf/ibm/IBM_Systems_Journal/273/ibmsj2703I.pdf ；参考：https://www.susandoreydesigns.com/software/CommonUserAccessGUIDesign.pdf ；2026 检索 | 1987/1991 | 历史文献/行业资料 | 中-高 | 仅作历史定位，不引用具体按键细节；原始 IBM 文档访问受限 |
| H7 | GOV.UK Design System（2018 起）公开 Styles/Components/Patterns，所有组件/pattern 经用户研究并满足 AA；贡献标准要求 useful/unique/usable/consistent/versatile 等；强调组件可访问 ≠ 服务可访问 | https://design-system.service.gov.uk/ ；https://design-system.service.gov.uk/community/contribution-criteria/ ；https://gds.blog.gov.uk/2018/06/22/introducing-the-gov-uk-design-system/ | 2018/2026 检索 | 官方实践 | 高 | 模式/贡献标准/研究证据的现代制度化样本 |
| H8 | 初研现代实证：Fitts 1954（目标大小/距离）、Hick-Hyman（选择数）、Cowan 2001（约 4 chunks）、WCAG/APG、Emil Kowalski/Apple/Material motion 等支持组件行为与状态设计；Dyson & Haselgrove 2001 支持中文/英文中等行宽 | 初研 `../EVIDENCE.md` B/C/D 节 | 1954–2026 | 实证/标准/实践 | 高 | 新报告只做路线映射，不重抄原始数据 |

---

## 检索缺口与未验证项

- 未在 VisibleUI 实际建立 Next.js App Router 夹具验证 RSC/客户端边界；L4 为源码事实与标准推演，不是运行结果。
- 未测量单个组件导入后的真实 consumer bundle（tree-shaking 结果）；L2 是整包 dist 大小。
- 未做真实用户/无障碍人工测试（NVDA/JAWS/VoiceOver）；现有只有 Chromium + axe；Safari/Firefox 未测。
- 未实测 gluestack v5/HeroUI v3/Mantine 9/Ant 6 在当前项目/Node 版本下的构建与运行表现。
- gluestack v5 / Tamagui benchmark 是厂商页面和特定夹具，不能直接外推至 VisibleUI；已在报告中作为信号而非定论。
- IBM CUA/早期 Apple HIG 原始文档访问有限；仅作历史脉络证据，不用于具体 API 或精确规范结论。
- Cannot confirm 2026 年一线 real-world adoption metrics for all libraries; no npm download/issue quantitative comparison in this round.
