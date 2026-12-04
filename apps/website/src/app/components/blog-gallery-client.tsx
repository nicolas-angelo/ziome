"use client";

import { Sheet } from "@silk-hq/components";
import { usePathname } from "next/navigation";
import { lazy, Suspense, type MouseEvent } from "react";
import { RoutedSheetPanel } from "./routed-sheets";

const BlogArticle = lazy(() => import("./blog-sheet-article"));

export type BlogPostSummary = {
  href: string;
  title: string;
  description: string;
  date: string;
};

export function blogDate(value: string) {
  if (!value || Number.isNaN(Date.parse(value))) return "";
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(value));
}

function openInSheet(event: MouseEvent<HTMLAnchorElement>) {
  if (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  )
    return;

  event.preventDefault();
  // Blume owns document requests. A local history entry keeps the gallery
  // mounted during ordinary navigation and restores it on Back.
  window.history.pushState(null, "", event.currentTarget.href);
}

export function BlogGalleryClient({ posts }: { posts: BlogPostSummary[] }) {
  const pathname = usePathname();
  const active = posts.find((post) => post.href === pathname);

  return (
    <>
      {active && (
        <Sheet.Root
          key={active.href}
          className="contents"
          license="commercial"
          defaultPresented
        >
          <RoutedSheetPanel
            entry={{
              ...active,
              children: (
                <Suspense
                  fallback={
                    <p className="p-6" role="status">
                      Loading article…
                    </p>
                  }
                >
                  <BlogArticle post={active} />
                </Suspense>
              ),
            }}
            onTravelStatusChange={(status) => {
              if (
                status === "exiting" &&
                window.location.pathname === active.href
              )
                window.history.back();
            }}
          />
        </Sheet.Root>
      )}
      <ul className="mx-auto flex w-full max-w-[1120px] snap-x snap-mandatory list-none gap-4 overflow-x-auto px-1 py-2">
        {posts.map((post) => (
          <li
            key={post.href}
            className="w-[min(84%,26rem)] shrink-0 snap-start"
          >
            <a
              href={post.href}
              onClick={openInSheet}
              className="flex h-full flex-col items-start rounded-[20px] border border-solid border-border bg-linear-to-br from-card to-background p-6 text-foreground no-underline hover:border-muted-foreground focus-visible:outline-2 focus-visible:outline-brand sm:p-8"
            >
              {post.date && (
                <time
                  dateTime={post.date}
                  className="text-sm text-muted-foreground"
                >
                  {blogDate(post.date)}
                </time>
              )}
              <h3 className="mt-4 mb-2 text-2xl font-medium tracking-tight">
                {post.title}
              </h3>
              <p className="m-0 leading-relaxed text-muted-foreground">
                {post.description}
              </p>
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}
