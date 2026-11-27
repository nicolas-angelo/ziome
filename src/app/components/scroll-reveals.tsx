"use client";

import { useEffect } from "react";

export function ScrollReveals() {
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) return;

    // The Web Animations API leaves React's classes and attributes untouched,
    // including server-rendered sections that may still be hydrating.
    const animations = new Map<HTMLElement, Animation>();
    const initiallyHidden = !!document.querySelector("main.story-page");
    const targets = Array.from(
      document.querySelectorAll<HTMLElement>(
        "main section .chapter-rule, main section h1, main section h2, main section h3, main section p, main section .story-cta, main section .voyage-link, main section .begin-story, main section .encounter-traits, main section .sector-controls, main section .project-status, main section .sector-status, main section [data-reveal-on-view]",
      ),
    ).filter(
      (element) =>
        !element.closest("details, .birth-scene, .awakening-pin, #connections"),
    );

    const groups = new Map<HTMLElement, HTMLElement[]>();
    const groupReadyAt = new Map<HTMLElement, number>();
    for (const target of targets) {
      if (target.getBoundingClientRect().bottom < 0) {
        if (initiallyHidden || target.matches("[data-reveal-on-view]")) {
          animations.set(
            target,
            target.animate(
              [
                { opacity: 1, translate: "0 0" },
                { opacity: 1, translate: "0 0" },
              ],
              { duration: 1, fill: "both" },
            ),
          );
        }
        continue;
      }
      const group = target.matches("[data-reveal-on-view]")
        ? target
        : (target.closest<HTMLElement>(
            ".hero-copy, .departure-copy, .encounter-intro, .encounter-invitation, .sectors-heading, .projects-heading, .project-card, .sector-card, .voyage-step, .story-heading",
          ) ?? target);
      const members = groups.get(group) ?? [];
      members.push(target);
      groups.set(group, members);
      animations.set(
        target,
        target.animate(
          [
            { opacity: 0, translate: "0 22px" },
            { opacity: 0, translate: "0 22px" },
          ],
          { duration: 1, fill: "both" },
        ),
      );
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const group = entry.target as HTMLElement;
          const members = groups.get(group) ?? [];
          const onView = group.matches("[data-reveal-on-view]");
          const precedingGroup = onView
            ? group.closest<HTMLElement>(".departure-copy")
            : null;
          const wait = precedingGroup
            ? Math.max(
                0,
                (groupReadyAt.get(precedingGroup) ?? 0) - performance.now(),
              )
            : 0;
          groupReadyAt.set(
            group,
            performance.now() + wait + (members.length - 1) * 230 + 850,
          );
          members.forEach((element, order) => {
            animations.get(element)?.cancel();
            const animation = element.animate(
              [
                { opacity: 0, translate: "0 22px" },
                { opacity: 1, translate: "0 0" },
              ],
              {
                duration: 850,
                delay: wait + order * 230,
                easing: "cubic-bezier(.22,1,.36,1)",
                fill: initiallyHidden || onView ? "both" : "backwards",
              },
            );
            animations.set(element, animation);
            animation.onfinish = () => {
              // Story text starts hidden in CSS; preserve its revealed state.
              if (initiallyHidden || onView) return;
              animation.cancel();
              animations.delete(element);
            };
          });
          observer.unobserve(group);
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -48px 0px" },
    );
    for (const group of groups.keys()) observer.observe(group);

    const showAll = () => {
      if (!motion.matches) return;
      observer.disconnect();
      for (const animation of animations.values()) animation.cancel();
      animations.clear();
    };
    motion.addEventListener("change", showAll);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", showAll);
      for (const animation of animations.values()) animation.cancel();
    };
  }, []);

  return null;
}
