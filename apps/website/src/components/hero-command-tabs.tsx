"use client";

import { siteBrand } from "@zonos/site-content/brand";
import {
  type KeyboardEvent,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { InlineSnippet } from "@zonos/ui/components/code-snippet";
import { PromptCopier } from "./prompt-copier";

const quickstartPrompt =
  `Set up ${siteBrand.name} in this project. Run bunx skills add zonos/zonos, then follow the installed ${siteBrand.name} skill.`;

const audiences = [
  { id: "humans", label: "For humans", command: "zonos init" },
  { id: "agents", label: "For agents", command: "skills add zonos/zonos" },
] as const;
export function HeroCommandTabs() {
  const [value, setValue] =
    useState<(typeof audiences)[number]["id"]>("agents");
  const id = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const panelRef = useRef<HTMLDivElement>(null);
  const previousWidth = useRef<number | null>(null);
  const resizeAnimation = useRef<Animation | null>(null);

  function selectAudience(next: (typeof audiences)[number]["id"]) {
    if (next === value) return;
    previousWidth.current =
      panelRef.current?.getBoundingClientRect().width ?? null;
    resizeAnimation.current?.cancel();
    setValue(next);
  }

  useLayoutEffect(() => {
    const panel = panelRef.current;
    const from = previousWidth.current;
    previousWidth.current = null;
    if (
      !panel ||
      panel.dataset.audience !== value ||
      from === null ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const to = panel.getBoundingClientRect().width;
    resizeAnimation.current = panel.animate(
      [{ width: `${from}px` }, { width: `${to}px` }],
      { duration: 420, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
    );
    return () => resizeAnimation.current?.cancel();
  }, [value]);
  const active =
    audiences.find((audience) => audience.id === value) ?? audiences[0];

  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: number;
    if (event.key === "ArrowRight" || event.key === "ArrowLeft")
      next = 1 - index;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = 1;
    else return;
    event.preventDefault();
    selectAudience(audiences[next].id);
    tabs.current[next]?.focus();
  }

  return (
    <div className="w-[min(304px,100%)] min-w-0">
      <div
        className="mb-4 flex items-center justify-center [@media(max-width:640px)]:justify-start"
        role="tablist"
        aria-label="Get started as"
      >
        {audiences.map((audience, index) => (
          <button
            key={audience.id}
            id={`${id}-${audience.id}`}
            type="button"
            className="cursor-pointer border-0 bg-transparent px-[18px] py-0.5 font-[family-name:var(--font-body)] text-[14px] leading-normal font-medium text-(--command-muted) not-first:[border-left:1.5px_solid_#38383d] hover:text-(--command-foreground) focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary aria-selected:text-(--command-foreground) motion-safe:transition-colors motion-safe:duration-160 [@media(max-width:640px)]:first:pl-0"
            role="tab"
            aria-selected={value === audience.id}
            aria-controls={`${id}-panel`}
            tabIndex={value === audience.id ? 0 : -1}
            ref={(element) => {
              tabs.current[index] = element;
            }}
            onClick={() => selectAudience(audience.id)}
            onKeyDown={(event) => navigate(event, index)}
          >
            {audience.label}
          </button>
        ))}
      </div>
      <div
        id={`${id}-panel`}
        ref={panelRef}
        className="mx-auto w-full max-w-full data-[audience=humans]:w-max motion-safe:[&>*]:animate-[snippet-content-in_260ms_ease_both] [@media(max-width:640px)]:mx-0"
        data-audience={value}
        role="tabpanel"
        aria-labelledby={`${id}-${value}`}
      >
        {value === "agents" ? (
          <PromptCopier
            className="[&>button]:w-full"
            prompt={quickstartPrompt}
            variant="inset"
          />
        ) : (
          <InlineSnippet
            command={`bunx ${active.command}`}
            className="h-[52px] min-h-[52px] w-full gap-2.5 rounded-full border border-solid border-[#ffffff20] bg-[linear-gradient(180deg,#272729e8,#1c1c1fe8)] py-1.5 pr-1.5 pl-4 shadow-[0_8px_16px_#00000030,0_2px_4px_-1px_#00000066,inset_0_1px_#ffffff12,inset_0_-1px_#ffffff04] [&_code]:font-semibold [&_code]:text-[#d4d4d8] [&_button]:size-9 [&_button]:rounded-full [&_button]:border [&_button]:border-solid [&_button]:border-[#ffffff0a] [&_button]:bg-[linear-gradient(#3b3b40,#303035)] [&_button]:text-[#f4f4f5] [&_button]:shadow-[inset_0_1px_#ffffff0a,0_1px_2px_#00000040] [&_button_svg]:size-4 [&_button_svg]:stroke-2"
          />
        )}
      </div>
    </div>
  );
}
