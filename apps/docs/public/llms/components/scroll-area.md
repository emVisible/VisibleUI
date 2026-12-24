# ScrollArea

Tokenized scroll area: native scrolling stays inside while the component draws a square hairline thumb.

## Live demo

Switch the scroll axis: vertical list, horizontal panels and a two-axis matrix share the same container and thumb styling. The thumb fades out after a short idle period and returns as soon as you scroll.

```
<ScrollArea className="panel" axis="vertical" tabIndex={0} aria-label="Recent updates">
  <ol>…</ol>
</ScrollArea>

/* Override component variables locally */
.my-rail .vis-scroll-area {
  --vis-scroll-area-thumb: var(--vis-color-accent-default);
}
```

## States

- **Default · Vertical**
- **Accent thumb · Variable override**
- **No overflow · No thumb shown**
- **Scroll inside container · DOM order preserved**

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| axis | "vertical" \| "horizontal" \| "both" | "vertical" | Scroll direction; also determines whether vertical, horizontal or both scroll tracks are shown. |
| scrollbar | "visible" \| "hidden" | "visible" | Whether to draw scrollbar tracks; hidden hides the thumb while preserving native scrolling and keyboard access. |
| autoHide | boolean | true | Fade the drawn scrollbar out after a short idle period; scrolling, dragging or content changes show it again. Default true. |
| autoHideDelay | number | 1200 | Idle time in milliseconds before the scrollbar fades out when autoHide is enabled. Default 1200. |
| viewportClassName | string | — | Optional class name added to the inner scroll viewport. |
| tabIndex / role / aria-* / onScroll | HTMLAttributes<HTMLDivElement> | — | Forwarded to the inner scroll viewport; role defaults to region when aria-label or aria-labelledby is provided, and onScroll fires after native scrolling. |
| className / style / …rest | HTMLAttributes<HTMLDivElement> | — | Root container style class, dimensions and data attributes are forwarded; ref points to the root container. |

## Accessibility

### Accessibility

- The inner viewport keeps native overflow scrolling: wheel, trackpad, touch and keyboard scrolling behave as usual; the native scrollbar is hidden and the visual thumb is drawn by the component with aria-hidden.
- By default the thumb fades out after 1.2s without scrolling and returns on the next scroll, drag or rail click; pass autoHide={false} to keep it visible, or tune autoHideDelay.
- When a standalone scroll area receives tabIndex={0} and aria-label (or aria-labelledby), the viewport automatically becomes a named region landmark that can be focused and scrolled with arrow keys, PageUp/PageDown and Home/End.
- The default thumb uses border.strong, hover/drag uses accent.default and accent.active, the track is a fixed 8px and the thumb a 4px square; both remain distinguishable on bg.canvas, bg.surface and bg.raised.
- The thumb supports pointer dragging and click-to-track positioning using setPointerCapture; ResizeObserver and MutationObserver recalculate length when content changes.
- --vis-scroll-area-* variables can override the thumb and track locally; don't remove the viewport's focus-visible outline.

## Do / Don't

### Recommended

- Use ScrollArea to constrain the height of sidebars, code areas, lists or panels so scrolling stays local.
- Give standalone scroll areas tabIndex={0} and an accessible name so they become named scroll regions.
- For semantic emphasis, override only --vis-scroll-area-* variables rather than copying the internal rail / thumb structure.

### Avoid

- Don't wrap the page's main scroll in another fixed-height container and create double vertical scrolling.
- Don't use rounded, shadowed or gradient thumbs; scrollbars follow the square hairline language.
- Don't use overflow: hidden to crop content instead of scrolling — users need a visible scroll position cue.

---

[Back to docs index](/llms.txt)
