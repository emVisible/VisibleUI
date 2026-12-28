# TextArea

多行文本输入，沿用 TextField 的字段外壳与校验语义。

PLATE 11TextAreaWEB · REACT 19

带标签、描述与预填文本的多行输入框。#text-area

## 实时示例

默认 4 行，可垂直拖拽调整；切换错误与禁用状态。

## 状态

- **默认**
- **带说明**
- **错误**
- **禁用**
- **已填充**
- **rows = 2**

## Props

| Prop | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| label | ReactNode | — | 字段标签，通过 htmlFor 与文本域关联。 |
| description | ReactNode | — | 辅助说明，通过 aria-describedby 关联；有 error 时隐藏。 |
| error | ReactNode | — | 错误消息；存在时替换说明并设置 aria-invalid。 |
| rows | number | 4 | 初始可见行数。 |
| containerClassName | string | — | 外层字段容器的 className；className 作用于 textarea 本体。 |
| id | string | — | 自定义文本域 id；默认由 useId 生成。 |
| …rest | TextareaHTMLAttributes | — | 其余原生 textarea 属性原样透传。 |

## 无障碍与键盘

### 无障碍

- 与 TextField 共用字段结构：label 关联 id，说明与错误通过 aria-describedby 关联。
- 错误存在时设置 aria-invalid="true"，并替换 description 防止读屏重复。
- 禁用态使用原生 disabled 属性，不参与 Tab 顺序与表单提交。
- 垂直 resize 是浏览器原生行为，不阻止用户调整高度。
- 焦点环作用于整个字段外壳，错误时切换为 danger 令牌。

### 键盘

- **`Tab`**: 进入 / 离开文本域
- **`Enter`**: 插入换行（不提交表单）
- **`⌘` + `Enter`**: 由宿主表单决定是否提交（组件不拦截）

## Do / Don't

### 推荐

- 需要多行输入或较长文本（说明、备注、发布记录）时使用 TextArea。
- 用 description 说明格式与限制，例如是否支持 Markdown。
- 在表单布局中让 TextArea 与其他字段同宽，保持左边缘对齐。

### 避免

- 不要用 TextArea 收集单行短文本（邮箱、名称）——使用 TextField。
- 不要把 rows 设得过小导致内容被截断且没有滚动提示。
- 不要在文本域里自动改写用户输入（如自动首字母大写）。

## 移动端（React Native）

多行输入，沿用 TextField 的标签 / 说明 / 错误外壳与校验语义。

Preview · React Native 范围：14 个组件 + 主题，不与 Web 对齐；Android 真机与读屏验证待补。

PLATE 11TextAreaREACT NATIVE · PREVIEW

带标签、描述与预填文本的多行输入框。#text-area

## 用法

**Notes.tsx**

```
import { TextArea } from "@visible-ui/native/text-area";

<TextArea
  label="备注"
  description="团队成员可见"
  value={notes}
  onChangeText={setNotes}
  numberOfLines={5}
/>;
```

## Props

| Prop | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| label / description / error | ReactNode | — | 独立使用时渲染外壳；位于 Field 中时继承 Field 的配置。 |
| numberOfLines | number | 4 | 初始可见行数；控件有基于令牌的 96px 最小高度。 |
| disabled | boolean | false | 禁用编辑并播报禁用状态。 |
| multiline props | TextInputProps | — | 其余多行 TextInput 属性透传。 |

## 触控与无障碍

- textAlignVertical="top" 让 Android 文本顶对齐；label / hint / invalid 接线与 TextField 一致。
- 错误以 role="alert" 渲染并礼貌播报。

## 验证状态

令牌、API、无障碍属性、触控目标与状态切换由单元测试和 apps/native-smoke 画廊覆盖。iOS 真机（iPhone 12，iOS 27.2.1）渲染、组件截图、录屏、App Launch 生命周期与 1s CPU/内存采样已采集于 apps/native-smoke/evidence 与 docs/internal/research/charts-perf/device-ios.md；Android 真机渲染、VoiceOver/TalkBack 读屏交互、原生逐帧性能剖析与读屏录屏仍标注为未验证。
---

[返回文档索引](/zh/llms.txt)
