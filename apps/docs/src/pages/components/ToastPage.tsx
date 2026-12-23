import { useState } from "react";
import { Button, useToast } from "@visible-ui/react";
import {
  A11y,
  CodeBlock,
  Demo,
  DoDont,
  PageHeader,
  PropsTable,
  Section,
  StateGrid,
} from "../../components/PageBlocks";

const code = `<ToastProvider timeout={5000} limit={3} position="bottom-right">
  <App />
</ToastProvider>

const toast = useToast();
toast.add({ title: "设置已保存", description: "通知偏好已更新。", type: "success" });
toast.add({
  title: "成员已移除",
  description: "Grace 已从工作区移除。",
  type: "danger",
  timeout: 0,
  actionProps: { children: "撤销", onClick: restore },
});
toast.promise(save(), {
  loading: "正在保存…",
  success: "已保存并生效",
  error: "保存失败",
});`;

const providerCode = `// 应用根部（或任意子树）包一层即可；不包裹时默认英文文案
import { ToastProvider } from "@visible-ui/react/toast";

<ToastProvider timeout={5000} limit={3} position="bottom-right">
  <App />
</ToastProvider>`;

function StaticToast({
  tone,
  title,
  description,
  action,
}: {
  tone: "info" | "success" | "warning" | "danger";
  title: string;
  description: string;
  action?: string;
}) {
  return (
    <div className="vis-toast" data-tone={tone} aria-hidden="true">
      <div className="vis-toast__content">
        <span className="docs-toast-dot" data-tone={tone} />
        <span className="vis-toast__body">
          <span className="vis-toast__title">{title}</span>
          <span className="vis-toast__description">{description}</span>
        </span>
        {action ? <span className="vis-toast__action">{action}</span> : null}
      </div>
    </div>
  );
}

export function ToastPage() {
  const toast = useToast();
  const [undoCount, setUndoCount] = useState(0);
  const [promiseState, setPromiseState] = useState("idle");

  const showUndo = () => {
    toast.add({
      title: "成员已移除",
      description: "Grace 已从工作区移除。",
      type: "danger",
      timeout: 0,
      actionProps: {
        children: "撤销",
        onClick: () => {
          setUndoCount((count) => count + 1);
          toast.add({ title: "已撤销移除", type: "info", timeout: 3000 });
        },
      },
    });
  };

  const showPromise = () => {
    setPromiseState("pending");
    const pending = new Promise<void>((resolve) => {
      window.setTimeout(resolve, 300);
    });
    void toast.promise(pending, {
      loading: "正在保存工作区设置…",
      success: () => {
        setPromiseState("success");
        return "已保存并生效";
      },
      error: "保存失败",
    });
  };

  return (
    <>
      <PageHeader
        eyebrow="COMPONENTS · FEEDBACK"
        title="Toast"
        lead="全局通知队列：基于 Base UI Toast，默认在右下角弹出，通过 aria-live 区域播报；支持自动关闭、悬停/聚焦暂停、关闭按钮、撤销 action 与 promise 进度。动画只用 CSS，并尊重减少动效偏好。"
      />

      <Section
        title="实时示例"
        description="点击触发不同语气与交互；Toast 渲染在页面根部的唯一视口中，离开页面时队列也会保留到超时。"
      >
        <Demo
          layout="column"
          code={code}
          controls={
            <div className="docs-inline-status">
              <span className="docs-live" role="status" aria-live="polite">
                撤销次数：{undoCount} · Promise：{promiseState}
              </span>
              <Button variant="ghost" size="sm" onClick={() => toast.close()}>
                全部关闭
              </Button>
            </div>
          }
        >
          <div className="docs-button-row">
            <Button
              variant="secondary"
              onClick={() =>
                toast.add({
                  title: "设置已保存",
                  description: "通知偏好已更新。",
                  type: "success",
                })
              }
            >
              保存成功
            </Button>
            <Button
              variant="secondary"
              onClick={() =>
                toast.add({
                  title: "已同步 12 条记录",
                  description: "下次同步将在 5 分钟后进行。",
                  type: "info",
                })
              }
            >
              信息提示
            </Button>
            <Button
              variant="secondary"
              onClick={() =>
                toast.add({
                  title: "配额即将用尽",
                  description: "本月还剩 2 次部署额度。",
                  type: "warning",
                })
              }
            >
              警告提示
            </Button>
            <Button
              variant="secondary"
              onClick={() =>
                toast.add({
                  title: "保存失败",
                  description: "网络不可用，请重试。",
                  type: "danger",
                })
              }
            >
              错误提示
            </Button>
            <Button variant="secondary" onClick={showUndo}>
              带撤销 action
            </Button>
            <Button variant="secondary" onClick={showPromise}>
              Promise 进度
            </Button>
          </div>
        </Demo>
      </Section>

      <Section
        title="状态与规格"
        description="四种语气在左侧显示 3px 状态色条与对应图标；标题用无衬线中等字重，说明用次要文本。"
      >
        <StateGrid
          items={[
            {
              label: "信息",
              children: (
                <StaticToast
                  tone="info"
                  title="已同步 12 条记录"
                  description="下次同步将在 5 分钟后进行。"
                />
              ),
            },
            {
              label: "成功",
              children: (
                <StaticToast
                  tone="success"
                  title="设置已保存"
                  description="通知偏好已更新。"
                />
              ),
            },
            {
              label: "警告",
              children: (
                <StaticToast
                  tone="warning"
                  title="配额即将用尽"
                  description="本月还剩 2 次部署额度。"
                />
              ),
            },
            {
              label: "错误 + 动作",
              children: (
                <StaticToast
                  tone="danger"
                  title="成员已移除"
                  description="Grace 已从工作区移除。"
                  action="撤销"
                />
              ),
            },
          ]}
        />
      </Section>

      <Section
        title="Provider 与默认视口"
        description="ToastProvider 只渲染一个 Portal 视口并管理队列；页面通过 useToast 获得 add / update / close / promise。"
      >
        <CodeBlock code={providerCode} filename="应用根部" />
        <p className="docs-note">
          <code>position</code> 支持{" "}
          <code>bottom-right</code>、<code>bottom-left</code>、<code>top-right</code>、
          <code>top-left</code>、<code>bottom-center</code>；移动端宽度自动限制为{" "}
          <code>calc(100vw - 32px)</code>。视口为 <code>role="region"</code> 且{" "}
          <code>aria-live="polite"</code>，高优先级 Toast 会额外进入可视隐藏的{" "}
          <code>role="alert"</code> 区域。
        </p>
      </Section>

      <Section title="Props">
        <PropsTable
          caption="Toast props"
          rows={[
            {
              name: "ToastProvider · children",
              type: "ReactNode",
              description: "应用内容；其后自动渲染唯一视口与默认 Toast 渲染器。",
            },
            {
              name: "ToastProvider · timeout / limit",
              type: "number",
              default: "5000 / 3",
              description: "默认自动关闭时间（0 为不自动关闭）与同时可见的最大数量；超出时旧 Toast 标记 data-limited 并隐藏。",
            },
            {
              name: "ToastProvider · position",
              type: '"bottom-right" | "bottom-left" | "top-right" | "top-left" | "bottom-center"',
              default: '"bottom-right"',
              description: "视口位置；移动端自动收窄。",
            },
            {
              name: "ToastProvider · toastManager",
              type: "ToastManager",
              description: "可选全局管理器（Toast.createToastManager()），用于在 React 树外添加 Toast。",
            },
            {
              name: "useToast().add(options)",
              type: "ToastObject",
              description:
                "添加或按 id 更新 Toast：title、description、type（info/success/warning/danger/loading）、priority（low/high）、timeout、actionProps、positionerProps、data。",
            },
            {
              name: "useToast().update(id, options)",
              type: "void",
              description: "更新指定 Toast 的内容或超时；也可传函数基于前值更新。",
            },
            {
              name: "useToast().close(id?)",
              type: "void",
              description: "关闭指定 Toast；不传 id 时关闭当前队列中全部 Toast。",
            },
            {
              name: "useToast().promise(promise, options)",
              type: "Promise<Value>",
              description:
                "自动创建 loading Toast，并在 promise 完成后切换为 success 或 error 文案；成功值可传入函数生成说明。",
            },
            {
              name: "ToastProvider · viewportClassName / toastClassName",
              type: "string",
              description: "合并到 .vis-toast__viewport / .vis-toast，用于局部样式扩展。",
            },
            {
              name: "子部件导出",
              type: "Toast, ToastContent, ToastTitle, ToastDescription, ToastAction, ToastClose, ToastViewport",
              description: "默认渲染器由这些公开子部件组成，需要自定义 Toast 外观时可直接复用稳定类名与 data 属性。",
            },
            {
              name: "文案覆写",
              type: "VisibleUIProvider messages",
              description:
                "toastDismiss（关闭按钮 aria-label）与 toastRegion（视口 aria-label）默认读取 VisibleUIProvider，可集中覆写。",
            },
          ]}
        />
      </Section>

      <Section title="无障碍与键盘">
        <A11y
          items={[
            "视口固定为 role=\"region\"、aria-live=\"polite\"、aria-atomic=\"false\"，新增 Toast 会被读屏播报；priority=\"high\" 同时写入隐藏的 role=\"alert\" 区域。",
            "单个 Toast 使用 role=\"dialog\"（高优先级为 alertdialog）、aria-labelledby/aria-describedby 指向标题与描述，可用 Esc 关闭当前 Toast。",
            "关闭按钮可访问名称来自 VisibleUIProvider messages.toastDismiss；撤销等动作是真实 button，可键盘聚焦与触发。",
            "悬停或键盘聚焦视口会暂停自动关闭计时器，移出/失焦后恢复；F6 可在视口与页面之间跳转。",
            "进出场只使用 CSS transform/opacity 过渡，prefers-reduced-motion 下缩短为 0.01ms。",
          ]}
          keys={[
            { keys: ["F6"], action: "跳到 Toast 视口；再次按返回原焦点" },
            { keys: ["Tab"], action: "在 Toast 的动作与关闭按钮间移动" },
            { keys: ["Esc"], action: "关闭当前聚焦的 Toast" },
            { keys: ["Enter", "Space"], action: "触发当前聚焦的动作或关闭按钮" },
          ]}
        />
      </Section>

      <Section title="Do / Don't">
        <DoDont
          dos={[
            "用 Toast 反馈已完成的轻量操作（保存成功、邀请发送、移除后可撤销）；字段错误留在 FieldError。",
            "破坏性操作移除后提供撤销 action，并给足超时（timeout: 0 或较长）；同时保留持久页面状态。",
            "异步任务用 toast.promise，避免自己维护 loading→success→error 三个独立 Toast。",
          ]}
          donts={[
            "不要把 Toast 当唯一错误通道；需要用户处理或重试的错误应在页面/表单内可见。",
            "不要在短时间内用 Toast 推送大量信息轰炸读屏（默认 limit 3，超出会隐藏旧项）。",
            "不要用 JS 动画库或运行时样式注入；只保留 CSS 过渡与 reduced-motion。",
          ]}
        />
      </Section>
    </>
  );
}
