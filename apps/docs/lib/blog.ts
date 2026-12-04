import { getCollection } from "astro:content";
import data from "blume:data";
import { getBlumeCollection } from "blume/runtime";

export async function publishedPosts() {
  const routes = getBlumeCollection(data, {
    locale: data.config.i18n?.defaultLocale,
    prefix: "/blog",
  });
  const byEntry = new Map(routes.map((route) => [route.entryId, route]));
  const entries = await getCollection("docs", (entry) => entry.data.type === "blog");
  return entries.flatMap((entry) => {
    const route = byEntry.get(entry.id);
    if (!route || !route.path.startsWith("/blog/")) return [];
    return [{
      id: entry.id,
      href: route.path,
      title: entry.data.title,
      description: entry.data.description,
      date: entry.data.date ? new Date(entry.data.date).toISOString() : null,
    }];
  }).sort((a, b) => (b.date ?? "").localeCompare(a.date ?? "") || a.href.localeCompare(b.href));
}

export function displayDate(iso: string) {
  return new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" }).format(new Date(iso));
}
