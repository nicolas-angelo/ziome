import { defineComponents } from "blume";

export default defineComponents({
  layout: { Header: "./components/docs-header.astro" },
  mdx: { TabbedSnippet: { component: "./components/tabbed-snippet.tsx", client: "load" } },
});
