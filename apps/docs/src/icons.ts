import manifestJson from "@visible-ui/icons/manifest.json";

export interface IconEntry {
  name: string;
  export: string;
  title: { en: string; "zh-CN": string };
  description: { en: string; "zh-CN": string };
  category: string;
  tags: string[];
  aliases: string[];
  direction: "neutral" | "mirror";
  origin: "original";
  introducedIn: string;
  updatedIn: string;
  author: string;
  created: string;
  updated: string;
  viewBox: string;
  file: string;
  pathHash: string;
}

export interface IconManifest {
  schemaVersion: number;
  package: string;
  version: string;
  spec: {
    grid: number;
    liveArea: number;
    strokeWidth: number;
    linecap: string;
    linejoin: string;
    miterLimit: number;
    radius: number;
    style: string;
    viewBox: string;
  };
  icons: IconEntry[];
}

export const iconManifest = manifestJson as unknown as IconManifest;
export const iconEntries = iconManifest.icons;
export const iconCategories = [
  "navigation",
  "action",
  "status",
  "object",
  "file",
  "people",
  "time",
  "device",
  "appearance",
] as const;
