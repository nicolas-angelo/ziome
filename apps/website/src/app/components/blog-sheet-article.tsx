"use client";

import { useEffect, useState } from "react";
import Markdown, { defaultUrlTransform } from "react-markdown";
import remarkFrontmatter from "remark-frontmatter";
import remarkGfm from "remark-gfm";
import { blogDate, type BlogPostSummary } from "./blog-gallery-client";
import { Heading, Lead } from "./typography";

export default function BlogArticle({ post }: { post: BlogPostSummary }) {
  const [body, setBody] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        const response = await fetch(post.href + ".md", {
          signal: controller.signal,
        });
        if (
          !response.ok ||
          response.headers.get("content-type")?.includes("text/html")
        )
          throw new Error("Article unavailable");
        const text = await response.text();
        if (!controller.signal.aborted) setBody(text);
      } catch {
        if (!controller.signal.aborted) setFailed(true);
      }
    }
    void load();
    return () => controller.abort();
  }, [post.href]);

  return (
    <article className="mx-auto max-w-[820px] px-6 pt-8 pb-[calc(40px+env(safe-area-inset-bottom))] sm:px-10 sm:pt-12">
      {post.date && (
        <time dateTime={post.date} className="font-mono text-xs text-brand">
          {blogDate(post.date)}
        </time>
      )}
      <Heading
        as="h2"
        className="my-6 text-[clamp(34px,5vw,58px)] leading-[1.1]"
      >
        {post.title}
      </Heading>
      <Lead>{post.description}</Lead>
      <div className="mt-10 border-0 border-t border-solid border-border pt-6 leading-relaxed [&_a]:text-brand [&_img]:max-w-full [&_pre]:overflow-x-auto">
        {failed ? (
          <p role="status">
            Unable to load the preview.{" "}
            <a href={post.href}>Open the full article</a>
          </p>
        ) : body === null ? (
          <p role="status">Loading article…</p>
        ) : (
          <Markdown
            remarkPlugins={[remarkFrontmatter, remarkGfm]}
            urlTransform={(url) => {
              const safe = defaultUrlTransform(url);
              return safe
                ? new URL(safe, window.location.origin + post.href).href
                : "";
            }}
          >
            {body}
          </Markdown>
        )}
      </div>
    </article>
  );
}
