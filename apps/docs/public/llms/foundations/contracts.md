# Contracts

Contracts for white-box composition, CSS layers and component variables, copy overrides, on-demand imports and RSC boundaries.

## CSS cascade layers

Component styles land in a predictable layer order; consumer overrides should prefer component variables or stable class names, never !important. The single CSS file stays small and component JS tree-shakes per entry.

**packages/react/src/styles/visible-ui.css**

```
@layer vis-tokens, vis-base, vis-components, vis-utils;

/* Override components with --vis-<component>-* variables instead of changing the theme: */
.my-toolbar .vis-button { --vis-button-height: 44px; }
.my-form .vis-combobox__control { --vis-combobox-height: 40px; }
```

- **vis-tokens** (tokens layer) → **vis-base** (box model) → **vis-components** (components and reduced-motion) → **vis-utils** (utilities).
- Component variable defaults preserve the current look; no new theme presets — Light / Dark still switches only via data-mode.
- Styles still consume only --vis-* tokens and Base UI runtime variables; the 128-pair contrast gate is not relaxed.

## Component variables and live demo

Set --vis-<component>-* on a component class or ancestor for local overrides; the button below becomes 44px tall via a variable, and the Alert and Link use the copy Provider.

| Component | Public variables |
| --- | --- |
| Button | --vis-button-height · padding-x · gap |
| IconButton | --vis-icon-button-size |
| Field / Fieldset | --vis-field-gap · --vis-fieldset-gap · --vis-field-control-height · padding-x |
| TextField | --vis-text-field-height · padding-x |
| TextArea | --vis-text-area-min-height · padding-y · padding-x |
| Select | --vis-select-height · padding-x · item-min-height · item-padding-y/x |
| Combobox | --vis-combobox-height · padding-x · button-size · item-min-height · item-padding-y/x |
| NumberField | --vis-number-field-height · padding-x · step-width |
| Checkbox / Switch | --vis-checkbox-size · --vis-switch-width · height · thumb-size · travel |
| Badge | --vis-badge-height · padding-x |
| Alert | --vis-alert-padding-y · padding-x · rule-width |
| Card | --vis-card-padding |
| Tabs | --vis-tabs-gap · tab-height · tab-padding-x |
| Dialog | --vis-dialog-max-width · padding |
| Drawer | --vis-drawer-width · sheet-height · padding · max-width |
| Toast | --vis-toast-max-width · padding-y · padding-x |
| Tooltip | --vis-tooltip-max-width · padding-y · padding-x |
| Popover | --vis-popover-width · padding |
| Menu | --vis-menu-min-width · max-width · padding · item-min-height · item-padding-y/x |
| Accordion | --vis-accordion-trigger-min-height · trigger-padding-y · content-max-width |
| Table | --vis-table-radius · cell-padding-y · cell-padding-x |
| DataTable | --vis-data-table-gap · radius · toolbar-gap · cell-padding-y/x |
| Link / Kbd | --vis-link-color · underline-offset · --vis-kbd-height · min-width · padding-x |
| Separator / Skeleton | --vis-separator-thickness · --vis-skeleton-line-height |
| NavList | --vis-nav-list-gap · group-gap · item-height · padding-x · font-size |
| ScrollArea | --vis-scroll-area-size · thumb · thumb-hover · thumb-inset · track |
| CodeBlock | --vis-code-block-padding-x · padding-y · font-size · header-height · bg · header-bg · border |

See `docs/architecture.md` for the full variable list and merge rules; every variable has a default and is covered by style unit tests.

[Theme Contract v1: brand overrides, density, shape and opt-in shadow →](/foundations/theming)

## White-box composition and prop merging

Components are composed of semantic subparts; slots use stable.vis-* classes and exported subparts, and state is exposed via data-* without leaking Base UI's internal namespace.

**Composition contract**

```
<Card className="plan-card">
  <CardHeader>
    <CardTitle as="h2">Billing</CardTitle>
  </CardHeader>
  <CardContent>Monthly</CardContent>
</Card>

// slot classes: .vis-card__header / .vis-card__title / .vis-card__content
// state: data-padding="md"; Dialog/Card and others are composable subparts, not tied to a private DOM order
```

- className merges with stable.vis-* classes; style and native attributes pass through; parts implementing forwardRef forward refs.
- Parts backed by Base UI (DialogTrigger/Content, Popover, Menu, Tabs, etc.) accept a render prop and follow Base UI merge rules (className/style/events/ref merge with consumer values winning on conflict). Pure HTML parts do not fake render support.
- State attributes: data-variant / data-size / data-tone / data-disabled / data-invalid / data-mode, plus state data attributes exposed by each primitive; styles respond only to attributes and CSS variables.

## Copy, locale and i18n

VisibleUIProvider takes an explicit BCP 47 locale with built-in en-US / zh-CN packs and partial messages overrides, without an i18n runtime; local props always win.

**@visible-ui/react/provider**

```
<VisibleUIProvider
  locale="zh-CN"
  messages={{
    dialogClose: "关闭对话框",
    toastRegion: "通知中心",
  }}
>
  <App />
</VisibleUIProvider>

// Priority: component props > VisibleUIProvider messages > locale pack > en-US defaults
```

- Keys: alertDismiss, dialogClose, linkExternalHint, codeCopy / codeCopied / codeCopyFailed, numberFieldDecrement / numberFieldIncrement, comboboxClear / comboboxToggle / comboboxRemove / comboboxEmptyMessage / comboboxLoadingMessage, selectEmptyMessage, toastDismiss / toastRegion, plus dataTableLabel, dataTableSearch*, dataTableEmptyMessage, dataTableAllLabel, dataTableSelectAllLabel, dataTableSelectRowLabel(row), dataTable*Page* and dataTablePageStatus(page, totalPages).
- Without a Provider, copy stays en-US; wrap the app root with a locale, merge partial messages, or override locally per subtree or page.
- The app owns document lang and page translation; form error copy belongs to validation logic and is passed through FieldError. RTL direction is not part of this locale contract yet.

## Forms and import boundaries

Field/Fieldset live at /field; new components provide /combobox, /number-field, /toast, /drawer and /data-table subpaths plus root exports. Every component can be imported on demand, and Next App Router consumes the RSC-ready entries directly.

- Root entry `@visible-ui/react` stays compatible; on-demand entries such as `@visible-ui/react/button` / `@visible-ui/react/field`. Import styles once explicitly via `@visible-ui/react/styles.css` — no Tailwind/PostCSS configuration needed.
- Every client component module carries `"use client"`; `apps/rsc-smoke` verifies direct Server Component consumption, and `apps/consumer-smoke` verifies JS trimming when importing only Button.
- Size budgets: whole-package JS ≤ 45 kB min / 8.5 kB gzip, CSS ≤ 48 kB min / 6.5 kB gzip; exceeding them requires an explanation in the design record.

## v0.4 composition and behavior boundaries

New components keep following the same white-box contract: Base UI primitives stay internal, public APIs and style slots remain stable; Patterns, form libraries and complex data composition only compose — they do not build a second behavior layer.

- **Form flow:** NumberField (step/min/max/formatting/disabled/readOnly) and Combobox (single/multi-select, async loading/loadError, tag removal) work standalone with a field shell or with Field/Fieldset; field errors always associate via error / FieldError.
- **Feedback and overlays:** ToastProvider + useToast provides queues, a live region, auto-dismiss, undo actions and promises; Drawer provides four placements (bottom is the Sheet) with focus trap and scroll lock; destructive confirmations reuse Dialog's `role="alertdialog"`.
- **Data composition:** DataTable only composes Table + TextField/Select/Checkbox/Button/Skeleton, without changing Table semantics or adding virtual scrolling or heavy data dependencies; large data and server-side filtering plug in via loading/error/onRetry/controlled selection.
- **Decisions and deferrals:** DatePicker/Calendar, OTP/Password and Command Palette have not been triggered by real task needs, so they stay deferred with documented trigger conditions; no half-finished APIs are produced; form state is managed by React Hook Form / TanStack Form or the app.

## AI-readable docs (v0.5)

Static Markdown and llms.txt are generated from the single docs source for agent retrieval; generated files must not be edited by hand, and staleness and internal links are checked by gates.

- [/llms.txt](/llms.txt): titles, summaries, internal links and grouped indexes for all 39 pages.
- `/llms/<slug>.md`: per-page Markdown (title, description, examples, Props, accessibility/keyboard, Do / Don't and Pattern boundaries).
- Generate: run `pnpm build` first, then `pnpm docs:generate`; verify: `pnpm docs:check`, already wired into `pnpm check`.
- MCP / Agent Skills have not been triggered by real usage needs; deferral and re-evaluation conditions are recorded in `docs/adr-v0.5-gate.md`; do not edit generated files by hand.

---

[Back to docs index](/llms.txt)
