"use client";

import { useRouter } from "next/navigation";
import { type MouseEvent, useEffect, useRef } from "react";

/** Scroll after Silk restores the document position on dismissal. */
export function useSectionNavigation(open: boolean, close: () => void) {
  const router = useRouter();
  const pending = useRef<string | null>(null);
  const closingFrame = useRef(0);
  useEffect(() => () => cancelAnimationFrame(closingFrame.current), []);

  const navigate = (href: string) => {
    const url = new URL(href, location.href);
    const target = document.getElementById(
      decodeURIComponent(url.hash.slice(1)),
    );
    if (location.pathname !== url.pathname || !target) {
      router.push(href);
      return;
    }
    history.pushState(null, "", href);
    window.scrollTo({
      top: Math.max(0, target.getBoundingClientRect().top + scrollY - 108),
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  };

  const onSectionClick = (event: MouseEvent<HTMLElement>) => {
    if (
      event.button > 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    )
      return;
    const anchor =
      event.currentTarget instanceof HTMLAnchorElement
        ? event.currentTarget
        : (event.target as Element).closest("a");
    if (!anchor || anchor.target === "_blank") return;
    const url = new URL(anchor.href, location.href);
    if (
      url.origin !== location.origin ||
      !["/", "/story"].includes(url.pathname) ||
      !url.hash
    )
      return;
    const href = `${url.pathname}${url.hash}`;
    event.preventDefault();
    if (open) {
      pending.current = href;
      close();
      // Silk may finish exit without another travel-status notification.
      // Wait for its actual document scroll lock to be released.
      const waitForUnlock = () => {
        if (!pending.current) return;
        if (document.body.style.overflow === "hidden") {
          closingFrame.current = requestAnimationFrame(waitForUnlock);
        } else onSectionClosed();
      };
      cancelAnimationFrame(closingFrame.current);
      closingFrame.current = requestAnimationFrame(waitForUnlock);
    } else navigate(href);
  };

  const onSectionClosed = () => {
    const href = pending.current;
    if (!href || document.body.style.overflow === "hidden") return;
    pending.current = null;
    cancelAnimationFrame(closingFrame.current);
    requestAnimationFrame(() => requestAnimationFrame(() => navigate(href)));
  };

  return { onSectionClick, onSectionClosed };
}
