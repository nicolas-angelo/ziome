import { defineComponents } from "blume";

export default defineComponents({
  layout: { Header: "./components/docs-header.astro" },
  mdx: { TabbedSnippet: "./components/tabbed-snippet.astro" },
});
