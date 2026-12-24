# 颜色

语义色随 Light / Dark 切换，primitive 色板保持不变。组件只引用语义令牌，所有关键配对都经过 WCAG 2.2 对比度门禁。

## 当前模式语义色 · Light

以下色块直接读取当前模式下的 --vis-* 变量：暖纸与暖黑对齐，灰紫强调，橄榄 / 赭石 / 砖红表达状态。切换右上角的模式开关，可以看到语义映射如何随模式变化。

### 背景

bg.canvas#F7F6F4 --vis-color-bg-canvas

bg.surface#F0EFEC --vis-color-bg-surface

bg.subtle#E8E6E1 --vis-color-bg-subtle

bg.raised#FFFFFF --vis-color-bg-raised

bg.hover#DCD9D2 --vis-color-bg-hover

bg.selected#E9E6F1 --vis-color-bg-selected

bg.overlay#1A191799 --vis-color-bg-overlay

### 前景

fg.primary#1A1917 --vis-color-fg-primary

fg.secondary#5C5852 --vis-color-fg-secondary

fg.tertiary#6B665D --vis-color-fg-tertiary

fg.disabled#878178 --vis-color-fg-disabled

fg.inverse#FCFBF9 --vis-color-fg-inverse

### 边框

border.subtle#DCD9D2 --vis-color-border-subtle

border.default#C7C3BA --vis-color-border-default

border.strong#A8A39A --vis-color-border-strong

border.control#878178 --vis-color-border-control

### 强调

accent.default#696179 --vis-color-accent-default

accent.hover#58516A --vis-color-accent-hover

accent.active#47415A --vis-color-accent-active

accent.soft#F2F0F6 --vis-color-accent-soft

accent.softHover#E9E6F1 --vis-color-accent-soft-hover

accent.border#BDB4D0 --vis-color-accent-border

accent.fg#58516A --vis-color-accent-fg

accent.on#FFFFFF --vis-color-accent-on

### 焦点

focus.ring#6E6680 --vis-color-focus-ring

### 状态

status.successFg#476341 --vis-color-status-success-fg

status.successSoft#EEF3EC --vis-color-status-success-soft

status.successBorder#A3BF9C --vis-color-status-success-border

status.warningFg#6E4F28 --vis-color-status-warning-fg

status.warningSoft#F6F0E4 --vis-color-status-warning-soft

status.warningBorder#CDB183 --vis-color-status-warning-border

status.dangerFg#833630 --vis-color-status-danger-fg

status.dangerSoft#F7E9E7 --vis-color-status-danger-soft

status.dangerBorder#D4928B --vis-color-status-danger-border

status.infoFg#58516A --vis-color-status-info-fg

status.infoSoft#F2F0F6 --vis-color-status-info-soft

status.infoBorder#BDB4D0 --vis-color-status-info-border

## Primitive 色板

Primitive 是语义层的原料，不随模式变化（neutral / violet / green / amber / red）。业务代码与组件 CSS 应始终使用语义色，而不是直接消费 primitive。

neutral

FFFFFF

FCFBF9

F7F6F4

F0EFEC

E8E6E1

DCD9D2

C7C3BA

A8A39A

878178

6B665D

5C5852

3A3733

1A1917

0F0F0F

violet

F2F0F6

E9E6F1

D6D0E3

BDB4D0

A99FC0

8E84A6

696179

58516A

47415A

353046

1F1B2A

green

EEF3EC

DDE8DA

C3D6BE

A3BF9C

88A881

6F8F68

5A7954

476341

374F32

283B24

amber

F6F0E4

EDE2CC

DFCDAA

CDB183

B99460

A17B46

866235

6E4F28

573D1F

3F2C16

red

F7E9E7

EFD5D1

E2B7B2

D4928B

C56F66

B4564D

9C433C

833630

6A2B27

4F201D

## 对比度门禁

门禁使用 WCAG 2.2 对比度公式（先按 alpha 合成），文本 ≥ 4.5:1，非文本与焦点环 ≥ 3:1。APCA 暂不作为门禁标准。下表为当前模式下由清单值实时计算的结果。

| 组合 | 前景 | 背景 | 对比度 | 门禁 |
| --- | --- | --- | --- | --- |
| 正文 / 画布 | fg.primary · #1A1917 | bg.canvas · #F7F6F4 | 16.27:1 | 通过 ≥ 4.5 |
| 正文 / 表面 | fg.primary · #1A1917 | bg.surface · #F0EFEC | 15.28:1 | 通过 ≥ 4.5 |
| 正文 / 浮起层 | fg.primary · #1A1917 | bg.raised · #FFFFFF | 17.57:1 | 通过 ≥ 4.5 |
| 次要文字 / 浮起层 | fg.secondary · #5C5852 | bg.raised · #FFFFFF | 7.06:1 | 通过 ≥ 4.5 |
| 元信息 / 表面 | fg.tertiary · #6B665D | bg.surface · #F0EFEC | 4.96:1 | 通过 ≥ 4.5 |
| 强调文字 / 画布 | accent.fg · #58516A | bg.canvas · #F7F6F4 | 6.94:1 | 通过 ≥ 4.5 |
| 强调实底文字 / 强调实底 | accent.on · #FFFFFF | accent.default · #696179 | 5.86:1 | 通过 ≥ 4.5 |
| 危险文字 / 危险浅底 | status.dangerFg · #833630 | status.dangerSoft · #F7E9E7 | 7.01:1 | 通过 ≥ 4.5 |
| 成功文字 / 成功浅底 | status.successFg · #476341 | status.successSoft · #EEF3EC | 5.97:1 | 通过 ≥ 4.5 |
| 提示气泡文字 / 墨底 | fg.inverse · #FCFBF9 | fg.primary · #1A1917 | 16.99:1 | 通过 ≥ 4.5 |
| 焦点环 / 浮起层 | focus.ring · #6E6680 | bg.raised · #FFFFFF | 5.42:1 | 通过 ≥ 3 |
| 控件边框 / 画布 | border.control · #878178 | bg.canvas · #F7F6F4 | 3.57:1 | 通过 ≥ 3 |

完整门禁覆盖 128 组配对（含文本、反色、非文本配对），通过 `pnpm check:contrast` 执行。

---

[返回文档索引](/llms.txt)
