# CodeBlock

Code block with syntax highlighting, a copy button and copy feedback.

## Live demo

Click the copy button in the top-right corner to copy the source; the label and screen-reader status briefly switch to "Copied", and long lines scroll horizontally inside the container.

```
<CodeBlock
  code={source}
  filename="src/Settings.tsx"
  language="tsx"
  onCopy={(code) => track("code-copied", code.length)}
/>
```

## States

- **TSX · Auto highlighted**
- **CSS · Custom properties**
- **Shell · Command example**
- **Copy button hidden**

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| code | string | — | Source to display; the copy button copies this exact raw text. |
| language | "auto" \| "tsx" \| "ts" \| "css" \| "bash" \| "json" \| "html" \| "text" | "auto" | Syntax highlighting language; auto detects TSX, CSS, bash, JSON and HTML. |
| filename | ReactNode | — | Header label (usually a filename); defaults to the resolved language name. |
| showCopy | boolean | true | Whether to show the copy button and screen-reader status. |
| copyLabel / copiedLabel / copyFailedLabel | string | — | Overrides the copy, copied and failed labels; when omitted, reads codeCopy / codeCopied / codeCopyFailed from VisibleUIProvider. |
| copyResetDelay | number | 1600 | Milliseconds before the copy feedback resets to the initial label. |
| onCopy | (code: string) => void | — | Called after a successful copy. |
| className / …rest | HTMLAttributes<HTMLElement> | — | Style class and remaining attributes are forwarded to the root figure; ref points to the figure. |

## Accessibility

### Accessibility

- The copy button is a native Button with a visible text label (Copy / Copied / Copy failed by default, overridable via VisibleUIProvider), triggered with Enter / Space after focusing with Tab.
- The copy result is also written to a role="status" region with aria-live="polite", so screen readers announce "Copied / Copy failed".
- pre has tabIndex={0}, letting keyboard users focus it and scroll long lines horizontally with arrow keys; the focus-visible outline is inset using the focus.ring token.
- Highlighting only changes colors and never hides or rewrites text; pre.textContent matches the provided code exactly for screen readers and copying.
- Token colors map separately in Light / Dark (keywords accent, strings success, numbers/properties warning, tags danger, comments fg.tertiary).

## Do / Don't

### Recommended

- Use CodeBlock for example source, config snippets and terminal commands; provide filename for recognizable files so readers can locate them.
- Pass showCopy={false} to hide the copy button; use VisibleUIProvider to customize feedback copy.
- Preserve original indentation and line breaks in long code; let pre handle horizontal scrolling instead of truncating the source.

### Avoid

- Don't stuff code into ordinary paragraphs or hand-written pre blocks; missing highlighting and copy affordances hurt usability.
- Don't use highlighting to replace readable text or alter the source — it only colors, never modifies text.
- Don't put sensitive information in code blocks; the copy button writes the full text to the clipboard.

---

[Back to docs index](/llms.txt)
