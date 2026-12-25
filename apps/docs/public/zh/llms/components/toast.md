# Toast

全局通知队列，支持自动关闭、撤销动作与 promise 进度。

## 实时示例

点击触发不同语气与交互；Toast 渲染在页面根部的唯一视口中，离开页面时队列也会保留到超时。

```
<ToastProvider timeout={5000} limit={3} position="bottom-right">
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
});
```

## 状态与规格

四种语气在左侧显示 3px 状态色条与对应图标；标题用无衬线中等字重，说明用次要文本。

- **信息**
- **成功**
- **警告**
- **错误 + 动作**

## Provider 与默认视口

ToastProvider 只渲染一个 Portal 视口并管理队列；页面通过 useToast 获得 add / update / close / promise。

**应用根部**

```
// 应用根部（或任意子树）包一层即可；不包裹时默认英文文案
import { ToastProvider } from "@visible-ui/react/toast";

<ToastProvider timeout={5000} limit={3} position="bottom-right">
  <App />
</ToastProvider>
```

`position` 支持 `bottom-right`、`bottom-left`、`top-right`、`top-left`、`bottom-center`；移动端宽度自动限制为 `calc(100vw - 32px)`。视口为 `role="region"` 且 `aria-live="polite"`，高优先级 Toast 会额外进入可视隐藏的 `role="alert"` 区域。

## Props

| Prop | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| ToastProvider · portalContainer | PortalContainer | document.body | 可选的 Portal 挂载目标（HTMLElement、ShadowRoot、ref 或 null），默认挂载到 document.body。 |
| ToastProvider · children | ReactNode | — | 应用内容；其后自动渲染唯一视口与默认 Toast 渲染器。 |
| ToastProvider · timeout / limit | number | 5000 / 3 | 默认自动关闭时间（0 为不自动关闭）与同时可见的最大数量；超出时旧 Toast 标记 data-limited 并隐藏。 |
| ToastProvider · position | "bottom-right" \| "bottom-left" \| "top-right" \| "top-left" \| "bottom-center" | "bottom-right" | 视口位置；移动端自动收窄。 |
| ToastProvider · toastManager | ToastManager | — | 可选全局管理器（Toast.createToastManager()），用于在 React 树外添加 Toast。 |
| useToast().add(options) | ToastObject | — | 添加或按 id 更新 Toast：title、description、type（info/success/warning/danger/loading）、priority（low/high）、timeout、actionProps、positionerProps、data。 |
| useToast().update(id, options) | void | — | 更新指定 Toast 的内容或超时；也可传函数基于前值更新。 |
| useToast().close(id?) | void | — | 关闭指定 Toast；不传 id 时关闭当前队列中全部 Toast。 |
| useToast().promise(promise, options) | Promise<Value> | — | 自动创建 loading Toast，并在 promise 完成后切换为 success 或 error 文案；成功值可传入函数生成说明。 |
| ToastProvider · viewportClassName / toastClassName | string | — | 合并到.vis-toast__viewport /.vis-toast，用于局部样式扩展。 |
| 子部件导出 | Toast, ToastContent, ToastTitle, ToastDescription, ToastAction, ToastClose, ToastViewport | — | 默认渲染器由这些公开子部件组成，需要自定义 Toast 外观时可直接复用稳定类名与 data 属性。 |
| 文案覆写 | VisibleUIProvider messages | — | toastDismiss（关闭按钮 aria-label）与 toastRegion（视口 aria-label）默认读取 VisibleUIProvider，可集中覆写。 |

## 无障碍与键盘

### 无障碍

- 视口固定为 role="region"、aria-live="polite"、aria-atomic="false"，新增 Toast 会被读屏播报；priority="high" 同时写入隐藏的 role="alert" 区域。
- 单个 Toast 使用 role="dialog"（高优先级为 alertdialog）、aria-labelledby/aria-describedby 指向标题与描述，可用 Esc 关闭当前 Toast。
- 关闭按钮可访问名称来自 VisibleUIProvider messages.toastDismiss；撤销等动作是真实 button，可键盘聚焦与触发。
- 悬停或键盘聚焦视口会暂停自动关闭计时器，移出/失焦后恢复；F6 可在视口与页面之间跳转。
- 进出场只使用 CSS transform/opacity 过渡，prefers-reduced-motion 下缩短为 0.01ms。

### 键盘

- **`F6`**: 跳到 Toast 视口；再次按返回原焦点
- **`Tab`**: 在 Toast 的动作与关闭按钮间移动
- **`Esc`**: 关闭当前聚焦的 Toast
- **`Enter` + `Space`**: 触发当前聚焦的动作或关闭按钮

## Do / Don't

### 推荐

- 用 Toast 反馈已完成的轻量操作（保存成功、邀请发送、移除后可撤销）；字段错误留在 FieldError。
- 破坏性操作移除后提供撤销 action，并给足超时（timeout: 0 或较长）；同时保留持久页面状态。
- 异步任务用 toast.promise，避免自己维护 loading→success→error 三个独立 Toast。

### 避免

- 不要把 Toast 当唯一错误通道；需要用户处理或重试的错误应在页面/表单内可见。
- 不要在短时间内用 Toast 推送大量信息轰炸读屏（默认 limit 3，超出会隐藏旧项）。
- 不要用 JS 动画库或运行时样式注入；只保留 CSS 过渡与 reduced-motion。

## 移动端（React Native）

React Native 全局 Toast 队列：语义色调、自动消失、操作按钮、安全区内边距与 live region 播报。

## 用法

**SaveToast.tsx**

```
import { ToastProvider, useToast } from "@visible-ui/native/toast";
import { Button } from "@visible-ui/native/button";

function SaveButton() {
  const toast = useToast();
  return (
    <Button
      onPress={() =>
        toast.show({
          title: "草稿已保存",
          tone: "success",
          duration: 3000,
          action: { label: "撤销", onPress: undo },
        })
      }
    >
      保存
    </Button>
  );
}

<ToastProvider position="bottom" insets={{ bottom: 16 }}>
  <SaveButton />
</ToastProvider>;
```

## Props

| Prop | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| ToastProvider position | "top" \| "bottom" | "bottom" | Toast 队列靠哪一侧边缘。 |
| ToastProvider insets | { top?: number; bottom?: number } | — | 安全区，叠加在区域 padding 上。 |
| ToastProvider maxToasts | number | 3 | 超出数量时隐藏较早的 Toast。 |
| ToastProvider labels | { dismiss?: string; region?: string } | — | 可本地化的关闭按钮与区域名称。 |
| show({ title, description?, tone?, action?, duration? }) | ToastOptions \| string | — | 加入队列并返回 id；duration 为 0 时保持到手动关闭（默认 4000ms）。 |
| dismiss(id) | string | — | 立即移除并清理计时器。 |

## 触控与无障碍

- 区域使用 accessibilityLiveRegion="polite"；danger 色调的 Toast 切为 accessibilityRole="alert"。
- 操作与关闭控件至少 44pt / 48dp；每条 Toast 的可访问名称合并标题与描述。
- 关闭或卸载时会清理计时器；点击操作会先执行回调再关闭 Toast。

## 验证状态

令牌、API、无障碍属性、触控目标与状态切换由单元测试和 apps/native-smoke 画廊覆盖。iOS 真机（iPhone 12，iOS 27.2.1）渲染、组件截图、录屏、App Launch 生命周期与 1s CPU/内存采样已采集于 apps/native-smoke/evidence 与 docs/internal/research/charts-perf/device-ios.md；Android 真机渲染、VoiceOver/TalkBack 读屏交互、原生逐帧性能剖析与读屏录屏仍标注为未验证。
---

[返回文档索引](/zh/llms.txt)
