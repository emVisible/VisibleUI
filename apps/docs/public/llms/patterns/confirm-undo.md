# 确认与撤销

破坏性操作使用 role=alertdialog 确认：初始焦点落在取消，Esc/取消关闭并把焦点归还触发按钮，确认时按钮 loading 防止重复；执行后立即移除条目，并提供带「撤销」动作的 Toast 恢复。

## 实时示例

吊销一个令牌观察确认与撤销流程；全部吊销后可一键恢复演示数据。

```
<Dialog open={Boolean(target)} onOpenChange={(open) => !open && setTarget(null)}>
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
});
```

## 状态与规格

确认流、pending 与撤销的完整状态。

- **打开确认**: role=alertdialog 且 aria-modal，标题与描述通过 DialogTitle/DialogDescription 关联；初始焦点在「取消」。
- **取消 / Esc**: 不执行任何删除，关闭对话框后焦点归还触发「吊销」按钮（由 Base UI 焦点管理负责）。
- **确认 pending**: 确认按钮进入 loading 并阻止重复提交与关闭对话框；完成后条目立即从列表移除，焦点移到令牌列表区域。
- **移除后可撤销**: Toast 带「撤销」action，点击后条目恢复原位并播报恢复成功；空列表提供「恢复全部令牌」。

## 契约与结构

只使用现有 Dialog 与 Toast 的公开能力，不新增确认弹窗 API。

**Dialog (alertdialog) + Toast action**

```
// 确认对话框复用 Dialog，用 role="alertdialog" 表达破坏性语义
<DialogContent role="alertdialog" size="sm" showClose={false}>
  <DialogHeader>…</DialogHeader>
  <DialogFooter>
    <Button variant="secondary" autoFocus>取消</Button>
    <Button variant="danger" loading={pending}>确认吊销</Button>
  </DialogFooter>
</DialogContent>

// 执行后：Toast action 负责撤销
toast.add({ title: "已吊销", type: "danger", timeout: 0,
  actionProps: { children: "撤销", onClick: restore } });
```

确认按钮使用 Button 的 `variant="danger"` 与 `loading`；取消按钮传 `autoFocus` 让焦点从安全选项开始。Toast 的撤销按钮是可聚焦的真实 button，并通过 live region 播报新增与撤销结果。

## 无障碍与键盘

### 无障碍

- role="alertdialog" 配合 aria-modal="true" 与标题/描述关联；打开后焦点进入对话框并被限制在取消/确认之间。
- 初始焦点位于「取消」而不是危险动作，降低误触风险；Esc 与取消按钮都不改变数据。
- 确认按钮 loading 时 disabled 且 aria-busy，避免重复提交；对话框关闭后焦点归还触发按钮；条目被移除后焦点转到令牌列表区域。
- Toast 在 role="region" 的 live region 内播报，撤销动作可从键盘 Tab 到达；错误/危险语气通过左侧色条与图标辅助表达，不仅依赖颜色。

### 键盘

- **`Tab` + `Shift+Tab`**: 在确认对话框按钮间移动
- **`Enter` + `Space`**: 激活取消或确认吊销
- **`Esc`**: 关闭确认对话框，不执行删除
- **`F6`**: 进入 Toast 视口并聚焦撤销动作

## Do / Don't

### 推荐

- 确认框标题写清对象与动作（吊销「生产部署令牌」？），描述写清后果与可逆性。
- 危险动作使用 danger 变体、初始焦点放在取消；确认后给明确结果与撤销入口。
- 对批量/长耗时删除，确认按钮显示 loading 并保持对话框打开直到完成。

### 避免

- 不要用普通 Dialog 不加 alertdialog 语义表达删除确认，也不要把默认焦点放在危险按钮上。
- 不要确认后静默消失；保留列表状态并提供撤销或明确不可撤销说明。
- 不要让撤销 Toast 几秒就消失到用户来不及反应——给 timeout 0 或足够时长，并提供持久恢复入口。

---

[返回文档索引](/llms.txt)
