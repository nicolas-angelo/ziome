import { XMLParser } from "fast-xml-parser";
import { connection } from "next/server";
import { DarkSection } from "@/components/dark-section";
import { BlogGalleryClient } from "./blog-gallery-client";
import { SectionHeading } from "./section-heading";

type FeedItem = {
  title: string;
  link: string;
  description?: string;
  pubDate?: string;
};

const parser = new XMLParser({
  parseTagValue: false,
  isArray: (_, path) => path === "rss.channel.item",
});

async function readLatestPosts() {
  const url = new URL(
    "/blog/rss.xml",
    process.env.DOCS_ORIGIN || "http://127.0.0.1:3002",
  );
  const response = await fetch(url, {
    cache: "no-store",
    signal: AbortSignal.timeout(5000),
  });
  if (!response.ok)
    throw new Error(`Blog feed returned HTTP ${response.status}`);

  const feed = parser.parse(await response.text());
  const items: FeedItem[] = feed.rss?.channel?.item ?? [];
  return items.flatMap((item) => {
    if (!item.title || !item.link || !URL.canParse(item.link, url)) return [];
    const href = new URL(item.link, url).pathname;
    if (!href.startsWith("/blog/")) return [];
    const timestamp = Date.parse(item.pubDate ?? "");
    return [
      {
        href,
        title: item.title,
        description: item.description ?? "",
        date: Number.isFinite(timestamp)
          ? new Date(timestamp).toISOString()
          : "",
      },
    ];
  });
}

export async function BlogGallery() {
  await connection();
  const posts = await readLatestPosts().catch((error) => {
    console.warn("Unable to load the homepage blog feed", error);
    return [];
  });
  if (posts.length === 0) return null;

  return (
    <DarkSection aria-labelledby="blog-gallery-title">
      <div className="mb-8 flex items-end justify-between gap-4">
        <SectionHeading id="blog-gallery-title" title="Blog" />
        <a
          className="text-sm font-medium text-brand hover:underline"
          href="/blog"
        >
          View all posts
        </a>
      </div>
      <BlogGalleryClient posts={posts} />
    </DarkSection>
  );
}
