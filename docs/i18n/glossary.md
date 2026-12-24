# VisibleUI 文档术语表（EN ↔ 简体中文）

| English | 简体中文 | 说明 |
| --- | --- | --- |
| component | 组件 | 保持英文组件名（Button、Dialog…）不改 |
| design system | 设计系统 | — |
| token | 令牌 | `token` 作为代码/JSON 术语时保留英文 |
| primitive | 原语 | headless/behavior primitive → 行为原语 |
| pattern | 模式 | 任务级组合示例 |
| slot / subpart | 槽位 / 子部件 | 组合组件内部的语义部件 |
| variant | 变体 | Button 的 primary/secondary/ghost/danger |
| state | 状态 | default / hover / disabled / loading… |
| focus ring | 焦点环 | 不写成 focus outline |
| code block | 代码块 | `CodeBlock` 组件名保留 |
| copy / messages | 文案 / 消息键 | `VisibleUIProvider messages` 中的键 |
| locale | 语言区域 / locale | 可写 “BCP 47 locale” |
| light / dark mode | Light / Dark 模式 | 不翻译为「亮/暗主题」 |
| live region | live region | 读屏实时区域，保留英文术语 |
| reduced motion | 减少动效偏好 | `prefers-reduced-motion` 保留代码名 |
| sidebar | 侧栏 | — |
| table of contents | 目录 | — |
| props | Props | 页面章节标题固定为 `Props` |
| Do / Don't | Do / Don't | 章节标题固定英文 |
| token leaf | 令牌叶子 | — |
| style prompt | 风格提示词 | 不译为「风格沿用」；给 AI 的可复制提示词，权威仍是令牌源/契约/组件文档 |
| merge-ready | 可合入 | 产出通过仓库门禁、交由主人审核合并的改动；不等于自动 push/merge |

## 写作约束

- 英文页正文不出现 CJK（代码示例中故意演示中文 Provider 文案的片段除外，见 `check:i18n` 对 `<pre>` 的豁免）；中文页保留原有简洁编辑式语气与关键测试标签。
- 代码标识符、包名、路径、CSS 变量、API 名称与命令保持原样；仅翻译说明文字、示例文本/注释、标签与 aria/status 文案。
- 页面 `metaTitle` 用简短名词（如 `Button`、`Quick start`、`Colors`），`metaDescription` 为一个完整句子。
