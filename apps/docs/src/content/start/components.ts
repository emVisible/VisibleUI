const en = {
  metaTitle: "Component index",
  metaDescription: "Browse all components grouped by domain with responsibility summaries.",
  eyebrow: "GETTING STARTED · COMPONENT INDEX",
  title: "Component index",
  lead: (componentCount: number) => `Browse all ${componentCount} components grouped by domain.`,
  groupCount: (count: number) => `${count} components`,
};

const zh: typeof en = {
  metaTitle: "组件索引",
  metaDescription: "按领域分组浏览全部组件及其职责摘要。",
  eyebrow: "GETTING STARTED · COMPONENT INDEX",
  title: "组件索引",
  lead: (componentCount: number) => `按领域分组浏览全部 ${componentCount} 个组件。`,
  groupCount: (count: number) => `${count} 个组件`,
};

export const componentsIndexCopy = { en, "zh-CN": zh };
