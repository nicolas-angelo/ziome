# Zonos

The Next.js website and Blume docs share a Bun workspace and a root lockfile.

## Development

Run `bun install --frozen-lockfile` at the repository root, then `bun run dev`.
Open the website at http://localhost:3000 and the docs at http://localhost:3000/docs.

`bun run build` builds both apps. To build one, use `bun run build --filter=website`
or `bun run build --filter=docs`. Website environment files belong in `apps/website`.

## Deployment

Use separate Vercel projects with root directories `apps/website` and `apps/docs`.
Enable skipping unaffected projects on both. Set `DOCS_ORIGIN` on the website to the
docs deployment origin and `NEXT_PUBLIC_SITE_URL` on the docs project to the public
website origin. The website forwards `/docs` and its assets to the docs project.

## Website

Paths below are relative to `apps/website` unless specified otherwise.

The homepage at `/` introduces Zonos with the awakened-core hero. The original complete landing page lives at `/story`. Both share the persistent navbar, footer, and floating menu. There is no `/intro` route.

Homepage content is JSX in `src/app/(home)/page.tsx`; story content is in `src/app/(microsite)/story/page.tsx`. Original styles, images, and browser animations live in `public/`; animations load through Next.js Script after hydration. The original styles load fonts from Google Fonts.

The homepage, `/story`, and `/philosophy` are active. Philosophy preserves the full departure narrative; the story page shows its summary and features Zonos, Roam, and Astros Cloud. Other secondary pages (`/agents`, `/sectors/*`, `/concepts`, and `/style-guide`) and their intercepted sheet routes are preserved under `archive/secondary-pages-2026-11-20/`. The archived `/story` is a historical version; the live route now holds the former homepage. The gitignored `archive/` directory is excluded from routing, TypeScript checks, and linting. Sector cards remain visible as noninteractive previews.

Run `bun run lint` to check lint and formatting, `bun run lint:fix` for safe fixes, or `bun run format` to format source files.

## Theme

The site has two route groups with separate root layouts and independently scoped palettes:

- `src/app/(home)/`: `/` and future product routes such as `/agents`. Its layout imports `midnight-theme.css`; edit this file to iterate on the main site's colors.
- `src/app/(microsite)/`: `/story`, `/philosophy`, and any restored story-related routes such as `/sectors/[...slug]`. Its layout imports the original `mint-theme.css`; preserve this palette when changing the main site. Archived routes remain archived until explicitly restored.

Midnight uses black and charcoal surfaces with a mint-green accent for the main site. The microsite keeps the original mint token values. Each file targets only its matching `html[data-site-theme]`, so styles cannot cross themes even if both stylesheets have loaded. Body-mounted menus and sheets inherit the active document's tokens.

`src/app/site-document.tsx` shares document markup, font loading, default metadata, navbar, footer, and floating menu. Each group imports the same `globals.css`, which contains no palette import. There is deliberately no top-level `src/app/layout.tsx`: the groups are independent document roots. Next.js therefore performs a full document navigation when crossing groups, while routes within a group retain normal client navigation. Route-group names never appear in public URLs.

To add a new colorway, replace the import in the appropriate group layout and retain its `html[data-site-theme]` selector and custom property names. Avoid unscoped `:root` palette declarations, which would leak into the other site.

`globals.css` owns typography, spacing, layout, animation, and the Tailwind token mappings. All consolidated component styles remain in the components layer, below Tailwind utilities. Use `bg-background`, `text-foreground`, `text-primary`, `text-muted-foreground`, `bg-card`, `border-border`, and `ring-ring` instead of hardcoded colors. Opacity modifiers such as `bg-primary/10` work normally. Preflight is intentionally omitted to preserve the established layout. Static SVG artwork, image assets, and canvas shading still contain illustration-specific colors; swapping the CSS palette does not recolor those assets. The style-guide source is preserved in the archived secondary pages.

## MDX content

Application code lives in `src/`; static assets remain in `public/`, and authored
content remains in the website workspace under `content/`. Sector metadata and article
bodies are in `content/sectors/**/*.mdx`. See [the content authoring guide](apps/website/content/README.md)
for the sector frontmatter template, folder-based parser selection, and shared or
per-template MDX component overrides.

## UI components

Reusable UI primitives live in `src/components/ui` and hold Tailwind classes using
the semantic theme tokens in `src/app/globals.css`. Use `cn()` from `src/lib/utils.ts`
for class merging and variant helpers for component variants. Sector cards live in
`src/app/components/sector-card.tsx` (full and compact variants). Badges and badge
lists are shared components; carousel cards show one row with an overflow count.
CSS modules are not used.

## Archived routes and sheets

Secondary route trees and concept HTML are saved with their original paths under
`archive/secondary-pages-2026-11-20/`. A reference copy of the previous root layout
preserves the routed sheet wiring. The active layout no longer mounts that route
stack. Shared sheet and article components remain available for reuse. The header
uses an inline mobile disclosure; the floating menu still uses Silk interactions.

See the archive's README for restoration notes. Re-enable article links when
restoring the corresponding routes.

Set `NEXT_PUBLIC_SITE_URL` to the production origin for canonical and social image
URLs. On Vercel the production deployment origin is used automatically; local
builds use `http://localhost:3000`.

Astros Labs is the site identity. Zonos remains the AI/harness product name and
keeps its own mark. The approved Astros emblem is `public/astros-mark.svg`; the
current approved concept is preserved in `public/assets/astros-emblem-loop-original.png`.
The first concept remains in `public/assets/astros-emblem-original.png`.
The former Harness jetpack is preserved as `src/components/icons/jetpack.tsx`.
