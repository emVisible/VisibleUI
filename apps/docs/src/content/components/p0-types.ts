export interface P0PropRow {
  name: string;
  type: string;
  default?: string;
  description: string;
}

export interface P0Copy {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  lead: string;
  specimenCaption: string;
  demoTitle: string;
  demoDescription: string;
  demoLabel: string;
  code: string;
  statesTitle: string;
  statesDescription?: string;
  stateLabels: string[];
  demo: Record<string, string>;
  propsTitle: string;
  propsCaption: string;
  props: P0PropRow[];
  a11yTitle: string;
  a11yItems: string[];
  dos: string[];
  donts: string[];
}
