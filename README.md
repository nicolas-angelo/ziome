# Zonos Labs

Next.js App Router conversion of the supplied Zonos Labs website, scaffolded with `create-next-app` using TypeScript and Biome.

## Development

```sh
npm install
npm run dev
```

Open http://localhost:3000. Use `npm run build` and `npm start` for production.

The original intro page is the homepage at `/`. There is no `/intro` route.

Page content is JSX in `app/page.tsx`. Original styles, images, and browser animations live in `public/`; animations load through Next.js Script after hydration. The original styles load fonts from Google Fonts.

Agent pages and concept studies are preserved in the gitignored `archive/` directory and are excluded from routing, TypeScript checks, and linting.

Run `npm run lint` to check lint and formatting, `npm run lint:fix` for safe fixes, or `npm run format` to format source files.
