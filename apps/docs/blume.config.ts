import { defineConfig } from "blume";

import { z } from "zod";
import { zonosCodeTheme } from "./lib/code-theme";

export default defineConfig({
  frontmatter: { extend: { featuredImage: z.string().optional(), category: z.string().optional() } },
  title: "Zonos Docs",
  logo: { image: "/zonos-mark.svg", text: "Docs", href: "/" },
  content: { root: "content" },
  navigation: {
    sidebar: {
      items: [
        "/docs",
        "/docs/quickstart",
        "/docs/building-agents",
        "/docs/ai-assistance",
        "/docs/cli",
      ],
    },
  },
  markdown: { code: { theme: { dark: zonosCodeTheme, light: zonosCodeTheme } } },
  description: "Documentation for the Zonos platform.",
  theme: {
    mode: "dark",
    toggle: false,
    accent: "#79debb",
    background: "#090909",
    fonts: { display: "geist", body: "geist" },
  },
  deployment: {
    site: process.env.NEXT_PUBLIC_SITE_URL ?? "https://zonos-ai.vercel.app",
  },
});
