import type { DocsLocale } from "../routes";

export interface ChromeCopy {
  skipToContent: string;
  openNav: string;
  closeNav: string;
  languageLabel: string;
  themeLabel: string;
  searchTrigger: string;
  searchShortcutLabel: string;
  searchDialogLabel: string;
  searchGlobalPlaceholder: string;
  searchResultsLabel: string;
  searchHintNavigate: string;
  searchHintOpen: string;
  searchHintClose: string;
  searchActionGroup: string;
  searchSwitchToMobile: string;
  searchSwitchToWeb: string;
  searchSwitchToDark: string;
  searchSwitchToLight: string;
  navLabel: string;
  noResults: (query: string) => string;
  contentRegion: string;
  footerSource: string;
  footerDocs: string;
  loading: string;
  overviewTitle: string;
  notFoundTitle: string;
  notFoundEyebrow: string;
  notFoundLead: string;
  backToIntro: string;
  propsAria: (caption?: string) => string;
  prop: string;
  type: string;
  default: string;
  description: string;
  a11y: string;
  keyboard: string;
  platformLabel: string;
  platformWeb: string;
  platformMobile: string;
  mobileUnavailableNotice: string;
  recommended: string;
  avoid: string;
  portalContainerDesc: string;
}

export const chromeCopy: Record<DocsLocale, ChromeCopy> = {
  en: {
    skipToContent: "Skip to content",
    openNav: "Open navigation",
    closeNav: "Close navigation",
    languageLabel: "Language",
    themeLabel: "Color mode",
    searchTrigger: "Search",
    searchShortcutLabel: "Search documentation (⌘K / Command K)",
    searchDialogLabel: "Search documentation",
    searchGlobalPlaceholder: "Search pages, components and actions…",
    searchResultsLabel: "Search results",
    searchHintNavigate: "navigate",
    searchHintOpen: "open",
    searchHintClose: "close",
    searchActionGroup: "Action",
    searchSwitchToMobile: "Switch docs to Mobile",
    searchSwitchToWeb: "Switch docs to Web",
    searchSwitchToDark: "Switch to Dark mode",
    searchSwitchToLight: "Switch to Light mode",
    navLabel: "Site navigation",
    noResults: (query) => `No pages match “${query}”. Try “button”, “color” or “tokens”.`,
    contentRegion: "Document content",
    footerSource: "Source on GitHub",
    footerDocs: "Agent-readable docs · llms.txt",
    loading: "Loading page…",
    overviewTitle: "VisibleUI — A token-first design system",
    notFoundTitle: "Page not found · VisibleUI",
    notFoundEyebrow: "404",
    notFoundLead: "This address has no documentation page. Pick a page from the sidebar or return to the introduction.",
    backToIntro: "Back to introduction",
    propsAria: (caption) => (caption ? `${caption} table` : "Props table"),
    prop: "Prop",
    type: "Type",
    default: "Default",
    description: "Description",
    a11y: "Accessibility",
    keyboard: "Keyboard",
    platformLabel: "Documentation platform",
    platformWeb: "Web",
    platformMobile: "Mobile",
    mobileUnavailableNotice:
      "This component is Web-only in the current React Native Preview (14 components + charts). Your Mobile preference is saved for supported pages.",
    recommended: "Recommended",
    avoid: "Avoid",
    portalContainerDesc:
      "Optional mount target for the portal (HTMLElement, ShadowRoot, ref or null). Defaults to document.body.",
  },
  "zh-CN": {
    skipToContent: "跳到正文",
    openNav: "打开导航",
    closeNav: "关闭导航",
    languageLabel: "语言",
    themeLabel: "颜色模式",
    searchTrigger: "搜索",
    searchShortcutLabel: "搜索文档（⌘K / Command K）",
    searchDialogLabel: "全局搜索",
    searchGlobalPlaceholder: "搜索页面、组件与操作…",
    searchResultsLabel: "搜索结果",
    searchHintNavigate: "选择",
    searchHintOpen: "打开",
    searchHintClose: "关闭",
    searchActionGroup: "操作",
    searchSwitchToMobile: "切换文档到移动端",
    searchSwitchToWeb: "切换文档到 Web",
    searchSwitchToDark: "切换为深色模式",
    searchSwitchToLight: "切换为浅色模式",
    navLabel: "站点目录",
    noResults: (query) => `没有匹配「${query}」的页面，试试「按钮」「颜色」或「令牌」。`,
    contentRegion: "文档内容",
    footerSource: "在 GitHub 查看源码",
    footerDocs: "AI 可读文档 · llms.txt",
    loading: "正在载入页面…",
    overviewTitle: "VisibleUI — 统一主题的设计系统",
    notFoundTitle: "页面不存在 · VisibleUI",
    notFoundEyebrow: "404",
    notFoundLead: "这个地址没有对应的文档页面。可以从左侧目录重新选择一个页面，或回到简介。",
    backToIntro: "回到简介",
    propsAria: (caption) => (caption ? `${caption} 表格` : "参数表"),
    prop: "Prop",
    type: "类型",
    default: "默认",
    description: "说明",
    a11y: "无障碍",
    keyboard: "键盘",
    platformLabel: "文档平台",
    platformWeb: "Web",
    platformMobile: "移动端",
    mobileUnavailableNotice:
      "此组件当前仅提供 Web 文档；React Native Preview 覆盖 14 个组件与图表。移动端偏好已保存，进入支持的页面时继续生效。",
    recommended: "推荐",
    avoid: "避免",
    portalContainerDesc:
      "可选的 Portal 挂载目标（HTMLElement、ShadowRoot、ref 或 null），默认挂载到 document.body。",
  },
};
