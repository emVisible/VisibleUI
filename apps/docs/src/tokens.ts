import manifest from "@visible-ui/tokens/manifest.json";

export type TokenMode = "light" | "dark";

export interface TokenEntry {
  path: string;
  cssVar: string;
  type: string;
  value: string;
  description: string;
  group: string;
  mode: TokenMode | null;
}

export const tokenManifest = manifest as TokenEntry[];

export function tokenByPath(path: string): TokenEntry | undefined {
  return tokenManifest.find((entry) => entry.path === path);
}

export function tokenValue(path: string): string {
  return tokenByPath(path)?.value ?? "";
}

export function semanticTokens(mode: TokenMode, prefix?: string): TokenEntry[] {
  const base = `color.semantic.${mode}.`;
  return tokenManifest.filter(
    (entry) =>
      entry.mode === mode && (prefix === undefined || entry.path.startsWith(base + prefix))
  );
}

/** Drops the `color.semantic.<mode>.` prefix for display. */
export function localPath(entry: TokenEntry): string {
  return entry.mode ? entry.path.replace(`color.semantic.${entry.mode}.`, "") : entry.path;
}

/** Resolves the value of a token in the given mode (semantic entries vary by mode). */
export function valueInMode(entry: TokenEntry, mode: TokenMode): string {
  if (entry.mode === mode) return entry.value;
  if (entry.mode && entry.mode !== mode) {
    return (
      tokenManifest.find((t) => t.mode === mode && t.cssVar === entry.cssVar)?.value ??
      entry.value
    );
  }
  return entry.value;
}

export function primitiveColorManifest(): { name: string; entries: TokenEntry[] }[] {
  const groups = new Map<string, TokenEntry[]>();
  for (const entry of tokenManifest) {
    if (entry.group !== "color" || entry.mode !== null) continue;
    const name = entry.path.split(".")[1];
    const list = groups.get(name) ?? [];
    list.push(entry);
    groups.set(name, list);
  }
  return [...groups.entries()].map(([name, entries]) => ({ name, entries }));
}

export function fontTokens() {
  const sizes = ["xs", "sm", "md", "base", "lg", "xl", "2xl", "3xl", "4xl", "5xl", "6xl"];
  return sizes.map((key) => ({
    key,
    cssVar: `--vis-font-size-${key}`,
    value: tokenValue(`font.size.${key}`),
  }));
}
