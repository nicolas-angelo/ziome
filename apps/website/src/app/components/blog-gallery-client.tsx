"use client";

import { Sheet } from "@silk-hq/components";
import { usePathname } from "next/navigation";
import {
  lazy,
  Suspense,
  useEffect,
  useRef,
  useState,
  type MouseEvent,
} from "react";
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

export function BlogGalleryClient({ posts }: { posts: BlogPostSummary[] }) {
  const pathname = usePathname();
  const active = posts.find((post) => post.href === pathname);
  const [lastOpened, setLastOpened] = useState<BlogPostSummary>();
  const [presentation, setPresentation] = useState(0);
  const dismissing = useRef(false);
  const swipeInProgress = useRef(false);
  const article = active ?? lastOpened ?? posts[0];

  useEffect(() => {
    function resetGestures() {
      // A Forward navigation may arrive while the previous exit is animating.
      if (posts.some((post) => post.href === window.location.pathname)) {
        setPresentation((previous) => previous + 1);
      }
      dismissing.current = false;
      swipeInProgress.current = false;
    }
    window.addEventListener("popstate", resetGestures);
    return () => window.removeEventListener("popstate", resetGestures);
  }, [posts]);

  function openInSheet(
    event: MouseEvent<HTMLAnchorElement>,
    post: BlogPostSummary,
  ) {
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
    // A second tap during the entrance animation must not push another entry.
    if (window.location.pathname === post.href) return;
    dismissing.current = false;
    swipeInProgress.current = false;
    setLastOpened(post);
    setPresentation((previous) => previous + 1);
    window.history.pushState(null, "", post.href);
  }

  function dismissSheet() {
    if (
      !active ||
      dismissing.current ||
      window.location.pathname !== active.href
    )
      return;
    dismissing.current = true;
    window.history.back();
  }

  return (
    <>
      {article && (
        <Sheet.Root
          key={presentation}
          className="contents"
          license="commercial"
          presented={Boolean(active)}
          onPresentedChange={(presented) => {
            // Controlled state changes during Back/Forward also generate this
            // callback. Only a swipe should request history navigation here.
            if (!presented && swipeInProgress.current) {
              swipeInProgress.current = false;
              dismissSheet();
            }
          }}
        >
          <RoutedSheetPanel
            entry={{
              ...article,
              children: (
                <Suspense
                  fallback={
                    <p className="p-6" role="status">
                      Loading article…
                    </p>
                  }
                >
                  <BlogArticle key={article.href} post={article} />
                </Suspense>
              ),
            }}
            onRequestDismiss={dismissSheet}
            onDrag={() => {
              swipeInProgress.current = true;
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
              onClick={(event) => openInSheet(event, post)}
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
