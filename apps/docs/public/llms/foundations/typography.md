# 字体排印

衬线负责展示与文档标题（500 字重，锐利而克制），无衬线承担界面与正文，等宽用于代码、数据与微标签。三套字体栈对齐 Axis 的排印纪律，回退栈均已内置。

## 字体三栈

字体族由令牌 font.family.* 定义；应用无需安装字体即可按回退栈工作，安装对应字体后自动提升表现。

衬线 · 展示与文档标题`font.family.serif · --vis-font-family-serif`

把重要的事说清楚。

文档 h1/h2、Card 与 Dialog 标题（500 字重）Noto Serif SC, Songti SC, STSong, serif

无衬线 · 界面与正文`font.family.sans · --vis-font-family-sans`

清晰可见，克制而可靠。

组件、表单、正文、导航与按钮Source Sans 3, PingFang SC, ui-sans-serif, system-ui, sans-serif

等宽 · 代码与数据`font.family.mono · --vis-font-family-mono`

const mode = 'visible';

令牌、代码、标签、快捷键与数值JetBrains Mono, SF Mono, ui-monospace, Menlo, monospace

## 字号阶梯

十一个字号从 11px 到 48px：界面密集区以 13–15px 为主，标题使用 20 / 24 / 32 / 40 / 48px 并与衬线 500 栈搭配。

| 令牌 | 字号 | 示例 |
| --- | --- | --- |
| font.size.xs | 11px | 可见 Visible 清晰 |
| font.size.sm | 12px | 可见 Visible 清晰 |
| font.size.md | 13px | 可见 Visible 清晰 |
| font.size.base | 14px | 可见 Visible 清晰 |
| font.size.lg | 15px | 可见 Visible 清晰 |
| font.size.xl | 17px | 可见 Visible 清晰 |
| font.size.2xl | 20px | 可见 Visible 清晰 |
| font.size.3xl | 24px | 可见 Visible 清晰 |
| font.size.4xl | 32px | 可见 Visible 清晰 |
| font.size.5xl | 40px | 可见 Visible 清晰 |
| font.size.6xl | 48px | 可见 Visible 清晰 |

## 字重、行高与字距

字重保留 400 / 500 / 600 三档；标题默认 500 而不是 600，保持 Axis 式的克制。行高覆盖紧凑标题到舒展正文；字距只在标题收紧与等宽微标签展宽时使用。

### 字重

font.weight.regular正文 400

font.weight.medium标题、控件与强调 500

font.weight.semibold提示标题 600

### 字距

font.tracking.tight · -0.02em标题收紧字距

font.tracking.normal · 0em正文默认字距

font.tracking.wide · 0.1em大写与等宽标签

### 行高

leading.tight · 1.2展示标题与数字大字的紧凑行高

leading.snug · 1.3卡片、对话框与控件标签的行高

leading.normal · 1.45界面正文与说明文字的默认行高

leading.relaxed · 1.55阅读型段落与较长说明的舒展行高

## 使用规则

### 推荐

- 页面标题与展示句使用衬线 500 + 收紧字距。
- 正文与控件以 14px / 13px 为主，行高 1.5–1.6；标题行高 1.1–1.3。
- 代码、令牌名、数值、标签与快捷键一律使用等宽栈。

### 避免

- 用衬线排长段中文正文，小字号下可读性明显下降。
- 在同一屏混用四种以上字号层级，破坏信息主次。
- 依赖 700 以上粗体或全大写作为唯一区分手段。

---

[返回文档索引](/llms.txt)
