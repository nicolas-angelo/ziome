# Ziome

The Next.js website and Blume docs share a Bun workspace and a root lockfile.

## Development

Run `bun install --frozen-lockfile` at the repository root and follow the
[one-time Armor setup](.agents/docs/env.md). Then run `bun run dev:apps` from the
root to load the website environment and start both apps.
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

The active website pages live under `src/app/(home)/`. The former Story and Philosophy routes and their supporting assets are preserved under `archive/site-cleanup-2026-12-04/` at the repository root.

Run `bun run lint` to check lint and formatting, `bun run lint:fix` for safe fixes, or `bun run format` to format source files.

## Theme

The home layout imports `src/app/globals.css`, which scopes the charcoal and mint palette to the home layout and its routes. Shared document markup, metadata, fonts, the navbar, and the footer live in `src/app/site-document.tsx`. The original microsite mint theme is preserved with its layout in the archive.

`globals.css` owns typography, spacing, layout, animation, and the Tailwind token mappings. All consolidated component styles remain in the components layer, below Tailwind utilities. Use `bg-background`, `text-foreground`, `text-primary`, `text-muted-foreground`, `bg-card`, `border-border`, and `ring-ring` instead of hardcoded colors. Opacity modifiers such as `bg-primary/10` work normally. Preflight is intentionally omitted to preserve the established layout. Static SVG artwork, image assets, and canvas shading still contain illustration-specific colors; swapping the CSS palette does not recolor those assets. The style-guide source is preserved in the archived secondary pages.

## MDX content

The sector MDX entries and images are archived with the microsite. The parser and MDX renderer remain in `src/lib/content/` and `src/components/mdx/`.

## UI components

Reusable UI primitives live in `src/components/ui` and hold Tailwind classes using
the semantic theme tokens in `src/app/globals.css`. Use `cn()` from `src/lib/utils.ts`
for class merging and variant helpers for component variants. Sector cards live in
`src/app/components/sector-card.tsx` (full and compact variants). Badges and badge
lists are shared components; carousel cards show one row with an overflow count.
CSS modules are not used.

## Archived routes and sheets

The ignored root `archive/` is outside TypeScript and Vercel inputs. The dedicated sector and intercepted Silk route templates remain under `archive/secondary-pages-2026-11-20/`. Their reusable views, article, card, and sheet components remain in `src/app/components/`. The floating menu and micro-dashboard are retained as components.

Set `NEXT_PUBLIC_SITE_URL` to the production origin for canonical and social image
URLs. On Vercel the production deployment origin is used automatically; local
builds use `http://localhost:3000`.
