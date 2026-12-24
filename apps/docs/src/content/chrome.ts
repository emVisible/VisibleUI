import type { DocsLocale } from "../routes";

export interface ChromeCopy {
  skipToContent: string;
  openNav: string;
  closeNav: string;
  languageLabel: string;
  themeLabel: string;
  searchLabel: string;
  searchPlaceholder: string;
  clearSearch: string;
  navLabel: string;
  noResults: (query: string) => string;
  sidebarMeta: string;
  footerLeft: string;
  footerRight: string;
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
  recommended: string;
  avoid: string;
}

export const chromeCopy: Record<DocsLocale, ChromeCopy> = {
  en: {
    skipToContent: "Skip to content",
    openNav: "Open navigation",
    closeNav: "Close navigation",
    languageLabel: "Language",
    themeLabel: "Color mode",
    searchLabel: "Search documentation",
    searchPlaceholder: "Search docs…",
    clearSearch: "Clear search",
    navLabel: "Site navigation",
    noResults: (query) => `No pages match “${query}”. Try “button”, “color” or “tokens”.`,
    sidebarMeta: "Light / Dark",
    footerLeft: "VisibleUI v0.5 · React 19",
    footerRight: "DTCG tokens · Base UI behavior",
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
    recommended: "Recommended",
    avoid: "Avoid",
  },
  "zh-CN": {
    skipToContent: "跳到正文",
    openNav: "打开导航",
    closeNav: "关闭导航",
    languageLabel: "语言",
    themeLabel: "颜色模式",
    searchLabel: "搜索文档",
    searchPlaceholder: "搜索页面或组件…",
    clearSearch: "清空搜索",
    navLabel: "站点目录",
    noResults: (query) => `没有匹配「${query}」的页面，试试「按钮」「颜色」或「令牌」。`,
    sidebarMeta: "Light / Dark",
    footerLeft: "VisibleUI v0.5 · React 19",
    footerRight: "DTCG 令牌 · Base UI 行为层",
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
    recommended: "推荐",
    avoid: "避免",
  },
};
