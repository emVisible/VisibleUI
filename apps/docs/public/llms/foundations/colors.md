# Colors

Semantic colors switch with Light / Dark, and key pairs pass WCAG 2.2 contrast gates.

## Semantic colors · Light

The swatches below read the current mode's --vis-* variables directly: warm paper and warm black align, gray-violet accents, and olive / ochre / brick red express status. Toggle the mode switch in the top-right to see how the semantic mapping changes with the mode.

### Background

bg.canvas#F7F6F4 --vis-color-bg-canvas

bg.surface#F0EFEC --vis-color-bg-surface

bg.subtle#E8E6E1 --vis-color-bg-subtle

bg.raised#FFFFFF --vis-color-bg-raised

bg.hover#DCD9D2 --vis-color-bg-hover

bg.selected#E9E6F1 --vis-color-bg-selected

bg.overlay#1A191799 --vis-color-bg-overlay

### Foreground

fg.primary#1A1917 --vis-color-fg-primary

fg.secondary#5C5852 --vis-color-fg-secondary

fg.tertiary#6B665D --vis-color-fg-tertiary

fg.disabled#878178 --vis-color-fg-disabled

fg.inverse#FCFBF9 --vis-color-fg-inverse

### Border

border.subtle#DCD9D2 --vis-color-border-subtle

border.default#C7C3BA --vis-color-border-default

border.strong#A8A39A --vis-color-border-strong

border.control#878178 --vis-color-border-control

### Accent

accent.default#696179 --vis-color-accent-default

accent.hover#58516A --vis-color-accent-hover

accent.active#47415A --vis-color-accent-active

accent.soft#F2F0F6 --vis-color-accent-soft

accent.softHover#E9E6F1 --vis-color-accent-soft-hover

accent.border#BDB4D0 --vis-color-accent-border

accent.fg#58516A --vis-color-accent-fg

accent.on#FFFFFF --vis-color-accent-on

### Focus

focus.ring#6E6680 --vis-color-focus-ring

### Status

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

## Primitive palette

Primitives are the raw material for the semantic layer and do not change with mode (neutral / violet / green / amber / red). Product code and component CSS should always use semantic colors rather than consuming primitives directly.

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

## Contrast gates

Gates use the WCAG 2.2 contrast formula (compositing alpha first): text ≥ 4.5:1, non-text and focus rings ≥ 3:1. APCA is not a gate standard for now. The table below is computed live from manifest values in the current mode.

| Pair | Foreground | Background | Contrast | Gate |
| --- | --- | --- | --- | --- |
| Body / canvas | fg.primary · #1A1917 | bg.canvas · #F7F6F4 | 16.27:1 | Pass ≥ 4.5 |
| Body / surface | fg.primary · #1A1917 | bg.surface · #F0EFEC | 15.28:1 | Pass ≥ 4.5 |
| Body / raised | fg.primary · #1A1917 | bg.raised · #FFFFFF | 17.57:1 | Pass ≥ 4.5 |
| Secondary text / raised | fg.secondary · #5C5852 | bg.raised · #FFFFFF | 7.06:1 | Pass ≥ 4.5 |
| Metadata / surface | fg.tertiary · #6B665D | bg.surface · #F0EFEC | 4.96:1 | Pass ≥ 4.5 |
| Accent text / canvas | accent.fg · #58516A | bg.canvas · #F7F6F4 | 6.94:1 | Pass ≥ 4.5 |
| On-accent text / accent solid | accent.on · #FFFFFF | accent.default · #696179 | 5.86:1 | Pass ≥ 4.5 |
| Danger text / danger soft | status.dangerFg · #833630 | status.dangerSoft · #F7E9E7 | 7.01:1 | Pass ≥ 4.5 |
| Success text / success soft | status.successFg · #476341 | status.successSoft · #EEF3EC | 5.97:1 | Pass ≥ 4.5 |
| Tooltip text / ink | fg.inverse · #FCFBF9 | fg.primary · #1A1917 | 16.99:1 | Pass ≥ 4.5 |
| Focus ring / raised | focus.ring · #6E6680 | bg.raised · #FFFFFF | 5.42:1 | Pass ≥ 3 |
| Control border / canvas | border.control · #878178 | bg.canvas · #F7F6F4 | 3.57:1 | Pass ≥ 3 |

The full gate covers 128 pairs (text, inverse and non-text pairs) and runs via `pnpm check:contrast`.

---

[Back to docs index](/llms.txt)
