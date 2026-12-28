import { navGroups, type NavGroup } from "../nav.ts";
import type { DocsLocale } from "../routes.ts";

const GROUP_TITLES_EN: Record<string, string> = {
  开始: "Start",
  "Foundations 基础": "Foundations",
  "组件 · 操作": "Actions",
  "组件 · 表单": "Forms",
  "组件 · 数据展示": "Data",
  "组件 · 反馈与布局": "Feedback",
  "组件 · 导航与披露": "Navigation",
  "组件 · 浮层": "Overlays",
  "Patterns 模式": "Patterns",
};

const GROUP_TITLES_ZH: Record<string, string> = {
  开始: "开始",
  "Foundations 基础": "基础",
  "组件 · 操作": "操作",
  "组件 · 表单": "表单",
  "组件 · 数据展示": "数据展示",
  "组件 · 反馈与布局": "反馈与布局",
  "组件 · 导航与披露": "导航与披露",
  "组件 · 浮层": "浮层",
  "Patterns 模式": "模式",
};

const ITEMS_EN: Record<string, { label: string; summary: string }> = {
  overview: { label: "Introduction", summary: "What VisibleUI is, key numbers and design conventions." },
  "start/quick-start": {
    label: "Quick start",
    summary: "Environment, installation, styles, first component, modes, imports and copy.",
  },
  "start/desktop": {
    label: "Desktop",
    summary:
      "Ship Web components inside Electron / Tauri shells: setup, security baseline and a verified platform matrix.",
  },
  "start/style-prompt": {
    label: "Style prompt",
    summary:
      "Copyable full and compact prompts that hand VisibleUI's visual grammar, contracts and merge map to AI.",
  },
  "foundations/colors": {
    label: "Colors",
    summary: "Semantic colors across Light / Dark with WCAG 2.2 contrast checks.",
  },
  "foundations/typography": {
    label: "Typography",
    summary: "Serif, sans and mono stacks with size, leading and weight scales.",
  },
  "foundations/icons": {
    label: "Icons",
    summary: "Visible Icons: 72 owned line icons on a 24px grid with a 1.5px stroke, plus VisibleMark.",
  },
  "foundations/motion": {
    label: "Motion",
    summary: "140–320ms durations, three easing curves and reduced-motion support.",
  },
  "foundations/tokens": {
    label: "Tokens",
    summary: "A single DTCG source projected to CSS, TypeScript, React Native and a manifest.",
  },
  "foundations/contracts": {
    label: "Contracts",
    summary: "White-box composition, CSS layers and variables, copy overrides, imports and RSC boundaries.",
  },
  "foundations/theming": {
    label: "Theming",
    summary: "Theme Contract v1: Visible defaults, brand override variables, compact density, soft shape and opt-in shadow.",
  },
  "components/button": {
    label: "Button",
    summary: "Actions with four variants, three sizes and loading/disabled states.",
  },
  "components/icon-button": {
    label: "IconButton",
    summary: "Square icon-only action button that requires an accessible name.",
  },
  "components/checkbox": {
    label: "Checkbox",
    summary: "Checkbox with indeterminate state; clicking the label toggles it.",
  },
  "components/combobox": {
    label: "Combobox",
    summary: "Searchable single/multiple combobox with async search, loading and error states.",
  },
  "components/field": {
    label: "Field",
    summary: "Composable form field foundation wiring labels, descriptions, errors and ARIA.",
  },
  "components/number-field": {
    label: "NumberField",
    summary: "Numeric input with steppers, range limits and Field integration.",
  },
  "components/select": {
    label: "Select",
    summary: "Single-select dropdown with keyboard navigation, typeahead and empty state.",
  },
  "components/switch": { label: "Switch", summary: "Instant on/off switch; the label toggles it too." },
  "components/text-area": {
    label: "TextArea",
    summary: "Multiline text input sharing TextField's shell and validation semantics.",
  },
  "components/text-field": {
    label: "TextField",
    summary: "Single-line input keeping label, description, error and affixes in one shell.",
  },
  "components/badge": { label: "Badge", summary: "Monospace label for metadata, counts and status." },
  "components/chart": {
    label: "Chart",
    summary:
      "Two chart tiers — presets and composable primitives — on Web SVG/Canvas and React Native Skia v3.",
  },
  "components/code-block": {
    label: "CodeBlock",
    summary: "Code block with syntax highlighting, copy button and copy feedback.",
  },
  "components/data-table": {
    label: "DataTable",
    summary: "Table composition layer: search, filters, sorting, pagination, selection and density.",
  },
  "components/kbd": { label: "Kbd", summary: "Keycap style for shortcuts and key sequences." },
  "components/table": {
    label: "Table",
    summary: "Semantic data table with hairline grid and monospaced numeric columns.",
  },
  "components/alert": {
    label: "Alert",
    summary: "Inline feedback bar using four semantic tones for results, risks and attention.",
  },
  "components/card": {
    label: "Card",
    summary: "Content card composing title, description, body and actions.",
  },
  "components/scroll-area": {
    label: "ScrollArea",
    summary: "Token-styled scroll container with native scrolling and a drawn hairline scrollbar.",
  },
  "components/separator": {
    label: "Separator",
    summary: "1px hairline divider for content or toolbar groups.",
  },
  "components/skeleton": {
    label: "Skeleton",
    summary: "Loading placeholder supporting blocks and multiple text lines.",
  },
  "components/toast": {
    label: "Toast",
    summary: "Global notification queue with auto-dismiss, undo actions and promise progress.",
  },
  "components/accordion": { label: "Accordion", summary: "Disclosure list for FAQs and grouped notes." },
  "components/link": {
    label: "Link",
    summary: "Inline text link with automatic external icon and screen-reader hint.",
  },
  "components/nav-list": {
    label: "NavList",
    summary: "Grouped navigation list for sidebars and indexes with numbered labels and 1/2-column grids.",
  },
  "components/tabs": {
    label: "Tabs",
    summary: "Underline tabs for switching peer content in one region.",
  },
  "components/dialog": {
    label: "Dialog",
    summary: "Modal dialog with focus trap, Escape to close and focus restoration.",
  },
  "components/drawer": {
    label: "Drawer",
    summary: "Edge drawer and bottom sheet with four placements, focus trap and scroll lock.",
  },
  "components/menu": {
    label: "Menu",
    summary: "Keyboard-first action menu with danger items, disabled items and shortcut hints.",
  },
  "components/popover": { label: "Popover", summary: "Non-modal popover for interactive content." },
  "components/tooltip": { label: "Tooltip", summary: "Short hint on hover or keyboard focus." },
  "components/radio-group": { label: "RadioGroup", summary: "Single-choice group with roving focus, Field semantics and optional RadioCard." },
  "components/slider": { label: "Slider", summary: "Single-value or range slider with keyboard steps, drag and Field integration." },
  "components/progress": { label: "Progress", summary: "Determinate or indeterminate progress bar with label, percentage and tone." },
  "components/avatar": { label: "Avatar", summary: "Image, initials or custom fallback with explicit alt semantics." },
  "components/empty-state": { label: "EmptyState", summary: "Structured empty placeholder with icon, title, description and actions." },
  "components/breadcrumb": { label: "Breadcrumb", summary: "Hierarchy trail with aria-current, custom separators and router links." },
  "components/pagination": { label: "Pagination", summary: "Page navigation with controlled/uncontrolled page, ellipses and localized labels." },
  patterns: {
    label: "Patterns",
    summary: "Eight real task pages, switched with tabs: settings, form errors, confirm & undo, table toolbar, sign-in & security, member CRUD, theme switch and TanStack grid.",
  },
};

export function localizedNavGroups(locale: DocsLocale): NavGroup[] {
  if (locale === "zh-CN") {
    return navGroups.map((group) => ({
      ...group,
      title: GROUP_TITLES_ZH[group.title] ?? group.title,
    }));
  }
  return navGroups.map((group) => ({
    ...group,
    title: GROUP_TITLES_EN[group.title] ?? group.title,
    items: group.items.map((item) => {
      const en = ITEMS_EN[item.slug];
      if (!en) return item;
      return {
        ...item,
        label: en.label,
        summary: en.summary,
        keywords: `${en.label} ${en.summary}`.toLowerCase(),
      };
    }),
  }));
}

export function localizedAllNavItems(locale: DocsLocale) {
  return localizedNavGroups(locale).flatMap((group) => group.items);
}
