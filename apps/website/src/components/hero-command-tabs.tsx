"use client";

import {
  type KeyboardEvent,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { InlineSnippet } from "@zonos/ui/components/code-snippet";
import styles from "./hero-command-tabs.module.css";
import { PromptCopier } from "./prompt-copier";

const quickstartPrompt =
  "Set up Zonos in this project. Run bunx skills add zonos/zonos, then follow the installed Zonos skill.";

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
    <div className={styles.root}>
      <div
        className={styles.audiences}
        role="tablist"
        aria-label="Get started as"
      >
        {audiences.map((audience, index) => (
          <button
            key={audience.id}
            id={`${id}-${audience.id}`}
            type="button"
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
        className={styles.snippetPanel}
        data-audience={value}
        role="tabpanel"
        aria-labelledby={`${id}-${value}`}
      >
        {value === "agents" ? (
          <PromptCopier
            className={styles.agentSnippet}
            prompt={quickstartPrompt}
            variant="inset"
          />
        ) : (
          <InlineSnippet
            command={`bunx ${active.command}`}
            className={styles.humanSnippet}
          />
        )}
      </div>
    </div>
  );
}
