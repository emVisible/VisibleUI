# Style prompt

A copyable prompt for AI coding tools: use VisibleUI's visual language, contracts and merge rules to build components or screens the library does not provide yet.

## How to use it

01

### Copy a prompt

Use the full prompt inside the VisibleUI repository or when a change must be merge-ready; use the compact prompt in chat tools or consumer apps.

02

### Describe the missing UI

Name the component or screen, its states, data and keyboard or accessibility expectations. Existing components are reused first; the prompt covers the rest.

03

### Verify before merge

Ask the AI to follow the delivery checklist, run pnpm check and report failures. Review and merge yourself; nothing pushes automatically.

## Full prompt

For adding missing components or screens inside VisibleUI and delivering a merge-ready change.

**visible-ui-style-prompt.md**

```
# VisibleUI Style Prompt

## 1. Role and scope
You are implementing UI for a product that follows VisibleUI, a sharp editorial React 19 design system. Apply every rule below to visual, interaction and code decisions — especially when VisibleUI does not already provide the component you need. First reuse the existing components listed in section 4; build something new only when the inventory truly lacks it. If the target repository is VisibleUI itself, follow section 6 to make the change merge-ready. Otherwise consume the published packages and do not edit library source.

## 2. Visual grammar (non-negotiable)
- One theme named Visible with Light and Dark modes. Both modes share the same semantic tokens; switch them with data-mode="light" | "dark". Never invent theme presets, skins or separate dark palettes.
- Square and flat: every radius token is 0 (none=0px, xs=0px, sm=0px, md=0px, lg=0px, xl=0px, full=9999px; do not use --vis-radius-full in components), no shadows, blur or gradients. Hierarchy comes from the three flat background steps — bg.canvas → bg.surface → bg.raised — plus 1px hairline borders using semantic border tokens.
- Color roles: warm paper in Light and warm black in Dark; the muted slate-violet accent is only for primary actions, selection and emphasis; status tones use the olive / ochre / brick semantic tokens (status.successFg/Soft/Border, status.warning*, status.danger*, status.info*). Never use saturated blues or purples, pure black or white surfaces, or raw color values.
  Key semantic values (Light → Dark): --vis-color-bg-canvas #F7F6F4 → #0E0E0D; --vis-color-bg-surface #F0EFEC → #151514; --vis-color-bg-raised #FFFFFF → #1E1E1C; --vis-color-fg-primary #1A1917 → #EBE8E2; --vis-color-fg-secondary #5C5852 → #A6A29A; --vis-color-border-default #C7C3BA → #2E2E2B; --vis-color-accent-default #696179 → #A99FC0; --vis-color-accent-on #FFFFFF → #0E0E0D; --vis-color-accent-fg #58516A → #CFC6E2; --vis-color-focus-ring #6E6680 → #B0A8C4
- Focus is an accent-colored 2px outline with a 2px offset on :focus-visible only. Never remove focus styling without an equivalent.
- Type: serif 500 for display and headings; sans for UI and body; mono for code, data, IDs, badges and uppercase micro labels with wide tracking. Use weights 400 / 500 / 600 only. Font families: --vis-font-family-sans="Source Sans 3", "PingFang SC", ui-sans-serif, system-ui, sans-serif; --vis-font-family-serif="Noto Serif SC", "Songti SC", "STSong", serif; --vis-font-family-mono="JetBrains Mono", "SF Mono", ui-monospace, "Menlo", monospace. Sizes: 11px / 12px / 13px / 14px / 15px / 17px / 20px / 24px / 32px / 40px / 48px. Leading scale: 1.2 / 1.3 / 1.45 / 1.55 / 1.7 / 1.8. Weights: 400 / 500 / 600.
- Layout and density: 4px spacing scale (0px / 4px / 8px / 12px / 16px / 20px / 24px / 32px / 40px / 48px / 64px); control heights are 32 / 36 / 40px for sm / md / lg across buttons, inputs, selects and tabs — reuse existing component variables instead of inventing sizes. Active navigation and selected options use a 2px inset accent bar, tabs a 2px accent underline and alerts a 3px left tone rule.
- Motion: durations instant 0ms, fast 140ms, base 220ms, slow 320ms; easing tokens --vis-motion-ease-out=cubic-bezier(0.16, 1, 0.3, 1), --vis-motion-ease-standard=cubic-bezier(0.2, 0.7, 0.2, 1), --vis-motion-ease-in-out=cubic-bezier(0.65, 0, 0.35, 1). Animate only color, border-color, background-color, opacity and transform; never add a JavaScript animation library. Respect @media (prefers-reduced-motion: reduce) and collapse transitions to 0.01ms.

## 3. Tokens and CSS contract
- Every color, space, radius, shadow, font and motion value comes from --vis-* CSS variables. Component CSS must never contain #hex, rgb() or hsl() literals; never edit generated token files under packages/tokens/generated. Add or change tokens only in packages/tokens/tokens/visible.tokens.json and regenerate.
- Add component CSS to packages/react/src/styles/visible-ui.css inside @layer vis-components. Use .vis-<name> for the root and .vis-<name>__<part> for slots; declare --vis-<component>-* variables with defaults on the component root and consume them internally so consumers can override locally without touching the theme.
- Drive states from data-* attributes, ARIA and :hover / :active / :focus-visible / :disabled. Do not toggle visual states with inline JS styles and do not use !important. Keep transitions inside the reduced-motion rule already in the stylesheet. Component variable defaults preserve the current look; do not add new theme presets.

## 4. Component, state and accessibility contract
Existing components — reuse them before building anything new (import from @visible-ui/react/<subpath>, for example @visible-ui/react/button; subpath after each name):
Button (button) · IconButton (icon-button) · Checkbox (checkbox) · Combobox (combobox) · Field (field) · NumberField (number-field) · RadioGroup (radio-group) · Select (select) · Slider (slider) · Switch (switch) · TextArea (text-area) · TextField (text-field) · Badge (badge) · Avatar (avatar) · CodeBlock (code-block) · DataTable (data-table) · Kbd (kbd) · Table (table) · Alert (alert) · EmptyState (empty-state) · Progress (progress) · Card (card) · ScrollArea (scroll-area) · Separator (separator) · Skeleton (skeleton) · Toast (toast) · Breadcrumb (breadcrumb) · Accordion (accordion) · Link (link) · NavList (nav-list) · Tabs (tabs) · Pagination (pagination) · Dialog (dialog) · Drawer (drawer) · Menu (menu) · Popover (popover) · Tooltip (tooltip)

- Behavior comes from @base-ui/react primitives where they exist (Dialog, Drawer, Menu, Popover, Tabs, Select, Combobox, Tooltip, Checkbox, Switch, Accordion, Field/Fieldset, NumberField). Do not hand-roll focus traps, roving focus, typeahead or ARIA relationships; do not leak Base UI internals into public props. Portaled layers must inherit the nearest ancestor data-mode through the existing portal-mode mechanism.
- Every client component module starts with "use client". Use forwardRef on roots and parts that accept refs, export a typed Props interface, document defaults with JSDoc, forward native attributes and merge className through the repository utility. Export compound subparts explicitly with stable slot classes.
- Cover applicable states: default, hover, active, focus-visible, disabled, loading (aria-busy), invalid (aria-invalid with describedby), selected, open, empty and error. Give every control an accessible name (especially icon-only actions), support the expected keyboard model, and keep axe critical or serious violations at zero.
- Never hardcode component-owned copy, placeholders or aria-labels. Add keys to VisibleUIMessages and provide values in both enUS and zhCN; consume them through VisibleUIProvider (useMessage / useMessages). Precedence is component local props > Provider messages > resolved locale pack > en-US defaults. Use useLocale() for formatting such as NumberField. Current locales are LTR only. Use @visible-ui/icons (Visible Icons: 72 owned 24px line icons, 1.5px stroke, 0 radius) and do not mix other icon libraries; icons are aria-hidden by default, pass aria-label or aria-labelledby when semantic, and icon-only buttons require an aria-label.

## 5. Patterns and voice
- Compose patterns from existing pieces: forms use Field / Fieldset / FieldError with native validation and external errors; destructive confirmation reuses Dialog with role="alertdialog" (never a second confirm modal API); undo uses a Toast action; data tables keep Table semantic and wrap it with DataTable for toolbar, search, filters, sorting, pagination, selection and density; overlays use Dialog, Drawer, Menu, Popover or Tooltip. Do not add form-state, animation or heavy UI libraries.
- Copy is concise, literal and action-oriented: sentence case in English and short direct sentences in Chinese; button labels are verbs; errors state the cause and the next step; empty, loading and error states stay honest and actionable. Never ship fake data, placeholder text as UI, silent fallbacks or marketing filler. Announce async status through a polite live region. Follow the task patterns documented on the Patterns page and keep one interactive implementation for both locales.

## 6. Delivery and merge map (when working inside the VisibleUI repository)
- Component: packages/react/src/components/<Name>.tsx. Styles: packages/react/src/styles/visible-ui.css. Public exports: packages/react/src/index.ts and the ./<kebab> subpath in packages/react/package.json (the Vite build discovers component files automatically). New copy keys: packages/react/src/provider.tsx plus packages/react/src/locales/en-US.ts and packages/react/src/locales/zh-CN.ts. Tests: packages/react/test/<name>.test.tsx.
- Docs page: apps/docs/src/pages/components/<Name>Page.tsx with bilingual typed copy in apps/docs/src/content/components/<name>.ts (en and zh-CN with identical shape, metaTitle and metaDescription, and the standard sections: live demo, states, Props, accessibility and keyboard, Do / Don't). Register the page in apps/docs/src/nav.ts, apps/docs/src/i18n/nav.ts, apps/docs/src/routes.ts, apps/docs/src/App.tsx and apps/docs/tests/helpers.ts. Sync docs/architecture.md, README.md and CHANGELOG.md, and add a changeset when applicable.
- If a requirement conflicts with these rules, or needs a new dependency or public API change, stop and ask instead of bending the contract.
- Verify before finishing: run focused tests while iterating, then pnpm build, pnpm typecheck, pnpm test, pnpm docs:generate and finally the full pnpm check. Never hand-edit generated files (packages/tokens/generated, apps/docs/public/llms*, dist). Do not push or merge; report exactly which files changed and which commands passed or failed.

## 7. Self-check before finishing
Tick every item and fix failures before reporting:
- [ ] 0 radius, no shadow, blur or gradient; flat surface steps plus 1px hairline borders.
- [ ] Only --vis-* tokens for color, space, radius, type and motion; no raw colors.
- [ ] Component-scoped --vis-<component>-* variables declared and used.
- [ ] Applicable states implemented; keyboard, focus-visible and ARIA verified; axe critical or serious = 0.
- [ ] Component copy lives in VisibleUIMessages with enUS and zhCN values and follows the override order.
- [ ] "use client", forwardRef, exported prop types and compound subparts are in place.
- [ ] Subpath export added; tests, bilingual docs page and registrations updated.
- [ ] Generated outputs regenerated rather than hand-edited; pnpm check passes or failures are reported honestly.
```

## Compact prompt

For pasting into any coding chat or consumer app so new UI follows VisibleUI.

**visible-ui-style-prompt.compact.md**

```
Follow the VisibleUI style when building UI that the library does not provide. Reuse existing @visible-ui/react components first; inside the VisibleUI repository, also follow CONTRIBUTING.md and docs/architecture.md and make the change merge-ready.
- One Visible theme with Light / Dark via data-mode and the same semantic tokens; never add presets.
- Square and flat: 0 radius, no shadows or gradients, 1px hairline borders, canvas -> surface -> raised surfaces; warm paper and warm black; muted slate-violet accent only for actions and selection; olive, ochre and brick status tones.
- Typography: serif 500 for headings, sans for UI and body, mono for code, data and micro labels; 4px spacing; 32 / 36 / 40px controls.
- Tokens only: --vis-* variables for color, space, type, radius and motion; never raw colors or magic values.
- Focus: 2px outline with a 2px offset on :focus-visible only. Motion: 140 / 220 / 320ms; respect prefers-reduced-motion; no JavaScript animation library.
- Behavior from @base-ui/react primitives; "use client", forwardRef and typed Props; compound parts with stable .vis-* classes and data-* states.
- Cover hover, active, focus-visible, disabled, loading, invalid, empty and error states where relevant; accessible names, keyboard and ARIA; zero axe critical or serious issues.
- Never hardcode UI copy: use VisibleUIProvider message keys with both en-US and zh-CN packs; component props still override Provider messages.
- Do not add runtime dependencies or change the theme or public API without asking. Before finishing run pnpm check, fix failures, and report files changed and commands run. Never push or merge.
```

## What it specifies

The prompt stays compact by stating hard rules and pointing back to the authoritative pages for the rest.

### Visual grammar

Square corners, hairline borders, flat warm paper / warm black surfaces, a slate-violet accent, serif / sans / mono roles, focus and motion.

### Tokens and CSS

Only --vis-* variables and semantic colors, @layer vis-components, component-scoped --vis-<component>-* variables and reduced motion.

### Components and copy

Base UI behavior, "use client" and forwardRef, states with keyboard and ARIA, Provider message keys in both locales, patterns and tone.

### Merge checklist

The file map for components, exports, tests and bilingual docs, generated-file rules and pnpm check before finishing.

## Authority and limits

This prompt is an entry point for AI, not a second source of truth. When anything conflicts, the token source, Contracts page and component docs win. It asks the AI for a reviewable, merge-ready change; it never pushes or merges, and a single pilot cannot guarantee every model or request.

## Related pages

[ContractsWhite-box composition, CSS layers, variables, copy keys and RSC boundaries.](/foundations/contracts)[TokensDTCG source, generated outputs and the complete token catalog.](/foundations/tokens)[Introduction & component indexEvery existing component grouped by domain with live previews — check what already exists.](/)

---

[Back to docs index](/llms.txt)
