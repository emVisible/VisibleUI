import { useState } from "react";
import { Alert, Button } from "@visible-ui/react";
import {
  A11y,
  Demo,
  DoDont,
  PageHeader,
  PropsTable,
  Section,
  StateGrid,
} from "../../components/PageBlocks";

const code = `<Alert
  tone="warning"
  title="令牌版本即将过期"
  onDismiss={() => dismiss("tokens")}
>
  当前令牌与已构建产物不一致，请重新运行 pnpm build:tokens。
</Alert>`;

const ALL = ["info", "success", "warning", "danger"] as const;

export function AlertPage() {
  const [dismissed, setDismissed] = useState<string[]>([]);
  const dismiss = (tone: string) => setDismissed((prev) => [...prev, tone]);
  const visible = ALL.filter((tone) => !dismissed.includes(tone));

  return (
    <>
      <PageHeader
        eyebrow="COMPONENTS · FEEDBACK"
        title="Alert"
        lead='页内反馈条，用于说明结果、风险与需要用户注意的状态。直角浅底、1px 边框配 3px 左侧色条，四种语义色调（橄榄 / 赭石 / 砖红 / 灰紫）；警告与危险默认使用 role="alert"。'
      />

      <Section
        title="实时示例"
        description="四种色调各带一个关闭按钮；关闭后可通过「恢复全部」重置。"
      >
        <Demo layout="column" code={code} label="Alert 示例">
          {visible.length === 0 ? (
            <div className="docs-row">
              <span className="docs-live">全部提示已关闭</span>
              <Button variant="secondary" size="sm" onClick={() => setDismissed([])}>
                恢复全部
              </Button>
            </div>
          ) : (
            <div className="docs-alert-stack">
              {visible.includes("info") && (
                <Alert
                  tone="info"
                  title="令牌构建完成"
                  dismissLabel="关闭令牌构建提示"
                  onDismiss={() => dismiss("info")}
                  action={
                    <Button variant="ghost" size="sm">
                      查看日志
                    </Button>
                  }
                >
                  197 个令牌叶子已生成 CSS、TS、RN 主题与清单。
                </Alert>
              )}
              {visible.includes("success") && (
                <Alert
                  tone="success"
                  title="对比度门禁通过"
                  dismissLabel="关闭对比度提示"
                  onDismiss={() => dismiss("success")}
                >
                  128 组配对全部满足 WCAG 2.2 AA 阈值。
                </Alert>
              )}
              {visible.includes("warning") && (
                <Alert
                  tone="warning"
                  title="产物已过期"
                  dismissLabel="关闭过期提示"
                  onDismiss={() => dismiss("warning")}
                >
                  令牌源已修改 3 分钟，请重新运行 pnpm build:tokens。
                </Alert>
              )}
              {visible.includes("danger") && (
                <Alert
                  tone="danger"
                  title="构建失败"
                  dismissLabel="关闭失败提示"
                  onDismiss={() => dismiss("danger")}
                >
                  发现未解析的令牌别名 color.brand.primary。
                </Alert>
              )}
            </div>
          )}
        </Demo>
      </Section>

      <Section title="状态">
        <StateGrid
          items={[
            {
              label: "无标题 · 仅正文",
              children: (
                <Alert tone="info">这是只有正文的提示条，适合一句话反馈。</Alert>
              ),
            },
            {
              label: "仅图标 · 无标题",
              children: (
                <Alert tone="warning">警告也能省略标题，保留图标与正文。</Alert>
              ),
            },
            {
              label: "隐藏图标",
              children: (
                <Alert tone="success" icon={null} title="已保存">
                  不显示图标时仅保留文本与浅底。
                </Alert>
              ),
            },
            {
              label: "带动作",
              children: (
                <Alert
                  tone="danger"
                  title="同步失败"
                  action={
                    <Button variant="secondary" size="sm">
                      重试
                    </Button>
                  }
                >
                  网络不可用，稍后再试。
                </Alert>
              ),
            },
          ]}
        />
      </Section>

      <Section title="Props">
        <PropsTable
          caption="Alert props"
          rows={[
            {
              name: "tone",
              type: '"info" | "success" | "warning" | "danger"',
              default: '"info"',
              description: "语义色调，决定浅底、边框、图标与文字颜色。",
            },
            { name: "title", type: "ReactNode", description: "加粗标题，帮助你一眼看清结论。" },
            {
              name: "icon",
              type: "ReactNode | null",
              default: "按 tone 选择",
              description: "覆盖默认图标；传 null 可隐藏图标。",
            },
            {
              name: "action",
              type: "ReactNode",
              description: "右侧动作区，例如「重试」或「查看日志」按钮。",
            },
            {
              name: "onDismiss",
              type: "() => void",
              description: "提供后显示关闭按钮；点击时调用。",
            },
            {
              name: "dismissLabel",
              type: "string",
              default: '"Dismiss"',
              description: "关闭按钮的 aria-label，建议描述具体提示。",
            },
            {
              name: "role",
              type: "string",
              default: 'warning/danger → "alert"，其余 → "status"',
              description: "可按需覆盖 live region 角色。",
            },
            {
              name: "…rest",
              type: "HTMLAttributes<HTMLDivElement>",
              description: "其余 div 属性透传。",
            },
          ]}
        />
      </Section>

      <Section title="无障碍与键盘">
        <A11y
          items={[
            "警告与危险默认 role=\"alert\"（ assertive ），信息与成功默认 role=\"status\"（ polite ），可按需覆盖。",
            "图标容器带 aria-hidden，正文保留完整语义；关闭按钮的可访问名称来自 dismissLabel。",
            "正文使用 fg.primary，标题使用对应状态色，在 soft 浅底上对比度均 ≥ 4.5:1（已纳入门禁）。",
            "action 区可放链接或按钮，保持至少 8px 间距；关闭按钮 24px 命中区域。",
            "若提示是异步出现的，live region 会在插入 DOM 时自动播报；静态提示不会打断读屏。",
          ]}
          keys={[
            { keys: ["Tab"], action: "在动作区按钮与关闭按钮之间移动" },
            { keys: ["Enter", "Space"], action: "触发动作或关闭提示" },
          ]}
        />
      </Section>

      <Section title="Do / Don't">
        <DoDont
          dos={[
            "标题写结论（「构建失败」），正文写原因与下一步。",
            "可恢复的问题提供动作（重试 / 查看日志），关闭按钮只隐藏不解决。",
            "同一时刻同一类提示只出现一条，避免多条横幅叠在一起。",
          ]}
          donts={[
            "不要用 Alert 承载需要用户输入的表单；用 Dialog 或页内表单。",
            "不要用 danger 色调表达普通提示，这会稀释真正危险的信号。",
            "不要自动消失关键错误；让用户自己关闭或解决问题后再消失。",
          ]}
        />
      </Section>
    </>
  );
}
