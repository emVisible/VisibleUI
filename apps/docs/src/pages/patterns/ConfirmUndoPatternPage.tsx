import { useEffect, useRef, useState } from "react";
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  useToast,
} from "@visible-ui/react";
import {
  A11y,
  CodeBlock,
  Demo,
  DoDont,
  PageHeader,
  Section,
} from "../../components/PageBlocks";

interface ApiToken {
  id: string;
  label: string;
  scope: string;
  lastUsed: string;
}

const INITIAL_TOKENS: ApiToken[] = [
  {
    id: "tok-deploy",
    label: "生产部署令牌",
    scope: "deploy:write",
    lastUsed: "2026-12-23 09:10",
  },
  {
    id: "tok-ci",
    label: "CI 只读令牌",
    scope: "read:all",
    lastUsed: "2026-12-22 18:44",
  },
  {
    id: "tok-backup",
    label: "备份导出令牌",
    scope: "backup:export",
    lastUsed: "2026-12-20 03:00",
  },
];

const code = `<Dialog open={Boolean(target)} onOpenChange={(open) => !open && setTarget(null)}>
  <DialogContent role="alertdialog" size="sm" showClose={false}>
    <DialogHeader>
      <DialogTitle>吊销「{target?.label}」？</DialogTitle>
      <DialogDescription>该令牌会立即失效，使用它的 CI 任务将失败。</DialogDescription>
    </DialogHeader>
    <DialogFooter>
      <Button variant="secondary" autoFocus onClick={cancel}>取消</Button>
      <Button variant="danger" loading={pending} onClick={confirm}>确认吊销</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>

// 确认后：移除条目 + 带撤销动作的 Toast
toast.add({
  title: "已吊销 " + token.label,
  type: "danger",
  timeout: 0,
  actionProps: { children: "撤销", onClick: restore },
});`;

export function ConfirmUndoPatternPage() {
  const toast = useToast();
  const [tokens, setTokens] = useState<ApiToken[]>(INITIAL_TOKENS);
  const [target, setTarget] = useState<ApiToken | null>(null);
  const [pending, setPending] = useState(false);
  const [revokedCount, setRevokedCount] = useState(0);
  const [restoredCount, setRestoredCount] = useState(0);
  const removedRef = useRef<ApiToken | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const confirmTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    return () => window.clearTimeout(confirmTimer.current);
  }, []);

  const restoreTriggerFocus = () => {
    window.setTimeout(() => triggerRef.current?.focus(), 0);
  };

  const closeDialog = () => {
    if (pending) return;
    setTarget(null);
    restoreTriggerFocus();
  };

  const confirmRevoke = () => {
    if (!target) return;
    const current = target;
    setPending(true);
    window.clearTimeout(confirmTimer.current);
    confirmTimer.current = window.setTimeout(() => {
      setPending(false);
      setTarget(null);
      removedRef.current = current;
      setTokens((prev) => prev.filter((token) => token.id !== current.id));
      setRevokedCount((count) => count + 1);
      toast.add({
        title: `已吊销 ${current.label}`,
        description: "令牌已立即失效，使用它的任务将失败。",
        type: "danger",
        timeout: 0,
        actionProps: {
          children: "撤销",
          onClick: () => {
            const restored = removedRef.current;
            if (!restored) return;
            setTokens((prev) =>
              prev.some((token) => token.id === restored.id) ? prev : [...prev, restored],
            );
            setRestoredCount((count) => count + 1);
            toast.add({
              title: `已恢复 ${restored.label}`,
              description: "令牌重新生效。",
              type: "info",
              timeout: 4000,
            });
          },
        },
      });
      window.requestAnimationFrame(() => listRef.current?.focus());
    }, 220);
  };

  const restoreAll = () => {
    setTokens(INITIAL_TOKENS);
    toast.add({
      title: "已恢复全部令牌",
      description: "演示列表回到初始状态。",
      type: "info",
      timeout: 3000,
    });
  };

  const empty = tokens.length === 0;

  return (
    <>
      <PageHeader
        eyebrow="PATTERNS · DESTRUCTIVE"
        title="确认与撤销"
        lead="破坏性操作使用 role=alertdialog 确认：初始焦点落在取消，Esc/取消关闭并把焦点归还触发按钮，确认时按钮 loading 防止重复；执行后立即移除条目，并提供带「撤销」动作的 Toast 恢复。"
      />

      <Section
        title="实时示例"
        description="吊销一个令牌观察确认与撤销流程；全部吊销后可一键恢复演示数据。"
      >
        <Demo layout="column" code={code}>
          <div className="docs-confirm-demo">
            <div className="docs-inline-status">
              <span className="docs-live" role="status" aria-live="polite">
                已吊销 {revokedCount} 次 · 已恢复 {restoredCount} 次 · 剩余 {tokens.length} 个令牌
              </span>
            </div>
            {empty ? (
              <div className="docs-confirm-empty">
                <p>所有 API 令牌都已吊销。</p>
                <Button variant="secondary" size="sm" onClick={restoreAll}>
                  恢复全部令牌
                </Button>
              </div>
            ) : (
              <div
                className="docs-confirm-list"
                ref={listRef}
                tabIndex={-1}
                role="group"
                aria-label="API 令牌列表"
              >
                {tokens.map((token) => (
                  <div className="docs-confirm-row" key={token.id}>
                    <div className="docs-confirm-row__body">
                      <span className="docs-confirm-row__title">{token.label}</span>
                      <span className="docs-confirm-row__meta">
                        <code>{token.scope}</code>
                        <span>最近使用：{token.lastUsed}</span>
                      </span>
                    </div>
                    <Button
                      variant="danger"
                      size="sm"
                      onClick={(event) => {
                        triggerRef.current = event.currentTarget;
                        setTarget(token);
                      }}
                    >
                      吊销
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </Demo>
      </Section>

      <Dialog
        open={Boolean(target)}
        onOpenChange={(open) => {
          if (!open && !pending) {
            setTarget(null);
            restoreTriggerFocus();
          }
        }}
      >
        <DialogContent role="alertdialog" size="sm" showClose={false}>
          <DialogHeader>
            <DialogTitle>吊销「{target?.label}」？</DialogTitle>
            <DialogDescription>
              该令牌会立即失效，使用它的 CI 任务将失败。确认后仍可在提示中撤销。
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="secondary" autoFocus onClick={closeDialog} disabled={pending}>
              取消
            </Button>
            <Button variant="danger" loading={pending} onClick={confirmRevoke}>
              确认吊销
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Section title="状态与规格" description="确认流、pending 与撤销的完整状态。">
        <div className="docs-state-stack docs-state-stack--two">
          <div className="docs-state">
            <span className="docs-state__label">打开确认</span>
            <span className="docs-state__text">
              role=alertdialog 且 aria-modal，标题与描述通过 DialogTitle/DialogDescription 关联；初始焦点在「取消」。
            </span>
          </div>
          <div className="docs-state">
            <span className="docs-state__label">取消 / Esc</span>
            <span className="docs-state__text">
              不执行任何删除，关闭对话框后焦点归还触发「吊销」按钮（由 Base UI 焦点管理负责）。
            </span>
          </div>
          <div className="docs-state">
            <span className="docs-state__label">确认 pending</span>
            <span className="docs-state__text">
              确认按钮进入 loading 并阻止重复提交与关闭对话框；完成后条目立即从列表移除，焦点移到令牌列表区域。
            </span>
          </div>
          <div className="docs-state">
            <span className="docs-state__label">移除后可撤销</span>
            <span className="docs-state__text">
              Toast 带「撤销」action，点击后条目恢复原位并播报恢复成功；空列表提供「恢复全部令牌」。
            </span>
          </div>
        </div>
      </Section>

      <Section title="契约与结构" description="只使用现有 Dialog 与 Toast 的公开能力，不新增确认弹窗 API。">
        <CodeBlock
          code={`// 确认对话框复用 Dialog，用 role="alertdialog" 表达破坏性语义
<DialogContent role="alertdialog" size="sm" showClose={false}>
  <DialogHeader>…</DialogHeader>
  <DialogFooter>
    <Button variant="secondary" autoFocus>取消</Button>
    <Button variant="danger" loading={pending}>确认吊销</Button>
  </DialogFooter>
</DialogContent>

// 执行后：Toast action 负责撤销
toast.add({ title: "已吊销", type: "danger", timeout: 0,
  actionProps: { children: "撤销", onClick: restore } });`}
          filename="Dialog (alertdialog) + Toast action"
        />
        <p className="docs-note">
          确认按钮使用 Button 的 <code>variant="danger"</code> 与{" "}
          <code>loading</code>；取消按钮传 <code>autoFocus</code> 让焦点从安全选项开始。Toast
          的撤销按钮是可聚焦的真实 button，并通过 live region 播报新增与撤销结果。
        </p>
      </Section>

      <Section title="无障碍与键盘">
        <A11y
          items={[
            "role=\"alertdialog\" 配合 aria-modal=\"true\" 与标题/描述关联；打开后焦点进入对话框并被限制在取消/确认之间。",
            "初始焦点位于「取消」而不是危险动作，降低误触风险；Esc 与取消按钮都不改变数据。",
            "确认按钮 loading 时 disabled 且 aria-busy，避免重复提交；对话框关闭后焦点归还触发按钮；条目被移除后焦点转到令牌列表区域。",
            "Toast 在 role=\"region\" 的 live region 内播报，撤销动作可从键盘 Tab 到达；错误/危险语气通过左侧色条与图标辅助表达，不仅依赖颜色。",
          ]}
          keys={[
            { keys: ["Tab", "Shift+Tab"], action: "在确认对话框按钮间移动" },
            { keys: ["Enter", "Space"], action: "激活取消或确认吊销" },
            { keys: ["Esc"], action: "关闭确认对话框，不执行删除" },
            { keys: ["F6"], action: "进入 Toast 视口并聚焦撤销动作" },
          ]}
        />
      </Section>

      <Section title="Do / Don't">
        <DoDont
          dos={[
            "确认框标题写清对象与动作（吊销「生产部署令牌」？），描述写清后果与可逆性。",
            "危险动作使用 danger 变体、初始焦点放在取消；确认后给明确结果与撤销入口。",
            "对批量/长耗时删除，确认按钮显示 loading 并保持对话框打开直到完成。",
          ]}
          donts={[
            "不要用普通 Dialog 不加 alertdialog 语义表达删除确认，也不要把默认焦点放在危险按钮上。",
            "不要确认后静默消失；保留列表状态并提供撤销或明确不可撤销说明。",
            "不要让撤销 Toast 几秒就消失到用户来不及反应——给 timeout 0 或足够时长，并提供持久恢复入口。",
          ]}
        />
      </Section>
    </>
  );
}
