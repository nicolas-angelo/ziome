"use client";

import Link from "next/link";
import { type ComponentProps, useLayoutEffect } from "react";

let pendingPage: string | null = null;

function arriveAtTop() {
  window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  const heading = Array.from(
    document.querySelectorAll<HTMLElement>("main h1"),
  ).find((element) => element.getClientRects().length > 0);
  if (heading) {
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
  }
}

function scheduleArrival() {
  let frame = 0;
  const arrive = () => {
    if (
      document.body.style.position === "fixed" ||
      document.body.style.overflow === "hidden"
    ) {
      frame = requestAnimationFrame(arrive);
    } else arriveAtTop();
  };
  arrive();
  return () => cancelAnimationFrame(frame);
}

/** Reset only explicit page-link arrivals, after the destination commits. */
export function PageArrival({ pathname }: { pathname: string }) {
  useLayoutEffect(() => {
    if (!pendingPage || pendingPage !== pathname) return;
    pendingPage = null;
    return scheduleArrival();
  }, [pathname]);
  return null;
}

export function PageLink({
  href,
  ...props
}: Omit<ComponentProps<typeof Link>, "href" | "scroll" | "onNavigate"> & {
  href: string;
}) {
  // Documentation is served by a separate app under the same origin.
  if (href === "/docs" || href.startsWith("/docs/")) {
    return <a {...props} href={href} />;
  }
  return (
    <Link
      {...props}
      href={href}
      scroll={href.includes("#")}
      onNavigate={(event) => {
        const destination = new URL(href, location.href);
        if (destination.hash) return;
        if (destination.pathname === location.pathname) {
          event.preventDefault();
          scheduleArrival();
        } else pendingPage = destination.pathname;
      }}
    />
  );
}
