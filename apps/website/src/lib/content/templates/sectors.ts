import type { MDXComponents } from "mdx/types";
import { z } from "zod";

export const sectorSchema = z.strictObject({
  name: z.string().trim().min(1),
  order: z.number().int().positive(),
  sectorNumber: z.number().int().positive(),
  image: z.string().startsWith("/assets/"),
  imageAlt: z.string().trim().min(1),
  tags: z
    .array(z.string().trim().min(1))
    .min(1)
    .refine(
      (tags) =>
        new Set(tags.map((tag) => tag.toLowerCase())).size === tags.length,
      "Tags must be unique",
    ),
  summary: z.string().trim().min(1),
  blurb: z.string().trim().min(1),
  draft: z.boolean().default(false),
});

export type SectorMetadata = z.infer<typeof sectorSchema>;

export const sectorsTemplate = {
  parse: (data: unknown) => sectorSchema.parse(data),
  // Override shared elements here: e.g. table: SectorTable, pre: SectorCodeBlock.
  components: {} satisfies MDXComponents,
};
