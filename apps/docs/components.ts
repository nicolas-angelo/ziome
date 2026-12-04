import { defineComponents } from "blume";

export default defineComponents({
  layout: {
    Header: "./components/docs-header.astro",
    Sidebar: "./components/docs-sidebar.astro",
    Footer: "./components/site-footer.astro",
  },
  mdx: { TabbedSnippet: "./components/tabbed-snippet.astro" },
});
