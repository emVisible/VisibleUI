# VisibleUI 调研报告

**日期**：2026-12-22  
**方法**：`recon` full（决策问题卡 + 纵向源码审计 + 横向全景 + 方向判断）  
**配套**：[PLAN-TODO.md](PLAN-TODO.md) · [EVIDENCE.md](EVIDENCE.md)  
**参考仓快照**：Ametrine `06abd8d` · Stoa `01f4146` · Axis `b5f2f13`  
**引用方式**：正文 `[A8]`、`[B1]` 等编号对应 EVIDENCE.md 中的证据行（含链接、日期与版本）。

---

## 0. 结论摘要（先看这一页）

**判断**：VisibleUI 不应成为「第三套复制粘贴的 CSS / 又一组 React 组件」，而应是一套
**token 单一事实源 + 可访问行为原语 + 自有视觉皮肤 + 活文档 WebUI** 的跨端设计系统。
它的竞争力不在组件数量，而在：**三仓共有的克制审美被抽成稳定规则，交互与无障碍成为默认值，
每个组件在 WebUI 里可被立即看见、操作、对照代码**。

### 推荐路线（供主人拍板）

1. **统一主题，Light / Dark 两种模式**（主人 2026-12-22 补充）：**不设三种主题预设**；
   VisibleUI 只有一套统一的视觉语言 **Visible**，同时提供 Light / Dark 两套语义令牌。
   三仓的差异不再保留为预设，而是作为统一主题的素材收敛：
   - 取 **Ametrine**：语义令牌架构、清晰的控件状态、鸢尾紫强调色与产品后台经验；
   - 取 **Axis**：编辑式排版与阅读节奏（衬线展示/文档标题、暖中性色温、发丝边框、已实测的对比度与焦点环）；
   - 取 **Stoa**：克制与密度控制（无装饰阴影、等宽数字、32px 紧凑行高作为组件的 `size=sm` 基准）。
   统一主题的初步立场见 §6.3；**不再存在 `visible / editorial / workbench` 三套主题或按仓切主题**。
2. **Web 优先，原生独立适配**：`@visible-ui/react`（React 19 + 标准 CSS + CSS 变量；行为交
   Base UI 一类 headless 原语）与 `@visible-ui/native`（React Native / Expo + Reanimated，
   与 Ametrine Amy Mobile 同栈）共享令牌、命名和状态契约，但各自实现平台最佳呈现。
   不押注 Tamagui / NativeWind v5 这类统一运行时作为地基（理由见 §6.2）。
3. **令牌是唯一源**：DTCG 2025.10 兼容 JSON（primitive → semantic → alias 三层）经构建输出
   CSS 变量 / TypeScript / React Native theme；**禁止**再把色值手抄进各仓（Ametrine 移动端已出现
   深色 danger `#f97066` vs Web `#f5817a` 的漂移 [A8]）。
4. **文档 WebUI 是旗舰陈列室，不是默认主题的文档站**：用 VisibleUI 自己搭 Vite + React 文档；
   每页固定结构（用途 → 实时示例 → 何时不用 → anatomy → 全状态矩阵 → 生成的 Props 表 → 无障碍/键盘 →
   Do/Don't → 状态与 changelog）；用 Playwright + axe-core + 截图基线 + 对比度门禁做验收。
5. **v0.1 先做深，不做全**：基础令牌 + 排版 + 颜色/主题 + 核心 P0 组件（约 25–30 个）+
   图标/品牌资产 + WebUI；复杂表格/日期选择/图表/拖拽排序放 P1/P2。

### 什么会让结论改变

- 如果重心只在 Web、短期不做原生：`@visible-ui/native` 延后，只导出 tokens 给 RN 即可。
- 如果移动端是主战场且接受各平台原生外观：走 Expo UI + 原生主题，tokens 仍共享。
- 如果阅读/文档与产品后台的排版长期冲突：在**统一主题内**增加受控的 Prose/阅读排版层与组件尺寸变体
  （`size=sm|md|lg`），不另开主题预设，也不允许各仓自造第二套皮肤。

### 最高优先的四个风险

1. **统一主题被三仓旧习惯拉扯**：各仓历史样式/自定义 CSS 会诱导"局部例外"；迁移只能通过 VisibleUI
   token 与组件，差异只允许落在受控的 `size`（sm/md/lg）与响应式/平台适配上，不允许仓内覆盖成第二套皮肤。
2. **CJK 字体体积与回退**：全量 Noto Sans SC 变量字体约 17.3MB [C8]；正文走系统字体栈，展示字体按需子集化。
3. **自研组件长期维护成本**：行为/无障碍交给 headless 原语，VisibleUI 只拥有视觉层与文档。
4. **许可**：Ametrine 为 Apache-2.0；Stoa、Axis 根目录未见 LICENSE [A18]。开源前需主人定许可证，
   不要直接复制未授权代码/资产进公开发布包。

---

## 1. 决策问题与研究方法

```text
问题：个人跨端 UI 组件库 VisibleUI 应当是什么形态，才能在「个人长期复用 / 多端一致 /
      高审美与交互质量 / 可开源」四个要求下同时成立？
要决定：定位与边界；视觉语言与主题体系；跨端架构与包边界；组件/资产目录；
        文档 WebUI 形态；质量门禁与维护机制；v0.1 切法。
不决定：具体业务页面改版；现在开始写实现代码。
```

- **纵向**：先读三个参考仓的样式入口、令牌、组件、移动端主题、已有设计文档与审计记录（§2）。
- **横向**：国际设计系统（Apple/Material/Fluent/Carbon/Spectrum/Polaris/Primer/GOV.UK）、
  国内组件库（Ant/Arco/Semi/TDesign/NutUI）、行为原语（Radix/Base UI/React Aria/Ark/Zag/shadcn）、
  跨端方案（Tamagui/gluestack/NativeWind/Expo UI/Restyle）（§5）。
- **纵深**：历史与经典（Swiss 网格、Rams、Vignelli、Alexander、中国《营造法式》）、
  排版与阅读研究、认知与人因、动效与可访问性、色彩科学（§3–§4）。
- **证据**：全部条目见 [EVIDENCE.md](EVIDENCE.md)；引用缺口与未验证项单列 §8。

---

## 2. 纵向审计：Ametrine / Stoa / Axis 已经告诉了我们什么

### 2.1 三个仓的视觉体系速写

| 维度 | Ametrine（Web + Amy Mobile） | Stoa（本地管理界面） | Axis（文档站） |
|---|---|---|---|
| 技术栈 | React 19.2 + Vite 8 + Tailwind 4.3 + TS 6；移动端 Expo 58 / RN 0.88 / Reanimated 4.7 [A1][A7] | React 19.3 + Vite 8.4 + TS 7；单文件 `index.css` 5834 行 [A9] | Astro 5.18 + LESS 4.6 + TS；12 个样式文件 963 行 [A12] |
| 令牌方式 | 语义 token + `.dark` 整体切换，组件不写 `dark:` [A2] | 大段手写 CSS + 顶部 `:root` 变量（bg/surface/line/ink/dim/accent…）[A10] | `tokens.less` + `themes/light|dark.less` + base/prose/motion 分层 [A12][A13] |
| 颜色气质 | 冷中性 + 紫强调：`#5a4bd4 / #9c8ff5`，浅灰蓝底 [A3] | 暖黑：`#0e0e0d / #ebe8e2`，淡紫强调 `#a99fc0`，角色橘 `#d99a5b` [A10] | 暖纸/暖黑：`#f7f6f4 / #0f0f0f`，低饱和紫灰 `#696179 / #9b93b0` [A14] |
| 形状/阴影 | 圆角 4–14、轻阴影三层；个人产品感 | 直角、无阴影、无圆角动画；高密度 32px 行；弱化颜色、用透明度表达 tier [A10] | `--radius: 0`；几乎无阴影；栅格文档感 [A13] |
| 字体 | LXGW WenKai → PingFang/Noto 回退；JetBrains/SF Mono [A4] | SF Mono/JetBrains Mono + PingFang/Source Sans 3 [A10] | Noto Serif SC 标题 + Source Sans 3/PingFang 正文 + JetBrains Mono [A13] |
| 动效 | keyframes + 全局 reduced-motion（含无限循环处理）[A4] | `0.14s` + `cubic-bezier(0.2,0.7,0.2,1)` [A10] | `0.2/0.4s` + `cubic-bezier(0.16,1,0.3,1)`；`fade-rise`/`line-expand` [A13] |
| 组件资产 | 20 个通用组件集中在 `ui.tsx`（1225 行），含 DataTable/Modal/Tabs/Picker/Disclosure 等 [A5] | 17 个 tsx 页面/部分组件，class 驱动，交互与样式耦合 [A9][A11] | 13 个 Astro 组件偏文档壳；无应用级组件库 |
| 可访问性现状 | 有 aria/role、焦点钩子、reduced-motion [A4][A5] | 有 reduced-motion 与个别 aria-label；无统一行为层 [A11] | 审计曾暴露对比度 3.4:1、无焦点环、双 h1、死令牌；后续已补对比度门禁与焦点环 [A15][A16] |

### 2.2 共性、差异与已经付过学费的坑

**共性（可以直接进入 VisibleUI 的默认值）**
- 明暗双主题都是语义 token 级切换，而非组件级 `dark:` 补丁。
- 正文都偏无衬线，代码/数字用等宽并 `tabular-nums`；克制、少色。
- 三仓都已接受 `prefers-reduced-motion`；Axis/Ametrine 还处理了无限动画与 canvas 暂停 [A4][A16]。

**真实差异（现在要收敛成一套统一主题，而不是保留为预设）**
- 形状语言：Ametrine 圆角轻阴影 vs Stoa/Axis 直角无阴影 → 统一主题要给出一个主立场
  （§6.3 建议：小圆角 + 发丝边框优先，阴影只给浮层；零圆角路线作为备选对比）。
- 密度：Stoa 32px 行高是为了让 49 个技能一屏半看完 [A10]；Ametrine 后台需要更舒展的容器与表单
  → 做成组件 `size=sm|md|lg` 的密度变体，不拆主题。
- 字体声音：Ametrine 手写体温、Axis 编辑衬线、Stoa 等宽数据感 → 统一成一套三栈系统：
  衬线只做展示/文档标题，无衬线做 UI 与正文，等宽做代码/数字（§4.3 / §6.3）。

**已证实的坑（它们就是 VisibleUI 的需求清单）**
1. **双源手工复制会漂移**：Ametrine 移动端 `theme.ts` 复制 Web 调色板，已经出现深色 danger/success、浅色
   success、line 等 4+ 处色值不一致 [A8] → 必须单一源生成。
2. **对比度不能靠肉眼**：Axis 审计实测 `--color-text-faint` 仅 3.41/3.40:1，且 muted/faint 肉眼几乎不可分；
   修复后又发现半透明背景合成后的 4.27:1 漏网 [A15][A16] → 对比度门禁要解析 token、按 alpha 合成所有实色背景。
3. **死令牌与失效回退**：Axis 曾保留从未加载的字体名、0 引用 token、`--color-meta` 与 accent 完全相同的假别名 [A15]
   → token lint + 生成，不手写“假三档灰”。
4. **焦点/键盘/语义是手写 CSS 的高频漏项**：Axis 审计前无 `:focus-visible`、无 skip-link、无焦点陷阱；
   Stoa 的焦点样式也只覆盖个别元素 [A11][A15] → 行为层必须来自经过测试的原语，测试必须覆盖键盘路径。
5. **文档与断点会随仓膨胀**：Axis 审计前 7 个断点、79 个 `!important` [A15] → 统一断点/间距阶梯与 lint。
6. **动画的现实细节**：120Hz 屏用固定 0.016 dt 会双倍速；无限循环在 reduced-motion 下只把 duration 调成
   0.01ms 会变成闪烁 [A4][A16] → 动效规范要包含这些反例。

### 2.3 对 VisibleUI 的直接设计含义

- **必须有一个独立的 tokens 层**（不跟组件打包在一起），且可生成 Web/RN 两端产物——直接消除 A8 类漂移。
- **必须把行为/无障碍从样式层拆开**——Stoa/Axis 手写 CSS 的坑（焦点、ARIA、键盘）由 headless 原语兜底。
- **统一主题要吸收三仓的长处而非拼贴**：Ametrine 的语义清晰 + Axis 的编辑排版 + Stoa 的克制密度，
  用同一套令牌与组件表达；旧仓迁移时只换令牌与组件，不再各养一套皮肤。
- **先建 WebUI 与验收门禁，再扩组件数量**——否则会重走「组件很多、质量参差、文档过期」的老路。

---

## 3. 历史与经典：可迁移的底层原则（以及不能浪漫化的部分）

### 3.1 网格与模数：从「材分」到设计令牌

- **Swiss/国际主义**用数学网格、非对称平衡、无衬线与客观层级建立秩序；Müller-Brockmann 把模块网格
  系统化为可教学的方法 [E2]。Vignelli 说网格是组织内容、提供一致性的基本结构 [E3]。
- 中国北宋《营造法式》以「材」为祖、材有八等，材高 15 份、宽 10 份，以「分°」为最小模数推导构件尺寸；
  清《工程做法则例》改为斗口模数 [E4]。它和现代设计令牌的相通处是：**先定基准单位 → 分级 → 组合生成**。
  但要诚实：研究指出《营造法式》的材分制主要体现在构件截面等微观控制，并非控制建筑整体比例的现代
  模数制 [E4]。所以它给 VisibleUI 的启发是「基准单位 + 等级 + 组合规则」，不是「古人已有设计系统」的
  修辞。

**迁移到 VisibleUI**：tokens 分 primitive / semantic / alias 三层；间距用 4px 基数的有限阶梯，而不是随手值；
断点/栅格集中声明；统一主题的 spacing、字号、圆角都来自同一套模数；场景差异用组件的 `size`/密度变体
表达，不再靠主题预设。**不能迁移**：把网格当装饰、把模数当拒绝例外值的教条；组件遇到真实内容长度/
语言变化仍要弹性容器。

### 3.2 少而精、诚实、细节：Rams 与 Vignelli

Rams 十原则中与本项目最相关的是：好设计是**有用的、美的、可理解的、克制的、诚实的、耐久的、
细致到最后一处、尽可能少的（Less, but better）**；Rams 自己也说这些不是不可争议的教条 [E1]。
Vignelli 的「设计是信息的组织」同样把克制和结构放在装饰之前 [E3]。

**迁移到 VisibleUI**：
- 默认视觉不超过「中性底 + 一个语义强调色 + 成功/警告/危险」；动效只服务状态与空间连续，不做表演。
- 文档要诚实：写清「何时不用」和已知限制，而不是只放漂亮截图（GOV.UK 的 patterns 也是任务级、带研究依据）[F8]。
- **不能迁移**：把「少」误读成功能缺失——Stoa 的少是多轮删出来的（49 行一屏半看完的 32px 行高）[A10]，
  不是一开始就不做资产。

### 3.3 模式语言：组件文档要写成 Pattern，而非 Props 说明书

Alexander《A Pattern Language》(1977) 的每个模式是「问题—语境—核心解法」，可复用而不失具体性 [E5]。
Kholmatova 区分 functional patterns（按钮/表单）与 perceptual patterns（色彩/字体/动效/质感），
并强调设计系统 ≠ 组件库，而是一套共享实践与语言 [E7]。Frost 的生态模型把设计系统分为 tokens、icons、
UI components、reference website 四个关键资产 [E6]。

**迁移到 VisibleUI**：
- 每个组件页必须有「何时用 / 何时不用 / 用什么替代」，并配真实反例；把「模式」放在组件之上
  （如「危险操作的确认与撤销」「长列表检索/命令面板」）。
- 组件命名用目的性的名字（如 `Callout`/`InlineAlert` 的语义边界），而非纯外观名；
  命名影响使用者思维 [E7]。
- **不能迁移**：把原子设计当成硬性目录结构；小系统不需要 atoms/molecules 五层文件夹，只需依赖清晰。

### 3.4 排版与阅读：经典比例 + 实证边界

- Bringhurst：单栏 45–75 字符、66 理想；多栏 40–50 [C1]。Butterick：45–90 字符（含空格）[C2]。
- 屏幕阅读实验 Dyson & Haselgrove (2001)：55 字符/行的理解成绩显著优于 100 字符/行 [C3]。
  所以 **VisibleUI 的正文容器上限应落在约 60–70 个拉丁字符（中文约 30–40 字/行）**，
  文档正文可参考 Axis 的 `content-max: 42rem` [A13]；应用界面则按密度分档。
- 中文排版不能照搬英文：W3C clreq 规定汉字/标点 1:1 方形、地区差异大于繁简差异、行首行尾禁则
  （“先挤进后推出”）、省略号/破折号不可拆行、西文单词不可断行 [C4]。这些应进入排版 token/基础 CSS
  的默认值与示例，而非每个使用者自己处理。
- Apple HIG 给平台最小字号（iOS 17/11pt、macOS 13/10pt 等）、避免 Light 字重、支持 Dynamic Type ≥200% [C5]；
  Material 3 用 Display/Headline/Title/Body/Label 角色而非 h1–h6 [C6]。
- 技术层：`tabular-nums` 防数字跳动；`text-wrap: balance` 用于短标题（浏览器有行数上限）、`pretty` 用于正文；
  `font-display: swap/optional`；CJK 大字体不能全量首屏（Noto Sans SC 变量字体约 17.3MB）[C7][C8]。

**迁移到 VisibleUI**：定义语义字阶而不是 6 个 h 标签；中文/英文/等宽三栈并写清回退；
正文默认系统 CJK 字体栈（零加载成本），可选展示字体按需子集化；在所有组件里强制数字等宽类/令牌。
**不能迁移**：把「66 字符」硬编码成 `max-width: 66ch` 就完事——`ch` 对中文字形宽度不等价，需按
语言/字号分别设上限并实测 [C4]。

### 3.5 传统方法的边界

Rams、网格、材分制都是**规范性/经验性传统**，不是受控实验结论；它们解释「为什么看起来对」，
不能替代现代验证：真实对比度、键盘/读屏、性能、可用性测试（见 §4）。传统给方向，现代科学给门槛。

---

## 4. 现代证据与标准：VisibleUI 的硬约束

### 4.1 可访问性（WCAG 2.2 + WAI-ARIA APG）

- **对比度**：正文 ≥4.5:1、大字 ≥3:1、非文本（边框/焦点/图标/状态）≥3:1 [B1]。
- **目标**：指针目标 ≥24×24 CSS px（AA 2.5.8，含等效/间距例外）[B2]；组件设计可用 24px 为绝对地板，
  常用操作 32–40px。
- **焦点**：2.4.11 AA 焦点不能被 sticky 元素完全遮挡；2.4.13 AAA 焦点区至少 2px 周长且状态变化对比 ≥3:1 [B2]。
  Axis 已用 `--color-focus` 实测 ≥5:1 [A14]。
- **行为**：APG 逐 widget 规定 role/state/property 与键盘行为 [B3]；用 Base UI/React Aria 可继承大部分，
  但产品/组件库还要负责 label、错误文案、焦点顺序与真实流程测试 [F6][G4]。
- **减动效**：WCAG 2.2.2 A 要求自动移动 >5s 可暂停/停止/隐藏；2.3.3 AAA 要求交互触发的非必要运动可禁用 [B4][D12]；
  Apple Reduced Motion 建议把有语义的运动替换为 dissolve/highlight/color shift，而不是全部删掉 [B5]。
- **APCA 现状**：APCA 是候选/公共 beta，不是 WCAG 2/2.2 规范；WCAG 3 草案未采用确定算法 [B7]。
  结论：**WCAG 2.2 比例做合规门禁；APCA Lc 可作深色/中间色的第二意见**，不要宣称「APCA 合规」。

### 4.2 色彩与主题：感知均匀 + 语义角色 + 对比度门禁

- OKLCH/Oklab（Ottosson 2020）提供更符合感知的 L/C/H，适合从 seed color 生成成体系的色阶，CSS Color 4 已支持，
  DTCG 2025.10 也支持 Oklch/P3 [B6][B11]。
- Radix Colors 的 12 步角色映射是成熟范式：1–2 背景、3–5 组件状态底、6–8 边框/焦点环、9–10 实色底、
  11–12 文本；并且同时提供浅/深/alpha [B8]。Material 3 的 key color → 13 tone → 语义角色 [B9] 同样成熟。
- 任何生成都**不能跳过对比度门禁**：Axis 的实测证明 `accent` 压在同色系淡底、半透明色压在合成底上都会翻车 [A16]。
- 因此 VisibleUI 的令牌模型建议：

```text
Primitive（原始值，如 iris-50…950、neutral-0…1000、space-4、radius-md）
  → Semantic（角色：bg.canvas / bg.surface / fg.primary / fg.muted / border / accent / status.success / …）
  → Component alias（可选：button.primary.bg.default / … 只对确有需要的组件暴露）
```

- `Mode`：`light` / `dark`（v0.1 只交付这两种；高对比 P1）；**唯一主题** `Visible`；
  `ColorPreset` 作为令牌层能力保留，但 v0.1 只交付一套默认语义色（iris 强调 + 暖中性基底），
  **不**用多彩/多主题预设制造多种风格；未来若加色彩预设，也只改强调色语义映射，不改形状、字体、密度。
- 统一主题 `Visible` 的起点（**候选值，需经门禁后才冻结**）：

| 维度 | Light 起点 | Dark 起点 | 统一主题的收敛立场 |
|---|---|---|---|
| 中性基底 | 取 Axis 暖纸系：bg `#f7f6f4`、surface `#efeeeb`、text `#1a1917` [A14] | 取 Axis/Stoa 暖黑系：bg `#0f0f0f` / `#0e0e0d`、surface `#1a1a1a` / `#151514`、text `#f5f3ef` / `#ebe8e2` [A10][A14] | 去掉 Ametrine 的冷蓝偏移，统一用**暖中性**；明暗仍是同一套语义角色 |
| 强调色 | 取 Ametrine iris `#5a4bd4` 起点 [A3]，过门禁后微调 | 取 `#9c8ff5` 起点 [A3]，过门禁后微调 | 整个系统**唯一强调色相**（链接/选中/焦点/图表主序列），低饱和、不发荧光 |
| 状态色 | success / warning / danger 从 Ametrine 语义起点派生并过门禁 [A3] | 同左，按深色底反相重算 | 同一套语义状态色，不因模式改变含义 |
| 形状/阴影 | 建议小圆角（控件 4–6、容器 8–10）+ 发丝边框优先；阴影只给浮层（详见 §6.3） | 同左 | 不保留 0 圆角/暖黑仅深色的主题分叉，也不保留 Ametrine 大圆角/卡片重阴影 |
| 字体 | 衬线：Noto Serif SC / 宋体回退（展示/文档标题）；无衬线：Source Sans 3 / PingFang / Noto Sans（UI 正文）；等宽：JetBrains Mono（代码/数字） | 同左 | 统一三栈；不使用 LXGW WenKai 作为默认主题字体（可作为个人可选覆盖） |
| 密度 | 4px 间距阶梯 + UI 基准 14px；表格/工具栏提供 `size=sm`（32px 行高） | 同左 | Stoa 的 32px 行不是主题，而是紧凑组件尺寸；Ametrine 的舒展作为 `md` |

> 注意：Axis 当前浅色 `--color-text-faint` 曾只有 3.40:1 [A15]；抽取到 VisibleUI 时不能原样复制，
> 必须把它映射到通过 AA 的语义 token（Axis 已修为 5.97/4.97 [A16]）。旧仓色值只作审美起点，不作合规依据。

### 4.3 排版：语义字阶与 CJK 优先

建议 v0.1 的字体角色（不是最终像素表，Shape 阶段再用真实渲染定稿）：

| 角色 | 用途 | 默认倾向 |
|---|---|---|
| Display / H1–H3 | 页标题、空态大标题 | 紧行高 1.2–1.3；统一主题中展示/文档标题用衬线（Noto Serif SC/宋体回退），应用内标题可按层级同栈；可 `text-wrap: balance` |
| Body / Body-sm / Caption | 正文、辅助说明、元信息 | 应用 UI 基准 14px；文档正文 17–18px；行高 1.55–1.8；文档行宽 45–75 字符 [C1][C2] |
| Label / Overline | 表单标签、分组标题、表头 | 中性强调，不靠全大写/大字距硬撑中文 |
| Code / Mono / Numeric | 代码、路径、ID、指标 | JetBrains Mono + 中文回退 + `tabular-nums` [C7] |

- **字体策略（一套三栈，不按主题切换气质）**：UI 正文默认系统 CJK 栈（PingFang SC / HarmonyOS Sans /
  Noto Sans CJK / Microsoft YaHei）；拉丁可选 Source Sans 3 / 系统；等宽 JetBrains Mono（OFL）；
  展示/文档标题可用子集化 Noto Serif SC（OFL）。不使用 LXGW WenKai 作为默认主题字体（可保留为个人覆盖）。
  所有字体使用 OFL 并在再分发时附许可 [C9]；不要把 17MB+ CJK 全量打进首屏 [C8]。
- **字号不能低于平台底线**（iOS 11pt、macOS 10pt 等）[C5]；支持 200% 文本放大时布局不截断/不重叠——
  这是 v0.1 必须有的组件测试项，不是以后再说。
- **中文标点/断行**：默认 `lang="zh-CN"` 下启用浏览器禁则（实测 `line-break`/`text-spacing` 支持度），
  提供手动断行控制；富文本/Markdown 渲染与组件截断需按 CLREQ 检查 [C4]。

### 4.4 动效：频率、目的、时长、物理与降级

综合 Apple HIG、Material 3、NN/g、Emil Kowalski 的实务经验（[D8]–[D11][B10]）：

1. **先问要不要动**：高频交互（hover、键入、点击反馈）能不动就不动或极短；动效只用于
   ① 反馈（按下/成功/错误）② 空间连续（从哪来、到哪去）③ 状态变化解释（展开/收起/排序）④ 罕见的关键时刻。
2. **缓动与类型**：进入/退出优先 ease-out；屏幕内移动/形变用 ease-in-out；hover/颜色用 ease；
   持续运动 linear；避免 ease-in。短片优先自定义曲线；手势/抽屉/拖拽等可中断连续运动用弹簧
   （damping + response；spatial 与 effects 分开）[D9][D10][D11]。
3. **时长基准**（初始 token，不是铁律）：

| Token | 值（暂定） | 用途 |
|---|---|---|
| `motion.instant` | 0ms | 高频/即时反馈（focus ring 等） |
| `motion.fast` | 120ms | 按钮按下、hover、小提示 |
| `motion.base` | 180ms | 下拉/选择/弹出层进入退出 |
| `motion.slow` | 280ms | 模态、抽屉、较大布局变化 |
| spring spatial | 2 档（fast/default） | 可中断的拖拽/抽屉/重排；由 Reanimated/CSS spring 实现 |
| spring effects | 1–2 档（无 overshoot） | 颜色、透明度、阴影 |

4. **性能**：Web 首选 transform/opacity（合成层），避免动画化 layout 属性；必要时 WAAPI/FLIP；
   Native 用 Reanimated worklets 跑 UI 线程 [D14]；用真实 `performance.now()` dt 并封顶（Axis 实测教训 [G10]）。
5. **降级**：`prefers-reduced-motion: reduce` 下移除位移/缩放/视差，保留必要的即时状态变化或用淡入替代；
   自动无限动画需有暂停/停止机制 [B4][B5][D12]；禁止用 `animation-duration: 0.01ms` 让 infinite 闪成高频（配合
   `animation-iteration-count: 1` 或直接 `animation: none`）[A4]。

### 4.5 交互、状态与认知：把「状态齐全」做成组件 API 的一部分

- **Fitts**：点击目标宽度与距离决定速度 [D1] → 目标尺寸 ≥24px 是 WCAG 地板 [B2]，Stoa 的 32px 行高是
  高密度桌面场景的实测折中 [A10]；移动端应更宽（推荐 ≥40px）。
- **Hick-Hyman**：选项越多选择越慢 [D2] → 长列表用搜索/命令面板，表单分组渐进披露，避免一次性 20 个平铺选项。
- **Cowan 4 chunks**：短时记忆约 4 个块 [D3] → 表单标签常显、步骤向导显示当前/总数、错误与修复同屏、
  草稿/历史/外部记忆减少「记不住」。
- **Gestalt 接近/相似**：间距与颜色会被感知成组 [D6] → 间距阶梯必须禁止随手值；同一种颜色必须同义
  （危险红不能拿来做装饰），同义控件必须同样式。
- **Norman + Nielsen**：affordance/signifier/feedback/constraints/conceptual model [D5]；系统状态可见、
  用户可控可撤销、防错、识别优于回忆、错误可恢复 [D4] → 组件默认状态表：
  `default / hover / active(pressed) / focus-visible / selected / checked / disabled / read-only / loading /
  empty / error / success / dragging`，每个状态都必须在文档 WebUI 中可点、可键盘到达、可读屏。
- **审美-可用性效应**：美感会提高「感知可用性」（Kurosu & Kashimura 1995, r≈0.59；Tractinsky 等复现）[D7]，
  但它也可能掩盖真实问题、对任务绩效甚至产生负影响 [D7]。所以 VisibleUI 的美要配真实的键盘/对比度/
  用户测试，不能靠「看起来高级」验收。

### 4.6 设计令牌与平台演进

- DTCG Format 2025.10 已稳定（Final Community Group Report，非 W3C Recommendation）[B11]：采用它为
  交换/源格式是顺势；但 Resolver/工具支持需实测，**回退方案**是保持 DTCG 形状的 JSON + 自己的构建脚本。
- Tailwind v4 已把主题值暴露为 CSS 变量 (`@theme`) [G6]；但 VisibleUI 自己的组件库不建议强制使用者
  安装 Tailwind——CSS variables + 标准 CSS 的 Consumer 面更广，Tailwind 可提供 preset/适配层。
- Style Dictionary 证明「一份 token → 多平台产物」是成熟路径 [B12]；与 DTCG 组合即为推荐管线。
- 语义/结构化设计数据（Adobe Spectrum Design Data）[F5] 与 Nathan Curtis 的「把 props/styles/tokens/
  structure 存为可生成数据」[G11] 指向同一件事：**长期维护靠生成与契约，不靠手抄**。

---

## 5. 横向全景：组件库、行为层与跨端方案

### 5.1 国际设计系统：成熟做法矩阵

| 系统 | 令牌/主题 | 跨端 | 动效 | 文档/治理 | 对 VisibleUI 的借鉴 |
|---|---|---|---|---|---|
| Apple HIG | 系统文本样式/语义色，平台差异大 | iOS/macOS/tvOS/visionOS/watchOS | Motion 指南 + Reduce Motion + 弹簧 API | 人类可读指南极强 | 平台底线、减动效、触感/空间连续 [F1][B5][D10] |
| Material 3 Expressive | key color → 13 tones → roles；动态色 | Android/Compose/Flutter/Wear | spring token（spatial/effects，fast/default/slow） | 完整规范 + 组件 | 色彩角色、动效弹簧语义、强调排版 [B9][B10][D11] |
| Fluent 2 | global → alias/semantic；Light/Dark/高对比/brand | Web/Windows/iOS/Android/macOS | 动效指南 | 跨平台文档 | 多层 token、增加高对比模式 [F3] |
| Carbon | role+value tokens；多主题 + inline theming；2x grid | Web/IBM 生态 | motion foundations | 企业级规范 | 主题切换机制、2x 网格 [F4] |
| Spectrum | structured design data（tokens/schemas/guidelines） | Web/Adobe 多端 | 动效规范 | 设计数据可被工具/AI 读 | 文档数据化、可生成 [F5] |
| Polaris | React 组件 + tokens | Web（Shopify admin） | — | 每组件无障碍/内容指南 | 「组件可达 ≠ 流程可达」[F6] |
| Primer | Product/Brand UI 分层 + Octicons | Web/GitHub | — | 每组件 accessibility 页 | 资产分层、a11y 每组件成页 [F7] |
| GOV.UK / USWDS | styles/components/patterns + 研究依据 | Web/政府服务 | 克制 | 贡献标准与用户研究门槛 | components 与 patterns 分开、贡献标准 [F8][G8] |

**共识**：token 语义化、Light/Dark（及高对比）模式切换、每组件有无障碍与使用指南、文档是产品的一部分。
**分歧**：动效该多「表现力」——Material 3 Expressive 鼓励强表达 [B10]，Stoa/Apple HIG 对高频交互主张克制 [A10][D10]；
VisibleUI 采纳**单一统一主题**且默认克制，把表现力留给罕见时刻与组件细节，不引入第二套主题。

### 5.2 行为原语（headless）与「复制粘贴」模式

| 方案 | 形态 | 优势 | 代价/风险 | 适配 VisibleUI |
|---|---|---|---|---|
| Radix Primitives | unstyled accessible React 原语，任意样式方案 [F9] | 生态成熟、API 广、样式完全自由 | 项目演进/新项目默认位正在被 Base UI 接棒 [F10] | 可选/兼容；不把全部押注押在它 |
| **Base UI** | unstyled accessible React；accessibility 优先 [F10] | 2026-07 起为 shadcn 新项目默认；行为/焦点/键盘完备 | 相对年轻；组件覆盖需核对；API 可能变 | **Web 主选**（锁版本 + 行为回归） |
| React Aria | hooks/components，覆盖广、跨设备/读屏测试 [F11] | 无障碍与 i18n 最系统，可完全自定义样式 | hooks API 学习曲线较高 | **备选/无障碍基准**；复杂控件需要时使用 |
| Ark UI / Zag | 状态机 headless，多框架（React/Vue/Solid/Svelte）[F12] | 行为可预测、跨 Web 框架复用好 | 多一层状态机概念；生态较小 | 若 VisibleUI 要服务 Vue/Svelte，优先评估 |
| shadcn/ui | 把组件源码复制进仓，Tailwind + primitives [F13] | 可改性强、上手快、样板多 | **每仓复制后独立漂移**；升级/修复要逐仓同步 | 可借鉴文档与示例，**不作为唯一分发模式** |

**推荐**：VisibleUI 作为**版本化 npm 包**分发视觉组件（内部用 Base UI 行为原语）；文档可以展示可复制片段，
但组件代码只在 VisibleUI 仓维护。理由：Ametrine 移动端漂移 [A8] 和 Stoa 5834 行 CSS 已证明个人多仓复制
的维护成本会复利增长。

### 5.3 国内组件库：强在平台化，不完全适合个人跨端

- **Ant Design 5**：Seed → Map → Alias 三层 token 派生 + CSS 变量 + 主题算法 [F19] ——三层模型值得直接借鉴。
- **ArcoDesign**：设计规范 + React/Vue 组件 + 站点/物料/主题平台（Design Lab）[F19] ——设计资产平台化思路。
- **Semi Design**：3000+ Design Token、DSM 在 Figma 与代码间双向同步 [F19] ——tokens 数量不是目标，但「设计-代码同源」是。
- **TDesign**：多技术栈共享 common 仓库（HTML/CSS/工具），React/Vue/小程序同步演进 [F19] ——对 VisibleUI 的
  启示是平台产物（Web/RN）共享 token/契约/common 逻辑，但不要强行共享渲染层。
- **NutUI**：京东移动端 Vue/Taro，移动端 H5 + 小程序场景强 [F19]。

**共同优点**：企业级组件覆盖、表单/表格复杂场景成熟、主题配置器与文档站完备、中文生态/双语支持好。
**对个人项目的局限**：体量大、框架绑定、品牌感强（易「长得像 Ant」）、跨 RN 需另起炉灶；
VisibleUI 更应学其**体系**（token 三层、DSM 同源、多端 common）而非抄其组件。

### 5.4 跨端方案：五个现实选项

| 方案 | 共享程度 | 原生手感/性能 | 视觉可控 | 维护/生态风险 | 结论 |
|---|---|---|---|---|---|
| Token-first + 独立适配器（web 组件 + RN 组件共享 tokens/API 契约） | 令牌/命名/状态契约共享；渲染代码分开 | 各端最优 | 最高 | 组件要实现两遍（但每端代码更简单） | **推荐**；先 Web，Native P0 随后 |
| Tamagui | 样式/组件一套 React Native + Web | 依赖编译器/RNW；厂商 benchmark 需实测 [F14] | 高（受框架约束） | 绑定编译器与版本；学习/调试成本 | 备选：如果「同一套代码跑双端」优先级最高 |
| gluestack-ui / NativeWind | Tailwind 风格通用组件 | NativeWind v5 仍 RC [F16]；RNW 性能/细节需实测 | 中高 | 版本/生态仍在演化 [F15] | 暂不作为地基；可做未来适配层 |
| Expo UI（SwiftUI/Compose） | React 调用原生控件，SDK 56 stable [F17] | **最原生** | 受平台原生样式限制 | 与统一皮肤有张力；universal 仍在演进 | 若移动端追求 100% 原生控件的首选替代路线 |
| Web-only + tokens 导出 | tokens 共享，RN 自建 | Web 最优 | 最高 | 移动端要另写一套（Ametrine 已是此状态） | 若近期只维护 Web 可先这样，v0.1 务实切口 |

Ametrine Amy Mobile 已是 Expo 58 + RN 0.88 + Reanimated 4.7 + react-native-svg 的新架构栈 [A7]，
Reanimated 4 只支持新架构，worklets 跑 UI 线程 [D14]。`@visible-ui/native` 可直接沿用这条已验证的栈，
或评估 `@shopify/restyle` 作为主题化工具 [F18]；不要为了「复用」把 Web DOM 组件搬到 RN Web。

### 5.5 文档、测试与发布工具

- **Storybook**：组件隔离、a11y addon（axe-core）、视觉测试/Chromatic [G1] ——强的内部工坊；
  默认 UI 是 Storybook 风格，做「像专业前端团队一样的陈列室」通常会另做站点。
- **自建 Vite + React docs**：完全 dogfood VisibleUI，明暗模式/密度/状态可实时切换，视觉与品牌一体；需自己做导航/搜索/
  SEO/MDX。**推荐作为对外 WebUI 门面**。
- **Astro Starlight / Fumadocs**：内容/搜索（Pagefind）/i18n/SEO 省事；Starlight 可嵌 React 组件，Fumadocs
  支持实时预览与类型表 [G5]。若 VisibleUI 未来文档量大、需要强 SEO，可切到 Astro/Fumadocs 外壳。
- **测试**：Playwright（`@axe-core/playwright`、`toHaveScreenshot`）[G3] 足以覆盖个人项目：每个组件的
  主题/模式/状态/键盘/减动效/移动视口截图基线；Chromatic 可选；axe 自动查不出全部，需人工键盘/读屏清单 [G4]。
- **版本发布**：pnpm workspace + Changesets（聚合 changelog/版本）+ Semver 2.0.0；包同组固定版本（`fixed`）[G7]。

---

## 6. 方向选项与推荐设计

### 6.1 四个方向（含收益、代价、适用条件）

> 主人在 2026-12-22 补充明确：**不要三种主题预设，统一为一种主题风格，Light / Dark 两模式**。
> 因此下面不再把「多主题预设」列为选项；核心分歧在跨端实现方式与交付节奏。

| 方向 | 收益 | 代价/风险 | 适用条件 | 判断 |
|---|---|---|---|---|
| **A. Token-first 跨端设计系统 + 统一主题 + 自建 WebUI**（推荐） | 三仓真正同源；统一视觉；可开源；行为/无障碍稳；文档即陈列室 | 需维护 tokens 管线 + 两端适配器；前期工程投入 | 长期使用、多仓/多端、愿意按阶段做 | **推荐主线** |
| B. Universal runtime（Tamagui 等）单代码双端 | 一套组件代码，开发快 | 绑定运行时/编译器；定制与调试受约束；benchmark 自述 [F14]；视觉精致度需验证 | 双端需求同等强、接受框架约束 | 备选，不做 v0.1 地基 |
| C. 统一主题 Web-only 先行，Native 后用 tokens 跟进 | 最快看到统一视觉；维护最轻；Ametrine/Stoa 立即受益 | 移动端短期回到手写（Ametrine Amy 仍要手工同步 token）；跨端一致性靠纪律 | 近期重心在 Web、移动端需求少 | 可作务实的分阶段版本（与 A 共享同一主题/令牌） |
| D. Headless-only（只出 tokens + 行为原语） | 最灵活、不限制实现 | 「美观优雅专业」不落地；每仓仍各写 UI | 仓库都已有成熟设计团队 | 不建议作为完整产品；可作内部层 |

> 备注：多主题预设（visible/editorial/workbench）方向已被主人明确排除，不再作为候选。

### 6.2 推荐架构：三层资产、两个运行时、一个门面

```text
VisibleUI（pnpm workspace + Changesets, 0.x）
├─ packages/tokens        # 统一主题 Visible 的 DTCG JSON（primitive/semantic/alias × Light/Dark）→ 构建
│                         #   CSS variables / TS types / RN theme / docs JSON
├─ packages/icons         # Lucide 基础集 + VisibleUI 自有图标（24 网格，1.5–2px 描边）
│                         #   输出 React SVG + React Native SVG
├─ packages/react         # VisibleUI React 组件（Base UI 行为层 + 自有 CSS + CSS vars）
│                         #   样式零运行时；根元素 data-mode="light|dark" + color-scheme
├─ packages/native        # React Native 组件（Expo/RN 新架构 + Reanimated 4；与 Web 同状态契约）
├─ apps/docs              # WebUI 陈列室（Vite + React 19 + VisibleUI 自己；MDX/TS 示例）
├─ apps/playground?       # 可选：组件/密度实验台
└─ tools/                 # 对比度门禁、token lint、props 生成、release
```

**包边界保持 4 个发布包够用**：tokens、icons、react、native；统一主题的 Light/Dark 语义令牌放进 tokens，
不再拆多主题包。每个发布包 ESM-first、类型导出、`exports` 明确；版本用 Changesets `fixed` 组同步。

**Web 层技术决定**：
- React 19 + TypeScript（与 Ametrine/Stoa 同代，长期迁移成本低）。
- **样式**：标准 CSS + CSS 变量（`@layer` 控层叠）+ 组件级 CSS（CSS Modules 或编译期原子类都可，但只选一种）；
  不用运行时 CSS-in-JS；明暗切换用根元素 `data-mode="light|dark"`（同时设 `color-scheme`），SSR 友好。
- **行为**：Base UI primitives（锁定版本）；若某些控件需要更强的跨设备/读屏保证，内部改接 React Aria hooks，
  对使用者保持同一 VisibleUI API。每个组件只暴露自己的 props，不把 primitive 的 API 原样泄漏出去。
- **组合模式**：复合组件（Tabs.Root/List/Trigger/Content 或类似）+ `asChild`/render prop 的克制使用；
  受控/非受控双模式；状态用 `data-state` 暴露给 CSS（Radix/Base UI 传统）；forwardRef 可省（React 19 支持 ref as prop，
  shadcn v4 已去除 forwardRef [F13]）。
- **不是**把所有 HTML 包一层：先做有行为/状态的控件，布局类只提供必要的 Stack/Grid/Container/AppShell。

**Native 层**：
- 与 Web 共享 token JSON（构建出 RN 主题对象），组件 API 命名对齐；平台/尺寸差异用 `size` 与平台 token 表达，不另设主题。
- 先用核心 P0：Text、Button、IconButton、TextField、Card、Badge、Tabs、BottomSheet/Modal、List/ListItem、Toast/InlineAlert、
  Skeleton、EmptyState；动画只对交互关键路径用 Reanimated（遵守减动效）。
- 不引入 Tamagui/NativeWind 运行时；如果将来需要更快双端复用，再把 Native 层作为可替换适配器重估（方向 A 的可逆性）。

### 6.3 统一主题提案：Visible（唯一主题，Light / Dark）

> 主人已明确：**统一成一种主题风格**；Ametrine / Axis / Stoa 都保留 Light & Dark 两套模式即可，
> 不要三套主题预设。以下是建议的统一主题初步立场；它把三仓的长处收敛，而不是任选一仓覆盖其余。

**一句话气质**：**克制的编辑式工具感（Restrained Editorial Tool）**——暖中性底、内容优先、边框优先、
单一鸢尾紫强调、衬线只做展示/文档标题、无衬线做界面、等宽做数据；每个仓迁移后看起来是同一家人。

**从三仓各取所长（也明确放弃什么）**

| 来源 | 吸收 | 不保留/放弃 |
|---|---|---|
| Ametrine | 语义令牌 + `.dark` 整体切换架构；清晰的控件状态与表单/后台组件经验；鸢尾紫强调色种子 [A2][A3][A5] | 冷蓝偏移的中性底；10–14px 大圆角与卡片重阴影；把 LXGW WenKai 手写体作为全局默认 |
| Axis | 暖中性纸面/炭黑底；衬线展示/文档标题 + Source Sans 3/PingFang 正文 + JetBrains Mono；编辑式阅读栅格（42rem/72rem）；已实测的对比度/焦点环 [A13][A14][A16] | 全站 `--radius: 0` 的硬规则（改为小圆角，见下）；独立 themes 文件分叉（并入统一主题的 Light/Dark 语义映射） |
| Stoa | 克制（无装饰阴影、少色、层级不只靠颜色）；等宽数字/`tabular-nums`；32px 紧凑行高与高密度列表；暖黑底 [A10] | 只服务深色的暖黑；5834 行手写 CSS 与每组件自定义 class；直角作为唯一形状语言 |

**具体立场（v0.1 起点，Shape 阶段用真实渲染微调，全部以令牌落地）**
- **温度**：统一用**暖中性**（浅色参考 Axis 纸面系，深色参考 Axis/Stoa 炭黑系），去掉冷蓝偏移；明暗同语义。
- **强调色**：唯一强调色相 = 克制的鸢尾紫（Ametrine `#5a4bd4` / `#9c8ff5` 为起点，过对比度门禁后微调；
  不再引入第二强调色相或彩色主题）。状态色 success/warning/danger 同义全套一致。
- **形状/层级**：建议**小圆角**：控件 4–6px、容器 8–10px、模态/抽屉 12px；**发丝边框优先**，
  阴影只用于真正浮层（Popover/Dialog/Toast，最多 3 级），卡片默认无阴影。它保留 Axis/Stoa 的克制与
  清晰边界，也保留 Ametrine 的一点亲和，不用三套形状语言。备选：更锋利的零圆角编辑路线见 §7。
- **字体**：一套三栈——展示/文档标题 **Noto Serif SC / 宋体回退**；UI 与正文 **Source Sans 3 / PingFang /
  HarmonyOS Sans / Noto Sans CJK**；代码/数字 **JetBrains Mono** + `tabular-nums`。不再按主题切换手写体/衬线/无衬线气质。
- **密度**：默认 `md`（舒服但紧凑）；数据表/工具栏等提供组件级 `size=sm`（32px 行高，沿用 Stoa 实测），
  不把「高密度」做成主题或整站模式。
- **布局/间距**：4px 基数阶梯 `0,1(4),2(8),3(12),4(16),5(20),6(24),8(32),10(40),12(48),16(64)`；
  breakpoints `sm 640 / md 768 / lg 1024 / xl 1280 / 2xl 1440`；docs 内容 42rem、页面 72rem；
  AppShell 侧栏 200/240、顶栏 48/56 两档（由 Stoa 200px 侧栏与 Axis 56 顶栏提炼）。
- **动效**：一套 token，默认克制，不按主题调性格；高频交互几乎不动，进入/退出短 ease-out，连续性交互用弹簧（§4.4）。
- **文档阅读层**：统一主题内保留 `Prose`/排版组件（衬线标题、45–75 字符行宽、暖中性底），供 Axis 文档站与
  所有说明文本使用；它不是「Editorial 主题」，只是同一主题里的阅读排版层。

**明确不做**：多主题预设（`visible/editorial/workbench`）、按仓切换主题、各仓自定义圆角/字体/阴影方言、
把密度做成整站主题。「ColorsPreset」作为令牌层能力保留，v0.1 只交付默认语义色；未来若加也仅改强调色映射，
不改形状/字体/密度。

### 6.4 资产与组件目录（v0.1 建议切法）

**Foundations（P0，必做）**
Color（semantic + 12-step scales）、Typography（角色 + CJK/Latin/Mono 栈 + 行为规则）、Spacing、Radius、
Border、Elevation（统一主题 0–3 级：0 无阴影/边框、1 卡片底、2 Popover、3 Modal/Toast）、Motion（duration/ease/spring + 减动效）、Breakpoints/Grid、Z-index、Opacity、Focus ring、Icon sizing、尺寸密度变体（`size=sm|md|lg`）。

**Core Components（建议 P0，约 25–30 个，覆盖 80% 自用界面）**

| 组 | P0（v0.1） | P1（v0.2+） | P2（按需） |
|---|---|---|---|
| 操作 | Button、IconButton、Link、ToggleButton | SplitButton、SegmentedControl、FAB(native) | MenuButton 组合、工具栏 |
| 输入 | TextField、TextArea、Select、Combobox/Autocomplete、Checkbox、RadioGroup、Switch、Slider、SearchField | NumberField、DatePicker、OTP/Pin、TagInput、FileUpload | 富文本编辑器、复杂表单生成器 |
| 反馈/状态 | Badge/Tag、InlineAlert/Callout、Toast、Spinner、Progress、Skeleton、EmptyState、ErrorState | Banner、Tooltip（也许 P0） | 通知中心、图表状态 |
| 导航 | Tabs、Breadcrumb、Pagination、Menu/DropdownMenu、Dialog/Modal、Drawer/Sheet、Popover、Tooltip、Accordion/Disclosure | Command/Menu 组合、NavigationRail、Sidebar 折叠 | 树形导航、全局命令面板 |
| 数据展示 | Card、Separator、Avatar、List/ListItem、Table（基础排序/选择/空/加载/错） | DataTable 高级（列设置/虚拟滚动） | 图表、看板、日历、拖拽排序 |
| 布局 | Stack、Grid、Container、AppShell、PageHeader、Toolbar | SplitPane、Resizable | 可视化页面搭建 |

> 这个表是**调研建议的优先级起点**，不是已经锁死的任务单；详细组件 API/交互在 Shape/Blueprint 阶段展开。

**Assets（P0/P1）**
- Icons：Lucide（ISC/MIT，24 网格、可树摇、跨 Web/RN 有现成包）+ 自有 20–40 个品牌/领域图标；统一
  `currentColor`、可访问名/`aria-hidden` 规则；可提供 Phosphor 多字重备选（MIT），不把 SF Symbols 作为跨端基础集 [C10]。
- Brand：VisibleUI wordmark/mark（建议以「可见/光圈/瞳孔/V 的几何」方向探索，避免与 Ametrine/Axis 现有 mark 混淆）；
  浅/深/单色版本、favicon、PWA 图标、OG 图、GitHub social preview。
- Illustrations/Patterns：空态/错误态/欢迎页的克制线描或几何插图；可把 Axis CosmosBackground 改为受控、可暂停、
  尊重 reduced-motion 的 `VisibleBackground` 资产（仅装饰、aria-hidden）[A16][G10]。
- Typography roles：统一三栈（衬线展示/无衬线 UI/等宽数据）的角色映射 + 中英混排样张。
- Theme / Colors：唯一主题 Visible × Light/Dark；`colorPresets` 作为令牌层能力保留，v0.1 只交付默认语义色（iris），
  不交付多套皮肤；可选高对比模式 P1（Fluent 有 high-contrast 模式 [F3]）。

### 6.5 文档 WebUI（旗舰陈列室）设计

**定位**：既是 VisibleUI 的呈现门面，也是唯一「活文档」与手动验收场。不是 API 自动生成的裸页面，也不是
Storybook 默认主题换皮。原则：
1. **自己吃自己的狗粮**：文档站用 `@visible-ui/react` + 统一主题构建；切换 Light/Dark、密度、组件状态时
   页面自身变化，证明系统可用。
2. **一页回答 5 个问题**（综合 NN/g/Storybook/zeroheight/Figma 最佳实践 [G2]）：
   这是什么、何时用/不用、有哪些状态与变体、怎么用代码控制、无障碍/键盘怎么走。
3. **固定页面模板**：
   - 顶部：组件名 + 一句话用途 + 状态徽章（stable/beta/deprecated）+ Light/Dark/密度/视口控制条。
   - ① 实时示例（默认可操作，不是截图）；② 何时用 / 何时不用 + 替代组件；③ Variants & States 网格
     （default/hover/active/focus/disabled/loading/empty/error/selected…，可一键固定状态以便检查）；
     ④ Anatomy（部位标注名与 token/类名一致）；⑤ 使用指南（布局、内容长度、组合模式）；⑥ Props/API 表
     （**从 TS 类型 + JSDoc 生成**，不手写）；⑦ 无障碍（键盘路径表、读屏预期、对比度实测、焦点管理、减动效）；
     ⑧ Do / Don't 对照（真实渲染的正反例）；⑨ Changelog/状态（何时引入、破坏性变更）。
4. **Foundations 专页**：
   - Colors：色阶矩阵、语义 token 表、对比度自动显示（WCAG/APCA 辅助），逐 Light/Dark 切换。
   - Typography：字阶样张、中英混排、标点/断行、行宽演示、CJK 回退可视化。
   - Motion：时长/缓动/弹簧实时滑块示例 + 「减少动态」预览。
   - Tokens：搜索/复制（DTCG/CSS/TS/RN 四种格式）；每个 token 显示被哪些组件使用（反查死令牌）。
   - Theme 页：唯一主题 Visible 的 Light/Dark 同页对照（组件 + 表单 + 数据列表 + 文档正文），
     并展示从 Ametrine / Axis / Stoa 旧值到统一令牌的映射与迁移差异。
5. **技术实现**：推荐 Vite + React 19 + TypeScript 自建；内容用 MDX/TS 数据；示例与测试共用同一份 demo
   registry（同一份 demo 用于 docs 渲染与 Playwright 截图/a11y 测试，避免两套示例漂移）；Pagefind 静态搜索；
   路由深链（状态/Light-Dark/组件可分享 URL）。若后续公开并需要强 SEO/文档规模大，可迁到 Astro/Fumadocs 外壳 [G5]。
   Storybook 可作为开发时组件工坊/可选 addon-a11y，但不做第二套对外文档（避免内容重复与外观不符）[G1]。
6. **文档门禁**：文档构建必须跑通所有 demo；每个组件页必须含：≥1 个实时示例、全部状态截图、a11y 区块、
   键盘路径、Props 生成表；缺页/死链/未覆盖状态直接 CI 红（参考 Axis 内容门禁与双 h1 教训 [A15]）。

### 6.6 质量门禁与长期维护

**v0.1 必须落地的自动门禁**
1. **Token 对比度门禁**：解析统一主题的 Light/Dark 两套模式，按 alpha 合成到所有实色背景，校验文本 ≥4.5:1（大字 ≥3:1）、
   非文本/焦点环 ≥3:1；APCA Lc 输出为提醒不阻断 [B1][B2][B7][G9]。
2. **Token lint**：组件源码禁止裸 hex/px（除布局必要值走 token）、禁止死 token/未使用字体名（Axis 教训 [A15]）、
   所有 token 有描述与适用范围；DTCG schema 校验。
3. **组件测试**：Vitest + Testing Library（行为/受控/非受控/键盘）；Playwright 跑真实浏览器（焦点陷阱/恢复、
   Esc/方向键/Home-End、ARIA 状态、IME/组合键不吞、触摸目标）；`@axe-core/playwright` 扫描 0 critical/serious [G3]。
4. **视觉回归**：每个组件的核心状态 × Light/Dark × 移动/桌面视口截图基线；
   reduced-motion 也截一组；进程 diff 可本地跑，Chromatic 可选 [G3]。
5. **文档构建/字段生成**：`react-docgen-typescript` 或类似生成 props 表；demo registry 覆盖所有组件/状态；
   死链检查；pack 产物 smoke test（每个发布包在最小消费示例里构建通过）。
6. **性能/依赖卫生**：无运行时 CSS-in-JS；图标按需导入；CJK 字体不进首屏；每包 gzip size 预算写入 CI；
   依赖许可证扫描（Lucide/Fonts/OFL）与 `THIRD_PARTY_NOTICES`。

**维护与开源治理**
- **版本**：0.x 快速迭代，Changesets + `fixed` 组发布；每次发布写迁移说明。1.0 只在主要组件 API、
  tokens 命名、主题接口稳定后宣布（Semver 2.0.0：0.y.z 不承诺稳定 [G7]）。
- **决策留痕**：`docs/adr/` 记录每个关键取舍（为什么单一统一主题不设预设、为什么 Base UI、为什么不做 NativeWind…）；
  `DESIGN.md` 记录视觉原则与 taste 判据；变更必要走 PR/自审清单（对比度、a11y、视觉基线、文档）。
- **贡献边界（个人版也适用）**：Core（tokens、P0 组件、统一主题）由主人维护；Extended/Experimental 可接自用/
  社区贡献，但必须满足有用/不重复/一致/可测试/有文档，未达标不进 Core（借鉴 GOV.UK/GitLab Pajamas/USWDS）[G8]。
- **弃用策略**：先标 `deprecated`（文档 + 控制台 warning）→ 下一 minor 保留别名 → 再 major 移除；
  不删除旧 token 的价值，用 codemod/迁移表降低旧仓迁移成本。
- **单一事实源**：tokens 只改 JSON；文档色板、CSS、RN theme、Props 表全部生成；不允许手改产物。

### 6.7 三仓迁移路径（渐进、可回滚）

1. **Pilot 0（2–3 天，调研后的下一步）**：搭 tokens 原型（统一主题 Light/Dark + 门禁）与 4 个核心组件
   （Button、TextField、Dialog、Tabs）+ 一页 docs 模板；在真实浏览器中看效果、跑对比度/axe/截图。成功判据：
   token 门禁 0 fail、axe 0 serious、Light/Dark 两模式可切换且间距/状态一致、三仓迁移目标页面视觉方向认可。
2. **Pilot 1 — Ametrine Web 管理/通用组件**：Ametrine 的 `ui.tsx` 已有 20 个语义组件 [A5]，是功能组件最完整的
   迁移对象。把 VisibleUI 作为 package 引入（统一主题的 token + 组件），先替换 Button/Input/Dialog/Tabs/Alert 等，
   再用截图对比和 E2E 回归；旧的 `ui.tsx` 包装层逐步变薄，不改变业务 API 语义。
3. **Pilot 2 — Ametrine Amy Mobile**：用生成后的 RN theme 替换手抄 `theme.ts` [A8]；先替换颜色/字体/间距 token，
   再把 `@visible-ui/native` P0 组件接入 3–5 个页面；验证 Reanimated 减动效与安全区/触控。
4. **Pilot 3 — Axis Docs**：套统一主题 Visible 的 Typography/Prose 阅读排版层（暖中性纸面/炭黑底 + 衬线标题 +
   42rem 正文），不再另设主题；把 Axis 已落地的对比度门禁/焦点环/键盘修复保留为验收对照 [A16]；
   证明同一主题能承载阅读气质而不只是后台控件。
5. **Pilot 4 — Stoa Web**：套统一主题 Visible，并用组件的 `size=sm`/紧凑表格（32px 行高）、等宽数字与
   「层级用透明度」的克制手法迁移 [A10]；把 5834 行单文件 CSS 按组件逐步迁出 [A9]；
   验证高密度场景在同一主题下不丢。
6. **统一门面**：所有仓 README 指向 VisibleUI 文档；每仓只保留业务样式，基础组件/token 全走 VisibleUI；
   新功能先查/补组件库再写业务；**禁止各仓另行 fork 主题/令牌**。

### 6.8 v0.1 范围与验收（建议）

**In**：tokens（DTCG JSON + 构建产物、统一主题 Visible 的 Light/Dark 两模式、默认 iris 语义色）、
typography 角色与三栈字体策略、icons 基础集 + 品牌资产、P0 组件约 25–30 个、
WebUI（Foundations + Components + Playground + 搜索）、自动门禁（对比度、axe、视觉基线、文档构建）、
Release 0.1.0（Changesets）。

**Out（v0.1 不做）**：DataTable 高级功能（虚拟滚动/列设置/导出）、DatePicker/Calendar 复杂控件、
Rich Text/代码编辑器、图表、拖拽排序、Figma 同步、Native 全组件（只做 token 输出 + 核心 8–10 个 RN 组件试点）、
多语言 RTL（先留逻辑属性与字符串表，RTL 验证放 P1）。

**v0.1 验收判据（可检查）**：
- 令牌对比度门禁在统一主题 Visible × Light/Dark 全部 0 AA 失败；焦点环 ≥3:1；所有文本语义 token 通过。
- 每个 P0 组件在文档 WebUI 有实时示例、全状态矩阵、键盘路径、a11y 说明、自动生成 Props 表；
  `axe-core` 0 critical/serious；Tab 顺序/焦点陷阱/Esc/箭头键通过 Playwright 测试。
- 每个组件 Light/Dark 截图基线存在且 CI 通过；reduced-motion 截图/行为通过；200% 文本放大不溢出不重叠。
- 用 VisibleUI 构建的文档站自身 100% 使用 VisibleUI 组件/tokens；Light/Dark 切换实时生效，且没有第二套主题/皮肤入口。
- Pilot 1 的 Ametrine 页面迁移后与旧版核心流程回归通过，视觉 diff 经人工确认「统一主题下更一致且不差于旧版」。

---

## 7. 不同但可能有价值的方向（不偏袒当前方案）

1. **强编辑式阅读路线（统一主题内部的另一种性格）**：把统一主题做得更靠近 Axis/Stoa——全站零圆角、
   无阴影、纯暖纸/暖黑、衬线标题占比更高、内容优先到近乎「电子书/排版系统」。价值：辨识度强、
   文档/知识工具气质最纯；风险：后台/表单/数据密集界面会偏冷硬，Ametrine 的亲和力被削弱。
   现状：与 §6.3 的「小圆角 + 发丝边框 + 浮层轻阴影」互为备选，建议在 Shape 阶段用真实页面渲染对比后拍板。
2. **Native-first（Expo UI 原生控件 + 平台主题）**：移动端直接使用 SwiftUI/Compose 原生原语，共享 tokens
   只做色彩/字体/间距映射 [F17]。价值：最原生手感、系统无障碍、平台新控件即时可用；风险：Web 与原生外观
   不可能完全一致，「一个 VisibleUI」变成各平台语言集合，品牌统一靠 tokens/文档。若 Amy Mobile 成为主产品线，值得改走这条。
3. **按场景的密度/排版变体（不破坏统一主题）**：不做主题预设，但为 `size=sm|md|lg` 与 `Prose` 阅读层建立
   明确规范（例如表格紧凑 32px 行、文档正文 17–18px/42rem 行宽）；价值：在同一主题内同时满足 Stoa 的密度、
   Ametrine 的控件效率与 Axis 的阅读；风险：变体过多会变成「隐形主题」，必须限制在尺寸/排版维度。
4. **Headless-first / 设计数据即产品**：像 Spectrum Design Data 一样，以 structured design data（tokens + component
   schemas + guidelines）为核心产物，渲染实现作为参考实现 [F5][G11]。价值：未来可被其他工具/AI/生成器消费、
   不被 React 锁死；风险：个人项目维护 schema 成本高，且「漂亮专业」需要参考实现来证明。可作为 v0.3 之后的
   开源延伸（`@visible-ui/spec`），不建议 v0.1 先做。
5. **无代码/低代码预览优先**：WebUI 不仅展示组件，还允许在浏览器里拼装个人页面/模板导出代码。价值：个人自用
   工具/原型加速；风险：复杂度爆炸、与组件库核心目标分散。列为远期可选，不进 v0.1。

---

## 8. 局限、冲突与未解问题

### 8.1 证据冲突/边界（如实列出）

- **审美-可用性效应**：早期研究显示美感提高「感知可用性」[D7]，但后续实验显示美感可能掩盖问题、对任务绩效
  甚至为负，且可用性也会反向提高美感评价 [D7]。结论：**审美必须做，但不能用审美当验收**；行为/可读性测试优先。
- **表现力 vs 克制**：Material 3 Expressive 鼓励强动效/强色彩/形状表达 [B10]，而 Apple HIG/Stoa/Emil 对高频
  交互主张克制 [D8][D10]。VisibleUI 采纳**单一统一主题**且默认克制，把表现力留给罕见时刻与组件细节；
  这是设计取舍，不是客观唯一答案。
- **APCA vs WCAG**：APCA 在深色/中间色上更贴近感知，但目前不是规范 [B7]；门禁必须以 WCAG 2.2 为准，APCA 仅辅助。
- **密度 vs 目标尺寸**：Stoa 32px 行高为桌面密集列表服务 [A10]，WCAG 2.5.8 地板 24px [B2]；两者不冲突，但不能把
  32px 直接挪到触摸端。
- **统一主题的取舍：三仓差异如何收敛**：主人已明确不设三套预设，统一为一种风格；本文推荐「暖中性 + 鸢尾紫 +
  小圆角/发丝线 + 衬线展示/无衬线 UI」的折中路线，另一种值得对比的是更锋利的「零圆角编辑式」路线（§7.1）。
  这不是客观唯一解，需在 Shape 用真实渲染确认；一旦选定，三仓应停止各自维护皮肤方言。
- **跨端共享**：没有一种方案同时给「一处代码 + 各端原生手感 + 完全视觉可控」；本文推荐 token-first 分端实现，
  牺牲一部分代码复用换视觉与体验上限。

### 8.2 需要主人拍板的问题（按优先级）

1. **统一主题的性格确认**：接受 §6.3 的「暖中性 + 鸢尾紫强调 + 小圆角/发丝边框 + 衬线展示/无衬线 UI」推荐立场，
   还是更偏 §7.1 的「零圆角/无阴影/强编辑式」路线？（两者都是单一主题 + Light/Dark，不是多套预设。）
2. **跨端顺序**：接受「v0.1 Web 完整 + Native 核心试点」的分阶段，还是要求 v0.1 就双端齐全？
3. **开源许可证与范围**：代码许可证（MIT/Apache-2.0?）、文档/资产（图标/插图/字体）许可；Stoa/Axis 目前无根 LICENSE [A18]，
   是否先补许可再引用其代码/资产？
4. **文档栈**：自建 Vite+React 陈列室（推荐）还是 Astro Starlight/Fumadocs？是否同时保留 Storybook 作为内部工坊？
5. **v0.1 组件优先级**：§6.4 的 P0 清单是否认同？有没有必须进入 P0 的个人高频控件（如命令面板、表格、Markdown 编辑器）？
6. **Web 行为原语**：Base UI（推荐）还是 React Aria（更稳的无障碍基准）？是否接受先锁定 Base UI 版本？
7. **中文排版范围**：v0.1 是否要求 vertical writing/标点挤压/严格禁则，还是先按 clreq 做横排基础+手动断行？

### 8.3 下一步验证计划（建议 3 个时间盒）

| 阶段 | 做什么 | 产出/判据 | 预算 |
|---|---|---|---|
| ① 方向确认 | 主人回答 §8.2 的 1–4（统一主题性格/跨端顺序/许可/文档栈） | 1 页决策记录（ADR-0001） | 0.5 天 |
| ② Token + 垂直切片 | 建 tokens 原型（统一主题 Visible × Light/Dark、DTCG JSON→CSS/TS/RN）+ 对比度门禁；做 Button/TextField/Dialog/Tabs 四组件 + 一页 WebUI 模板 | 对比度 0 fail；axe 0 serious；截图基线通过；真实浏览器手动验收 Light/Dark 两模式 | 2–3 天 |
| ③ Pilot 集成 | 在 Ametrine Web 一个页面替换四组件 + Amy Mobile token 接入；记录迁移摩擦 | 迁移 diff、问题清单、是否继续/调整架构的结论 | 2–3 天 |

> 如果 ② 的迁移摩擦主要来自 token 命名/统一主题复杂度而不是业务代码，说明架构对了；如果统一主题里改一个
> 令牌还要改多处组件代码，应回退到 Shape 修改令牌模型，而不是继续堆组件。

---

## 9. 一句话收束

> **VisibleUI = 用一套可生成的令牌与可访问的行为原语，把 Ametrine 的清晰、Axis 的编辑气质、
> Stoa 的密度与克制收成一套统一主题（Visible，Light / Dark）的跨端系统；先用 WebUI 让自己每天看见它，
> 再让三个仓在同一个系统里变好。**

下一步不是立刻写 30 个组件，而是：**确认 §8.2 的四个决定 → 做统一主题的 token 门禁与 4 个组件的垂直切片 →
在 Ametrine 真实页面走一遍迁移**。这一个切片会告诉我们统一主题的视觉方向、架构与维护成本是否同时成立。
