import { defineConfig } from "blume";

export default defineConfig({
  title: "Zonos Docs",
  logo: { image: "/zonos-mark.svg", text: "Zonos Docs" },
  content: { root: "content" },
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
    base: "/docs",
  },
});
