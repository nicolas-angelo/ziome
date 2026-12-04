import { defineConfig } from "blume";

export default defineConfig({
  title: "Zonos Docs",
  content: { root: "content" },
  description: "Documentation for the Zonos platform.",
  deployment: {
    site: process.env.NEXT_PUBLIC_SITE_URL ?? "https://zonos-ai.vercel.app",
    base: "/docs",
  },
});
