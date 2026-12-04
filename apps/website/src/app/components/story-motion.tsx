"use client";
import { useEffect, useRef } from "react";
import { initStoryFlight } from "@/lib/story-flight";
export function StoryMotion() {
  const marker = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const scope = marker.current?.closest(".story-page, .story-sheet");
    const body = scope?.querySelector(".voyage-body");
    if (!body) return;
    // Silk's native region exists before its overflow styles settle on mount.
    // Resolve it structurally so the first animation frame uses the right scroller.
    const view = scope?.closest<HTMLElement>("[data-sheet-scroll]");
    const region = scope?.closest<HTMLElement>('[role="region"]');
    const scrollRoot = view
      ? region && view.contains(region)
        ? region
        : (view.firstElementChild as HTMLElement | null)
      : null;
    return initStoryFlight(body, scrollRoot ?? window);
  }, []);
  return <span ref={marker} hidden />;
}
