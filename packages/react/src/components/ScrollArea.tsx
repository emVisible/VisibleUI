"use client";

import { forwardRef, useCallback, useEffect, useLayoutEffect, useRef } from "react";
import type {
  HTMLAttributes,
  PointerEvent as ReactPointerEvent,
  ReactNode,
  UIEvent as ReactUIEvent,
} from "react";
import { cx } from "../utils/cx";

export interface ScrollAreaProps extends HTMLAttributes<HTMLDivElement> {
  /** Scroll axis. @default "vertical" */
  axis?: "vertical" | "horizontal" | "both";
  /** Whether to draw the scrollbar rail; scrolling stays native either way. @default "visible" */
  scrollbar?: "visible" | "hidden";
  /** Fade the drawn scrollbar out after inactivity; scrolling shows it again. @default true */
  autoHide?: boolean;
  /** Idle time in ms before the scrollbar fades when autoHide is on. @default 1200 */
  autoHideDelay?: number;
  /** Class for the inner scrolling viewport. */
  viewportClassName?: string;
  children?: ReactNode;
}

interface DragState {
  axis: "vertical" | "horizontal";
  start: number;
  startScroll: number;
  track: number;
  scrollRange: number;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/**
 * Token-styled scroll area with a drawn hairline scrollbar. Native scrolling
 * (wheel, touch, keyboard, scrollbar-less overflow) is preserved on the inner
 * viewport; the scrollbar rail and thumb are rendered by the component and
 * follow `--vis-scroll-area-*` variables.
 */
export const ScrollArea = forwardRef<HTMLDivElement, ScrollAreaProps>(function ScrollArea(
  {
    axis = "vertical",
    scrollbar = "visible",
    autoHide = true,
    autoHideDelay = 1200,
    className,
    style,
    viewportClassName,
    children,
    ...props
  },
  ref
) {
  const rootRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const verticalThumbRef = useRef<HTMLDivElement>(null);
  const horizontalThumbRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<DragState | null>(null);
  const frameRef = useRef<number | null>(null);
  const hideTimerRef = useRef<number | undefined>(undefined);

  const {
    tabIndex,
    role,
    onScroll,
    "aria-label": ariaLabel,
    "aria-labelledby": ariaLabelledBy,
    ...rest
  } = props;

  const rootProps: Record<string, unknown> = { ...rest };
  const ariaProps: Record<string, unknown> = {};
  for (const key of Object.keys(rootProps)) {
    if (key.startsWith("aria-")) {
      ariaProps[key] = rootProps[key];
      delete rootProps[key];
    }
  }

  const setRootRef = useCallback(
    (node: HTMLDivElement | null) => {
      rootRef.current = node;
      if (typeof ref === "function") ref(node);
      else if (ref) ref.current = node;
    },
    [ref]
  );

  const updateMetrics = useCallback(() => {
    const root = rootRef.current;
    const viewport = viewportRef.current;
    if (!root || !viewport) return;

    const hasVertical = axis === "vertical" || axis === "both";
    const hasHorizontal = axis === "horizontal" || axis === "both";
    let minLength: number | undefined;
    const readMinLength = () => {
      if (minLength === undefined) {
        minLength =
          parseFloat(
            getComputedStyle(root).getPropertyValue("--vis-scroll-area-thumb-min-length") || "24"
          ) || 24;
      }
      return minLength;
    };

    if (hasVertical) {
      const range = viewport.scrollHeight - viewport.clientHeight;
      const overflowing = range > 1;
      const overflow = String(overflowing);
      if (root.dataset.overflowY !== overflow) root.dataset.overflowY = overflow;
      const thumb = verticalThumbRef.current;
      if (thumb) {
        if (overflowing) {
          const track = viewport.clientHeight;
          const length = clamp(
            (viewport.clientHeight / viewport.scrollHeight) * track,
            readMinLength(),
            track
          );
          const maxOffset = Math.max(track - length, 0);
          const offset = range > 0 ? (viewport.scrollTop / range) * maxOffset : 0;
          const height = `${length}px`;
          const transform = `translate3d(0px, ${offset}px, 0px)`;
          if (thumb.style.height !== height) thumb.style.height = height;
          if (thumb.style.transform !== transform) thumb.style.transform = transform;
        } else if (thumb.style.height !== "0px") {
          thumb.style.height = "0px";
        }
      }
    }

    if (hasHorizontal) {
      const range = viewport.scrollWidth - viewport.clientWidth;
      const overflowing = range > 1;
      const overflow = String(overflowing);
      if (root.dataset.overflowX !== overflow) root.dataset.overflowX = overflow;
      const thumb = horizontalThumbRef.current;
      if (thumb) {
        if (overflowing) {
          const track = viewport.clientWidth;
          const length = clamp(
            (viewport.clientWidth / viewport.scrollWidth) * track,
            readMinLength(),
            track
          );
          const maxOffset = Math.max(track - length, 0);
          const offset = range > 0 ? (viewport.scrollLeft / range) * maxOffset : 0;
          const width = `${length}px`;
          const transform = `translate3d(${offset}px, 0px, 0px)`;
          if (thumb.style.width !== width) thumb.style.width = width;
          if (thumb.style.transform !== transform) thumb.style.transform = transform;
        } else if (thumb.style.width !== "0px") {
          thumb.style.width = "0px";
        }
      }
    }
  }, [axis]);

  const scheduleUpdate = useCallback(() => {
    if (frameRef.current !== null) return;
    if (typeof window === "undefined" || typeof window.requestAnimationFrame !== "function") {
      updateMetrics();
      return;
    }
    frameRef.current = window.requestAnimationFrame(() => {
      frameRef.current = null;
      updateMetrics();
    });
  }, [updateMetrics]);

  const showScrollbar = useCallback(() => {
    const root = rootRef.current;
    if (!root) return;
    if (!autoHide) {
      delete root.dataset.scrollbarVisible;
      if (hideTimerRef.current !== undefined) {
        window.clearTimeout(hideTimerRef.current);
        hideTimerRef.current = undefined;
      }
      return;
    }
    root.dataset.scrollbarVisible = "true";
    if (hideTimerRef.current !== undefined) window.clearTimeout(hideTimerRef.current);
    hideTimerRef.current = window.setTimeout(() => {
      hideTimerRef.current = undefined;
      if (rootRef.current) rootRef.current.dataset.scrollbarVisible = "false";
    }, Math.max(autoHideDelay, 0));
  }, [autoHide, autoHideDelay]);

  useLayoutEffect(() => {
    updateMetrics();
  });

  useEffect(() => {
    if (!autoHide) {
      if (rootRef.current) delete rootRef.current.dataset.scrollbarVisible;
      return;
    }
    showScrollbar();
    return () => {
      if (hideTimerRef.current !== undefined) {
        window.clearTimeout(hideTimerRef.current);
        hideTimerRef.current = undefined;
      }
    };
  }, [autoHide, showScrollbar]);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const root = rootRef.current;
    updateMetrics();
    const refresh = () => {
      scheduleUpdate();
      showScrollbar();
    };
    const observer = new ResizeObserver(refresh);
    observer.observe(viewport);
    if (root) {
      for (const child of Array.from(viewport.children)) observer.observe(child);
    }
    window.addEventListener("resize", refresh);
    const mutation = new MutationObserver(refresh);
    if (root) mutation.observe(viewport, { childList: true, subtree: true, characterData: true });
    return () => {
      observer.disconnect();
      mutation.disconnect();
      window.removeEventListener("resize", refresh);
      if (frameRef.current !== null) {
        window.cancelAnimationFrame(frameRef.current);
        frameRef.current = null;
      }
    };
  }, [updateMetrics, scheduleUpdate, showScrollbar]);

  const handleScroll = (event: ReactUIEvent<HTMLDivElement>) => {
    scheduleUpdate();
    showScrollbar();
    onScroll?.(event);
  };

  const startDrag = (dragAxis: "vertical" | "horizontal") => (event: ReactPointerEvent<HTMLDivElement>) => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    event.preventDefault();
    event.stopPropagation();
    showScrollbar();
    event.currentTarget.setPointerCapture(event.pointerId);
    const isVerticalAxis = dragAxis === "vertical";
    const track = isVerticalAxis ? viewport.clientHeight : viewport.clientWidth;
    const scrollRange = isVerticalAxis
      ? viewport.scrollHeight - viewport.clientHeight
      : viewport.scrollWidth - viewport.clientWidth;
    const thumb = isVerticalAxis ? verticalThumbRef.current : horizontalThumbRef.current;
    const thumbLength = thumb
      ? isVerticalAxis
        ? thumb.offsetHeight
        : thumb.offsetWidth
      : 0;
    dragRef.current = {
      axis: dragAxis,
      start: isVerticalAxis ? event.clientY : event.clientX,
      startScroll: isVerticalAxis ? viewport.scrollTop : viewport.scrollLeft,
      track: Math.max(track - thumbLength, 0),
      scrollRange,
    };
  };

  const moveDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    const viewport = viewportRef.current;
    if (!drag || !viewport || drag.track <= 0) return;
    const delta = (drag.axis === "vertical" ? event.clientY : event.clientX) - drag.start;
    const next = clamp(
      drag.startScroll + (delta / drag.track) * drag.scrollRange,
      0,
      drag.scrollRange
    );
    if (drag.axis === "vertical") viewport.scrollTop = next;
    else viewport.scrollLeft = next;
    scheduleUpdate();
    showScrollbar();
  };

  const endDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragRef.current) return;
    dragRef.current = null;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const handleRailPointerDown = (
    railAxis: "vertical" | "horizontal"
  ) => (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget) return;
    const viewport = viewportRef.current;
    const rail = event.currentTarget;
    if (!viewport) return;
    showScrollbar();
    const rect = rail.getBoundingClientRect();
    const isVertical = railAxis === "vertical";
    const position = isVertical ? event.clientY - rect.top : event.clientX - rect.left;
    const trackLength = isVertical ? rect.height : rect.width;
    const thumb = isVertical ? verticalThumbRef.current : horizontalThumbRef.current;
    const thumbLength = thumb ? (isVertical ? thumb.offsetHeight : thumb.offsetWidth) : 0;
    const usable = trackLength - thumbLength;
    if (usable <= 0) return;
    const ratio = clamp((position - thumbLength / 2) / usable, 0, 1);
    if (isVertical) {
      viewport.scrollTop = ratio * (viewport.scrollHeight - viewport.clientHeight);
    } else {
      viewport.scrollLeft = ratio * (viewport.scrollWidth - viewport.clientWidth);
    }
    scheduleUpdate();
  };

  const showVertical = axis === "vertical" || axis === "both";
  const showHorizontal = axis === "horizontal" || axis === "both";
  const viewportRole = role ?? (ariaLabel || ariaLabelledBy ? "region" : undefined);

  return (
    <div
      ref={setRootRef}
      className={cx("vis-scroll-area", className)}
      data-axis={axis}
      data-scrollbar={scrollbar}
      data-scrollbar-auto={autoHide ? "true" : undefined}
      style={style}
      {...rootProps}
    >
      <div
        ref={viewportRef}
        className={cx("vis-scroll-area__viewport", viewportClassName)}
        tabIndex={tabIndex}
        role={viewportRole}
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledBy}
        {...ariaProps}
        onScroll={handleScroll}
      >
        {children}
      </div>
      {showVertical ? (
        <div
          className="vis-scroll-area__rail"
          data-orientation="vertical"
          aria-hidden="true"
          onPointerDown={handleRailPointerDown("vertical")}
        >
          <div
            ref={verticalThumbRef}
            className="vis-scroll-area__thumb"
            data-orientation="vertical"
            onPointerDown={startDrag("vertical")}
            onPointerMove={moveDrag}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
          />
        </div>
      ) : null}
      {showHorizontal ? (
        <div
          className="vis-scroll-area__rail"
          data-orientation="horizontal"
          aria-hidden="true"
          onPointerDown={handleRailPointerDown("horizontal")}
        >
          <div
            ref={horizontalThumbRef}
            className="vis-scroll-area__thumb"
            data-orientation="horizontal"
            onPointerDown={startDrag("horizontal")}
            onPointerMove={moveDrag}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
          />
        </div>
      ) : null}
    </div>
  );
});
