import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// One markdown file per project. Add a file, get a page. `date` sorts the list.
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      short: z.string(),                   // short name for the title block, e.g. "AM Radio"
      summary: z.string(),
      result: z.string().optional(),
      started: z.string(),                 // when it began, written like "Fall 2025"
      updated: z.string(),                 // YYYY-MM-DD. Newest first. Bump this when you do a new revision.
      rev: z.string().optional(),          // e.g. "Rev 3"
      status: z.string().optional(),
      specs: z.array(z.tuple([z.string(), z.string()])).default([]),
      cover: image().optional(),
      coverAlt: z.string().default(''),
      tags: z.array(z.string()).default([]),
      draft: z.boolean().default(false),
    }),
});
export const collections = { projects };
