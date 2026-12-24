export type CodeLanguage = "tsx" | "ts" | "css" | "bash" | "json" | "html" | "text" | "auto";

export type CodeTokenType =
  | "plain"
  | "comment"
  | "string"
  | "number"
  | "keyword"
  | "tag"
  | "attr"
  | "property"
  | "punctuation";

export interface CodeToken {
  type: CodeTokenType;
  value: string;
}

const TS_KEYWORDS = new Set([
  "as",
  "async",
  "await",
  "break",
  "case",
  "catch",
  "class",
  "const",
  "continue",
  "default",
  "delete",
  "do",
  "else",
  "enum",
  "export",
  "extends",
  "false",
  "finally",
  "for",
  "from",
  "function",
  "if",
  "import",
  "in",
  "instanceof",
  "interface",
  "keyof",
  "let",
  "new",
  "null",
  "of",
  "return",
  "satisfies",
  "static",
  "super",
  "switch",
  "this",
  "throw",
  "true",
  "try",
  "type",
  "typeof",
  "undefined",
  "var",
  "void",
  "while",
  "yield",
]);

const BASH_KEYWORDS = new Set([
  "add",
  "build",
  "cd",
  "check",
  "ci",
  "dev",
  "exec",
  "export",
  "git",
  "install",
  "node",
  "npm",
  "npx",
  "pnpm",
  "run",
  "test",
  "yarn",
]);

function detect(code: string): Exclude<CodeLanguage, "auto"> {
  const trimmed = code.trim();
  if (!trimmed) return "text";
  if (trimmed.startsWith("@layer") || /^\/\*[\s\S]*?\*\/\s*[.#@:]/.test(trimmed)) {
    return "css";
  }
  if (/^(pnpm|npm|npx|yarn|git|node|cd)\s/m.test(trimmed)) {
    return "bash";
  }
  if ((trimmed.startsWith("{") && trimmed.endsWith("}")) || (trimmed.startsWith("[") && trimmed.endsWith("]"))) {
    try {
      JSON.parse(trimmed);
      return "json";
    } catch {
      /* not JSON: fall through */
    }
  }
  if (
    /^<(?:!doctype|html|head|body|main|section|div|span|p|a|button|input|label|form|ul|ol|li|table|h[1-6])\b/i.test(trimmed) &&
    !/\{/.test(trimmed)
  ) {
    return "html";
  }
  return "tsx";
}

function push(tokens: CodeToken[], type: CodeTokenType, value: string): void {
  const last = tokens[tokens.length - 1];
  if (last && last.type === type) last.value += value;
  else tokens.push({ type, value });
}

function tokenizeTs(code: string, tokens: CodeToken[]): void {
  const pattern =
    /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|(`(?:\\[\s\S]|[^\\`])*`|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|(\b\d+(?:\.\d+)?\b)|(<\/?[A-Za-z][\w.]*)|([A-Za-z_$][\w$]*)|(\s+)|([^\s])/g;
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(code)) !== null) {
    const [value, comment, string, number, tag, ident] = match;
    if (comment) push(tokens, "comment", value);
    else if (string) push(tokens, "string", value);
    else if (number) push(tokens, "number", value);
    else if (tag) push(tokens, "tag", value);
    else if (ident) {
      if (TS_KEYWORDS.has(ident)) {
        push(tokens, "keyword", value);
      } else {
        const rest = code.slice(pattern.lastIndex);
        if (/^\s*=/.test(rest) && /[A-Za-z]/.test(ident[0] ?? "")) {
          push(tokens, "attr", value);
        } else if (ident[0] && ident[0] === ident[0].toUpperCase() && /[a-z]/.test(ident)) {
          push(tokens, "tag", value);
        } else {
          push(tokens, "plain", value);
        }
      }
    } else if (/^[{}()[\];,.:<>/?!]$/.test(value)) {
      push(tokens, "punctuation", value);
    } else {
      push(tokens, "plain", value);
    }
  }
}

function tokenizeCss(code: string, tokens: CodeToken[]): void {
  const pattern =
    /(\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|(@[\w-]+)|(--[\w-]+)|(\b\d+(?:\.\d+)?(?:px|ms|s|em|rem|%|vh|vw|fr)?(?!\w))|([A-Za-z-]+(?=\s*:))|(\s+)|([^\s])/g;
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(code)) !== null) {
    const [value, comment, string, atRule, customProp, number, property] = match;
    if (comment) push(tokens, "comment", value);
    else if (string) push(tokens, "string", value);
    else if (atRule) push(tokens, "keyword", value);
    else if (customProp) push(tokens, "tag", value);
    else if (number) push(tokens, "number", value);
    else if (property) push(tokens, "property", value);
    else if (/^[{}();:,]$/.test(value)) push(tokens, "punctuation", value);
    else push(tokens, "plain", value);
  }
}

function tokenizeBash(code: string, tokens: CodeToken[]): void {
  const pattern =
    /(#[^\n]*)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|(\s--?[\w-]+)|(\b(?:pnpm|npm|npx|yarn|node|git|cd|export|install|add|build|test|check|dev|run|ci|exec)\b)|(\b\d+(?:\.\d+)?\b)|(\s+)|([^\s])/gm;
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(code)) !== null) {
    const [value, comment, string, flag, word, number] = match;
    if (comment) push(tokens, "comment", value);
    else if (string) push(tokens, "string", value);
    else if (flag) push(tokens, "attr", value);
    else if (word) push(tokens, BASH_KEYWORDS.has(word) && /^(pnpm|npm|npx|yarn|node|git|cd|export)$/.test(word) ? "keyword" : "plain", value);
    else if (number) push(tokens, "number", value);
    else push(tokens, "plain", value);
  }
}

function tokenizeJson(code: string, tokens: CodeToken[]): void {
  const pattern =
    /("(?:\\.|[^"\\])*")(\s*:)?|(-?\b\d+(?:\.\d+)?(?:[eE][+-]?\d+)?\b)|(\b(?:true|false|null)\b)|(\s+)|([^\s])/g;
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(code)) !== null) {
    const [value, string, colon, number, keyword] = match;
    if (string && colon) {
      push(tokens, "property", string);
      push(tokens, "punctuation", colon);
    } else if (string) push(tokens, "string", string);
    else if (number) push(tokens, "number", number);
    else if (keyword) push(tokens, "keyword", keyword);
    else if (/^[{}[\],:]$/.test(value)) push(tokens, "punctuation", value);
    else push(tokens, "plain", value);
  }
}

function tokenizeHtml(code: string, tokens: CodeToken[]): void {
  const pattern =
    /(<!--[\s\S]*?-->)|(<\/?[A-Za-z][\w.-]*)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|(\/?>)|([A-Za-z-]+(?==))|(\s+)|([^\s])/g;
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(code)) !== null) {
    const [value, comment, tag, string, close, attr] = match;
    if (comment) push(tokens, "comment", value);
    else if (tag) push(tokens, "tag", value);
    else if (string) push(tokens, "string", value);
    else if (close) push(tokens, "punctuation", value);
    else if (attr) push(tokens, "attr", value);
    else push(tokens, "plain", value);
  }
}

export function highlightCode(code: string, language: CodeLanguage = "auto"): CodeToken[] {
  const resolved = language === "auto" ? detect(code) : language;
  if (resolved === "text") return [{ type: "plain", value: code }];
  const tokens: CodeToken[] = [];
  if (resolved === "css") tokenizeCss(code, tokens);
  else if (resolved === "bash") tokenizeBash(code, tokens);
  else if (resolved === "json") tokenizeJson(code, tokens);
  else if (resolved === "html") tokenizeHtml(code, tokens);
  else tokenizeTs(code, tokens);
  return tokens;
}

export function detectLanguage(code: string): Exclude<CodeLanguage, "auto"> {
  return detect(code);
}
