# 设置页

v0.4 真实任务页：工作区资料、通知与审批、成员表与危险操作在同一条任务链里完成，全部由 VisibleUI 组件组成、无行为补丁。可在「演示状态」切换服务端错误、成员表加载/错误与目录错误，验证空/载/错/成功/pending/禁用与撤销状态。

## 实时示例

完整工作区设置：表单校验 → pending → 保存成功/服务端错误；成员表支持搜索、筛选、排序、分页、选择、添加抽屉与确认移除撤销。

## 状态与规格

任务页覆盖的交互与反馈状态，可在上方「演示状态」直接复现。

- **保存流程**: 等待保存 → 正在保存（按钮 loading + aria-busy）→ 已保存 Toast；字段错误显示 FieldError + 摘要 Alert；服务端错误映射回工作区名称并弹出错误 Toast。
- **成员表状态**: 正常（搜索 / 角色与状态筛选 / 排序 / 分页 / 选择）、加载中（role=status 骨架）、错误（role=alert + 重试）、空结果（清除筛选按钮）、紧凑密度。
- **抽屉与确认**: 添加成员使用右侧 Drawer（焦点陷阱、Esc/遮罩关闭、滚动锁、关闭后归还焦点）；移除所选进入 role=alertdialog 确认，取消按钮初始聚焦。
- **撤销与异步目录**: 移除确认后弹出带「撤销」的 Toast，撤销恢复成员行；审批人搜索 200ms 延迟显示加载行，目录错误显示 loadError 且不误报空结果。

## 契约与结构

整页只组合已公开的 VisibleUI API，没有内联行为补丁或未导出的内部原语。

- **表单：** Field / Fieldset / NumberField / Combobox（单选异步 + 多选标签）/ Switch / Button；校验、错误关联与 pending 状态全部由组件契约完成。
- **数据：** DataTable（基于 Table + TextField + Select + Checkbox + Skeleton）；行为列与筛选谓词由页面提供，DataTable 保持非受控分页与受控选择两种模式。
- **反馈与浮层：** Drawer（右侧面板）、Dialog（role=alertdialog，size=sm，隐藏右上角关闭）、Toast（Provider 在应用根部，页面通过 useToast 添加）。
- **布局与样式：** 页面只使用文档布局类与组件自带类（.vis-*）；颜色、间距、字体与圆角全部来自令牌，不新增主题。

## 无障碍与键盘

### 无障碍

- 表单错误通过 Field/FieldError 的 aria-invalid、aria-describedby 与 role="alert" 播报；FieldsetLegend 为每组控件命名。
- 保存按钮 loading 时 aria-busy 并禁用；保存状态在 role="status" 区域礼貌播报；服务端错误同时在 Alert 与字段错误出现。
- Combobox 支持输入筛选、方向键高亮、Enter 选择、Esc 关闭回到输入框；多选标签可 Backspace 移除，异步加载/错误行可被读屏听到。
- 成员表使用原生表格语义；可排序表头带 aria-sort，筛选/搜索/分页/行选择均有可访问名称；行选择全选在当前页范围生效。
- 移除确认是 role="alertdialog" 且取消按钮初始聚焦；Drawer 打开时焦点受限，关闭后归还给「添加成员」按钮；Toast 通过 live region 播报并提供撤销动作。

### 键盘

- **`Tab`**: 在表单、成员表与操作按钮间移动
- **`Enter` + `Space`**: 提交表单、切换 Switch、打开成员抽屉/确认框
- **`ArrowUp` + `ArrowDown`**: 步骤 NumberField 与移动 Combobox 选项
- **`Esc`**: 关闭 Combobox、Drawer 或确认对话框

## Do / Don't

### 推荐

- 把保存成功、失败与待处理状态放在同一任务上下文：按钮 loading + 表单内错误 + Toast 全局反馈。
- 删除或批量移除成员前确认，并在确认后提供可撤销 Toast；保留服务端失败路径。
- 异步目录搜索保留已选项并用 loading/loadError 反馈，不把空结果与错误混成同一文案。

### 避免

- 不要为了演示而在页面里复制一套 Dialog/Drawer/Toast 行为；使用公开组件和状态属性。
- 不要把成员表筛选或分页交给未受控的隐藏状态；选择、筛选和排序的变化应可通过回调或受控 prop 获取。
- 不要在表单里用 Toast 替代字段错误；需要修改的字段必须在原处标红并关联错误消息。

## 性能与边界

- 页面无新增第三方依赖；DataTable 使用客户端数组排序与过滤，适合文档/设置页数百行内；超过约 1000 行或复杂查询建议服务端过滤/分页并仅传入当前页。
- 保存、添加成员与异步搜索的模拟计时器在卸载时清理；Toast 自动关闭与动画只用 CSS 过渡，无 JS 动画库。
- 真实部署中 CSS/组件体积见构建门禁；若接入真实后端，把 420ms/260ms 的模拟替换为服务端 action 或 API 请求，并保留相同 loading/错误/撤销语义。

---

[返回文档索引](/llms.txt)
