"use client";

import Script from "next/script";
import { useCallback, useEffect, useRef } from "react";

const initializers = {
  hero: "initZonosStoryHero",
  awakening: "initZonosStoryAwakening",
  sectors: "initZonosStorySectors",
} as const;
type AnimationName = keyof typeof initializers;
type StoryAnimationWindow = Window &
  Partial<Record<(typeof initializers)[AnimationName], () => () => void>>;

/** Reinitialize page-owned visuals on route visits and release them on departure. */
export function StoryAnimations() {
  const active = useRef(false);
  const cleanups = useRef<Partial<Record<AnimationName, () => void>>>({});
  const initialize = useCallback((name: AnimationName) => {
    if (!active.current || cleanups.current[name]) return;
    const factory = (window as StoryAnimationWindow)[initializers[name]];
    if (factory) cleanups.current[name] = factory();
  }, []);

  useEffect(() => {
    active.current = true;
    for (const name of Object.keys(initializers) as AnimationName[])
      initialize(name);
    return () => {
      active.current = false;
      for (const cleanup of Object.values(cleanups.current)) cleanup?.();
      cleanups.current = {};
    };
  }, [initialize]);

  return (
    <>
      <Script
        src="/script.js?v=story-lifecycle-1"
        onReady={() => initialize("hero")}
      />
      <Script
        src="/birth.js?v=story-lifecycle-1"
        onReady={() => initialize("awakening")}
      />
      <Script
        src="/sectors.js?v=story-lifecycle-1"
        onReady={() => initialize("sectors")}
      />
    </>
  );
}
