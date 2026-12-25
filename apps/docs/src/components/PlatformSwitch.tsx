import { useRef } from "react";
import type { KeyboardEvent } from "react";
import type { ChromeCopy } from "../content/chrome";
import type { DocsPlatform } from "../platform";

export function PlatformSwitch({
  platform,
  onChange,
  chrome,
}: {
  platform: DocsPlatform;
  onChange: (platform: DocsPlatform) => void;
  chrome: Pick<ChromeCopy, "platformLabel" | "platformWeb" | "platformMobile">;
}) {
  const webRef = useRef<HTMLButtonElement>(null);
  const mobileRef = useRef<HTMLButtonElement>(null);
  const options: Array<{ value: DocsPlatform; label: string; ref: React.RefObject<HTMLButtonElement | null> }> = [
    { value: "web", label: chrome.platformWeb, ref: webRef },
    { value: "mobile", label: chrome.platformMobile, ref: mobileRef },
  ];

  const select = (next: DocsPlatform, focus = false) => {
    onChange(next);
    if (focus) {
      const target = next === "web" ? webRef.current : mobileRef.current;
      target?.focus();
    }
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const focused = (event.target as HTMLElement | null)?.dataset?.platform === "web" ? "web" : "mobile";
    const next: DocsPlatform =
      event.key === "Home"
        ? "web"
        : event.key === "End"
          ? "mobile"
          : focused === "web"
            ? "mobile"
            : "web";
    select(next, true);
  };

  return (
    <div className="docs-platform-bar">
      <div
        className="docs-platform-switch"
        role="tablist"
        aria-label={chrome.platformLabel}
        onKeyDown={onKeyDown}
      >
        {options.map((option) => {
          const selected = option.value === platform;
          return (
            <button
              key={option.value}
              ref={option.ref}
              type="button"
              role="tab"
              className="docs-platform-switch__tab"
              aria-selected={selected}
              aria-controls="docs-platform-panel"
              data-platform={option.value}
              tabIndex={selected ? 0 : -1}
              onClick={() => select(option.value)}
            >
              {option.label}
            </button>
          );
        })}
      </div>
      <span className="docs-platform-bar__hint" aria-hidden="true">
        {platform === "web" ? "DOM · React 19" : "React Native · iOS / Android"}
      </span>
    </div>
  );
}
