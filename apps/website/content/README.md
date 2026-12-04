# Content

Posts live at `/content/<template>/**/*.mdx`. The first folder selects the parser in
`src/lib/content/index.tsx`; nested folders become part of the post slug.
Currently `sectors` is registered. Use `getContent("sectors")` on the server to read,
validate, sort, and render its posts. The homepage passes these rendered articles
to the existing interactive sector sheets.

## Sector template

Create a file such as `content/sectors/new-sector.mdx`:

```mdx
---
name: "New Sector"
order: 5
sectorNumber: 5
image: "/assets/new-sector.webp"
imageAlt: "Describe the sector landscape"
tags: ["Memory", "Context", "Continuity"]
summary: "Short description for the carousel card."
blurb: "Introduction displayed above the article in the sector sheet."
draft: true
---

## Field notes

Your article goes here. Use Markdown or registered MDX components.
```

`name`, `order`, `sectorNumber`, `image`, `imageAlt`, `tags`, `summary`, and `blurb` are required.
`draft` defaults to false; drafts are omitted from the carousel and navigation.
Published orders and sector numbers must be unique. `sectorNumber` is the display
number; `order` independently controls sorting. `tags` is a list rendered as
responsive badges, capped at two rows with a “+ N more” overflow badge. Order determines the carousel and next-sector
sequence; the last sector links back to the first. Invalid fields fail with the
source filename and validation cause. Unknown fields are rejected to catch typos.

## Elements and custom components

Shared element renderers live in `src/components/mdx/components.tsx`, using theme-based Tailwind classes. Replacing `table`, `pre`, `code`, `a`, etc. changes all
posts automatically. Fenced code becomes `pre > code`; inline code stays `code`.
GFM tables, task lists, and strikethrough are enabled via `remark-gfm`.

Each template can override defaults or add named components through its
`components` map in `src/lib/content/templates/<template>.ts`. The merge order is
shared defaults, then template overrides. A mapped `Callout` component can be used
as `<Callout>Content</Callout>` in MDX without per-post imports.

Add future content types by registering their Zod parser and component map in the
registry. Keep MDX authored and reviewed in this repository: it is compiled as
code on the server, not treated as untrusted user input.
