import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { compileMDX } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { ContentBody, mdxComponents } from "@/components/mdx/components";
import { sectorsTemplate } from "./templates/sectors";

/** The first directory below /content selects the parser and component overrides. */
const templates = { sectors: sectorsTemplate };
export type ContentTemplate = keyof typeof templates;
const contentRoot = path.join(process.cwd(), "content");

async function findPosts(directory: string): Promise<string[]> {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = await Promise.all(
    entries
      .filter((entry) => !entry.name.startsWith("."))
      .map(async (entry) => {
        const file = path.join(directory, entry.name);
        if (entry.isDirectory()) return findPosts(file);
        return entry.isFile() && entry.name.endsWith(".mdx") ? [file] : [];
      }),
  );
  return files.flat().sort();
}

export async function getContent(template: ContentTemplate) {
  "use cache";
  if (!Object.hasOwn(templates, template)) {
    throw new Error(`Unknown content template: ${template}`);
  }
  const parser = templates[template];
  const directory = path.join(contentRoot, template);
  const files = await findPosts(directory);
  const posts = await Promise.all(
    files.map(async (file) => {
      try {
        const { data, content: source } = matter(await readFile(file, "utf8"));
        const metadata = parser.parse(data);
        const { content } = await compileMDX({
          source,
          components: { ...mdxComponents, ...parser.components },
          options: { mdxOptions: { remarkPlugins: [remarkGfm] } },
        });
        return {
          ...metadata,
          slug: path
            .relative(directory, file)
            .split(path.sep)
            .join("/")
            .replace(/\.mdx$/, ""),
          content: <ContentBody>{content}</ContentBody>,
        };
      } catch (error) {
        throw new Error(
          `Invalid content in ${path.relative(contentRoot, file)}`,
          { cause: error },
        );
      }
    }),
  );
  const published = posts
    .filter((post) => !post.draft)
    .sort((a, b) => a.order - b.order);
  const orders = new Set<number>();
  const sectorNumbers = new Set<number>();
  for (const post of published) {
    if (orders.has(post.order))
      throw new Error(`Duplicate ${template} order: ${post.order}`);
    orders.add(post.order);
    if (sectorNumbers.has(post.sectorNumber))
      throw new Error(`Duplicate sector number: ${post.sectorNumber}`);
    sectorNumbers.add(post.sectorNumber);
  }
  return published;
}

export async function getSector(slug: string) {
  const sectors = await getContent("sectors");
  const index = sectors.findIndex((sector) => sector.slug === slug);
  if (index === -1) return null;
  return {
    sector: sectors[index],
    next: sectors[(index + 1) % sectors.length],
  };
}
