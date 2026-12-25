/**
 * Facts used to build the copyable VisibleUI style prompt.
 *
 * Values come from the token manifest and the docs navigation at runtime so
 * the prompt cannot silently drift from the design tokens or component list.
 * Keep this module dependency-free so the docs page and the Node gate can
 * share it.
 */

export interface PromptTokenEntry {
  path: string;
  cssVar: string;
  value: string;
  mode?: "light" | "dark" | null;
}

export interface PromptNavComponent {
  slug: string;
  label: string;
}

export interface FactToken {
  token: string;
  cssVar: string;
  value: string;
}

export interface StylePromptFacts {
  colors: {
    light: FactToken[];
    dark: FactToken[];
  };
  statusTokens: string[];
  fontFamilies: FactToken[];
  fontSizes: FactToken[];
  leading: string[];
  weights: string[];
  space: FactToken[];
  motionDurations: FactToken[];
  motionEases: FactToken[];
  focusWidth: string;
  focusOffset: string;
  radiusTokens: FactToken[];
  shadowTokens: FactToken[];
  components: { name: string; subpath: string }[];
  componentCount: number;
}

const CORE_SEMANTIC = [
  "bg.canvas",
  "bg.surface",
  "bg.raised",
  "fg.primary",
  "fg.secondary",
  "border.default",
  "accent.default",
  "accent.on",
  "accent.fg",
  "focus.ring",
] as const;

const STATUS_ROLES = ["success", "warning", "danger", "info"] as const;
const STATUS_SUFFIXES = ["Fg", "Soft", "Border"] as const;

const FONT_FAMILIES = ["sans", "serif", "mono"] as const;
const FONT_SIZES = [
  "xs",
  "sm",
  "md",
  "base",
  "lg",
  "xl",
  "2xl",
  "3xl",
  "4xl",
  "5xl",
  "6xl",
] as const;
const LEADING = ["tight", "snug", "normal", "relaxed", "loose", "prose"] as const;
const WEIGHTS = ["regular", "medium", "semibold"] as const;
const SPACE = ["0", "1", "2", "3", "4", "5", "6", "8", "10", "12", "16"] as const;
const MOTION_DURATIONS = ["instant", "fast", "base", "slow"] as const;
const MOTION_EASES = ["out", "standard", "inOut"] as const;
const RADIUS = ["none", "xs", "sm", "md", "lg", "xl", "full"] as const;

function requireEntry(
  manifest: readonly PromptTokenEntry[],
  path: string
): PromptTokenEntry {
  const entry = manifest.find((item) => item.path === path);
  if (!entry || !entry.value) {
    throw new Error(`Style prompt fact missing from token manifest: ${path}`);
  }
  return entry;
}

function fact(
  manifest: readonly PromptTokenEntry[],
  path: string,
  token = path
): FactToken {
  const entry = requireEntry(manifest, path);
  return { token, cssVar: entry.cssVar, value: entry.value };
}

function valueOf(manifest: readonly PromptTokenEntry[], path: string): string {
  return requireEntry(manifest, path).value;
}

export function buildStylePromptFacts(
  manifest: readonly PromptTokenEntry[],
  navComponents: readonly PromptNavComponent[]
): StylePromptFacts {
  const semantic = (mode: "light" | "dark") =>
    CORE_SEMANTIC.map((name) =>
      fact(manifest, `color.semantic.${mode}.${name}`, name)
    );

  const statusTokens = STATUS_ROLES.flatMap((role) =>
    STATUS_SUFFIXES.map((suffix) => {
      const token = `status.${role}${suffix}`;
      requireEntry(manifest, `color.semantic.light.${token}`);
      requireEntry(manifest, `color.semantic.dark.${token}`);
      return token;
    })
  );

  const components = navComponents
    // Chart lives in the separate @visible-ui/charts package, not @visible-ui/react.
    .filter((item) => item.slug.startsWith("components/") && item.slug !== "components/chart")
    .map((item) => ({
      name: item.label,
      subpath: item.slug.slice("components/".length),
    }));

  return {
    colors: { light: semantic("light"), dark: semantic("dark") },
    statusTokens,
    fontFamilies: FONT_FAMILIES.map((name) => fact(manifest, `font.family.${name}`)),
    fontSizes: FONT_SIZES.map((name) => fact(manifest, `font.size.${name}`)),
    leading: LEADING.map((name) => valueOf(manifest, `font.leading.${name}`)),
    weights: WEIGHTS.map((name) => valueOf(manifest, `font.weight.${name}`)),
    space: SPACE.map((name) => fact(manifest, `space.${name}`, name)),
    motionDurations: MOTION_DURATIONS.map((name) =>
      fact(manifest, `motion.duration.${name}`, name)
    ),
    motionEases: MOTION_EASES.map((name) => fact(manifest, `motion.ease.${name}`, name)),
    focusWidth: valueOf(manifest, "focus.width"),
    focusOffset: valueOf(manifest, "focus.offset"),
    radiusTokens: RADIUS.map((name) => fact(manifest, `radius.${name}`, name)),
    shadowTokens: [fact(manifest, "shadow.none", "none")],
    components,
    componentCount: components.length,
  };
}
