import { DoDont, PageHeader, Section } from "../components/PageBlocks";
import { fontTokens, tokenValue } from "../tokens";

const STACKS = [
  {
    key: "serif",
    label: "衬线 · 展示与文档标题",
    token: "font.family.serif",
    cssVar: "--vis-font-family-serif",
    sample: "把重要的事说清楚。",
    note: "文档 h1/h2、Card 与 Dialog 标题（500 字重）",
  },
  {
    key: "sans",
    label: "无衬线 · 界面与正文",
    token: "font.family.sans",
    cssVar: "--vis-font-family-sans",
    sample: "清晰可见，克制而可靠。",
    note: "组件、表单、正文、导航与按钮",
  },
  {
    key: "mono",
    label: "等宽 · 代码与数据",
    token: "font.family.mono",
    cssVar: "--vis-font-family-mono",
    sample: "const mode = 'visible';",
    note: "令牌、代码、标签、快捷键与数值",
  },
];

const WEIGHTS = [
  { key: "regular", value: "400", sample: "正文 400" },
  { key: "medium", value: "500", sample: "标题、控件与强调 500" },
  { key: "semibold", value: "600", sample: "提示标题 600" },
];

const LEADING = [
  { key: "tight", label: "leading.tight", sample: "展示标题与数字大字的紧凑行高" },
  { key: "snug", label: "leading.snug", sample: "卡片、对话框与控件标签的行高" },
  { key: "normal", label: "leading.normal", sample: "界面正文与说明文字的默认行高" },
  { key: "relaxed", label: "leading.relaxed", sample: "阅读型段落与较长说明的舒展行高" },
];

const TRACKING = [
  { key: "tight", label: "tracking.tight", sample: "标题收紧字距" },
  { key: "normal", label: "tracking.normal", sample: "正文默认字距" },
  { key: "wide", label: "tracking.wide", sample: "大写与等宽标签" },
];

export function TypographyPage() {
  return (
    <>
      <PageHeader
        eyebrow="FOUNDATIONS · TYPOGRAPHY"
        title="字体排印"
        lead="衬线负责展示与文档标题（500 字重，锐利而克制），无衬线承担界面与正文，等宽用于代码、数据与微标签。三套字体栈对齐 Axis 的排印纪律，回退栈均已内置。"
      />

      <Section
        title="字体三栈"
        description="字体族由令牌 font.family.* 定义；应用无需安装字体即可按回退栈工作，安装对应字体后自动提升表现。"
      >
        <div className="docs-font-list">
          {STACKS.map((stack) => (
            <div className="docs-font-card" key={stack.key}>
              <div className="docs-font-card__meta">
                <span className="docs-font-card__label">{stack.label}</span>
                <code>
                  {stack.token} · {stack.cssVar}
                </code>
              </div>
              <p
                className="docs-font-card__sample"
                style={{ fontFamily: `var(${stack.cssVar})` }}
              >
                {stack.sample}
              </p>
              <div className="docs-font-card__foot">
                <span>{stack.note}</span>
                <span className="docs-font-card__stack">
                  {tokenValue(stack.token).replace(/"/g, "")}
                </span>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section
        title="字号阶梯"
        description="十一个字号从 11px 到 48px：界面密集区以 13–15px 为主，标题使用 20 / 24 / 32 / 40 / 48px 并与衬线 500 栈搭配。"
      >
        <div className="docs-table-wrap">
          <table className="docs-table docs-type-table">
            <thead>
              <tr>
                <th scope="col">令牌</th>
                <th scope="col">字号</th>
                <th scope="col">示例</th>
              </tr>
            </thead>
            <tbody>
              {fontTokens().map((size) => (
                <tr key={size.key}>
                  <td>font.size.{size.key}</td>
                  <td className="docs-table__type">{size.value}</td>
                  <td
                    className="docs-type-table__sample"
                    style={{ fontSize: `var(${size.cssVar})` }}
                  >
                    可见 Visible 清晰
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section
        title="字重、行高与字距"
        description="字重保留 400 / 500 / 600 三档；标题默认 500 而不是 600，保持 Axis 式的克制。行高覆盖紧凑标题到舒展正文；字距只在标题收紧与等宽微标签展宽时使用。"
      >
        <div className="docs-spec-grid">
          <div className="docs-spec-card">
            <h3>字重</h3>
            <div className="docs-spec-list">
              {WEIGHTS.map((weight) => (
                <div className="docs-spec-row" key={weight.key}>
                  <span className="docs-spec-row__meta">font.weight.{weight.key}</span>
                  <span style={{ fontWeight: Number(weight.value) }}>{weight.sample}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="docs-spec-card">
            <h3>字距</h3>
            <div className="docs-spec-list">
              {TRACKING.map((tracking) => (
                <div className="docs-spec-row" key={tracking.key}>
                  <span className="docs-spec-row__meta">
                    font.tracking.{tracking.key} · {tokenValue(`font.tracking.${tracking.key}`)}
                  </span>
                  <span
                    style={{
                      letterSpacing: `var(--vis-font-tracking-${tracking.key})`,
                      fontFamily:
                        tracking.key === "wide"
                          ? "var(--vis-font-family-mono)"
                          : "var(--vis-font-family-sans)",
                      textTransform: tracking.key === "wide" ? "uppercase" : undefined,
                    }}
                  >
                    {tracking.sample}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="docs-spec-card">
          <h3>行高</h3>
          <div className="docs-spec-list docs-spec-list--leading">
            {LEADING.map((leading) => (
              <div className="docs-spec-row" key={leading.key}>
                <span className="docs-spec-row__meta">
                  {leading.label} · {tokenValue(`font.leading.${leading.key}`)}
                </span>
                <span style={{ lineHeight: `var(--vis-font-leading-${leading.key})` }}>
                  {leading.sample}
                </span>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section title="使用规则">
        <DoDont
          dos={[
            "页面标题与展示句使用衬线 500 + 收紧字距。",
            "正文与控件以 14px / 13px 为主，行高 1.5–1.6；标题行高 1.1–1.3。",
            "代码、令牌名、数值、标签与快捷键一律使用等宽栈。",
          ]}
          donts={[
            "用衬线排长段中文正文，小字号下可读性明显下降。",
            "在同一屏混用四种以上字号层级，破坏信息主次。",
            "依赖 700 以上粗体或全大写作为唯一区分手段。",
          ]}
        />
      </Section>
    </>
  );
}
